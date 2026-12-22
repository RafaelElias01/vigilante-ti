// Gera a apostila numerada em PDF e o simulado de clicar. Uso: node apostilas/gerar.mjs
// Saída em apostilas/saida/. Precisa do Chromium do Playwright e do pdftotext.
// Com --publicar grava em apostilas/publicado/ (o que vai para a página) só a versão cifrada:
// PDF e simulado abrem no navegador com a senha (ver modelo/cofre.mjs e chave.json).
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { access, mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { cifrar, paraB64 } from './modelo/cofre.mjs';
import { BANCOS, arquivosDoBanco, montarBanco } from './banco/montar.mjs';
import { origem, origemDe } from './modelo/origem.mjs';
import { validarBanco } from './modelo/sorteio.mjs';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));
export const APOSTILAS = [
  { numero: 1, pasta: '01-portugues', titulo: 'Língua Portuguesa' },
  { numero: 2, pasta: '02-raciocinio-logico', titulo: 'Raciocínio Lógico' },
  { numero: 3, pasta: '03-direito-administrativo', titulo: 'Direito Constitucional, Administrativo e Legislação do RS' },
  { numero: 4, pasta: '04-informatica-basica', titulo: 'Informática Básica' },
  { numero: 5, pasta: '05-seguranca-da-informacao', titulo: 'Segurança da Informação' },
  { numero: 6, pasta: '06-banco-de-dados', titulo: 'Banco de Dados' },
  { numero: 7, pasta: '07-redes-de-computadores', titulo: 'Redes de Computadores' },
  { numero: 8, pasta: '08-engenharia-software', titulo: 'Engenharia de Software' },
  { numero: 9, pasta: '09-sistemas-operacionais', titulo: 'Sistemas Operacionais' },
  { numero: 10, pasta: '10-algoritmos-programacao', titulo: 'Algoritmos e Programação' },
  { numero: 11, pasta: '11-governanca-de-ti', titulo: 'Governança de TI' },
  { numero: 12, pasta: '12-ingles-tecnico', titulo: 'Inglês Técnico' },
  { numero: 13, pasta: '13-legislacao-porto-alegre', titulo: 'Legislação Municipal de Porto Alegre e Ética' },
  { numero: 14, pasta: '14-ruby-rails-web', titulo: 'Ruby, Rails, VueJS, ReactJS e XML-RPC' },
  { numero: 15, pasta: '15-nps-radius-xcp-ng', titulo: 'NPS, RADIUS e XCP-ng' },
  { numero: 16, pasta: '16-ldap-web-telnet-cvs', titulo: 'LDAP, Apache, Nginx, TELNET e CVS' },
  { numero: 17, pasta: '17-xp-orm', titulo: 'XP e Mapeamento Objeto-Relacional' },
];
const doisDigitos = (n) => String(n).padStart(2, '0');

// Caixas de atenção e resumo, contando os <div> de dentro até fechar a certa.
function caixas(html) {
  const achadas = [];
  for (const abre of html.matchAll(/<div[^>]*class="[^"]*\b(atencao|resumo)\b[^"]*"[^>]*>/g)) {
    const inicio = abre.index + abre[0].length;
    let nivel = 1;
    const tags = /<\/?div\b/g;
    tags.lastIndex = inicio;
    let tag;
    while (nivel && (tag = tags.exec(html))) nivel += tag[0] === '<div' ? 1 : -1;
    achadas.push({ classe: abre[1], miolo: html.slice(inicio, tag ? tag.index : html.length) });
  }
  return achadas;
}

export function conferirCapitulo(nome, html) {
  const erros = [];
  if ((html.match(/<h2[\s>]/g) || []).length !== 1) erros.push('precisa de exatamente um <h2>');
  if (/<(script|style|img|html|head|body)\b|\sstyle=/i.test(html)) erros.push('tem tag ou atributo proibido');
  for (const linha of html.match(/<tr[\s\S]*?<\/tr>/g) || []) {
    if ((linha.match(/<t[dh][\s>]/g) || []).length > 3) erros.push('tabela com mais de 3 colunas');
  }
  // Caixa de dica: uma afirmação por linha (lista), nunca texto corrido.
  for (const { classe, miolo } of caixas(html)) {
    const solto = miolo.replace(/<li[\s\S]*?<\/li>/g, '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
    if (solto.length > 160) erros.push(`caixa ${classe} com texto corrido`);
  }
  return [...new Set(erros)].map((e) => `${nome}: ${e}`);
}

async function carregar(apostila) {
  const base = path.join(RAIZ, apostila.pasta);
  const nomes = (await readdir(path.join(base, 'capitulos'))).filter((n) => n.endsWith('.html')).sort();
  const capitulos = await Promise.all(
    nomes.map(async (nome) => ({ id: nome.replace(/\.html$/, ''), html: await readFile(path.join(base, 'capitulos', nome), 'utf8') })),
  );
  const questoes = JSON.parse(await readFile(path.join(base, 'questoes.json'), 'utf8'));
  const erros = [...capitulos.flatMap((c) => conferirCapitulo(c.id, c.html)), ...validarBanco(questoes)];
  for (const c of capitulos) {
    if (questoes.filter((q) => q.capitulo === c.id).length < 8) erros.push(`${c.id}: menos de 8 questões`);
  }
  for (const q of questoes) if (!nomes.includes(`${q.capitulo}.html`)) erros.push(`${q.id}: capítulo inexistente`);
  if (erros.length) throw new Error(erros.join('\n'));
  return { capitulos, questoes };
}

const tituloDe = (html) => /<h2[^>]*>([\s\S]*?)<\/h2>/.exec(html)[1].trim();

function montarHtml(apostila, capitulos, css, paginas) {
  const sumario = capitulos
    .map((c, i) => `<li><a href="#c${i + 1}">${i + 1}. ${tituloDe(c.html)}</a><span></span><span>${paginas[i] ?? '00'}</span></li>`)
    .join('');
  const corpo = capitulos
    .map((c, i) => `<section class="capitulo" id="c${i + 1}"><p class="marca">CAPÍTULO ${i + 1}</p>${c.html}</section>`)
    .join('\n');
  return `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>Apostila ${doisDigitos(apostila.numero)} - ${apostila.titulo}</title><style>${css}</style></head><body>
<div class="capa"><p class="numero">APOSTILA ${doisDigitos(apostila.numero)}</p><h1>${apostila.titulo}</h1><p>Conteúdo geral para concursos públicos.</p></div>
<nav class="sumario"><h2>Sumário</h2><ol>${sumario}</ol></nav>
${corpo}</body></html>`;
}

// Texto de cada página do PDF (o pdftotext separa as páginas com \f).
export function paginasDoPdf(arquivo) {
  const texto = execFileSync('pdftotext', ['-layout', '-enc', 'UTF-8', arquivo, '-'], { encoding: 'utf8', maxBuffer: 64e6 });
  return texto.split('\f').slice(0, -1);
}

export function inicioDosCapitulos(paginas, quantos) {
  return Array.from({ length: quantos }, (_, i) => {
    const marca = new RegExp(`^\\s*CAPÍTULO ${i + 1}\\s*$`, 'm');
    const achada = paginas.findIndex((p) => marca.test(p));
    if (achada < 0) throw new Error(`capítulo ${i + 1} não encontrado no PDF`);
    return achada + 1;
  });
}

// Página pública: só roda o script que foi gerado aqui, e tem caminho de volta.
// connect-src 'self' só na página de baixar, que busca o PDF cifrado no próprio site.
export function paraPublicar(html, { busca = false } = {}) {
  const script = /<script>([\s\S]*?)<\/script>/.exec(html)[1];
  const hash = createHash('sha256').update(script).digest('base64');
  const conexao = busca ? " connect-src 'self';" : '';
  const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${hash}'; style-src 'unsafe-inline'; img-src data:;${conexao} base-uri 'none'; form-action 'none'">\n<meta name="robots" content="noindex">`;
  return html
    .replace('<meta charset="utf-8">', () => `<meta charset="utf-8">\n${csp}`)
    .replace('<main>', '<main>\n<p class="volta"><a href="../">Voltar aos concursos</a></p>');
}

const modelo = async (nome) => (await readFile(path.join(RAIZ, 'modelo', nome), 'utf8')).replace(/\r\n/g, '\n');
const semExport = (codigo) => codigo.replace(/^export /gm, '');
const emScript = (valor) => JSON.stringify(valor).replace(/</g, '\\u003c');

// Simulado: com banco em claro (para conferir) ou cifrado (o que vai para a página).
export async function montarSimulado(titulo, { banco = null, cifrado = null }) {
  const sorteio = semExport(await modelo('sorteio.mjs'));
  const cofre = semExport(await modelo('cofre.mjs'));
  return (await modelo('simulado.html'))
    .replaceAll('__TITULO__', titulo)
    .replace('__SORTEIO__', () => sorteio)
    .replace('__COFRE__', () => cofre)
    .replace('__BANCO__', () => emScript(banco))
    .replace('__CIFRADO__', () => emScript(cifrado));
}

// Banco de questões do concurso: mesma trava do simulado (banco cifrado, abre com a senha).
export async function montarPaginaBanco(dados, { banco = null, cifrado = null }) {
  const sorteio = semExport(await modelo('sorteio.mjs'));
  const cofre = semExport(await modelo('cofre.mjs'));
  return (await modelo('banco.html'))
    .replaceAll('__TITULO__', dados.titulo)
    .replaceAll('__ID__', dados.id)
    .replace('__SORTEIO__', () => sorteio)
    .replace('__COFRE__', () => cofre)
    .replace('__BANCO__', () => emScript(banco))
    .replace('__CIFRADO__', () => emScript(cifrado));
}

export const nomeDoBanco = (id) => `Banco-${id}.html`;

export const lerChave = async () => JSON.parse(await readFile(path.join(RAIZ, 'chave.json'), 'utf8'));

// Vai para a página só o que está cifrado: PDF, banco do simulado e a chave privada (protegida pela senha).
export async function publicar(feitos, { destino = path.join(RAIZ, 'publicado'), chave, bancos = BANCOS } = {}) {
  chave ??= await lerChave();
  await mkdir(destino, { recursive: true });
  // Cifrar de novo muda todos os bytes e o git guardaria outra cópia: só quem mudou é regravado.
  const anterior = await readFile(path.join(destino, 'lista.json'), 'utf8').then(JSON.parse).catch(() => []);
  const marca = createHash('sha256').update(JSON.stringify(chave)).digest('hex').slice(0, 16);
  const existe = (nome) => access(path.join(destino, nome)).then(() => true, () => false);
  const lista = [];
  const escritos = new Set(['lista.json', 'baixar.html', 'banco.json']);
  for (const f of feitos) {
    const nome = path.basename(f.arqPdf);
    const cifrado = `${nome}.cifrado`;
    const simulado = path.basename(f.arqSimulado);
    escritos.add(cifrado).add(simulado);
    const impressao = await origem(f.apostila.pasta);
    const antiga = anterior.find((a) => a.nome === nome && a.origem === impressao && a.chave === marca);
    if (antiga && (await existe(cifrado)) && (await existe(simulado))) {
      lista.push(antiga);
      continue;
    }
    await writeFile(path.join(destino, cifrado), await cifrar(await readFile(f.arqPdf), chave));
    const dados = paraB64(await cifrar(new TextEncoder().encode(JSON.stringify(f.banco)), chave));
    await writeFile(path.join(destino, simulado), paraPublicar(await montarSimulado(f.apostila.titulo, { cifrado: { chave, dados } })), 'utf8');
    lista.push({
      numero: f.apostila.numero,
      titulo: f.apostila.titulo,
      nome,
      cifrado,
      simulado,
      paginas: paginasDoPdf(f.arqPdf).length,
      questoes: f.questoes,
      pasta: f.apostila.pasta,
      origem: impressao,
      chave: marca,
    });
  }
  // Bancos de questões: também só regrava quando o conteúdo ou a chave mudou.
  const bancosAntes = await readFile(path.join(destino, 'banco.json'), 'utf8').then(JSON.parse).catch(() => []);
  const listaBancos = [];
  for (const b of bancos) {
    const arquivo = nomeDoBanco(b.id);
    escritos.add(arquivo);
    const classificacao = JSON.parse(await readFile(path.join(RAIZ, 'banco', b.id, 'classificacao.json'), 'utf8'));
    const impressao = await origemDe(arquivosDoBanco(b.id, classificacao));
    const antigo = bancosAntes.find((a) => a.id === b.id && a.origem === impressao && a.chave === marca);
    if (antigo && (await existe(arquivo))) {
      listaBancos.push(antigo);
      continue;
    }
    const dados = await montarBanco(b.id, APOSTILAS);
    const cifrado = paraB64(await cifrar(new TextEncoder().encode(JSON.stringify(dados)), chave));
    await writeFile(path.join(destino, arquivo), paraPublicar(await montarPaginaBanco(dados, { cifrado: { chave, dados: cifrado } })), 'utf8');
    const porDificuldade = Object.fromEntries(['facil', 'media', 'dificil'].map((d) => [d, dados.questoes.filter((q) => q.dificuldade === d).length]));
    listaBancos.push({
      id: b.id,
      titulo: b.titulo,
      arquivo,
      questoes: dados.questoes.length,
      novas: dados.questoes.filter((q) => !q.apostila).length,
      jaCaiu: dados.questoes.filter((q) => q.origem === 'ja-caiu').length,
      itens: dados.itens.length,
      porDificuldade,
      origem: impressao,
      chave: marca,
    });
  }
  await writeFile(path.join(destino, 'banco.json'), `${JSON.stringify(listaBancos, null, 2)}\n`, 'utf8');
  const paraBaixar = lista.map(({ numero, titulo, nome, cifrado }) => ({ numero, titulo, nome, cifrado }));
  const baixar = (await modelo('baixar.html'))
    .replace('__COFRE__', semExport(await modelo('cofre.mjs')))
    .replace('__CHAVE__', () => emScript(chave))
    .replace('__LISTA__', () => emScript(paraBaixar));
  await writeFile(path.join(destino, 'baixar.html'), paraPublicar(baixar, { busca: true }), 'utf8');
  await writeFile(path.join(destino, 'lista.json'), `${JSON.stringify(lista, null, 2)}\n`, 'utf8');
  // Some o que não é mais publicado (ex.: PDF em claro de antes do cofre).
  for (const nome of await readdir(destino)) if (!escritos.has(nome)) await rm(path.join(destino, nome));
}

export async function gerar() {
  const css = await readFile(path.join(RAIZ, 'modelo', 'estilo.css'), 'utf8');
  const saida = path.join(RAIZ, 'saida');
  await mkdir(saida, { recursive: true });
  const navegador = await chromium.launch();
  const feitos = [];
  try {
    for (const apostila of APOSTILAS) {
      const { capitulos, questoes } = await carregar(apostila);
      const nome = `Apostila-${doisDigitos(apostila.numero)}-${apostila.pasta.slice(3)}`;
      const arqHtml = path.join(saida, `${nome}.html`);
      const arqPdf = path.join(saida, `${nome}.pdf`);
      const tmp = path.join(saida, `${nome}.tmp.pdf`);
      const pagina = await navegador.newPage();
      const imprimir = async (paginas) => {
        await writeFile(arqHtml, montarHtml(apostila, capitulos, css, paginas), 'utf8');
        await pagina.goto(pathToFileURL(arqHtml).href);
        await pagina.pdf({
          path: tmp,
          format: 'A4',
          printBackground: true,
          outline: true,
          tagged: true,
          displayHeaderFooter: true,
          headerTemplate: '<span></span>',
          footerTemplate: `<div style="width:100%;font-size:9pt;text-align:center;color:#444">Apostila ${doisDigitos(apostila.numero)} · ${apostila.titulo} · pág. <span class="pageNumber"></span> de <span class="totalPages"></span></div>`,
          margin: { top: '16mm', bottom: '18mm', left: '16mm', right: '16mm' },
        });
        return inicioDosCapitulos(paginasDoPdf(tmp), capitulos.length);
      };
      // 1ª passada descobre as páginas; a 2ª escreve o sumário e confere que nada se moveu.
      const paginas = await imprimir([]);
      const conferidas = await imprimir(paginas);
      if (String(conferidas) !== String(paginas)) throw new Error('o sumário mudou a paginação');
      await rename(tmp, arqPdf);
      await pagina.close();

      const arqSimulado = path.join(saida, `Simulado-${doisDigitos(apostila.numero)}-${apostila.pasta.slice(3)}.html`);
      await writeFile(arqSimulado, await montarSimulado(apostila.titulo, { banco: questoes }), 'utf8');
      feitos.push({ apostila, arqPdf, arqSimulado, paginas, capitulos: capitulos.length, questoes: questoes.length, banco: questoes });
    }
    // Banco em claro, para conferir no navegador.
    for (const b of BANCOS) {
      const dados = await montarBanco(b.id, APOSTILAS);
      await writeFile(path.join(saida, nomeDoBanco(b.id)), await montarPaginaBanco(dados, { banco: dados }), 'utf8');
      console.log(`${nomeDoBanco(b.id)}: ${dados.questoes.length} questões, ${dados.itens.length} itens do edital`);
    }
  } finally {
    await navegador.close();
  }
  return feitos;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  gerar().then(
    async (feitos) => {
      if (process.argv.includes('--publicar')) await publicar(feitos);
      feitos.forEach((f) => console.log(`${path.basename(f.arqPdf)}: ${f.capitulos} capítulos, ${f.questoes} questões`));
    },
    (erro) => {
      console.error(erro.message);
      process.exitCode = 1;
    },
  );
}
