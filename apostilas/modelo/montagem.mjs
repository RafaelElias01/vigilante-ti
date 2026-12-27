// Tudo o que decide como o PDF, o simulado e o banco saem. Este arquivo entra na impressão
// digital (origem.mjs): mudou aqui, republica. O gerar.mjs só orquestra.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BANCOS } from '../banco/montar.mjs';

const MODELO = path.dirname(fileURLToPath(import.meta.url));
export const doisDigitos = (n) => String(n).padStart(2, '0');

// Opções de impressão: margens e rodapé mudam a paginação, por isso ficam aqui.
export const opcoesPdf = (apostila, destino) => ({
  path: destino,
  format: 'A4',
  printBackground: true,
  outline: true,
  tagged: true,
  displayHeaderFooter: true,
  headerTemplate: '<span></span>',
  footerTemplate: `<div style="width:100%;font-size:9pt;text-align:center;color:#444">Apostila ${doisDigitos(apostila.numero)} · ${apostila.titulo} · pág. <span class="pageNumber"></span> de <span class="totalPages"></span></div>`,
  margin: { top: '16mm', bottom: '18mm', left: '16mm', right: '16mm' },
});

const tituloDe = (html) => /<h2[^>]*>([\s\S]*?)<\/h2>/.exec(html)[1].trim();

export function montarHtml(apostila, capitulos, css, paginas) {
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

// Atalhos para as outras áreas, no topo das páginas com senha (que ficam em apostilas/).
export const BARRA_DE_AREAS = `<nav class="areas" aria-label="Áreas de estudo"><a href="../preparo-${BANCOS[0].id}.html">Apostilas</a><a class="a-videos" href="../videos.html">Vídeos</a><a class="a-banco" href="Banco-${BANCOS[0].id}.html">Banco</a><a class="a-provas" href="Provas-${BANCOS[0].id}.html">Provas</a><a class="a-corta" href="Corta-${BANCOS[0].id}.html">CORTA</a><a class="a-crono" href="Cronograma-${BANCOS[0].id}.html">Cronograma</a></nav>
<style>.areas{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.5rem;margin:0;padding:.5rem var(--margem) 0;background:var(--topo)}.areas a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 .6rem;border:1px solid #fff;border-radius:.7rem;background:#1d4ed8;color:#fff;font-weight:700;text-decoration:none}.areas .a-videos{background:#b91c1c}.areas .a-banco{background:#6d28d9}.areas .a-provas{background:#9a3412}.areas .a-corta{background:#0f766e}.areas .a-crono{background:#9d174d}.areas a:focus-visible{outline:3px solid var(--marca);outline-offset:2px}@media (max-width:479px){.areas{grid-template-columns:repeat(2,minmax(0,1fr))}}@media print{.areas{display:none}}</style>`;

// Página pública: só roda o script que foi gerado aqui, e tem caminho de volta.
// connect-src 'self': toda página com senha busca a lista de acessos no próprio site.
// "tambem" é só do painel, que fala com o GitHub.
export function paraPublicar(html, { tambem = '' } = {}) {
  const script = /<script>([\s\S]*?)<\/script>/.exec(html)[1];
  const hash = createHash('sha256').update(script).digest('base64');
  const csp = `<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'sha256-${hash}'; style-src 'unsafe-inline'; img-src data:; connect-src 'self'${tambem}; base-uri 'none'; form-action 'none'">\n<meta name="robots" content="noindex">`;
  return html
    .replace('<meta charset="utf-8">', () => `<meta charset="utf-8">\n${csp}`)
    .replace('<main>', () => `<main>\n<p class="volta"><a href="../">Voltar aos concursos</a></p>\n${BARRA_DE_AREAS}`);
}

export const modelo = async (nome) => (await readFile(path.join(MODELO, nome), 'utf8')).replace(/\r\n/g, '\n');
export const semExport = (codigo) => codigo.replace(/^export /gm, '');
// Junta módulos num bloco: cada um fechado no seu, na ordem dada, com os import ligados ao anterior.
// Assim os nomes de dentro não esbarram entre si nem com os da página.
async function emBloco(arquivos, nomes) {
  const doModulo = (arquivo) => `modulo_${arquivo.replace(/\W/g, '_')}`;
  const blocos = await Promise.all(arquivos.map(async (arquivo) => {
    const codigo = await modelo(arquivo);
    const exporta = [...codigo.matchAll(/^export (?:async )?(?:const|function) (\w+)/gm)].map((m) => m[1]);
    const ligado = semExport(codigo).replace(/^import (\{[^}]*\}) from '\.\/([\w.]+)';$/gm, (_, usa, de) => `const ${usa} = ${doModulo(de)};`);
    return `const ${doModulo(arquivo)} = (() => {\n${ligado}\nreturn { ${exporta.join(', ')} };\n})();`;
  }));
  return `${blocos.join('\n')}\nconst { ${nomes.join(', ')} } = { ${arquivos.map((a) => `...${doModulo(a)}`).join(', ')} };`;
}
// Entrada única (login) de toda página com senha. "ancora" é a chave pública do chave.json: vai
// gravada na página e é com ela que a lista de acessos é conferida. "dados" é o conteúdo cifrado.
// A chave trancada pela senha NÃO vai na página: mudar acessos não mexe em página nenhuma.
export async function comEntrada(html, frase, cifrado) {
  const css = await modelo('entrada.css');
  const acesso = await emBloco(['cofre.mjs', 'acessos.mjs', 'entrada.mjs'], ['entrada', 'deB64']);
  const formulario = (await modelo('entrada.html')).trimEnd();
  return html
    .replace('/*__ENTRADA_CSS__*/', () => css.trimEnd())
    .replace('__ENTRADA__', () => formulario.replace('__FRASE__', () => frase))
    .replace('__ACESSO__', () => acesso)
    .replace('__ANCORA__', () => emScript(cifrado?.ancora ?? null))
    .replace('__DADOS__', () => emScript(cifrado?.dados ?? null));
}
export const emScript = (valor) => JSON.stringify(valor).replace(/</g, '\\u003c');

// Simulado: com banco em claro (para conferir) ou cifrado (o que vai para a página).
// Refazer erros (revisao.mjs e .css), igual no simulado e no banco.
async function comRevisao(html) {
  const codigo = semExport(await modelo('revisao.mjs'));
  const css = await modelo('revisao.css');
  return html.replace('__REVISAO__', () => codigo).replace('/*__REVISAO_CSS__*/', () => css);
}

// "numero" é o da apostila: a fila de revisão usa o mesmo id que o banco (NN-id).
export async function montarSimulado(titulo, { numero, banco = null, cifrado = null }) {
  const sorteio = semExport(await modelo('sorteio.mjs'));
  return (await comEntrada(await comRevisao(await modelo('simulado.html')), 'Entre para fazer o simulado.', cifrado))
    .replaceAll('__TITULO__', titulo)
    .replace('__PREFIXO__', () => emScript(`${doisDigitos(numero)}-`))
    .replace('__SORTEIO__', () => sorteio)
    .replace('__BANCO__', () => emScript(banco));
}

// Banco de questões do concurso: mesma trava do simulado (banco cifrado, abre com o login).
export async function montarPaginaBanco(dados, { banco = null, cifrado = null }) {
  const sorteio = semExport(await modelo('sorteio.mjs'));
  return (await comEntrada(await comRevisao(await modelo('banco.html')), 'Entre para abrir o banco de questões.', cifrado))
    .replaceAll('__TITULO__', dados.titulo)
    .replaceAll('__ID__', dados.id)
    .replace('__SORTEIO__', () => sorteio)
    .replace('__BANCO__', () => emScript(banco));
}

export const nomeDoBanco = (id) => `Banco-${id}.html`;

// Cronograma de estudos: mesma trava do banco.
export async function montarPaginaCronograma(dados, { plano = null, cifrado = null }) {
  const calendario = semExport(await modelo('plano.mjs'));
  return (await comEntrada(await modelo('cronograma.html'), 'Entre para abrir o cronograma.', cifrado))
    .replaceAll('__TITULO__', dados.titulo)
    .replaceAll('__ID__', dados.id)
    .replace('__PLANO__', () => calendario)
    .replace('__CLARO__', () => emScript(plano));
}

export const nomeDoCronograma = (id) => `Cronograma-${id}.html`;

// Página de entrar e dos botões "Baixar PDF"; o teste compara com a publicada.
export async function montarBaixar(ancora, lista) {
  const paraBaixar = lista.map(({ numero, titulo, nome, cifrado }) => ({ numero, titulo, nome, cifrado }));
  const baixar = (await comEntrada(await modelo('baixar.html'), 'Entre para baixar as apostilas e abrir as questões.', { ancora }))
    .replace('__LISTA__', () => emScript(paraBaixar));
  return paraPublicar(baixar);
}

// Painel do administrador: montado na hora de publicar o site (não fica em apostilas/publicado/).
export async function montarPainel(ancora) {
  const codigo = await emBloco(['cofre.mjs', 'acessos.mjs', 'administrar.mjs', 'entrada.mjs'], [
    'abrirAdmin', 'abrirPrivada', 'abrirSelo', 'ativar', 'buscarAcessos', 'criarConvidado', 'deB64', 'derivar', 'entrarCom', 'esquecerPessoa', 'excluirConvidado',
    'gerarSenha', 'guarda', 'ligarOlho', 'mostrarFalha', 'novaSenhaDoConvidado', 'paraB64', 'renovarAdmin', 'selar', 'sessaoValida', 'LOGIN_RECUPERACAO', 'conferirSenhaAdmin',
  ]);
  const css = await modelo('entrada.css');
  const html = (await modelo('painel.html'))
    .replace('/*__ENTRADA_CSS__*/', () => css.trimEnd())
    .replace('__ACESSO__', () => codigo)
    .replace('__ANCORA__', () => emScript(ancora));
  return paraPublicar(html, { tambem: ' https://api.github.com' });
}
