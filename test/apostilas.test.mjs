import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { origem } from '../apostilas/modelo/origem.mjs';
import { gerarPagina } from '../src/pagina.mjs';

const ler = (nome) => readFile(new URL(`../apostilas/publicado/${nome}`, import.meta.url));
const lista = JSON.parse(await ler('lista.json'));
const vazio = { abertosTI: [], talvez: [], pendentes: 0 };

test('o que está publicado corresponde ao conteúdo atual', async () => {
  assert.ok(lista.length >= 1);
  for (const a of lista) {
    assert.equal(a.origem, await origem(a.pasta), `rode: node apostilas/gerar.mjs --publicar (${a.titulo})`);
    assert.equal((await ler(a.pdf)).subarray(0, 4).toString(), '%PDF');
  }
});

test('a página leva às apostilas e o simulado só roda o próprio script', async () => {
  const pagina = gerarPagina(vazio, '2026-12-12', lista);
  for (const a of lista) {
    assert.ok(pagina.includes(`href="apostilas/${a.pdf}"`));
    assert.ok(pagina.includes(`href="apostilas/${a.simulado}"`));
    const html = (await ler(a.simulado)).toString().replace(/\r\n/g, '\n');
    const script = /<script>([\s\S]*?)<\/script>/.exec(html)[1];
    assert.ok(html.includes(`script-src 'sha256-${createHash('sha256').update(script).digest('base64')}'`), a.simulado);
  }
  assert.doesNotMatch(gerarPagina(vazio, '2026-12-12'), /Apostilas/);
});
