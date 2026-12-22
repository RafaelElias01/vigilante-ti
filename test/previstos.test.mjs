import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { gerarSite } from '../src/pagina.mjs';

const ler = async (arq) => JSON.parse(await readFile(new URL(arq, import.meta.url), 'utf8'));
const previstos = await ler('../config/previstos.json');
const concursos = await ler('../config/concursos.json');
const vazio = { abertosTI: [], talvez: [], pendentes: 0 };
const apostilas = [{ numero: 1, titulo: 'Português', paginas: 1, questoes: 1, simulado: 'S.html' }];

test('previstos: campos completos, fonte https e preparo existente', () => {
  for (const p of previstos) {
    for (const campo of ['uf', 'orgao', 'cargo', 'nivel', 'vagas', 'banca', 'conferidoEm', 'documentos', 'rotuloDocumentos']) assert.ok(p[campo], campo);
    assert.ok(p.palavrasDoOrgao?.length, 'palavrasDoOrgao');
    assert.match(p.conferidoEm, /^\d{4}-\d{2}-\d{2}$/);
    assert.match(p.documentos, /^https:\/\//);
    assert.equal(p.nivel, 'nível superior');
    if (p.preparo) assert.ok(concursos.some((c) => c.id === p.preparo), p.preparo);
  }
});

test('a seção "Vão abrir" aparece na página inicial e some quando não há previsto', () => {
  const com = gerarSite(vazio, '2026-12-22', apostilas, concursos, [], previstos)['index.html'];
  assert.match(com, /id="vao-abrir"/);
  assert.match(com, /Edital ainda não publicado/);
  assert.match(com, /Conferir diploma no edital/);
  assert.match(com, /href="preparo-camara-porto-alegre-2026\.html"/);
  assert.doesNotMatch(gerarSite(vazio, '2026-12-22', apostilas, concursos)['index.html'], /vao-abrir/);
});

test('o previsto some quando o concurso aparece entre os abertos', () => {
  const aberto = { uf: 'RS', orgao: 'Camara de Porto Alegre - RS', titulo: 't', url: 'https://www.pciconcursos.com.br/noticias/x', vagas: [] };
  const pagina = (c) => gerarSite({ ...vazio, abertosTI: [c] }, '2026-12-22', apostilas, concursos, [], previstos)['index.html'];
  assert.doesNotMatch(pagina(aberto), /vao-abrir/);
  assert.match(pagina({ ...aberto, orgao: 'Prefeitura de Porto Alegre' }), /vao-abrir/);
});

test('sem apostilas não há link para a página de preparo; texto é escapado', () => {
  const html = gerarSite(vazio, '2026-12-22', [], concursos, [], [{ ...previstos[0], orgao: '<b>x</b>', documentos: 'javascript:alert(1)' }])['index.html'];
  assert.doesNotMatch(html, /href="preparo-/);
  assert.doesNotMatch(html, /<b>x<\/b>|javascript:/);
});
