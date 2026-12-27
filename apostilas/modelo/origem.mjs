// Impressão digital do que gera a apostila: se mudar sem republicar, o teste acusa.
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { APOSTILAS } from '../catalogo.mjs';

// Módulos e peças da entrada (login), embutidos em toda página com senha.
export const DA_ENTRADA = ['modelo/cofre.mjs', 'modelo/acessos.mjs', 'modelo/entrada.mjs', 'modelo/entrada.html', 'modelo/entrada.css'];

const RAIZ = path.dirname(path.dirname(fileURLToPath(import.meta.url)));

export const ancoraDoRepositorio = async () => JSON.parse(await readFile(path.join(RAIZ, 'chave.json'), 'utf8')).publica;

// Do chave.json só conta a chave pública (a âncora gravada na página).
export async function origemDe(arquivos) {
  const hash = createHash('sha256').update(await ancoraDoRepositorio());
  for (const nome of arquivos) hash.update(nome).update((await readFile(path.join(RAIZ, nome), 'utf8')).replace(/\r\n/g, '\n'));
  return hash.digest('hex').slice(0, 16);
}

export async function origem(pasta) {
  const capitulos = (await readdir(path.join(RAIZ, pasta, 'capitulos'))).filter((n) => n.endsWith('.html')).sort().map((n) => `${pasta}/capitulos/${n}`);
  const arquivos = [...capitulos, `${pasta}/questoes.json`, 'modelo/montagem.mjs', 'modelo/estilo.css', 'modelo/simulado.html', 'modelo/sorteio.mjs', ...DA_ENTRADA, 'modelo/revisao.mjs', 'modelo/revisao.css'];
  const hash = createHash('sha256');
  const { numero, titulo } = APOSTILAS.find((a) => a.pasta === pasta) ?? {};
  if (!numero) throw new Error(`apostila fora do catálogo: ${pasta}`);
  // Do chave.json só conta a chave pública (a âncora gravada na página).
  hash.update(JSON.stringify([numero, titulo, await ancoraDoRepositorio()]));
  for (const nome of arquivos) hash.update(nome).update((await readFile(path.join(RAIZ, nome), 'utf8')).replace(/\r\n/g, '\n'));
  return hash.digest('hex').slice(0, 16);
}
