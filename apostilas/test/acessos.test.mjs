// Login e painel de convidados no Chromium de verdade, com chave, senha e nomes inventados:
// ativar, criar, entrar, recarregar, excluir, lista forjada. As telas do painel saem em apostilas/saida/.
// As regras (porteiro, cripto) estão em test/acessos.test.mjs; aqui é toque, tamanho e contraste.
import assert from 'node:assert/strict';
import { mkdir, rm } from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';
import { CODIGO, PAGINAS, SENHA_UNICA, montarSite } from '../../test/apoio/site-de-teste.mjs';

const SAIDA = path.join(path.dirname(path.dirname(fileURLToPath(import.meta.url))), 'saida');
const SENHA = 'senha-inventada-do-dono-1';

test('ativar, criar convidado, entrar uma vez, excluir', { timeout: 180000 }, async () => {
  await mkdir(SAIDA, { recursive: true });
  const site = await montarSite();
  const servidor = http.createServer(async (pedido, resposta) => {
    const nome = path.basename(new URL(pedido.url, 'http://x').pathname);
    const corpo = await site.ler(nome);
    if (corpo === null) return resposta.writeHead(404).end();
    resposta.writeHead(200, { 'content-type': nome.endsWith('.html') ? 'text/html; charset=utf-8' : nome.endsWith('.json') ? 'application/json' : 'application/octet-stream' });
    return resposta.end(corpo);
  });
  await new Promise((pronto) => servidor.listen(0, '127.0.0.1', pronto));
  const base = `http://127.0.0.1:${servidor.address().port}/`;
  const navegador = await chromium.launch();
  const erros = [];
  const aparelho = async (colorScheme = 'light') => {
    const contexto = await navegador.newContext({ viewport: { width: 360, height: 800 }, hasTouch: true, isMobile: true, colorScheme });
    await contexto.route('https://api.github.com/**', async (rota) => {
      const cors = { 'access-control-allow-origin': '*', 'access-control-allow-headers': '*, authorization', 'access-control-allow-methods': '*' };
      const pedido = rota.request();
      if (pedido.method() === 'OPTIONS') return rota.fulfill({ status: 204, headers: cors });
      const r = await site.github(new URL(pedido.url()), { method: pedido.method(), headers: pedido.headers(), body: pedido.postData() });
      return rota.fulfill({ status: r.status, headers: { ...cors, 'content-type': 'application/json' }, body: await r.text() });
    });
    const abrir = async (nome) => {
      const pagina = await contexto.newPage();
      pagina.setDefaultTimeout(20000);
      pagina.on('pageerror', (e) => erros.push(`${nome}: ${e.message}`));
      await pagina.goto(base + nome);
      return pagina;
    };
    return { contexto, abrir };
  };
  const conferirTela = async (pagina, rotulo) => {
    await pagina.screenshot({ path: path.join(SAIDA, `painel-${rotulo}.png`), fullPage: true });
    assert.ok(await pagina.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth), `${rotulo}: rolagem para o lado`);
    assert.deepEqual((await new AxeBuilder({ page: pagina }).analyze()).violations.map((v) => `${v.id}: ${v.nodes[0].target}`), [], rotulo);
    const baixos = await pagina.$$eval('main button, main .botao, main input:not([type=checkbox]), main summary', (es) => es.filter((e) => e.checkVisibility() && e.getBoundingClientRect().height < 44).map((e) => e.id || e.textContent));
    assert.deepEqual(baixos, [], `${rotulo}: toque menor que 44px`);
  };
  const abreTudo = async (a) => {
    for (const [nome, id] of Object.entries(PAGINAS)) {
      const p = await a.abrir(nome);
      await p.locator('#conteudo').waitFor();
      assert.ok(await p.locator(`#${id}`).isVisible(), nome);
      assert.ok(!(await p.locator('#entrar').isVisible()), nome);
      await p.close();
    }
  };
  const pronto = (p) => p.locator('#andamento.pronto').waitFor();
  try {
    // Senha única: uma vez só, e continua depois de recarregar e em outra página.
    const dono = await aparelho();
    let p = await dono.abrir('Simulado-x.html');
    await p.fill('#senha', SENHA_UNICA);
    await p.tap('#entrar button[type=submit]');
    await p.locator('#conteudo').waitFor();
    await p.reload();
    await p.locator('#conteudo').waitFor();
    await p.close();
    await abreTudo(dono);

    // Ativação.
    p = await dono.abrir('painel.html');
    await p.fill('#senha-hoje', SENHA_UNICA);
    await conferirTela(p, 'passo1');
    await p.tap('#passo1 button[type=submit]');
    await p.locator('#passo2').waitFor();
    await p.fill('#novo-login', 'chefia');
    await p.fill('#nova-senha', SENHA);
    await p.check('#anotei');
    await conferirTela(p, 'passo2');
    await p.tap('#passo2 button[type=submit]');
    await p.locator('#codigo-github').waitFor();
    await p.fill('#codigo', CODIGO);
    await conferirTela(p, 'passo3');
    await p.tap('#salvar-codigo');
    await p.locator('#segredo').waitFor();
    await pronto(p);
    await conferirTela(p, 'codigo-de-recuperacao');
    await p.tap('#guardei');

    // Convidado.
    await p.fill('#nome', 'Zoraide');
    await p.tap('#criar button');
    await p.locator('#segredo').waitFor();
    await p.locator('#andamento.pronto', { hasText: 'Zoraide pode entrar' }).waitFor();
    await conferirTela(p, 'convite');
    const convite = await p.textContent('#segredo');
    const senha = /Senha: (.*)/.exec(convite)[1];
    await abreTudo(dono);

    const convidado = await aparelho('dark');
    let z = await convidado.abrir('baixar.html');
    await z.fill('#login', 'Zoraide');
    await z.fill('#senha', senha);
    await conferirTela(z, 'entrada-do-convidado');
    await z.tap('#entrar button[type=submit]');
    await z.locator('#conteudo').waitFor();
    await z.close();
    await abreTudo(convidado);
    // A chave guardada não dá para copiar.
    z = await convidado.abrir('Corta-x.html');
    await z.locator('#conteudo').waitFor();
    await z.screenshot({ path: path.join(SAIDA, 'painel-corta-aberto.png') });
    assert.equal(await z.evaluate(() => new Promise((ok) => {
      const abre = indexedDB.open('vigilante-acesso', 1);
      abre.onsuccess = () => { const g = abre.result.transaction('dados').objectStore('dados').get('sessao'); g.onsuccess = () => ok(g.result.chave.extractable); };
    })), false);

    // Painel no tema escuro, em outro aparelho, com a lista cheia.
    const escuro = await aparelho('dark');
    const e = await escuro.abrir('painel.html');
    await e.fill('#login', 'chefia');
    await e.fill('#senha', SENHA);
    await e.tap('#entrar button[type=submit]');
    await e.locator('#painel').waitFor();
    await e.tap('#minha-conta summary');
    await conferirTela(e, 'painel-escuro');

    // Excluir: o aparelho do convidado sai sozinho; o do dono segue.
    await p.tap('#guardei');
    await p.getByRole('button', { name: 'Excluir' }).tap();
    await conferirTela(p, 'confirmar-exclusao');
    await p.getByRole('button', { name: 'Sim, excluir' }).tap();
    await p.locator('#andamento.pronto', { hasText: 'encerrado' }).waitFor();
    const antiga = site.acessos;
    await z.reload();
    await z.locator('#entrar').waitFor();
    await z.screenshot({ path: path.join(SAIDA, 'painel-corta-entrada.png') });
    assert.match(await z.textContent('#aviso'), /encerrado/);
    await abreTudo(dono);

    // Lista mexida no ar: recusa, sem apagar o acesso de quem está certo.
    site.acessos = { ...antiga, versao: antiga.versao + 1 };
    const f = await dono.abrir('Banco-x.html');
    await f.locator('#espera.erro').waitFor();
    site.acessos = antiga;
    await f.tap('#tentar');
    await f.locator('#conteudo').waitFor();

    // Dentro de outra página o painel não abre.
    const m = await dono.contexto.newPage();
    await m.route(`${base}moldura`, (rota) => rota.fulfill({ contentType: 'text/html', body: '<iframe src="painel.html"></iframe>' }));
    await m.goto(`${base}moldura`);
    await m.frameLocator('iframe').locator('#espera', { hasText: 'não dentro de outra' }).waitFor();
    assert.ok(!(await m.frameLocator('iframe').locator('#painel').isVisible()));
    assert.deepEqual(erros, []);
  } finally {
    await navegador.close();
    servidor.close();
    await rm(site.pasta, { recursive: true, force: true });
  }
});
