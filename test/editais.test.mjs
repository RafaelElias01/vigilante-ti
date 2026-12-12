import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { aplicarEditais, validarEditais } from '../src/editais.mjs';
import { gerarPagina } from '../src/pagina.mjs';
import { gerarRelatorio } from '../src/relatorio.mjs';

const URL_A = 'https://www.pciconcursos.com.br/noticias/a';
const HOJE = '2026-12-09';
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
  inscricaoAte: '10/01/2027',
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
  assert.equal(validarEditais(ruim).length, 6);
  assert.equal(validarEditais({ [URL_A]: { ...edital('sim'), cargos: [] } }).length, 1);
});

test('edital que não aceita tecnólogo tira o concurso da página e dos novos', () => {
  const r = aplicarEditais(base, { [URL_A]: edital('nao') }, HOJE);
  assert.equal(r.abertosTI.length, 0);
  assert.equal(r.novosTI.length, 0);
  assert.equal(r.fora.length, 1);
});

test('concurso conferido mostra o salário do cargo, não a faixa da notícia', () => {
  const r = aplicarEditais(base, { [URL_A]: edital('conferir') }, HOJE);
  for (const saida of [gerarPagina(r, '2026-12-09'), gerarRelatorio(r, '2026-12-09')]) {
    assert.match(saida, /R\$ 5\.000,00/);
    assert.doesNotMatch(saida, /99\.999/);
    assert.match(saida, /banca\.exemplo\.br\/edital\.pdf/);
  }
  assert.doesNotMatch(gerarPagina(r, '2026-12-09'), /<superior>/);
});

test('sem edital conferido, a página avisa que os dados são da notícia', () => {
  const r = aplicarEditais(base, {}, HOJE);
  assert.deepEqual(r.abertosTI, base.abertosTI);
  assert.match(gerarPagina(r, '2026-12-09'), /Ainda não conferido no edital/);
});

test('conferido como "aceita" sai de talvez/fora, entra nos abertos e é avisado uma vez', () => {
  for (const lista of ['talvez', 'fora']) {
    const c = { ...concurso, vagas: [], avisadoEm: null };
    const r = aplicarEditais({ ...base, abertosTI: [], novosTI: [], [lista]: [c] }, { [URL_A]: edital('sim') }, HOJE);
    assert.equal(r.abertosTI.length, 1, lista);
    assert.equal(r.novosTI.length, 1, lista);
    assert.equal(r[lista].length, 0, lista);
    assert.equal(c.avisadoEm, HOJE);
    const de_novo = aplicarEditais({ ...base, abertosTI: [], novosTI: [], [lista]: [c] }, { [URL_A]: edital('sim') }, HOJE);
    assert.equal(de_novo.novosTI.length, 0, lista);
  }
});

test('datas de pagamento que já saíram erradas uma vez', async () => {
  const editais = JSON.parse(await readFile(new URL('../config/editais.json', import.meta.url), 'utf8'));
  const de = (trecho) => Object.entries(editais).find(([url]) => url.includes(trecho))?.[1].inscricao;
  assert.match(de('paranagua'), /pagamento até 07\/01\/2027/);
  assert.match(de('lages'), /pagamento até 14\/01\/2027/);
});
