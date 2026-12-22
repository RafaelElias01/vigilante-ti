// Portão das apostilas: gera de verdade e confere numeração, sumário e simulado no celular.
import { cp, mkdtemp, readFile, rm } from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';
import { conferirCapitulo, gerar, paginasDoPdf, publicar } from '../gerar.mjs';
import { abrir, abrirPrivada, criarChave } from '../modelo/cofre.mjs';
import { citaPosicao, sortear, validarBanco } from '../modelo/sorteio.mjs';

const banco = Array.from({ length: 24 }, (_, i) => ({
  id: `P${i}`, capitulo: `c${i % 3}`, enunciado: 'E', comentario: 'C', correta: 1,
  alternativas: ['a1', 'certa', 'a3', 'a4', 'a5'],
}));

test('sorteio divide pelos capítulos, não repete e mantém a resposta certa', () => {
  const s = sortear(banco, 10);
  assert.equal(s.length, 10);
  assert.equal(new Set(s.map((q) => q.id)).size, 10);
  for (const c of ['c0', 'c1', 'c2']) assert.ok(s.filter((q) => q.capitulo === c).length >= 3);
  assert.ok(s.every((q) => q.alternativas[q.correta] === 'certa'));
  assert.equal(sortear(banco, 9999).length, 24);
});

test('banco recusa citação de posição e id repetido', () => {
  for (const ruim of [
    'a alternativa C está errada', 'Letra (b)', 'todas as anteriores', 'a primeira opção', 'a última alternativa',
    'A ÚLTIMA alternativa', 'as opções B e C', 'a alternativa correta é a C.', 'as alternativas anteriores',
    'nenhuma das alternativas acima',
  ]) {
    assert.ok(citaPosicao(ruim), ruim);
  }
  for (const bom of [
    'o item essencial', 'a opção é válida', 'a letra inicial', 'a primeira oração', 'escreve-se com a letra e no fim',
    'revisar item a item', 'assinale a alternativa a seguir', 'entre as alternativas abaixo', 'A frase correta é a seguinte.',
  ]) {
    assert.ok(!citaPosicao(bom), bom);
  }
  assert.equal(validarBanco([banco[0], banco[0]]).length, 1);
});

test('capítulo com tabela larga ou dica em texto corrido é recusado', () => {
  const ruim = `<h2>X</h2><table><tr><td>1</td><td>2</td><td>3</td><td>4</td></tr></table><div class="atencao"><p>${'a '.repeat(100)}</p></div>`;
  assert.equal(conferirCapitulo('x', ruim).length, 2);
  const texto = 'a '.repeat(100);
  for (const caixa of [`<div class="atencao">${texto}</div>`, `<div class="resumo" id="r"><p class="x">${texto}</p></div>`, `<div class="atencao"><div></div><p>${texto}</p></div>`]) {
    assert.equal(conferirCapitulo('x', `<h2>X</h2>${caixa}`).length, 1, caixa.slice(0, 30));
  }
});

let feitos;

test('PDF numerado em todas as páginas e simulado que funciona no celular', { timeout: 180000 }, async () => {
  feitos = await gerar();
  const [feito] = feitos;
  const paginas = paginasDoPdf(feito.arqPdf);
  paginas.forEach((texto, i) => assert.match(texto, new RegExp(`pág\\. ${i + 1} de ${paginas.length}`), `página ${i + 1} sem número`));
  feito.paginas.forEach((pagina, i) => {
    assert.match(paginas[1], new RegExp(`^\\s*${i + 1}\\. .*\\s${pagina}\\s*$`, 'm'), `sumário sem a página do capítulo ${i + 1}`);
  });

  const navegador = await chromium.launch();
  try {
    for (const largura of [360, 390, 480, 600, 768, 1024]) {
      for (const tema of ['light', 'dark']) {
        const contexto = await navegador.newContext({ viewport: { width: largura, height: 800 }, colorScheme: tema });
        const pagina = await contexto.newPage();
        const erros = [];
        pagina.on('pageerror', (e) => erros.push(e.message));
        await pagina.goto(pathToFileURL(path.resolve(feito.arqSimulado)).href);
        await pagina.locator('input[type=radio]').first().check();
        await pagina.click('#corrigir');
        assert.match(await pagina.textContent('#placar'), /Você acertou \d+ de 30/);
        const problemas = await pagina.evaluate(() => {
          const achados = [];
          if (document.documentElement.scrollWidth > document.documentElement.clientWidth) achados.push('rolagem horizontal');
          for (const e of document.querySelectorAll('main *')) {
            const caixa = e.getBoundingClientRect();
            if (caixa.width && (caixa.right > document.documentElement.clientWidth + 0.5 || caixa.left < -0.5)) achados.push(`cortado ${e.tagName}`);
            const temTexto = [...e.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
            if (temTexto && parseFloat(getComputedStyle(e).fontSize) < 16) achados.push(`texto pequeno ${e.tagName}`);
          }
          for (const e of document.querySelectorAll('button, select, #prova label')) {
            if (e.getClientRects().length && e.getBoundingClientRect().height < 44) achados.push(`toque pequeno ${e.tagName}`);
          }
          return [...new Set(achados)];
        });
        const axe = await new AxeBuilder({ page: pagina }).analyze();
        assert.deepEqual([...problemas, ...erros, ...axe.violations.map((v) => v.id)], [], `${largura}px ${tema}`);
        if (largura === 390 || largura === 1024) await pagina.screenshot({ path: path.join(path.dirname(feito.arqSimulado), `simulado-${largura}-${tema}.png`) });
        await contexto.close();
      }
    }
    // O que sai na impressora também é numerado.
    const impressao = await navegador.newPage();
    await impressao.goto(pathToFileURL(path.resolve(feito.arqSimulado)).href);
    const arq = path.join(path.dirname(feito.arqSimulado), 'simulado-impresso.pdf');
    await impressao.pdf({ path: arq, preferCSSPageSize: true });
    const impressas = paginasDoPdf(arq);
    impressas.forEach((texto, i) => assert.match(texto, new RegExp(`pág\\. ${i + 1} de ${impressas.length}`), `simulado, página ${i + 1}`));
  } finally {
    await navegador.close();
  }
});

// Já aconteceu: a certa em sequência fixa (A, C, E, B, D) e quase sempre a mais longa.
for (const pasta of ['01-portugues', '02-raciocinio-logico', '03-direito-administrativo', '04-informatica-basica', '05-seguranca-da-informacao', '06-banco-de-dados', '07-redes-de-computadores', '08-engenharia-software', '09-sistemas-operacionais', '10-algoritmos-programacao', '11-governanca-de-ti', '12-ingles-tecnico', '13-legislacao-porto-alegre', '14-ruby-rails-web', '15-nps-radius-xcp-ng', '16-ldap-web-telnet-cvs', '17-xp-orm']) test(`o banco real não entrega a resposta pela posição nem pelo tamanho (${pasta})`, async () => {
  const q = JSON.parse(await readFile(new URL(`../${pasta}/questoes.json`, import.meta.url), 'utf8'));
  for (let passo = 1; passo <= 10; passo++) {
    const iguais = q.slice(passo).filter((x, i) => x.correta === q[i].correta).length;
    assert.ok(iguais / (q.length - passo) < 0.5, `gabarito se repete a cada ${passo} questões`);
  }
  const giro = q.slice(1).map((x, i) => (x.correta - q[i].correta + 5) % 5);
  assert.ok(Math.max(...[0, 1, 2, 3, 4].map((d) => giro.filter((g) => g === d).length)) / giro.length < 0.4, 'gabarito em sequência');
  const longas = q.filter((x) => x.alternativas.every((a, i) => i === x.correta || a.length < x.alternativas[x.correta].length));
  assert.ok(longas.length / q.length < 0.45, `a certa é a mais longa em ${longas.length} de ${q.length}`);
});

// A versão da página tem trava de script (CSP): se o hash errar, o botão não faz nada.
test('cofre: só a senha certa abre o PDF e o simulado', { timeout: 120000 }, async () => {
  const senha = 'teste-de-cofre';
  const chave = await criarChave(senha, 1000);
  feitos ??= await gerar();
  const pasta = await mkdtemp(path.join(os.tmpdir(), 'publicado-'));
  await publicar(feitos.slice(0, 1), { destino: pasta, chave });
  const [a] = JSON.parse(await readFile(path.join(pasta, 'lista.json'), 'utf8'));
  const original = await readFile(feitos[0].arqPdf);
  const cifrado = await readFile(path.join(pasta, a.cifrado));
  // Sem mudança, publicar de novo não regrava; chave diferente regrava.
  await publicar(feitos.slice(0, 1), { destino: pasta, chave });
  assert.deepEqual(await readFile(path.join(pasta, a.cifrado)), cifrado, 'cifrou de novo sem precisar');
  const copia = await mkdtemp(path.join(os.tmpdir(), 'publicado-'));
  await cp(pasta, copia, { recursive: true });
  await publicar(feitos.slice(0, 1), { destino: copia, chave: await criarChave('outra-chave', 1000) });
  assert.notDeepEqual(await readFile(path.join(copia, a.cifrado)), cifrado, 'chave nova e arquivo antigo');
  await rm(copia, { recursive: true, force: true });
  assert.equal(cifrado.subarray(0, 4).toString(), 'VTI1');
  assert.ok(!cifrado.includes('%PDF'));
  assert.deepEqual(Buffer.from(await abrir(cifrado, await abrirPrivada(chave, senha))), original);
  await assert.rejects(abrirPrivada(chave, 'outra-senha'), /senha/);
  const htmlSimulado = await readFile(path.join(pasta, a.simulado), 'utf8');
  assert.ok(!htmlSimulado.includes(feitos[0].banco[0].enunciado.slice(0, 40)), 'questão em claro no simulado publicado');

  const servidor = http.createServer(async (pedido, resposta) => {
    try {
      const corpo = await readFile(path.join(pasta, path.basename(decodeURIComponent(new URL(pedido.url, 'http://x').pathname))));
      resposta.writeHead(200, { 'content-type': pedido.url.endsWith('.html') ? 'text/html; charset=utf-8' : 'application/octet-stream' });
      resposta.end(corpo);
    } catch {
      resposta.writeHead(404).end();
    }
  });
  await new Promise((pronto) => servidor.listen(0, '127.0.0.1', pronto));
  const base = `http://127.0.0.1:${servidor.address().port}/`;
  const navegador = await chromium.launch();
  try {
    const contexto = await navegador.newContext({ viewport: { width: 360, height: 800 }, acceptDownloads: true });
    const pagina = await contexto.newPage();
    const erros = [];
    pagina.on('pageerror', (e) => erros.push(e.message));
    pagina.on('console', (m) => m.type() === 'error' && erros.push(m.text()));
    await pagina.goto(`${base}${a.simulado}`);
    assert.ok(await pagina.locator('#entrar').isVisible());
    assert.ok(!(await pagina.locator('#conteudo').isVisible()));
    await pagina.fill('#senha', 'outra-senha');
    await pagina.click('#entrar button');
    await pagina.waitForFunction(() => /errada/.test(document.getElementById('aviso').textContent));
    await pagina.fill('#senha', senha);
    await pagina.click('#entrar button');
    await pagina.locator('#conteudo').waitFor();
    await pagina.click('#corrigir');
    assert.match(await pagina.textContent('#placar'), /Você acertou 0 de 30/);
    await pagina.locator('#prova input').first().check();
    await pagina.evaluate(() => window.dispatchEvent(new Event('beforeprint')));
    assert.equal(await pagina.locator('#prova input:checked').count(), 0, 'impressão saiu preenchida');
    await pagina.evaluate(() => window.dispatchEvent(new Event('afterprint')));
    assert.equal(await pagina.locator('#prova input:checked').count(), 1);
    await pagina.selectOption('#qtd', '10');
    assert.equal(await pagina.locator('#prova fieldset').count(), 10, 'mudar a quantidade não refez a prova');
    assert.ok(await pagina.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
    assert.ok((await pagina.locator('.volta a').boundingBox()).height >= 44);
    assert.deepEqual((await new AxeBuilder({ page: pagina }).analyze()).violations.map((v) => v.id), []);

    // Banco de questões do concurso: mesma senha da aba, filtros, resposta com comentário e esquema.
    const [b] = JSON.parse(await readFile(path.join(pasta, 'banco.json'), 'utf8'));
    await pagina.goto(`${base}${b.arquivo}`);
    await pagina.locator('#conteudo').waitFor();
    assert.equal(await pagina.locator('#lista fieldset').count(), 10);
    assert.match(await pagina.textContent('#resumo'), new RegExp(`^${b.questoes} questões`));
    await pagina.selectOption('#f-fonte', 'banco');
    assert.match(await pagina.textContent('#resumo'), new RegExp(`^${b.novas} questões`));
    const primeira = pagina.locator('#lista fieldset').first();
    assert.ok(await primeira.locator('button').isDisabled(), 'responder sem marcar alternativa');
    await primeira.locator('input').first().check();
    await primeira.locator('button').click();
    await primeira.locator('.comentario').waitFor();
    assert.ok(await primeira.locator('input').first().isDisabled(), 'vale só a primeira resposta');
    const esquema = primeira.locator('img.esquema');
    await esquema.waitFor();
    assert.ok(await esquema.evaluate((img) => img.complete && img.naturalWidth > 0), 'esquema não carregou');
    assert.match(await pagina.textContent('#resumo'), /respondeu 1/);
    await pagina.selectOption('#f-situacao', 'nao');
    assert.match(await pagina.textContent('#resumo'), new RegExp(`^${b.novas - 1} questões`));
    await pagina.selectOption('#f-situacao', '');
    await pagina.selectOption('#f-fonte', '');
    await pagina.selectOption('#f-dificuldade', 'dificil');
    await pagina.click('#proxima');
    assert.match(await pagina.textContent('#pagina'), /^Página 2 de/);
    assert.ok(await pagina.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
    assert.deepEqual((await new AxeBuilder({ page: pagina }).analyze()).violations.map((v) => v.id), []);
    assert.deepEqual(erros, []);

    // Mesma aba: a senha já digitada vale para baixar o PDF.
    await pagina.goto(`${base}baixar.html#${a.numero}`);
    assert.equal(await pagina.inputValue('#senha'), senha);
    const [baixado] = await Promise.all([pagina.waitForEvent('download'), pagina.click('#entrar button')]);
    assert.equal(baixado.suggestedFilename(), a.nome);
    assert.deepEqual(await readFile(await baixado.path()), original);
    assert.deepEqual((await new AxeBuilder({ page: pagina }).analyze()).violations.map((v) => v.id), []);

    // Aba nova, sem senha: não abre nada.
    const outra = await (await navegador.newContext()).newPage();
    await outra.goto(`${base}baixar.html`);
    await outra.fill('#senha', 'chute');
    await outra.click('#entrar button');
    await outra.waitForFunction(() => /errada/.test(document.getElementById('aviso').textContent));
    assert.deepEqual(erros, []);
  } finally {
    await navegador.close();
    servidor.close();
    await rm(pasta, { recursive: true, force: true });
  }
});
