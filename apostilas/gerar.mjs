// Gera a apostila numerada em PDF e o simulado de clicar. Uso: node apostilas/gerar.mjs
// Saída em apostilas/saida/. Precisa do Chromium do Playwright e do pdftotext.
// Com --publicar grava em apostilas/publicado/ (o que vai para a página) só a versão cifrada:
// PDF e simulado abrem no navegador com o login (ver modelo/cofre.mjs, modelo/entrada.mjs e chaves.mjs).
import { createHash } from 'node:crypto';
import { access, mkdir, readdir, readFile, rename, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { chromium } from 'playwright';
import { APOSTILAS } from './catalogo.mjs';
import { buscarAcessosNoGit, chaveAtual } from './chaves.mjs';
import { cifrarPara, paraB64 } from './modelo/cofre.mjs';
import {
  doisDigitos, inicioDosCapitulos, montarBaixar, montarHtml, montarPaginaBanco, montarPaginaCronograma, montarSimulado,
  nomeDoBanco, nomeDoCronograma, opcoesPdf, paginasDasSecoes, paginasDoPdf, paraPublicar, secoesDe,
} from './modelo/montagem.mjs';
import { BANCOS, arquivosDoBanco, montarBanco } from './banco/montar.mjs';
import { arquivosDoCronograma, montarCronograma } from './cronograma.mjs';
import { origem, origemDe } from './modelo/origem.mjs';
import { reembrulhar } from './reembrulhar.mjs';
import { validarBanco } from './modelo/sorteio.mjs';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));

export { APOSTILAS, inicioDosCapitulos, montarPaginaBanco, montarSimulado, nomeDoBanco, paginasDoPdf, paraPublicar };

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

// Páginas de cada capítulo e seção num PDF já gerado.
async function mapaDoPdf(f) {
  const { capitulos } = await carregar(f.apostila);
  const texto = paginasDoPdf(f.arqPdf);
  return paginasDasSecoes(paginasDoPdf(f.arqPdf, '-raw'), inicioDosCapitulos(texto, capitulos.length), capitulos.map((c) => secoesDe(c.html)));
}
const paginasNoPdf = async (feitos) => Object.fromEntries(await Promise.all(feitos.map(async (f) => [f.apostila.pasta, await mapaDoPdf(f)])));

// Vai para a página só o que está cifrado: PDF e bancos de questões. chave: ver montarChave em chaves.mjs.
export async function publicar(feitos, { destino = path.join(RAIZ, 'publicado'), chave, bancos = BANCOS } = {}) {
  chave ??= await chaveAtual();
  await mkdir(destino, { recursive: true });
  // Cifrar de novo muda todos os bytes e o git guardaria outra cópia: só quem mudou é regravado.
  // Convidado criado ou excluído não regrava nada: a chave antiga segue entre as conhecidas.
  const anterior = await readFile(path.join(destino, 'lista.json'), 'utf8').then(JSON.parse).catch(() => []);
  const existe = (nome) => access(path.join(destino, nome)).then(() => true, () => false);
  const lista = [];
  const escritos = new Set(['lista.json', 'baixar.html', 'banco.json', 'cronograma.json']);
  for (const f of feitos) {
    const nome = path.basename(f.arqPdf);
    const cifrado = `${nome}.cifrado`;
    const simulado = path.basename(f.arqSimulado);
    escritos.add(cifrado).add(simulado);
    const impressao = await origem(f.apostila.pasta);
    const antiga = anterior.find((a) => a.nome === nome && a.origem === impressao && chave.conhecidas.includes(a.chave));
    // Sem o mapa não dá para saber as páginas do PDF publicado: cifra de novo.
    if (antiga?.mapa && (await existe(cifrado)) && (await existe(simulado))) {
      lista.push(antiga);
      continue;
    }
    await writeFile(path.join(destino, cifrado), await cifrarPara(await readFile(f.arqPdf), chave.publica));
    const dados = paraB64(await cifrarPara(new TextEncoder().encode(JSON.stringify(f.banco)), chave.publica));
    await writeFile(path.join(destino, simulado), paraPublicar(await montarSimulado(f.apostila.titulo, { numero: f.apostila.numero, cifrado: { ancora: chave.ancora, dados } })), 'utf8');
    lista.push({
      numero: f.apostila.numero,
      titulo: f.apostila.titulo,
      nome,
      cifrado,
      simulado,
      paginas: paginasDoPdf(f.arqPdf).length,
      mapa: await mapaDoPdf(f),
      questoes: f.questoes,
      pasta: f.apostila.pasta,
      origem: impressao,
      chave: chave.id,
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
    const antigo = bancosAntes.find((a) => a.id === b.id && a.origem === impressao && chave.conhecidas.includes(a.chave));
    if (antigo && (await existe(arquivo))) {
      listaBancos.push(antigo);
      continue;
    }
    const dados = await montarBanco(b.id, APOSTILAS);
    const cifrado = paraB64(await cifrarPara(new TextEncoder().encode(JSON.stringify(dados)), chave.publica));
    await writeFile(path.join(destino, arquivo), paraPublicar(await montarPaginaBanco(dados, { cifrado: { ancora: chave.ancora, dados: cifrado } })), 'utf8');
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
      chave: chave.id,
    });
  }
  await writeFile(path.join(destino, 'banco.json'), `${JSON.stringify(listaBancos, null, 2)}\n`, 'utf8');
  // Cronograma de estudos de cada concurso com banco.
  const cronogramasAntes = await readFile(path.join(destino, 'cronograma.json'), 'utf8').then(JSON.parse).catch(() => []);
  const cronogramas = [];
  for (const b of bancos) {
    const arquivo = nomeDoCronograma(b.id);
    escritos.add(arquivo);
    const impressao = await origemDe(await arquivosDoCronograma(b.id));
    // As páginas são as do PDF que está publicado, não as do que acabou de ser gerado nesta máquina.
    const mapas = Object.fromEntries(lista.map((a) => [a.pasta, a.mapa]));
    const paginas = createHash('sha256').update(JSON.stringify(mapas)).digest('hex').slice(0, 16);
    const antigo = cronogramasAntes.find((a) => a.id === b.id && a.origem === impressao && a.paginas === paginas && chave.conhecidas.includes(a.chave));
    if (antigo && (await existe(arquivo))) {
      cronogramas.push(antigo);
      continue;
    }
    const dados = await montarCronograma(b.id, APOSTILAS, mapas);
    const cifrado = paraB64(await cifrarPara(new TextEncoder().encode(JSON.stringify(dados)), chave.publica));
    await writeFile(path.join(destino, arquivo), paraPublicar(await montarPaginaCronograma(dados, { cifrado: { ancora: chave.ancora, dados: cifrado } })), 'utf8');
    cronogramas.push({ id: b.id, arquivo, blocos: dados.blocos.length, origem: impressao, paginas, chave: chave.id });
  }
  await writeFile(path.join(destino, 'cronograma.json'), `${JSON.stringify(cronogramas, null, 2)}\n`, 'utf8');
  await writeFile(path.join(destino, 'baixar.html'), await montarBaixar(chave.ancora, lista), 'utf8');
  await writeFile(path.join(destino, 'lista.json'), `${JSON.stringify(lista, null, 2)}\n`, 'utf8');
  await reembrulhar(destino, chave.ancora);
  // Provas reais (provas.mjs): são geradas fora daqui, a partir de um JSON que não entra no git. Ficam.
  const provas = await readFile(path.join(destino, 'provas.json'), 'utf8').then(JSON.parse).catch(() => []);
  if (provas.length) ['provas.json', ...provas.map((p) => p.arquivo)].forEach((nome) => escritos.add(nome));
  // Método CORTA (corta.mjs): mesmo caso das provas reais.
  const corta = await readFile(path.join(destino, 'corta.json'), 'utf8').then(JSON.parse).catch(() => []);
  if (corta.length) ['corta.json', ...corta.map((p) => p.arquivo)].forEach((nome) => escritos.add(nome));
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
        await pagina.pdf(opcoesPdf(apostila, tmp));
        return inicioDosCapitulos(paginasDoPdf(tmp), capitulos.length);
      };
      // 1ª passada descobre as páginas; a 2ª escreve o sumário e confere que nada se moveu.
      const paginas = await imprimir([]);
      const conferidas = await imprimir(paginas);
      if (String(conferidas) !== String(paginas)) throw new Error('o sumário mudou a paginação');
      await rename(tmp, arqPdf);
      await pagina.close();

      const arqSimulado = path.join(saida, `Simulado-${doisDigitos(apostila.numero)}-${apostila.pasta.slice(3)}.html`);
      await writeFile(arqSimulado, await montarSimulado(apostila.titulo, { numero: apostila.numero, banco: questoes }), 'utf8');
      feitos.push({ apostila, arqPdf, arqSimulado, paginas, capitulos: capitulos.length, questoes: questoes.length, banco: questoes });
    }
    // Banco em claro, para conferir no navegador.
    for (const b of BANCOS) {
      const dados = await montarBanco(b.id, APOSTILAS);
      await writeFile(path.join(saida, nomeDoBanco(b.id)), await montarPaginaBanco(dados, { banco: dados }), 'utf8');
      const plano = await montarCronograma(b.id, APOSTILAS, await paginasNoPdf(feitos));
      await writeFile(path.join(saida, nomeDoCronograma(b.id)), await montarPaginaCronograma(plano, { plano }), 'utf8');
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
      if (process.argv.includes('--publicar')) {
        await buscarAcessosNoGit(); // a chave em uso agora
        await publicar(feitos);
      }
      feitos.forEach((f) => console.log(`${path.basename(f.arqPdf)}: ${f.capitulos} capítulos, ${f.questoes} questões`));
    },
    (erro) => {
      console.error(erro.message);
      process.exitCode = 1;
    },
  );
}
