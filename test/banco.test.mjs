import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { BANCOS, arquivosDoBanco, conferirNova, montarBanco } from '../apostilas/banco/montar.mjs';
import { conferirEsquema } from '../apostilas/banco/esquema.mjs';
import { origemDe } from '../apostilas/modelo/origem.mjs';
import { gerarSite } from '../src/pagina.mjs';

const ler = async (caminho) => readFile(new URL(caminho, import.meta.url), 'utf8');
const lista = JSON.parse(await ler('../apostilas/publicado/lista.json'));
const concursos = JSON.parse(await ler('../config/concursos.json'));
const vazio = { abertosTI: [], talvez: [], pendentes: 0 };

test('o banco da PGE-RS monta: toda questão classificada, item do edital e esquema conferidos', async () => {
  const banco = await montarBanco('pge-rs', lista);
  assert.ok(banco.questoes.length > 1500);
  const itens = new Set(banco.itens.map((i) => i.id));
  for (const q of banco.questoes) {
    assert.ok(itens.has(q.item), `${q.id}: ${q.item}`);
    assert.ok(['facil', 'media', 'dificil'].includes(q.dificuldade), q.id);
    assert.ok(['inedita', 'ja-caiu'].includes(q.origem), q.id);
    if (!q.apostila) assert.deepEqual(conferirEsquema(q.esquema), [], q.id);
  }
  // Toda matéria do edital tem questão, e cada item tem pelo menos uma.
  const doEdital = JSON.parse(await ler('../apostilas/banco/pge-rs/itens.json')).filter((i) => i.id !== 'FORA');
  for (const i of doEdital) assert.ok(banco.questoes.some((q) => q.item === i.id), `item sem questão: ${i.id}`);
  // As novas não entregam a resposta pela posição nem pelo tamanho.
  const novas = banco.questoes.filter((q) => !q.apostila);
  for (let p = 0; p < 5; p++) assert.ok(novas.filter((q) => q.correta === p).length / novas.length <= 0.3, `posição ${p}`);
  const longas = novas.filter((q) => q.alternativas.every((a, i) => i === q.correta || a.length < q.alternativas[q.correta].length));
  assert.ok(longas.length / novas.length <= 0.3, `a certa é a mais longa em ${longas.length} de ${novas.length}`);
});

test('"já caiu" exige fonte conferida e o esquema não pode rodar nada', () => {
  const itens = new Map([['E5.4', {}]]);
  const svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 100" role="img"><title>Teste ok</title><rect x="0" y="0" width="400" height="100" fill="#fff"/></svg>';
  const base = { id: 'T1', item: 'E5.4', dificuldade: 'facil', origem: 'inedita', comentario: 'Certa: x.', esquema: svg };
  assert.deepEqual(conferirNova(base, itens), []);
  assert.match(conferirNova({ ...base, origem: 'ja-caiu' }, itens).join(), /sem fonte/);
  assert.deepEqual(conferirNova({ ...base, origem: 'ja-caiu', fonte: { banca: 'Fundatec', ano: 2021, prova: 'PGE-RS Analista' } }, itens), []);
  for (const ruim of ['<script>alert(1)</script>', '<image href="x"/>', '<rect onload="x"/>', '<a href="x">y</a>', '<rect style="x"/>']) {
    assert.notDeepEqual(conferirEsquema(svg.replace('</svg>', `${ruim}</svg>`)), [], ruim);
  }
});

test('o banco publicado está cifrado, em dia e só roda o próprio script', async () => {
  const bancos = JSON.parse(await ler('../apostilas/publicado/banco.json'));
  assert.deepEqual(bancos.map((b) => b.id), BANCOS.map((b) => b.id));
  for (const b of bancos) {
    const classificacao = JSON.parse(await ler(`../apostilas/banco/${b.id}/classificacao.json`));
    assert.equal(b.origem, await origemDe(arquivosDoBanco(b.id, classificacao)), 'rode: node apostilas/gerar.mjs --publicar');
    const html = (await ler(`../apostilas/publicado/${b.arquivo}`)).replace(/\r\n/g, '\n');
    const script = /<script>([\s\S]*?)<\/script>/.exec(html)[1];
    assert.ok(html.includes(`script-src 'sha256-${createHash('sha256').update(script).digest('base64')}'`));
    assert.doesNotMatch(html, /"enunciado"|"comentario"/, 'questão em claro no banco publicado');
  }
});

test('a página do concurso leva ao banco de questões', async () => {
  const bancos = [{ id: 'pge-rs', arquivo: 'Banco-pge-rs.html', questoes: 1627, novas: 138, jaCaiu: 0 }];
  const site = gerarSite(vazio, '2026-12-16', lista, concursos, bancos);
  assert.ok(site['index.html'].includes('href="apostilas/Banco-pge-rs.html"'));
  assert.ok(site['preparo-pge-rs.html'].includes('href="apostilas/Banco-pge-rs.html"'));
  assert.match(site['preparo-pge-rs.html'], /1\.627 questões comentadas/);
  assert.ok(!gerarSite(vazio, '2026-12-16', lista, concursos)['index.html'].includes('Banco-'));
});
