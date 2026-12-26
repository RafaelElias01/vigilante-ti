import assert from 'node:assert/strict';
import { test } from 'node:test';
import { montarBanco } from '../apostilas/banco/montar.mjs';
import { APOSTILAS } from '../apostilas/catalogo.mjs';
import { montarPaginaBanco, montarSimulado } from '../apostilas/modelo/montagem.mjs';
import { anotar, filaDeRevisao, situacaoDaFila, somarDias, vencida } from '../apostilas/modelo/revisao.mjs';

test('errou volta em 1 dia, depois em 7 e em 30, e então sai da fila', () => {
  let fila = anotar({}, 'a', false, '2026-12-26');
  assert.deepEqual(fila.a, { etapa: 0, dia: '2026-12-27' });
  assert.equal(vencida(fila.a, '2026-12-26'), false);
  assert.equal(anotar(fila, 'a', true, '2026-12-26'), fila, 'acertar antes da hora não avança');
  fila = anotar(fila, 'a', true, '2026-12-27');
  assert.deepEqual(fila.a, { etapa: 1, dia: '2027-01-03' });
  fila = anotar(fila, 'a', true, '2027-01-05');
  assert.deepEqual(fila.a, { etapa: 2, dia: '2027-02-04' });
  fila = anotar(fila, 'a', true, '2027-02-04');
  assert.deepEqual(fila.a, { etapa: 3 });
  assert.equal(vencida(fila.a, '2030-01-01'), false);
  assert.deepEqual(anotar(fila, 'a', false, '2027-03-01').a, { etapa: 0, dia: '2027-03-02' }, 'errou de novo');
  assert.deepEqual(anotar({}, 'b', true, '2026-12-26'), {}, 'acerto de primeira não entra');
  assert.equal(somarDias('2027-02-28', 1), '2027-03-01');
});

test('o quadro conta só as questões da página', () => {
  const fila = { a: { etapa: 0, dia: '2026-12-26' }, b: { etapa: 1, dia: '2027-01-09' }, c: { etapa: 2, dia: '2027-01-02' }, d: { etapa: 3 }, fora: { etapa: 0, dia: '2026-01-01' } };
  assert.deepEqual(situacaoDaFila(fila, ['a', 'b', 'c', 'd', 'e'], '2026-12-26'), { caixas: [1, 1, 1, 1], deHoje: ['a'], proxima: '2027-01-02' });
});

test('com o armazenamento bloqueado a fila vale só na página aberta', () => {
  // No Node não há localStorage utilizável: cai no mesmo caminho do navegador que bloqueia.
  const antes = Object.getOwnPropertyDescriptor(globalThis, 'localStorage');
  Object.defineProperty(globalThis, 'localStorage', { configurable: true, get() { throw new Error('SecurityError'); } });
  try {
    filaDeRevisao.anotar('x', false);
    assert.equal(filaDeRevisao.dados.x.etapa, 0);
    filaDeRevisao.esquecer(['x']);
    assert.deepEqual(filaDeRevisao.dados, {});
  } finally {
    if (antes) Object.defineProperty(globalThis, 'localStorage', antes);
    else delete globalThis.localStorage;
  }
});

test('o simulado e o banco saem com a revisão embutida e sem erro de sintaxe', async () => {
  const banco = await montarBanco('pge-rs', APOSTILAS);
  const paginas = [await montarSimulado('Português', { numero: 1, banco: [] }), await montarPaginaBanco(banco, { banco })];
  for (const html of paginas) {
    assert.doesNotMatch(html, /__(TITULO|ID|SORTEIO|COFRE|BANCO|CIFRADO|PREFIXO|REVISAO)__|__REVISAO_CSS__/);
    assert.match(html, /<section id="revisao"><\/section>/);
    new Function(/<script>([\s\S]*?)<\/script>/.exec(html)[1]);
  }
  assert.match(paginas[0], /const PREFIXO = "01-";/);
});
