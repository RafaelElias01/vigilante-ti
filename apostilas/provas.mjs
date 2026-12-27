// Provas reais (questões que já caíram): página cifrada com a mesma senha das apostilas.
// Texto de prova de terceiro NUNCA entra em claro no repositório: o JSON com as questões fica fora dele.
// Uso: node apostilas/provas.mjs /caminho/fora/do/repo/provas-pge-rs.json
// Grava apostilas/publicado/Provas-<id>.html (cifrado, só precisa da chave pública) e provas.json (contagens).
// Trocou a senha? Rode de novo com o mesmo JSON: o teste acusa chave antiga.
import { createHash } from 'node:crypto';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { conferirEsquema } from './banco/esquema.mjs';
import { cifrar, paraB64 } from './modelo/cofre.mjs';
import { emScript, modelo, paraPublicar, semExport } from './modelo/montagem.mjs';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));

export const marcaDaChave = (chave) => createHash('sha256').update(JSON.stringify(chave)).digest('hex').slice(0, 16);
export const nomeDasProvas = (id) => `Provas-${id}.html`;

export function conferirProvas(dados) {
  const erros = [];
  const ids = new Set();
  for (const q of dados.questoes) {
    if (ids.has(q.id)) erros.push(`${q.id}: id repetido`);
    ids.add(q.id);
    const marcas = [q.textoBase ?? '', q.enunciado, ...(q.alternativas ?? [])].join('\n').replace(/[^⟦⟧]/g, '');
    if (!/^(⟦⟧)*$/.test(marcas)) erros.push(`${q.id}: destaque sem par`);
    if (q.discursiva) {
      if (!q.comentario) erros.push(`${q.id}: discursiva sem roteiro`);
    } else {
      if (q.alternativas?.length !== 5) erros.push(`${q.id}: precisa de 5 alternativas`);
      if (!q.anulada && !(q.correta >= 0 && q.correta < 5)) erros.push(`${q.id}: sem gabarito`);
    }
    if (!q.fonte?.banca || !q.fonte?.ano || !q.fonte?.prova) erros.push(`${q.id}: sem fonte`);
    if (!dados.itens.some((i) => i.id === q.item)) erros.push(`${q.id}: matéria desconhecida`);
    if (q.figura && !dados.figuras?.[q.figura]) erros.push(`${q.id}: figura ausente`);
    if (q.esquema) for (const e of conferirEsquema(q.esquema)) erros.push(`${q.id}: ${e}`);
  }
  return erros;
}

export async function montarPaginaProvas(dados, { banco = null, cifrado = null }) {
  const sorteio = semExport(await modelo('sorteio.mjs'));
  const cofre = semExport(await modelo('cofre.mjs'));
  const trechos = semExport(await modelo('trechos.mjs'));
  return (await modelo('provas.html'))
    .replaceAll('__TITULO__', dados.titulo)
    .replaceAll('__ID__', dados.id)
    .replace('__SORTEIO__', () => sorteio)
    .replace('__COFRE__', () => cofre)
    .replace('__TRECHOS__', () => trechos)
    .replace('__BANCO__', () => emScript(banco))
    .replace('__CIFRADO__', () => emScript(cifrado));
}

export async function publicarProvas(dados, { destino = path.join(RAIZ, 'publicado'), chave } = {}) {
  const erros = conferirProvas(dados);
  if (erros.length) throw new Error(erros.join('\n'));
  chave ??= JSON.parse(await readFile(path.join(RAIZ, 'chave.json'), 'utf8'));
  const cifrado = paraB64(await cifrar(new TextEncoder().encode(JSON.stringify(dados)), chave));
  const arquivo = nomeDasProvas(dados.id);
  // O título aparece fora do cofre: nada do texto das provas pode ir nele.
  await writeFile(path.join(destino, arquivo), paraPublicar(await montarPaginaProvas(dados, { cifrado: { chave, dados: cifrado } })), 'utf8');
  const lista = await readFile(path.join(destino, 'provas.json'), 'utf8').then(JSON.parse, () => []);
  const nova = { id: dados.id, arquivo, questoes: dados.questoes.length, chave: marcaDaChave(chave) };
  await writeFile(path.join(destino, 'provas.json'), `${JSON.stringify([...lista.filter((p) => p.id !== dados.id), nova], null, 2)}\n`, 'utf8');
  return nova;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const origem = path.resolve(process.argv[2] ?? '');
  if (!process.argv[2] || !path.relative(path.dirname(RAIZ), origem).startsWith('..')) {
    console.error('Passe um JSON guardado FORA do repositório.');
    process.exit(1);
  }
  const feito = await publicarProvas(JSON.parse(await readFile(origem, 'utf8')));
  console.log(`${feito.arquivo}: ${feito.questoes} questões, cifradas`);
}
