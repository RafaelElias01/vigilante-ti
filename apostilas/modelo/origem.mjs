// Impressão digital do que gera a apostila: se mudar sem republicar, o teste acusa.
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APOSTILAS } from '../catalogo.mjs';

const RAIZ = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

export async function origemDe(arquivos) {
  const hash = createHash('sha256');
  for (const nome of arquivos) hash.update(nome).update((await readFile(path.join(RAIZ, nome), 'utf8')).replace(/\r\n/g, '\n'));
  return hash.digest('hex').slice(0, 16);
}

export async function origem(pasta) {
  const capitulos = (await readdir(path.join(RAIZ, pasta, 'capitulos'))).filter((n) => n.endsWith('.html')).sort().map((n) => `${pasta}/capitulos/${n}`);
  const arquivos = [...capitulos, `${pasta}/questoes.json`, 'modelo/montagem.mjs', 'chave.json', 'modelo/estilo.css', 'modelo/simulado.html', 'modelo/sorteio.mjs', 'modelo/cofre.mjs', 'modelo/revisao.mjs', 'modelo/revisao.css'];
  const hash = createHash('sha256');
  const { numero, titulo } = APOSTILAS.find((a) => a.pasta === pasta) ?? {};
  if (!numero) throw new Error(`apostila fora do catálogo: ${pasta}`);
  hash.update(JSON.stringify([numero, titulo]));
  for (const nome of arquivos) hash.update(nome).update((await readFile(path.join(RAIZ, nome), 'utf8')).replace(/\r\n/g, '\n'));
  return hash.digest('hex').slice(0, 16);
}
