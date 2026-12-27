// Método CORTA: página cifrada com a mesma senha das apostilas, com o método e as questões de prova explicadas.
// Texto de prova de terceiro NUNCA entra em claro no repositório: o JSON com as questões fica fora dele.
// Uso: node apostilas/corta.mjs /caminho/fora/do/repo/corta-pge-rs.json
// Grava apostilas/publicado/Corta-<id>.html (cifrado, só precisa da chave pública) e corta.json (contagens).
// Trocou a senha? Rode de novo com o mesmo JSON: o teste acusa chave antiga.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { cifrar, paraB64 } from './modelo/cofre.mjs';
import { emScript, modelo, paraPublicar, semExport } from './modelo/montagem.mjs';
import { marcaDaChave } from './provas.mjs';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));

export function conferirCorta(dados) {
  const erros = [];
  for (const q of dados.questoes) {
    const id = `${q.p}-${q.n}`;
    if (q.a?.length !== 5) erros.push(`${id}: precisa de 5 alternativas`);
    if (!'ABCDEX'.includes(q.g)) erros.push(`${id}: sem gabarito`);
    if (q.txt && !dados.textos[q.txt]) erros.push(`${id}: texto de apoio ausente`);
    if (q.fig && !dados.figuras?.[q.fig]) erros.push(`${id}: figura ausente`);
  }
  return erros;
}

export async function publicarCorta(dados, { destino = path.join(RAIZ, 'publicado'), chave } = {}) {
  const erros = conferirCorta(dados);
  if (erros.length) throw new Error(erros.join('\n'));
  chave ??= JSON.parse(await readFile(path.join(RAIZ, 'chave.json'), 'utf8'));
  const cifrado = paraB64(await cifrar(new TextEncoder().encode(JSON.stringify(dados)), chave));
  const cofre = semExport(await modelo('cofre.mjs'));
  const trechos = semExport(await modelo('trechos.mjs'));
  const html = (await modelo('corta.html'))
    .replaceAll('__ID__', dados.id)
    .replace('__COFRE__', () => cofre)
    .replace('__TRECHOS__', () => trechos)
    .replace('__CIFRADO__', () => emScript({ chave, dados: cifrado }));
  const arquivo = `Corta-${dados.id}.html`;
  await writeFile(path.join(destino, arquivo), paraPublicar(html), 'utf8');
  const lista = await readFile(path.join(destino, 'corta.json'), 'utf8').then(JSON.parse, () => []);
  const nova = { id: dados.id, arquivo, questoes: dados.questoes.length, chave: marcaDaChave(chave) };
  await writeFile(path.join(destino, 'corta.json'), `${JSON.stringify([...lista.filter((p) => p.id !== dados.id), nova], null, 2)}\n`, 'utf8');
  return nova;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const origem = path.resolve(process.argv[2] ?? '');
  if (!process.argv[2] || !path.relative(path.dirname(RAIZ), origem).startsWith('..')) {
    console.error('Passe um JSON guardado FORA do repositório.');
    process.exit(1);
  }
  const feito = await publicarCorta(JSON.parse(await readFile(origem, 'utf8')));
  console.log(`${feito.arquivo}: ${feito.questoes} questões, cifradas`);
}
