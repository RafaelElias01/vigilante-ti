// Impressão digital do que gera a apostila: se mudar sem republicar, o teste acusa.
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

export async function origemDe(arquivos) {
  const hash = createHash('sha256');
  for (const nome of arquivos) hash.update(nome).update((await readFile(path.join(RAIZ, nome), 'utf8')).replace(/\r\n/g, '\n'));
  return hash.digest('hex').slice(0, 16);
}

export async function origem(pasta) {
  const capitulos = (await readdir(path.join(RAIZ, pasta, 'capitulos'))).filter((n) => n.endsWith('.html')).sort().map((n) => `${pasta}/capitulos/${n}`);
  const arquivos = [...capitulos, `${pasta}/questoes.json`, 'gerar.mjs', 'chave.json', 'modelo/estilo.css', 'modelo/simulado.html', 'modelo/sorteio.mjs', 'modelo/cofre.mjs', 'modelo/baixar.html'];
  const hash = createHash('sha256');
  for (const nome of arquivos) hash.update(nome).update((await readFile(path.join(RAIZ, nome), 'utf8')).replace(/\r\n/g, '\n'));
  return hash.digest('hex').slice(0, 16);
}
