// Portão visual: abre a página gerada em Chrome headless em 360/390/480/600/768/1024/1280 px,
// nos temas claro e escuro, e reprova por rolagem horizontal, texto < 16px,
// elemento fora da tela, alvo de toque < 44px (< 768) ou falha de acessibilidade (axe).
// Os dados são de exemplo, com textos longos de propósito. Prints em saida/prints/.

import { copyFile, mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';
import { ARQUIVOS_DA_ARTE, ESTILO, gerarSite, RAIZ_DO_SITE } from '../src/pagina.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PASTA = path.join(RAIZ, 'saida', 'prints');
const longo = 'Superintendência-Interinstitucional-de-Desenvolvimento-Tecnológico-e-Informacional';
const concurso = (uf, i) => ({
  uf,
  orgao: i ? longo : 'Câmara de Exemplo',
  titulo: 'Exemplo de concurso com um título bem comprido para testar a quebra de linha no celular',
  url: `https://www.pciconcursos.com.br/noticias/exemplo-${uf}-${i}`,
  inscricaoAte: '06/01/2027',
  avisadoEm: '2026-12-09',
  vagas: [
    { nome: 'Analista de Tecnologia da Informação (1 vaga e cadastro reserva)', situacao: 'conferir' },
    { nome: 'Tecnólogo em Informática', situacao: 'tecnologo' },
  ],
  detalhes: { salario: [`R$ 10.055,18 em www.${longo.toLowerCase()}.exemplo.br`], cargaHoraria: ['40 horas semanais.'] },
});
const conferido = {
  ...concurso('SC', 0),
  edital: { conferidoEm: '2026-11-09', aviso: { texto: `Aviso de exemplo ${longo}`, ate: '20/12/2026' }, editalUrl: `https://banca.exemplo.br/${longo}.pdf`, banca: longo, inscricao: 'de 1 a 20 de dezembro' },
};
conferido.vagas = conferido.vagas.map((v) => ({ ...v, dados: { remuneracao: 'R$ 5.000,00', requisito: longo } }));
// Encerra em 3 dias: exercita o destaque de prazo curto.
const urgente = { ...concurso('RS', 0), inscricaoAte: '12/12/2026', alerta: { titulo: `Exemplo suspende ${longo}`, url: 'https://www.pciconcursos.com.br/noticias/exemplo' } };
const dados = { abertosTI: [conferido, urgente, concurso('RS', 1), concurso('PR', 0)], talvez: [concurso('SC', 1)], pendentes: 3 };

// Apaga os prints e páginas da rodada anterior, para não olhar tela velha.
await rm(PASTA, { recursive: true, force: true });
await mkdir(PASTA, { recursive: true });
const site = gerarSite(dados, '2026-12-09',
  [1, 2].map((numero) => ({ numero, titulo: longo, simulado: 's.html', paginas: 74, questoes: 123 })),
  [{ id: 'exemplo', nome: `Concurso de exemplo ${longo}`, nota: `Baseado no edital ${longo}.`, apostilas: [1] }],
  [{ id: 'exemplo', arquivo: 'Banco-exemplo.html', questoes: 1627, novas: 138, jaCaiu: 0, provas: { arquivo: 'Provas-exemplo.html', questoes: 171 }, cronograma: { arquivo: 'Cronograma-exemplo.html' }, corta: { arquivo: 'Corta-exemplo.html' } }],
  [{ uf: 'RS', palavrasDoOrgao: ['nenhum órgão'], orgao: longo, cargo: longo, nivel: 'nível superior', vagas: longo, banca: longo, conferidoEm: '2026-12-09', documentos: 'https://orgao.exemplo.br/', rotuloDocumentos: 'Documentos', preparo: 'exemplo' }],
  { conferidoEm: '2026-12-09', apostilas: [{ numero: 1, temas: [longo, longo], videos: [{ titulo: longo, canal: longo, temas: [1], tipo: 'Aula', url: 'https://www.youtube.com/watch?v=tema' }, { titulo: longo, canal: longo, tipo: 'Curso com 96 aulas', url: 'https://www.youtube.com/playlist?list=exemplo' }, { titulo: longo, canal: longo, tipo: 'Aula avulsa', url: 'https://www.youtube.com/watch?v=exemplo' }] }] },
  { apostilas: [{ numero: 1, treinos: { 2: [{ enunciado: longo, alternativas: [longo, longo, longo, longo, longo], correta: 2, comentario: longo }] }, cartoes: [{ tema: 2, titulo: longo, numeros: [['2/3', longo], ['maioria absoluta', longo], [longo, longo]], fluxo: [[longo, longo], ['1º', longo]], casos: [[longo, longo]], blocos: [{ titulo: longo, cor: 'azul', itens: [longo, longo] }, { titulo: longo, cor: 'ambar', itens: [longo] }], pegadinhas: [[longo, longo]] }] }] });
// A 404 usa o caminho do site publicado; aqui ela abre de um arquivo local.
for (const [nome, html] of Object.entries(site)) await writeFile(path.join(PASTA, nome), html.replaceAll(RAIZ_DO_SITE, ''));
// Todas as páginas: a inicial, a de cada concurso (com e sem edital) e a de preparação.
const paginas = Object.keys(site);
await writeFile(path.join(PASTA, 'estilo.css'), ESTILO);
for (const nome of ARQUIVOS_DA_ARTE) await copyFile(new URL(`../src/arte/${nome}`, import.meta.url), path.join(PASTA, nome));

// Contraste medido nos pontos da tela: tira o texto, fotografa e compara a cor de cada texto com
// o pior ponto atrás dele. O axe não faz essa conta quando há imagem ou degradê no fundo.
async function contrasteReal(pagina) {
  const textos = await pagina.evaluate(() => {
    const achados = [];
    const andar = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (andar.nextNode()) {
      const no = andar.currentNode;
      if (!no.textContent.trim() || !no.parentElement.checkVisibility() || no.parentElement.closest('.oculto,.pular,script,style')) continue;
      const estilo = getComputedStyle(no.parentElement);
      const trecho = document.createRange();
      trecho.selectNodeContents(no);
      const grande = parseFloat(estilo.fontSize) >= 24 || (parseFloat(estilo.fontSize) >= 18.66 && estilo.fontWeight >= 700);
      for (const c of trecho.getClientRects()) {
        if (c.width >= 1 && c.top >= 0 && c.bottom <= innerHeight) achados.push({ texto: no.textContent.trim().slice(0, 30), cor: estilo.color, minimo: grande ? 3 : 4.5, x: c.left, y: c.top, l: c.width, a: c.height });
      }
    }
    const folha = new CSSStyleSheet();
    folha.replaceSync('*{color:transparent!important;text-decoration-color:transparent!important;transition:none!important}');
    document.adoptedStyleSheets = [folha];
    return achados;
  });
  const foto = (await pagina.screenshot()).toString('base64');
  return pagina.evaluate(async ({ textos, foto }) => {
    document.adoptedStyleSheets = [];
    const imagem = new Image();
    imagem.src = `data:image/png;base64,${foto}`;
    await imagem.decode();
    const tela = document.createElement('canvas');
    tela.width = imagem.width;
    tela.height = imagem.height;
    const pincel = tela.getContext('2d', { willReadFrequently: true });
    pincel.drawImage(imagem, 0, 0);
    const luz = (cor) => {
      const [r, g, b] = cor.map((v) => (v / 255 <= 0.04045 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };
    const ruins = [];
    let pior = 21;
    for (const t of textos) {
      const doTexto = luz(t.cor.match(/[\d.]+/g).slice(0, 3).map(Number));
      const pontos = pincel.getImageData(Math.ceil(t.x), Math.ceil(t.y), Math.max(1, Math.floor(t.l) - 1), Math.max(1, Math.floor(t.a) - 1)).data;
      let razao = 21;
      for (let i = 0; i < pontos.length; i += 4) {
        const fundo = luz([pontos[i], pontos[i + 1], pontos[i + 2]]);
        razao = Math.min(razao, (Math.max(doTexto, fundo) + 0.05) / (Math.min(doTexto, fundo) + 0.05));
      }
      pior = Math.min(pior, razao);
      if (razao < t.minimo) ruins.push(`${razao.toFixed(2)}:1 em "${t.texto}"`);
    }
    return { ruins, pior, medidos: textos.length };
  }, { textos, foto });
}

const navegador = await chromium.launch();
let piorContraste = 21;
const falhas = [];
try {
  for (const tema of ['light', 'dark']) {
    for (const largura of [360, 390, 480, 600, 768, 1024, 1280]) {
      const contexto = await navegador.newContext({ viewport: { width: largura, height: 800 }, colorScheme: tema });
      const pagina = await contexto.newPage();
      for (const arquivo of paginas) {
      await pagina.goto(pathToFileURL(path.join(PASTA, arquivo)).href);
      const rotulo = `${arquivo} ${largura}px ${tema}`;
      // O print sai com o aviso recolhido (como o aluno vê); a medição, com ele aberto.
      await pagina.screenshot({ path: path.join(PASTA, `${arquivo.replace('.html', '')}-${largura}-${tema}.png`), fullPage: true });
      if (await pagina.locator('details.aviso').count()) await pagina.click('.aviso summary');
      // Tópicos e respostas fechados não são medidos: abre todos.
      await pagina.$$eval('details.tema, details.resposta', (ds) => ds.forEach((d) => { d.open = true; }));
      const problemas = await pagina.evaluate(() => {
        const achados = [];
        const largura = document.documentElement.clientWidth;
        if (document.documentElement.scrollWidth > largura) achados.push('rolagem horizontal');
        if (getComputedStyle(document.querySelector('.cabecalho .faixa')).display !== 'grid') achados.push('CSS não carregou');
        for (const el of document.querySelectorAll('body *:not(.oculto)')) {
          const caixa = el.getBoundingClientRect();
          const nome = `${el.tagName.toLowerCase()}.${el.className}`;
          if (caixa.width && (caixa.right > largura + 0.5 || caixa.left < -0.5)) achados.push(`fora da tela: ${nome}`);
          const temTexto = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
          if (temTexto && parseFloat(getComputedStyle(el).fontSize) < 16) achados.push(`texto < 16px: ${nome}`);
          if (window.innerWidth < 768 && el.matches('nav a, a.nome, summary, .prazos a, .botao, .secundario, .links a, .alternativas label') && (caixa.height < 44 || caixa.width < 44)) {
            achados.push(`toque < 44px: ${nome}`);
          }
        }
        // Palavra partida em botão: o mesmo pedaço sem espaço ocupando duas linhas.
        for (const botao of document.querySelectorAll('.areas a, .botao, .secundario')) {
          const andar = document.createTreeWalker(botao, NodeFilter.SHOW_TEXT);
          for (let no = andar.nextNode(); no; no = andar.nextNode()) {
            if (no.parentElement.closest('.oculto')) continue;
            for (const palavra of no.textContent.matchAll(/[\p{L}\p{N}]+/gu)) {
              const faixa = document.createRange();
              faixa.setStart(no, palavra.index);
              faixa.setEnd(no, palavra.index + palavra[0].length);
              if (faixa.getClientRects().length > 1) achados.push(`palavra partida no botão: ${palavra[0]}`);
            }
          }
        }
        return [...new Set(achados)];
      });
      falhas.push(...problemas.map((p) => `${rotulo}: ${p}`));
      const axe = await new AxeBuilder({ page: pagina }).analyze();
      falhas.push(...axe.violations.map((v) => `${rotulo}: axe ${v.id} (${v.nodes.length}) ${v.help}`));
      }
      // Ação: o atalho de estado leva até a seção.
      await pagina.goto(pathToFileURL(path.join(PASTA, 'index.html')).href);
      const rotulo = `${largura}px ${tema}`;
      // A arte é o fundo da tela inteira, e o arquivo carrega.
      const fundo = await pagina.evaluate(async () => {
        const estilo = getComputedStyle(document.body, '::before');
        const url = estilo.backgroundImage.match(/url\("([^"]+)"\)/)?.[1];
        const carregou = url && await new Promise((ok) => { const i = new Image(); i.onload = () => ok(true); i.onerror = () => ok(false); i.src = url; });
        return { carregou, posicao: estilo.position, largura: parseFloat(estilo.width), altura: parseFloat(estilo.height), telaL: innerWidth, telaA: innerHeight, camada: estilo.zIndex, raiz: getComputedStyle(document.documentElement).backgroundColor };
      });
      if (!fundo.carregou) falhas.push(`${rotulo}: arte de fundo não carregou`);
      if (fundo.posicao !== 'fixed' || fundo.largura < fundo.telaL - 1 || fundo.altura < fundo.telaA - 1) falhas.push(`${rotulo}: arte não cobre a tela inteira`);
      if (fundo.camada !== '-1' || fundo.raiz !== 'rgba(0, 0, 0, 0)') falhas.push(`${rotulo}: arte encobre o texto ou fica escondida`);
      await pagina.screenshot({ path: path.join(PASTA, `tela-${largura}-${tema}.png`) });
      const contraste = await contrasteReal(pagina);
      piorContraste = Math.min(piorContraste, contraste.pior);
      if (!contraste.medidos) falhas.push(`${rotulo}: nenhum texto medido no contraste`);
      falhas.push(...contraste.ruins.map((r) => `${rotulo}: contraste ${r}`));
      await pagina.click('nav a[href="#PR"]');
      if (!pagina.url().endsWith('#PR')) falhas.push(`${rotulo}: atalho PR não funcionou`);
      // O primeiro prazo aparece sem rolar a tela, e é o que encerra antes.
      await pagina.goto(pathToFileURL(path.join(PASTA, 'index.html')).href);
      const primeiro = await pagina.locator('.prazos li').first().evaluate((el) => ({ fim: el.querySelector('.linha-prazo').getBoundingClientRect().bottom, texto: el.textContent }));
      // No Linux (CI) as letras são mais largas que no Windows: aqui a régua guarda 40px de folga.
      const limite = process.platform === 'win32' ? 760 : 800;
      if (primeiro.fim > limite) falhas.push(`${rotulo}: primeiro prazo fora da primeira tela (${Math.round(primeiro.fim)}px)`);
      if (!primeiro.texto.includes('faltam 3 dias')) falhas.push(`${rotulo}: prazo mais curto não é o primeiro`);
      // Teclado: o primeiro Tab mostra o atalho para o conteúdo, e ele funciona.
      const topoDoPular = () => pagina.locator('.pular').evaluate((el) => el.getBoundingClientRect().top);
      if (await topoDoPular() >= 0) falhas.push(`${rotulo}: "Pular para o conteúdo" aparece sem foco`);
      await pagina.keyboard.press('Tab');
      if (await topoDoPular() < 0) falhas.push(`${rotulo}: "Pular para o conteúdo" não aparece no primeiro Tab`);
      await pagina.keyboard.press('Enter');
      if (await pagina.evaluate(() => document.activeElement.id) !== 'conteudo') falhas.push(`${rotulo}: "Pular para o conteúdo" não levou o foco`);
      await contexto.close();
    }
  }
  // Toque de verdade no celular: abre um cartão e o treino, toca nas alternativas e na resposta.
  const celular = await navegador.newContext({ viewport: { width: 360, height: 800 }, hasTouch: true, isMobile: true });
  const tela = await celular.newPage();
  await tela.goto(pathToFileURL(path.join(PASTA, 'cartoes.html')).href);
  const aberto = (seletor) => tela.locator(seletor).first().evaluate((d) => d.open);
  const retorno = () => tela.locator('.alternativas input:checked+span').first().evaluate((el) => getComputedStyle(el, '::after').content);
  await tela.tap('details.cartao-visual>summary');
  if (!await aberto('details.cartao-visual')) falhas.push('toque: o cartão não abriu');
  await tela.tap('details.treino>summary');
  await tela.tap('.alternativas label:not(.certa)');
  if (!(await retorno()).includes('Errado')) falhas.push('toque: alternativa errada sem retorno');
  await tela.tap('.alternativas label.certa');
  if (!(await retorno()).includes('Certo')) falhas.push('toque: alternativa certa sem retorno');
  await tela.tap('.treino .resposta summary');
  if (!await aberto('.treino .resposta')) falhas.push('toque: a resposta não abriu');
  await celular.close();
} finally {
  await navegador.close();
}

if (falhas.length) {
  console.error(falhas.join('\n'));
  process.exitCode = 1;
} else {
  console.log(`Visual OK: 7 larguras x 2 temas, sem falhas. Pior contraste de texto na primeira tela: ${piorContraste.toFixed(2)}:1. Prints em saida/prints/`);
}
