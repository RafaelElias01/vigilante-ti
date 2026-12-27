// A barra de atalhos das páginas com senha: nenhum nome pode quebrar no meio (27/12/2026: "Cronogram / a").
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { montarPainel } from '../modelo/montagem.mjs';

test('cada atalho do topo cabe em uma linha, sem rolagem de lado', async () => {
  const { publica } = JSON.parse(await readFile(new URL('../chave.json', import.meta.url), 'utf8'));
  const html = await montarPainel(publica);
  const navegador = await chromium.launch();
  try {
    for (const width of [360, 390, 480, 600, 768, 1024, 1280]) {
      const pagina = await navegador.newPage({ viewport: { width, height: 800 } });
      await pagina.setContent(html);
      const { quebrados, total, largura } = await pagina.evaluate(() => {
        const links = [...document.querySelectorAll('.areas a')];
        const linhas = (a) => { const r = document.createRange(); r.selectNodeContents(a); return r.getClientRects().length; };
        return { quebrados: links.filter((a) => linhas(a) > 1).map((a) => a.textContent), total: links.length, largura: document.documentElement.scrollWidth };
      });
      assert.equal(total, 6, `${width}px`);
      assert.deepEqual(quebrados, [], `${width}px`);
      assert.ok(largura <= width, `${width}px tem rolagem de lado`);
      await pagina.close();
    }
  } finally {
    await navegador.close();
  }
});
