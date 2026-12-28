// Cada dia do cronograma diz no alto quantas coisas tem, o tempo e as matérias (pedido do dono, 27/12/2026).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';
import { APOSTILAS } from '../catalogo.mjs';
import { montarCronograma } from '../cronograma.mjs';
import { montarPaginaCronograma } from '../modelo/montagem.mjs';

test('cada dia mostra a contagem de coisas, sem rolagem de lado', async () => {
  const dados = await montarCronograma('pge-rs', APOSTILAS);
  const html = await montarPaginaCronograma(dados, { plano: dados });
  const saida = fileURLToPath(new URL('../saida/', import.meta.url));
  await mkdir(saida, { recursive: true });
  const navegador = await chromium.launch();
  try {
    for (const width of [360, 390, 480, 600, 768, 1024, 1280]) {
      const pagina = await navegador.newPage({ viewport: { width, height: 900 } });
      const erros = [];
      pagina.on('pageerror', (e) => erros.push(e.message));
      await pagina.setContent(html);
      const medida = await pagina.evaluate(() => ({
        // Nos dias da semana o tempo esperado vem do bloco de mesmo nome (sábado: 25 min cada).
        dias: [...document.querySelectorAll('#semana .dia')].map((d) => ({
          itens: d.querySelectorAll('li').length,
          minutos: [...d.querySelectorAll('li')].reduce((n, li) => { const b = PLANO.blocos.find((x) => li.textContent.endsWith(`: ${nomeDe(x)}`)); return n + (b ? minutosDe(b) : 25); }, 0),
          resumo: d.querySelector('.resumo-dia strong')?.textContent ?? '',
        })),
        // No dia de hoje, o total é a soma dos tempos escritos nos cartões.
        hoje: {
          itens: document.querySelectorAll('#hoje .bloco-estudo').length,
          minutos: [...document.querySelectorAll('#hoje .etapas strong')].reduce((n, e) => n + Number(/(\d+) min/.exec(e.textContent)[1]), 0),
          resumo: document.querySelector('#hoje .resumo-dia strong')?.textContent ?? '',
        },
        largura: document.documentElement.scrollWidth,
      }));
      assert.deepEqual(erros, []);
      assert.ok(medida.dias.length > 0, `${width}px: semana vazia`);
      for (const { itens, minutos, resumo } of [medida.hoje, ...medida.dias]) {
        assert.ok(resumo.includes(`${itens} ${itens === 1 ? 'coisa' : 'coisas'} · ${minutos} min`), `${width}px: "${resumo}" para ${itens}`);
      }
      assert.ok(medida.largura <= width, `${width}px tem rolagem de lado`);
      if (width === 390 || width === 1280) await pagina.screenshot({ path: `${saida}cronograma-${width}.png` });
      await pagina.close();
    }
  } finally {
    await navegador.close();
  }
});
