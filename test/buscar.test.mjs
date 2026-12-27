import assert from 'node:assert/strict';
import { test } from 'node:test';
import { buscarComRetentativa } from '../src/buscar.mjs';
import { chaveDaColeta, podeReaproveitar } from '../src/cli.mjs';

const resposta = (status, cabecalhos = {}) => ({ ok: status < 300, status, text: async () => 'corpo', headers: { get: (n) => cabecalhos[n] ?? null } });

function cenario(...respostas) {
  const esperas = [];
  let pedidos = 0;
  const pedir = async () => {
    const r = respostas[Math.min(pedidos++, respostas.length - 1)];
    if (r instanceof Error) throw r;
    return r;
  };
  return { esperas, pedidos: () => pedidos, opcoes: { pedir, dormir: async (ms) => esperas.push(ms) } };
}

test('falha passageira (rede, 503) é tentada de novo', async () => {
  const c = cenario(new Error('timeout'), resposta(503), resposta(200));
  assert.equal(await buscarComRetentativa('u', c.opcoes), 'corpo');
  assert.equal(c.pedidos(), 3);
  assert.deepEqual(c.esperas, [5000, 15000]);
});

test('desiste depois de 2 novas tentativas', async () => {
  const c = cenario(resposta(500));
  await assert.rejects(buscarComRetentativa('u', c.opcoes), (e) => /HTTP 500/.test(e.message) && e.passageira);
  assert.equal(c.pedidos(), 3);
});

test('404 não insiste; Retry-After é respeitado e, se for longo, desiste', async () => {
  const nao = cenario(resposta(404));
  await assert.rejects(buscarComRetentativa('u', nao.opcoes), /HTTP 404/);
  assert.equal(nao.pedidos(), 1);
  const curto = cenario(resposta(429, { 'retry-after': '30' }), resposta(200));
  await buscarComRetentativa('u', curto.opcoes);
  assert.deepEqual(curto.esperas, [30000]);
  const longo = cenario(resposta(429, { 'retry-after': '3600' }));
  await assert.rejects(buscarComRetentativa('u', longo.opcoes), /HTTP 429/);
  assert.equal(longo.pedidos(), 1);
});

test('Retry-After em data HTTP também é respeitado', async () => {
  const longe = cenario(resposta(429, { 'retry-after': new Date(Date.now() + 3_600_000).toUTCString() }));
  await assert.rejects(buscarComRetentativa('u', longe.opcoes), /HTTP 429/);
  assert.equal(longe.pedidos(), 1);
});

test('só reaproveita coleta de hoje feita com a mesma chave', () => {
  const salvo = { chave: 'c', hoje: '2026-12-22', lido: { abertosTI: [] } };
  assert.ok(podeReaproveitar(salvo, 'c', '2026-12-22'));
  assert.ok(!podeReaproveitar(salvo, 'outra', '2026-12-22'));
  assert.ok(!podeReaproveitar(salvo, 'c', '2026-12-23'));
  // Mudança de convidado de madrugada aceita a de ontem, nunca a de anteontem nem a de outra regra.
  assert.ok(podeReaproveitar(salvo, 'c', '2026-12-23', true));
  assert.ok(!podeReaproveitar(salvo, 'c', '2026-12-24', true));
  assert.ok(!podeReaproveitar(salvo, 'outra', '2026-12-23', true));
  assert.ok(!podeReaproveitar(null, 'c', '2026-12-22'));
});

test('edital, UF ou fonte nova mudam a chave da coleta', () => {
  const config = { ufs: ['RS'], fontes: [{ id: 'a' }] };
  const base = chaveDaColeta('r', config, {});
  assert.equal(chaveDaColeta('r', config, {}), base);
  assert.notEqual(chaveDaColeta('r', config, { u: { inscricaoAte: '01/01/2027' } }), base);
  assert.notEqual(chaveDaColeta('r', { ...config, ufs: ['RS', 'SC'] }, {}), base);
  assert.notEqual(chaveDaColeta('r', { ...config, fontes: [] }, {}), base);
});
