// Portão das apostilas: gera de verdade e confere numeração, sumário e simulado no celular.
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import http from 'node:http';
import os from 'node:os';
import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';
import { APOSTILAS } from '../catalogo.mjs';
import { problemasDeEquilibrio, problemasDeTamanhoPorCapitulo } from '../modelo/equilibrio.mjs';
import { montarChave } from '../chaves.mjs';
import { conferirCapitulo, gerar, nomeDoBanco, paginasDoPdf, publicar } from '../gerar.mjs';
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
    'x; a última troca as duas estruturas', 'y; a última mistura os filhos.', 'A última inverte o classpath.',
  ]) {
    assert.ok(citaPosicao(ruim), ruim);
  }
  for (const bom of [
    'o item essencial', 'a opção é válida', 'a letra inicial', 'a primeira oração', 'escreve-se com a letra e no fim',
    'revisar item a item', 'assinale a alternativa a seguir', 'entre as alternativas abaixo', 'A frase correta é a seguinte.',
    'só faz a última troca.', 'apaga a última linha', 'a última etapa do ciclo', 'acorda a primeira, não a última;',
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
for (const { pasta } of APOSTILAS) test(`o banco real não entrega a resposta pela posição nem pelo tamanho (${pasta})`, async () => {
  const q = JSON.parse(await readFile(new URL(`../${pasta}/questoes.json`, import.meta.url), 'utf8'));
  assert.deepEqual(problemasDeEquilibrio(q), []);
  assert.deepEqual(problemasDeTamanhoPorCapitulo(q), []);
});

test('limite de certa mais longa vale por capítulo, não só na soma da apostila', () => {
  // Em cada capítulo de 9 questões, as `longas` primeiras têm a certa mais comprida; no resto há empate.
  const capitulo = (nome, longas) => Array.from({ length: 9 }, (_, i) => ({
    id: `${nome}-${i}`, capitulo: nome, correta: 1,
    alternativas: ['errada', i < longas ? 'certa comprida' : 'certa1', 'errada', 'errada', 'errada'],
  }));
  assert.deepEqual(problemasDeTamanhoPorCapitulo([...capitulo('a', 3), ...capitulo('b', 0)]), []);
  // 4 de 36 passa na soma, mas o capítulo "b" está viciado.
  const erros = problemasDeTamanhoPorCapitulo([...capitulo('a', 0), ...capitulo('b', 4), ...capitulo('c', 0), ...capitulo('d', 0)]);
  assert.deepEqual(erros, ['b: a certa é a mais longa em 4 de 9 (b-0, b-1, b-2, b-3)']);
});

// A versão da página tem trava de script (CSP): se o hash errar, o botão não faz nada.
test('antes de ativar o painel: só a senha certa abre o PDF e o simulado', { timeout: 120000 }, async () => {
  const senha = 'teste-de-cofre';
  const chaveJson = await criarChave(senha, 1000);
  const chave = await montarChave(chaveJson);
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
  await publicar(feitos.slice(0, 1), { destino: copia, chave: await montarChave(await criarChave('outra-chave', 1000)) });
  assert.notDeepEqual(await readFile(path.join(copia, a.cifrado)), cifrado, 'chave nova e arquivo antigo');
  await rm(copia, { recursive: true, force: true });
  assert.equal(cifrado.subarray(0, 4).toString(), 'VTI1');
  assert.ok(!cifrado.includes('%PDF'));
  assert.deepEqual(Buffer.from(await abrir(cifrado, await abrirPrivada(chaveJson, senha))), original);
  await assert.rejects(abrirPrivada(chaveJson, 'outra-senha'), /senha/);
  const htmlSimulado = await readFile(path.join(pasta, a.simulado), 'utf8');
  assert.ok(!htmlSimulado.includes(feitos[0].banco[0].enunciado.slice(0, 40)), 'questão em claro no simulado publicado');

  // O que o site põe ao lado das páginas enquanto o painel não é ativado.
  await writeFile(path.join(pasta, 'chave.json'), JSON.stringify(chaveJson));
  await writeFile(path.join(pasta, 'acessos.json'), '{"ativado":false}');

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
    await pagina.locator('#entrar').waitFor();
    assert.ok(!(await pagina.locator('#login').isVisible()), 'login antes da ativação');
    assert.ok(!(await pagina.locator('#conteudo').isVisible()));
    await pagina.fill('#senha', 'outra-senha');
    // Olho: mostra o que foi digitado e esconde de novo; enviar esconde.
    const tipo = () => pagina.getAttribute('#senha', 'type');
    await pagina.click('#olho');
    assert.equal(await tipo(), 'text');
    assert.equal(await pagina.getAttribute('#olho', 'aria-pressed'), 'true');
    await pagina.click('#olho');
    assert.equal(await tipo(), 'password');
    await pagina.click('#olho');
    await pagina.click('#entrar button[type=submit]');
    assert.equal(await tipo(), 'password');
    await pagina.waitForFunction(() => /errada/.test(document.getElementById('aviso').textContent));
    await pagina.fill('#senha', senha);
    await pagina.click('#entrar button[type=submit]');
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

    // Banco de questões do concurso: já entrou, não pede a senha; filtros, resposta com comentário e esquema.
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

    // Já entrou: baixar o PDF não pede a senha.
    await pagina.goto(`${base}baixar.html#${a.numero}`);
    await pagina.locator('#conteudo').waitFor();
    assert.equal(await pagina.inputValue('#apostila'), String(a.numero));
    const [baixado] = await Promise.all([pagina.waitForEvent('download'), pagina.click('#baixar button')]);
    assert.equal(baixado.suggestedFilename(), a.nome);
    assert.deepEqual(await readFile(await baixado.path()), original);
    assert.deepEqual((await new AxeBuilder({ page: pagina }).analyze()).violations.map((v) => v.id), []);

    // Outro aparelho, sem senha: não abre nada.
    const outra = await (await navegador.newContext()).newPage();
    await outra.goto(`${base}baixar.html`);
    await outra.fill('#senha', 'chute');
    await outra.click('#olho');
    assert.equal(await outra.getAttribute('#senha', 'type'), 'text');
    assert.deepEqual((await new AxeBuilder({ page: outra }).analyze()).violations.map((v) => v.id), []);
    await outra.click('#entrar button[type=submit]');
    await outra.waitForFunction(() => /errada/.test(document.getElementById('aviso').textContent));
    // Banco sem senha: o olho funciona e a tela de entrada cabe no celular.
    await outra.setViewportSize({ width: 360, height: 800 });
    await outra.goto(`${base}${b.arquivo}`);
    await outra.fill('#senha', 'chute');
    await outra.click('#olho');
    assert.equal(await outra.getAttribute('#senha', 'type'), 'text');
    assert.ok(await outra.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth));
    assert.deepEqual((await new AxeBuilder({ page: outra }).analyze()).violations.map((v) => v.id), []);
    assert.deepEqual(erros, []);
  } finally {
    await navegador.close();
    servidor.close();
    await rm(pasta, { recursive: true, force: true });
  }
});

// Refazer erros: a errada entra na caixa de 1 dia; no dia marcado volta, e acertando avança.
test('refazer erros no simulado e no banco', { timeout: 120000 }, async () => {
  feitos ??= await gerar();
  const simulado = path.resolve(feitos[0].arqSimulado);
  const navegador = await chromium.launch();
  try {
    const abrirPagina = async (arquivo, tema) => {
      const contexto = await navegador.newContext({ viewport: { width: 360, height: 800 }, colorScheme: tema });
      const pagina = await contexto.newPage();
      const erros = [];
      pagina.on('pageerror', (e) => erros.push(e.message));
      await pagina.goto(pathToFileURL(arquivo).href);
      const caixa = async (nome) => Number(await pagina.textContent(`#revisao .${nome} strong`));
      // Faz de conta que o dia marcado chegou.
      const chegouODia = async () => {
        await pagina.evaluate(() => {
          const fila = JSON.parse(localStorage.getItem('vigilante-revisao'));
          for (const item of Object.values(fila)) item.dia = '2000-01-01';
          localStorage.setItem('vigilante-revisao', JSON.stringify(fila));
        });
        await pagina.reload();
      };
      return { contexto, pagina, erros, caixa, chegouODia };
    };

    for (const tema of ['light', 'dark']) {
      const s = await abrirPagina(simulado, tema);
      const responder = async (desvio, quantas) => {
        const certas = await s.pagina.evaluate(() => atual.map((q) => q.correta));
        for (let n = 0; n < quantas; n++) await s.pagina.locator(`input[name=q${n}]`).nth((certas[n] + desvio) % 5).check();
        await s.pagina.click('#corrigir');
      };
      assert.ok(await s.pagina.locator('#revisao button').isDisabled());
      await responder(1, 2);
      assert.equal(await s.caixa('um'), 2);
      await s.chegouODia();
      await s.pagina.click('#revisao button');
      assert.equal(await s.pagina.locator('#prova fieldset').count(), 2);
      await responder(0, 2);
      assert.equal(await s.caixa('um'), 0);
      assert.equal(await s.caixa('sete'), 2);
      const axe = await new AxeBuilder({ page: s.pagina }).analyze();
      assert.deepEqual([...s.erros, ...axe.violations.map((v) => v.id)], [], tema);
      await s.contexto.close();
    }

    const b = await abrirPagina(path.join(path.dirname(simulado), nomeDoBanco('pge-rs')), 'light');
    // As alternativas saem embaralhadas: marca a primeira de cada uma e conta as erradas.
    const cartoes = b.pagina.locator('#lista fieldset');
    for (let n = 0; n < await cartoes.count(); n++) {
      await cartoes.nth(n).locator('input').first().check();
      await cartoes.nth(n).locator('button').click();
    }
    const erradas = await b.pagina.locator('#lista label.errada').count();
    assert.ok(erradas > 0);
    assert.equal(await b.caixa('um'), erradas);
    await b.chegouODia();
    await b.pagina.click('#revisao button');
    assert.equal(await b.pagina.inputValue('#f-situacao'), 'refazer');
    assert.match(await b.pagina.textContent('#resumo'), new RegExp(`^${erradas} questões`));
    assert.equal(await cartoes.first().locator('input:disabled').count(), 0, 'a questão do dia veio travada');
    const axe = await new AxeBuilder({ page: b.pagina }).analyze();
    assert.deepEqual([...b.erros, ...axe.violations.map((v) => v.id)], []);
    await b.contexto.close();
  } finally {
    await navegador.close();
  }
});
