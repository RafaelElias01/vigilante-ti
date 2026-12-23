// Portão visual: abre a página gerada em Chrome headless em 360/390/480/600/768/1024/1280 px,
// nos temas claro e escuro, e reprova por rolagem horizontal, texto < 16px,
// elemento fora da tela, alvo de toque < 44px (< 768) ou falha de acessibilidade (axe).
// Os dados são de exemplo, com textos longos de propósito. Prints em saida/prints/.

import { copyFile, mkdir, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import AxeBuilder from '@axe-core/playwright';
import { chromium } from 'playwright';
import { ARQUIVOS_DA_ARTE, ESTILO, gerarSite } from '../src/pagina.mjs';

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
  edital: { conferidoEm: '2026-12-09', editalUrl: `https://banca.exemplo.br/${longo}.pdf`, banca: longo, inscricao: 'de 1 a 20 de dezembro' },
};
conferido.vagas = conferido.vagas.map((v) => ({ ...v, dados: { remuneracao: 'R$ 5.000,00', requisito: longo } }));
// Encerra em 3 dias: exercita o destaque de prazo curto.
const urgente = { ...concurso('RS', 0), inscricaoAte: '12/12/2026' };
const dados = { abertosTI: [conferido, urgente, concurso('RS', 1), concurso('PR', 0)], talvez: [concurso('SC', 1)], pendentes: 3 };

// Apaga os prints e páginas da rodada anterior, para não olhar tela velha.
await rm(PASTA, { recursive: true, force: true });
await mkdir(PASTA, { recursive: true });
const site = gerarSite(dados, '2026-12-09',
  [1, 2].map((numero) => ({ numero, titulo: longo, simulado: 's.html', paginas: 74, questoes: 123 })),
  [{ id: 'exemplo', nome: `Concurso de exemplo ${longo}`, nota: `Baseado no edital ${longo}.`, apostilas: [1] }],
  [{ id: 'exemplo', arquivo: 'Banco-exemplo.html', questoes: 1627, novas: 138, jaCaiu: 0 }],
  [{ uf: 'RS', palavrasDoOrgao: ['nenhum órgão'], orgao: longo, cargo: longo, nivel: 'nível superior', vagas: longo, banca: longo, conferidoEm: '2026-12-09', documentos: 'https://orgao.exemplo.br/', rotuloDocumentos: 'Documentos', preparo: 'exemplo' }]);
for (const [nome, html] of Object.entries(site)) await writeFile(path.join(PASTA, nome), html);
// Todas as páginas: a inicial, a de cada concurso (com e sem edital) e a de preparação.
const paginas = Object.keys(site);
await writeFile(path.join(PASTA, 'estilo.css'), ESTILO);
for (const nome of ARQUIVOS_DA_ARTE) await copyFile(new URL(`../src/arte/${nome}`, import.meta.url), path.join(PASTA, nome));

const navegador = await chromium.launch();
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
          if (window.innerWidth < 768 && el.matches('nav a, a.nome, summary, .prazos a, .botao, .secundario, .links a') && (caixa.height < 44 || caixa.width < 44)) {
            achados.push(`toque < 44px: ${nome}`);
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
} finally {
  await navegador.close();
}

if (falhas.length) {
  console.error(falhas.join('\n'));
  process.exitCode = 1;
} else {
  console.log('Visual OK: 7 larguras x 2 temas, sem falhas. Prints em saida/prints/');
}
