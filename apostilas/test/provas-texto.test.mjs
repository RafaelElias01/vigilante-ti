// "Ver o texto" nas provas reais, com toque de verdade: o painel abre já na parte pedida.
// Texto inventado; o das provas só existe cifrado.
import assert from 'node:assert/strict';
import { mkdtemp, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';
import { montarPaginaProvas } from '../provas.mjs';

const textoBase = Array.from({ length: 60 }, (_, i) => `${String(i + 1).padStart(2, '0')}  linha inventada número ${i + 1} do texto de exemplo`).join('\n').replace('inventada número 45 ', '⟦inventada⟧ número 45 ');
const q = (numero, enunciado) => ({ id: `x${numero}`, numero, item: 'A', fonte: { banca: 'Banca', ano: 2000, prova: 'Teste' }, textoBase, enunciado, alternativas: ['a', 'b', 'c', 'd', 'e'], correta: 0, comentario: 'c' });
const dados = { id: 'teste', titulo: 'Teste', nota: '', itens: [{ id: 'A', materia: 'M' }], questoes: [q(1, 'A ⟦palavra⟧ da linha 45 significa'), q(2, 'De acordo com o texto, é certo que')], figuras: {} };

test('ver o texto abre na linha pedida, sem perder a questão', { timeout: 120000 }, async () => {
  const arquivo = path.join(await mkdtemp(path.join(os.tmpdir(), 'provas-texto-')), 'p.html');
  await writeFile(arquivo, await montarPaginaProvas(dados, { banco: dados }));
  const navegador = await chromium.launch();
  try {
    for (const colorScheme of ['light', 'dark']) {
      const contexto = await navegador.newContext({ viewport: { width: 360, height: 800 }, hasTouch: true, isMobile: true, colorScheme });
      const pagina = await contexto.newPage();
      const erros = [];
      pagina.on('pageerror', (e) => erros.push(e.message));
      await pagina.goto(pathToFileURL(arquivo).href);
      // O destaque da prova aparece em negrito, sem as marcas.
      assert.equal(await pagina.locator('.enunciado strong').first().textContent(), 'palavra');
      assert.ok(!/[⟦⟧]/.test(await pagina.locator('body').innerText()));
      const botoes = pagina.locator('.ver-texto');
      const painel = pagina.locator('.texto-prova');
      await botoes.first().tap();
      assert.ok(await painel.isVisible());
      assert.equal(await painel.locator('.citada').count(), 1);
      assert.match(await painel.locator('.citada').textContent(), /número 45/);
      // O destaque do texto de apoio também vira caixinha, sem as marcas.
      assert.equal(await painel.locator('strong.destaque').textContent(), 'inventada');
      assert.ok(!/[⟦⟧]/.test(await painel.innerText()));
      // A linha pedida está à vista dentro do painel.
      const visivel = await painel.locator('.citada').evaluate((el) => {
        const caixa = el.getBoundingClientRect();
        const corpo = el.closest('.corpo').getBoundingClientRect();
        return caixa.top >= corpo.top && caixa.bottom <= corpo.bottom;
      });
      assert.ok(visivel, 'a linha pedida ficou fora da vista');
      const axe = await new AxeBuilder({ page: pagina }).analyze();
      assert.deepEqual(axe.violations.map((v) => v.id), [], colorScheme);
      await painel.locator('header button').tap();
      assert.ok(!(await painel.isVisible()));
      // Sem parte pedida: o texto inteiro, do começo, sem marca.
      await botoes.nth(1).tap();
      assert.equal(await painel.locator('.verso').count(), 60);
      assert.equal(await painel.locator('.citada').count(), 0);
      assert.equal(await painel.locator('.corpo').evaluate((el) => el.scrollTop), 0);
      await botoes.nth(1).tap();
      assert.ok(!(await painel.isVisible()));
      assert.deepEqual(erros, []);
      await contexto.close();
    }
  } finally {
    await navegador.close();
  }
});
