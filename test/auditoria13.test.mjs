// Casos da auditoria 13 (27/12/2026): cargos que sumiam, suspensão em outra notícia e conferência velha.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { classificarVaga } from '../src/classifica.mjs';
import { aplicarEditais, temAlerta, validarEditais } from '../src/editais.mjs';
import { criarFiltro } from '../src/filtro.mjs';
import { gerarRelatorio } from '../src/relatorio.mjs';

const json = (a) => JSON.parse(readFileSync(new URL(`../config/${a}`, import.meta.url), 'utf8'));

test('nomes comuns de cargo de TI são reconhecidos', () => {
  const filtro = criarFiltro(json('vigia.json'));
  for (const nome of ['Tecnólogo em Redes', 'Tecnólogo em Sistemas para Internet', 'Analista de TIC', 'Analista de T.I.',
    'Analista de Dados', 'Analista de Suporte', 'Administrador de Redes',
    'Analista de Infraestrutura - Engenharia de Computação', 'Analista de Infraestrutura - Engenharia de Redes', 'Arquiteto de Software', 'DBA']) {
    assert.ok(filtro.ehTI(nome), nome);
  }
  for (const nome of ['Assistente Administrativo', 'Auxiliar de Serviços Gerais', 'Agente de Endemias',
    'Analista de Suporte Administrativo', 'Analista de Suporte Jurídico', 'Analista de Infraestrutura - Engenharia Civil']) {
    assert.ok(!filtro.ehTI(nome), nome);
  }
});

test('educador, oficineiro e facilitador de informática são função de ensino', () => {
  for (const nome of ['Educador Social de Informática', 'Oficineiro de Informática', 'Facilitador de Informática']) {
    assert.equal(classificarVaga({ nome }).situacao, 'fora', nome);
  }
});

const HOJE = '2026-12-27';
const base = 'https://www.pciconcursos.com.br/noticias/';
const concurso = (slug, extra = {}) => ({
  url: base + slug, uf: 'SC', orgao: 'Prefeitura de Teste', titulo: 'abre processo seletivo',
  inscricaoAte: '15/01/2027', ultimoVisto: HOJE, vagas: [], ...extra,
});
const edital = (extra = {}) => ({
  conferidoEm: '2026-12-12', editalUrl: 'https://exemplo.org/edital.pdf', inscricaoAte: '15/01/2027',
  cargos: [{ nome: 'Agente de TI', aceitaTecnologo: 'conferir', requisito: 'Superior em TI.' }], ...extra,
});
const rodada = (...lista) => ({
  estado: { versao: 1, concursos: Object.fromEntries(lista.map((c) => [c.url, c])) },
  abertosTI: [], talvez: [], fora: [], novosTI: [], pendentes: 0, falhas: [], totalLista: lista.length,
});

test('edital suspenso não aparece como aberto nem é avisado', () => {
  const c = concurso('a');
  const r = aplicarEditais(rodada(c), { [c.url]: edital({ suspenso: { motivo: 'decisão judicial', fonte: 'https://exemplo.org/c.pdf' } }) }, HOJE);
  assert.equal(r.abertosTI.length, 0);
  assert.equal(r.novosTI.length, 0);
  assert.equal(r.fora[0].vagas[0].motivo, 'suspenso: decisão judicial');
});

test('suspensão publicada em outra notícia do mesmo órgão vira alerta; conferência velha vai ao relatório', () => {
  const c = concurso('a');
  const outra = concurso('b', { titulo: 'Teste suspende parcialmente processos seletivos' });
  const r = aplicarEditais(rodada(c, outra), { [c.url]: edital() }, HOJE);
  assert.equal(r.abertosTI[0].alerta.url, outra.url);
  const texto = gerarRelatorio(r, HOJE);
  assert.match(texto, /conferido há 15 dias/);
  assert.match(texto, /outra notícia/);
});

test('suspenso não fica marcado como avisado; "Radialista" não é alerta', () => {
  const c = concurso('a', { avisadoEm: HOJE });
  const antes = rodada(c);
  antes.novosTI = [c];
  aplicarEditais(antes, { [c.url]: edital({ suspenso: { motivo: 'm', fonte: 'https://exemplo.org/c.pdf' } }) }, HOJE);
  assert.equal(c.avisadoEm, null);
  assert.ok(!temAlerta('abre vagas para Radialista com estadia'));
  assert.ok(temAlerta('Retificação adia a prova'));
});

test('suspensão e aviso incompletos são recusados, e os editais do projeto passam', () => {
  assert.equal(validarEditais({ [`${base}a`]: edital({ suspenso: {}, aviso: { texto: 'x' } }) }).length, 2);
  assert.deepEqual(validarEditais(json('editais.json')), []);
});
