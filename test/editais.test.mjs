import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { aplicarEditais, validarEditais } from '../src/editais.mjs';
import { gerarPagina } from '../src/pagina.mjs';
import { gerarRelatorio } from '../src/relatorio.mjs';

const URL_A = 'https://www.pciconcursos.com.br/noticias/a';
const concurso = {
  uf: 'SC',
  orgao: 'Órgão A',
  titulo: 'Concurso A',
  url: URL_A,
  inscricaoAte: '10/01/2027',
  vagas: [{ nome: 'Analista', situacao: 'conferir', motivo: 'x' }],
  detalhes: { salario: ['De R$ 1,00 a R$ 99.999,00 no concurso inteiro.'] },
};
const edital = (aceita) => ({
  conferidoEm: '2026-12-09',
  editalUrl: 'https://banca.exemplo.br/edital.pdf',
  inscricao: 'de 1/12 a 10/01/2027',
  cargos: [{ nome: 'Analista de TI', aceitaTecnologo: aceita, requisito: 'Curso <superior>', remuneracao: 'R$ 5.000,00' }],
});
const base = { abertosTI: [concurso], novosTI: [concurso], talvez: [], fora: [], pendentes: 0, falhas: [], totalLista: 1 };

test('o arquivo de editais do repositório é válido', async () => {
  const editais = JSON.parse(await readFile(new URL('../config/editais.json', import.meta.url), 'utf8'));
  assert.deepEqual(validarEditais(editais), []);
});

test('validação recusa sem requisito, sem https e com valor desconhecido', () => {
  const ruim = { x: { conferidoEm: 'hoje', editalUrl: 'javascript:alert(1)', cargos: [{ nome: 'A', aceitaTecnologo: 'toString' }] } };
  assert.equal(validarEditais(ruim).length, 4);
  assert.equal(validarEditais({ x: { ...edital('sim'), cargos: [] } }).length, 1);
});

test('edital que não aceita tecnólogo tira o concurso da página e dos novos', () => {
  const r = aplicarEditais(base, { [URL_A]: edital('nao') });
  assert.equal(r.abertosTI.length, 0);
  assert.equal(r.novosTI.length, 0);
  assert.equal(r.fora.length, 1);
});

test('concurso conferido mostra o salário do cargo, não a faixa da notícia', () => {
  const r = aplicarEditais(base, { [URL_A]: edital('conferir') });
  for (const saida of [gerarPagina(r, '2026-12-09'), gerarRelatorio(r, '2026-12-09')]) {
    assert.match(saida, /R\$ 5\.000,00/);
    assert.doesNotMatch(saida, /99\.999/);
    assert.match(saida, /banca\.exemplo\.br\/edital\.pdf/);
  }
  assert.doesNotMatch(gerarPagina(r, '2026-12-09'), /<superior>/);
});

test('sem edital conferido, a página avisa que os dados são da notícia', () => {
  const r = aplicarEditais(base, {});
  assert.deepEqual(r.abertosTI, base.abertosTI);
  assert.match(gerarPagina(r, '2026-12-09'), /Ainda não conferido no edital/);
});
