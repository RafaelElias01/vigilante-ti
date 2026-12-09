import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { gerarRelatorio } from '../src/relatorio.mjs';
import { dataIso, ESTADO_VAZIO, rodar } from '../src/vigia.mjs';

const fixture = (nome) => readFile(new URL(`./fixtures/${nome}`, import.meta.url), 'utf8');
const config = JSON.parse(await readFile(new URL('../config/vigia.json', import.meta.url), 'utf8'));
const LISTA = 'https://www.pciconcursos.com.br/concursos/sul/';
const PARANAGUA = 'https://www.pciconcursos.com.br/noticias/camara-de-paranagua-pr-abre-concurso-publico-com-20-vagas-efetivas';

// Notícia falsa (sem TI) para os outros concursos do trecho.
const SEM_TI = '<article><div itemprop="articleBody"><ul><li>Motorista (1 vaga)</li><li>Contador</li></ul></div></article>';

function buscadorFalso(paginas, pedidos = []) {
  return async (url) => {
    pedidos.push(url);
    if (url in paginas) return paginas[url];
    if (url.startsWith('https://www.pciconcursos.com.br/noticias/')) return SEM_TI;
    throw new Error(`url inesperada ${url}`);
  };
}

test('rodada: acha TI em Paranaguá abrindo a notícia, e avisa uma vez só', async () => {
  const paginas = { [LISTA]: await fixture('pci-sul-trecho.html'), [PARANAGUA]: await fixture('pci-noticia-trecho.html') };
  const pedidos = [];
  const pausas = [];
  const r1 = await rodar({
    config,
    estado: ESTADO_VAZIO,
    buscar: buscadorFalso(paginas, pedidos),
    dormir: async (ms) => pausas.push(ms),
    hoje: '2026-12-09',
  });
  assert.equal(r1.totalLista, 6);
  assert.equal(r1.falhas.length, 0);
  assert.equal(r1.novosTI.length, 1);
  assert.equal(r1.novosTI[0].url, PARANAGUA);
  // Conferido no trecho real da notícia: são dois cargos de TI.
  assert.deepEqual(r1.novosTI[0].cargosTI, [
    'Técnico em Informática (1 vaga e cadastro reserva)',
    'Analista de Tecnologia da Informação (1 vaga e cadastro reserva)',
  ]);
  assert.equal(r1.abertosTI.length, 1);
  assert.equal(pedidos.length, 7, '1 lista + 6 notícias');
  assert.equal(pausas.length, 5, 'pausa entre as notícias, não antes da primeira');
  assert.ok(pausas.every((ms) => ms === config.pausaEntrePedidosMs));

  // Segunda rodada com o estado salvo: não abre notícia de novo nem repete aviso.
  const pedidos2 = [];
  const r2 = await rodar({ config, estado: r1.estado, buscar: buscadorFalso(paginas, pedidos2), hoje: '2026-12-10' });
  assert.equal(r2.novosTI.length, 0);
  assert.equal(r2.abertosTI.length, 1);
  assert.deepEqual(pedidos2, [LISTA]);
});

test('rodada: respeita o limite de notícias e deixa o resto pendente', async () => {
  const paginas = { [LISTA]: await fixture('pci-sul-trecho.html') };
  const pedidos = [];
  const r = await rodar({
    config: { ...config, maxNoticiasPorRodada: 2 },
    estado: ESTADO_VAZIO,
    buscar: buscadorFalso(paginas, pedidos),
    hoje: '2026-12-09',
  });
  assert.equal(pedidos.length, 3);
  assert.equal(r.pendentes, 4);
});

test('rodada: UF fora de RS/SC/PR é ignorada', async () => {
  const paginas = { [LISTA]: await fixture('pci-sul-trecho.html') };
  const r = await rodar({ config: { ...config, ufs: ['RS'] }, estado: ESTADO_VAZIO, buscar: buscadorFalso(paginas), hoje: '2026-12-09' });
  assert.ok(Object.values(r.estado.concursos).every((c) => c.uf === 'RS'));
  assert.equal(Object.keys(r.estado.concursos).length, 2);
});

test('rodada: TI já no resumo da lista não precisa abrir a notícia (exemplo sintético)', async () => {
  const html = '<div class="na" data-url="https://www.pciconcursos.com.br/noticias/x"><div class="ca"><a href="#" title="Prefeitura X - SC">Prefeitura X</a></div><div class="cc">SC</div><div class="cd">2 vagas<br><span>Analista de Sistemas</span></div><div class="ce"><span>10/01/2027</span></div>';
  const pedidos = [];
  const r = await rodar({ config, estado: ESTADO_VAZIO, buscar: buscadorFalso({ [LISTA]: html }, pedidos), hoje: '2026-12-09' });
  assert.equal(r.novosTI.length, 1);
  assert.deepEqual(pedidos, [LISTA]);
});

test('rodada: falha numa notícia vira pendente e é contada; lista vazia é erro', async () => {
  const paginas = { [LISTA]: await fixture('pci-sul-trecho.html') };
  const quebrado = async (url) => {
    if (url === PARANAGUA) throw new Error('HTTP 503');
    return buscadorFalso(paginas)(url);
  };
  const r = await rodar({ config, estado: ESTADO_VAZIO, buscar: quebrado, hoje: '2026-12-09' });
  assert.equal(r.falhas.length, 1);
  assert.equal(r.estado.concursos[PARANAGUA].situacao, 'pendente');
  assert.equal(r.pendentes, 1);

  await assert.rejects(
    rodar({ config, estado: ESTADO_VAZIO, buscar: async () => '<html>mudou</html>', hoje: '2026-12-09' }),
    /lista vazia/,
  );
});

test('rodada: esquece concurso com inscrição encerrada há mais de 30 dias', async () => {
  const velho = { url: 'u', uf: 'RS', situacao: 'sem-ti', inscricaoAte: '01/10/2026', cargosTI: [] };
  const paginas = { [LISTA]: await fixture('pci-sul-trecho.html') };
  const r = await rodar({ config, estado: { versao: 1, concursos: { u: velho } }, buscar: buscadorFalso(paginas), hoje: '2026-12-09' });
  assert.equal(r.estado.concursos.u, undefined);
});

test('rodada: não altera o estado recebido', async () => {
  const estado = { versao: 1, concursos: {} };
  const paginas = { [LISTA]: await fixture('pci-sul-trecho.html') };
  await rodar({ config, estado, buscar: buscadorFalso(paginas), hoje: '2026-12-09' });
  assert.deepEqual(estado, { versao: 1, concursos: {} });
});

test('dataIso valida a data', () => {
  assert.equal(dataIso('06/01/2027'), '2027-01-06');
  assert.equal(dataIso('31/02/2027'), '');
  assert.equal(dataIso(''), '');
});

test('relatório lista novos e a situação da rodada', () => {
  const c = { uf: 'PR', orgao: 'Câmara de Paranaguá', titulo: 'T', url: PARANAGUA, inscricaoAte: '06/01/2027', cargosTI: ['Técnico em Informática'] };
  const md = gerarRelatorio({ novosTI: [c], abertosTI: [c], pendentes: 2, falhas: [{ url: 'x', erro: 'HTTP 503' }], totalLista: 6 }, '2026-12-09');
  assert.match(md, /## Novos desde a última rodada \(1\)/);
  assert.match(md, /\*\*PR · Câmara de Paranaguá\*\*: inscrição até 06\/01\/2027/);
  assert.match(md, /Cargos de TI: Técnico em Informática/);
  assert.match(md, /Ainda sem abrir.*: 2/);
  assert.match(md, /x: HTTP 503/);
});
