import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { aplicarEditais, validarEditais } from '../src/editais.mjs';
import { gerarSite } from '../src/pagina.mjs';
import { gerarRelatorio } from '../src/relatorio.mjs';

const gerarPagina = (...a) => Object.values(gerarSite(...a)).join('\n');
const URL_A = 'https://www.pciconcursos.com.br/noticias/a';
const HOJE = '2026-12-09';
const concurso = {
  ultimoVisto: HOJE,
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
const comEstado = (c, listas) => ({ abertosTI: [], novosTI: [], talvez: [], fora: [], pendentes: 0, falhas: [], totalLista: 1, ...listas, estado: { concursos: { [c.url]: c } } });
const base = comEstado(concurso, { abertosTI: [concurso], novosTI: [concurso] });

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

test('conferido como "aceita" entra nos abertos com selo de novo, venha de onde vier', () => {
  // '' = pendente ou sem TI: não está em lista nenhuma.
  for (const lista of ['talvez', 'fora', '']) {
    const c = { ...concurso, vagas: [], avisadoEm: null };
    const listas = lista ? { [lista]: [c] } : {};
    const r = aplicarEditais(comEstado(c, listas), { [URL_A]: edital('sim') }, HOJE);
    assert.equal(r.abertosTI.length, 1, lista);
    assert.equal(r.novosTI.length, 1, lista);
    assert.equal(r.abertosTI[0].avisadoEm, HOJE, lista);
    assert.equal(r.talvez.length + r.fora.length, 0, lista);
    const de_novo = aplicarEditais(comEstado(c, listas), { [URL_A]: edital('sim') }, HOJE);
    assert.equal(de_novo.novosTI.length, 0, lista);
    assert.equal(de_novo.abertosTI.length, 1, lista);
  }
});

test('conferido encerrado ou fora da lista de hoje não volta', () => {
  for (const c of [{ ...concurso, inscricaoAte: '01/12/2026' }, { ...concurso, ultimoVisto: '2026-12-01' }]) {
    assert.equal(aplicarEditais(comEstado(c, {}), { [URL_A]: edital('sim') }, HOJE).abertosTI.length, 0);
  }
});

test('datas de pagamento que já saíram erradas uma vez', async () => {
  const editais = JSON.parse(await readFile(new URL('../config/editais.json', import.meta.url), 'utf8'));
  // Só enquanto a entrada existir: limpar concurso encerrado não pode quebrar a suíte.
  for (const [trecho, data] of [['paranagua', '07/01/2027'], ['municipio-de-lages', '14/01/2027']]) {
    for (const [url, e] of Object.entries(editais)) {
      if (url.includes(trecho)) assert.ok(e.inscricao.includes(`pagamento até ${data}`), url);
    }
  }
});
