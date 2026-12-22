import { ESTADOS } from '../src/pagina.mjs';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { gerarSite } from '../src/pagina.mjs';
import { gerarRelatorio } from '../src/relatorio.mjs';
import { dataIso, ESTADO_VAZIO, rodar } from '../src/vigia.mjs';

const fixture = (nome) => readFile(new URL(`./fixtures/${nome}`, import.meta.url), 'utf8');
const config = JSON.parse(await readFile(new URL('../config/vigia.json', import.meta.url), 'utf8'));
const LISTA = 'https://www.pciconcursos.com.br/concursos/sul/';
const N = 'https://www.pciconcursos.com.br/noticias/';
const PARANAGUA = `${N}camara-de-paranagua-pr-abre-concurso-publico-com-20-vagas-efetivas`;
const SEM_TI = '<article><div itemprop="articleBody"><ul><li>Motorista (1 vaga)</li></ul></div></article>';
const real = { [LISTA]: await fixture('pci-sul-trecho.html'), [PARANAGUA]: await fixture('pci-noticia-trecho.html') };

// Item de lista sintético, no mesmo formato do site.
const item = (slug, cargos, ate = '10/01/2027', uf = 'SC') =>
  `<div class="na" data-url="${N}${slug}"><div class="ca"><a href="#" title="Prefeitura ${slug}">Prefeitura ${slug}</a></div><div class="cc">${uf}</div><div class="cd">2 vagas<br><span>${cargos}<br><span>Superior</span></span></div><div class="ce"><span>${ate}</span></div><div class="clear"></div></div>`;
const noticia = (corpo) => `<article><div itemprop="articleBody">${corpo}</div></article>`;

function buscador(paginas, pedidos = []) {
  return async (url) => {
    pedidos.push(url);
    if (url in paginas) return paginas[url];
    if (url.startsWith(N)) return SEM_TI;
    throw new Error(`url inesperada ${url}`);
  };
}
const roda = (paginas, extra = {}) =>
  rodar({ config, estado: ESTADO_VAZIO, buscar: buscador(paginas), hoje: '2026-12-09', ...extra });

test('trecho real: Paranaguá tem 1 vaga que serve (analista) e 1 fora (técnico)', async () => {
  const pedidos = [];
  const pausas = [];
  const r1 = await roda(real, { buscar: buscador(real, pedidos), dormir: async (ms) => pausas.push(ms) });
  assert.equal(r1.totalLista, 6);
  assert.equal(r1.novosTI.length, 1);
  assert.deepEqual(r1.novosTI[0].vagas.map((v) => [v.nome.split(' (')[0], v.situacao]), [
    ['Técnico em Informática', 'fora'],
    ['Analista de Tecnologia da Informação', 'conferir'],
  ]);
  assert.match(r1.novosTI[0].detalhes.cargaHoraria.join(' '), /40 horas semanais/);
  assert.match(r1.novosTI[0].detalhes.salario.join(' '), /R\$ 10\.055,18/);
  assert.equal(pausas.length, pedidos.length - 1, 'pausa antes de todo pedido menos o primeiro');
  assert.ok(pausas.every((ms) => ms === config.pausaEntrePedidosMs));

  const pedidos2 = [];
  const r2 = await roda(real, { estado: r1.estado, buscar: buscador(real, pedidos2), hoje: '2026-12-10' });
  assert.equal(r2.novosTI.length, 0);
  assert.equal(r2.abertosTI.length, 1);
  assert.deepEqual(pedidos2, [LISTA]);
});

test('resumo que já diz os cargos sem TI não abre a notícia', async () => {
  const pedidos = [];
  const paginas = { [LISTA]: item('a', 'Motorista, Servente') };
  const r = await roda(paginas, { buscar: buscador(paginas, pedidos) });
  assert.deepEqual(pedidos, [LISTA]);
  assert.equal(r.pendentes, 0);
});

test('só professor de informática: fica em "fora" e não é avisado', async () => {
  const r = await roda({ [LISTA]: item('b', 'Professor de Informática'), [`${N}b`]: noticia('<p>Vaga.</p>') });
  assert.equal(r.novosTI.length, 0);
  assert.equal(r.fora.length, 1);
});

test('cargo de TI só no texto, com <li> de outra coisa, não é perdido', async () => {
  const r = await roda({
    [LISTA]: item('c', 'Vários Cargos'),
    [`${N}c`]: noticia('<p>Há vaga para Analista de Sistemas.</p><ul><li>Documento de identidade</li></ul>'),
  });
  assert.equal(r.talvez.length, 1);
});

test('inscrição já encerrada não aparece como nova', async () => {
  const r = await roda({ [LISTA]: item('d', 'Analista de Sistemas', '01/12/2026'), [`${N}d`]: SEM_TI });
  assert.equal(r.novosTI.length, 0);
  assert.equal(r.abertosTI.length, 0);
});

test('encerrada há mais de 30 dias nem é aberta; sumida há mais de 14 dias é esquecida', async () => {
  const pedidos = [];
  const paginas = { [LISTA]: item('e', 'Vários Cargos', '01/10/2026') };
  const velho = { url: 'u', uf: 'SC', situacao: 'ti', inscricaoAte: '', vagas: [], ultimoVisto: '2026-11-01' };
  const r = await roda(paginas, { estado: { versao: 1, concursos: { u: velho } }, buscar: buscador(paginas, pedidos) });
  assert.deepEqual(pedidos, [LISTA]);
  assert.deepEqual(Object.keys(r.estado.concursos), []);
});

test('limite por rodada, falha de notícia e lista vazia', async () => {
  const r = await roda(real, { config: { ...config, maxNoticiasPorRodada: 2 } });
  assert.ok(r.pendentes > 0);
  const quebrado = async (url) => {
    if (url === PARANAGUA) throw new Error('HTTP 503');
    return buscador(real)(url);
  };
  const r2 = await roda(real, { buscar: quebrado });
  assert.equal(r2.falhas.length, 1);
  assert.equal(r2.estado.concursos[PARANAGUA].situacao, 'pendente');
  await assert.rejects(roda({}, { buscar: async () => '<html>mudou</html>' }), /lista vazia/);
});

test('UF fora da lista é ignorada e o estado recebido não é alterado', async () => {
  const estado = { versao: 1, concursos: {} };
  const r = await roda(real, { estado, config: { ...config, ufs: ['RS'] } });
  assert.ok(Object.values(r.estado.concursos).every((c) => c.uf === 'RS'));
  assert.deepEqual(estado, { versao: 1, concursos: {} });
});

test('dataIso valida a data', () => {
  assert.equal(dataIso('06/01/2027'), '2027-01-06');
  assert.equal(dataIso('31/02/2027'), '');
});

test('relatório e página mostram só vaga que serve; página escapa HTML', async () => {
  const r = await roda(real);
  const md = gerarRelatorio(r, '2026-12-09');
  assert.match(md, /Vaga: Analista de Tecnologia da Informação/);
  assert.doesNotMatch(md, /Vaga: Técnico em Informática/);
  r.abertosTI[0].orgao = '<img src=x onerror=alert(1)>';
  r.abertosTI[0].url = 'javascript:alert(1)';
  const html = Object.values(gerarSite(r, '2026-12-09')).join('\n');
  assert.doesNotMatch(html, /<img(?! class="banner" src="banner\.webp")|href="javascript/);
  assert.match(html, /Carga horária/);
  assert.match(html, /name="viewport"/);
});

test('resumo com vários cargos: o de TI não some por causa do professor', async () => {
  const r = await roda({ [LISTA]: item('f', 'Professor, Analista de Sistemas'), [`${N}f`]: noticia('<p>Vagas.</p>') });
  assert.deepEqual(r.abertosTI[0].vagas.map((v) => v.nome), ['Analista de Sistemas']);
});

test('matéria de prova em <li> não vira vaga', async () => {
  const r = await roda({
    [LISTA]: item('g', 'Vários Cargos'),
    [`${N}g`]: noticia('<ul><li>Noções de Informática</li><li>Informática básica</li></ul>'),
  });
  assert.equal(r.abertosTI.length, 0);
});

test('resumo no plural ("Analistas") abre a notícia', async () => {
  const pedidos = [];
  const paginas = { [LISTA]: item('h', 'Analistas, Médicos'), [`${N}h`]: SEM_TI };
  await roda(paginas, { buscar: buscador(paginas, pedidos) });
  assert.equal(pedidos.length, 2);
});

test('menção só no texto a professor não entra no "talvez"', async () => {
  const r = await roda({
    [LISTA]: item('i', 'Vários Cargos'),
    [`${N}i`]: noticia('<p>Há vaga para Professor de Computação.</p>'),
  });
  assert.equal(r.talvez.length, 0);
});

test('site lento: tempo esgotado com poucas falhas também para com erro', async () => {
  const lista = [...'jklmnopqrs'].map((s) => item(s, 'Vários Cargos')).join('');
  let agora = 0;
  const buscar = async (url) => {
    if (url === LISTA) return lista;
    agora += 80_000;
    throw Object.assign(new Error('timeout'), { passageira });
  };
  const opcoes = () => ({ buscar, relogio: () => agora, config: { ...config, tempoMaxRodadaMs: 200_000 } });
  let passageira = true;
  await assert.rejects(roda({}, opcoes()), /3 de 3 notícias falharam/);
  passageira = false; // página quebrada: não derruba a rodada
  assert.equal((await roda({}, opcoes())).falhas.length, 3);
});

test('maioria das notícias falhando para a rodada com erro', async () => {
  const lista = [...'jklmnopqrs'].map((s) => item(s, 'Vários Cargos')).join('');
  const buscar = async (url) => {
    if (url === LISTA) return lista;
    throw new Error('HTTP 503');
  };
  await assert.rejects(roda({}, { buscar }), /10 de 10 notícias falharam/);
  const poucas = await roda({}, { buscar: async (url) => (url === LISTA ? item('t', 'Vários Cargos') : buscar(url)) });
  assert.equal(poucas.falhas.length, 1);
});

test('limite de tempo deixa o resto pendente', async () => {
  let t = 0;
  const r = await roda(real, { config: { ...config, tempoMaxRodadaMs: 25 }, relogio: () => (t += 10) });
  assert.ok(r.pendentes > 0);
});

test('mudou a regra: relê a notícia sem avisar de novo', async () => {
  const r1 = await roda(real, { regra: 'a' });
  const pedidos = [];
  const r2 = await roda(real, { regra: 'b', estado: r1.estado, buscar: buscador(real, pedidos) });
  assert.ok(pedidos.length > 1);
  assert.equal(r2.novosTI.length, 0);
  assert.equal(r2.abertosTI.length, 1);
});

test('releitura que falha mantém a vaga publicada', async () => {
  const r1 = await roda(real, { regra: 'a' });
  const quebrado = async (url) => {
    if (url === PARANAGUA) throw new Error('HTTP 503');
    return buscador(real)(url);
  };
  const r2 = await roda(real, { regra: 'b', estado: r1.estado, buscar: quebrado });
  assert.equal(r2.abertosTI.length, 1);
  assert.equal(r2.estado.concursos[PARANAGUA].regra, 'a', 'tenta de novo na próxima');
});

test('lista com escolaridade só "Médio" não deixa passar a vaga', async () => {
  const lista = item('u', 'Programador').replace('Superior', 'Médio');
  const r = await roda({ [LISTA]: lista, [`${N}u`]: noticia('<p>Vaga.</p>') });
  assert.equal(r.abertosTI.length, 0);
  assert.equal(r.fora.length, 1);
});

test('"Professor e Analista de Sistemas" no título não esconde o analista', async () => {
  const lista = item('v', 'Vários Cargos').replace('title="Prefeitura v"', 'title="Vagas para Professores e Analista de Sistemas"');
  const r = await roda({ [LISTA]: lista, [`${N}v`]: noticia('<p>Vagas.</p>') });
  assert.deepEqual(r.abertosTI[0].vagas.map((x) => x.nome), ['Analista de Sistemas']);
});

test('lista com período usa a data final, e a data do edital vale mais que a da lista', async () => {
  const periodo = { [LISTA]: item('e', 'Analista de Sistemas', '01/12/2026 a<br>15/01/2027') };
  const a = await roda(periodo);
  assert.equal(a.abertosTI[0].inscricaoAte, '15/01/2027');
  const paginas = { [LISTA]: item('f', 'Analista de Sistemas', '01/12/2026') };
  const b = await roda(paginas, { prazos: { [`${N}f`]: '15/01/2027' } });
  assert.equal(b.abertosTI[0]?.inscricaoAte, '15/01/2027');
  // Prorrogação publicada na lista vence a data antiga do edital.
  const prorrogado = { [LISTA]: item('g', 'Analista de Sistemas', '30/12/2026') };
  const c = await roda(prorrogado, { prazos: { [`${N}g`]: '14/12/2026' } });
  assert.equal(c.abertosTI[0]?.inscricaoAte, '30/12/2026');
});

test('o PCI muda os cargos: relê a notícia já lida', async () => {
  const antes = await roda({ [LISTA]: item('a', 'Motorista') });
  assert.equal(antes.estado.concursos[`${N}a`].situacao, 'sem-ti');
  const depois = await roda(
    { [LISTA]: item('a', 'Analista de Sistemas'), [`${N}a`]: noticia('<ul><li>Analista de Sistemas</li></ul>') },
    { estado: antes.estado },
  );
  assert.equal(depois.novosTI.length, 1);
});

test('UF sumida da lista para a rodada com erro', async () => {
  await assert.rejects(roda({ [LISTA]: item('a', 'Motorista', '10/01/2027', '') }), /UF não reconhecida/);
});

test('UF irreconhecível (não vazia) também para a rodada', async () => {
  const lista = item('a', 'Motorista') + item('b', 'Motorista', '10/01/2027', 'Santa Catarina') + item('c', 'Motorista', '10/01/2027', 'XX');
  await assert.rejects(roda({ [LISTA]: lista }), /UF não reconhecida/);
});

test('endereço repetido na lista é pedido uma vez só', async () => {
  const pedidos = [];
  const lista = item('a', 'Analista de Sistemas') + item('a', 'Analista de Sistemas', '20/01/2027') + item('a', 'Analista de Sistemas', '30/01/2027', '');
  const paginas = { [LISTA]: lista, [`${N}a`]: noticia('<ul><li>Analista de Sistemas</li></ul>') };
  const r = await roda(paginas, { buscar: buscador(paginas, pedidos) });
  assert.deepEqual(pedidos, [LISTA, `${N}a`]);
  assert.equal(r.abertosTI.length, 1);
  assert.equal(r.abertosTI[0].inscricaoAte, '20/01/2027');
});

test('toda UF vigiada tem seção na página', () => {
  assert.deepEqual(Object.keys(ESTADOS).sort(), [...config.ufs].sort());
});
