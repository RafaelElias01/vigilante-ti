// Com que chave cifrar o que vai ser publicado. Só chaves públicas: ninguém precisa de senha aqui.
//   - antes de ativar o painel: a chave única do chave.json (RSA, formato VTI1);
//   - depois: a chave de conteúdo em uso na lista de acessos (P-256, formato VTI2).
// A "âncora" é sempre a do chave.json: é com ela que as páginas conferem a lista de acessos.
import { execFileSync } from 'node:child_process';
import { readFile, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { conferirAcessos } from './modelo/acessos.mjs';
import { idDaChave } from './modelo/cofre.mjs';

export const RAIZ = path.dirname(fileURLToPath(import.meta.url));
const ACESSOS = path.join(RAIZ, 'acessos.json'); // cópia local (fora do git) da branch "acessos"

// Lista de acessos conferida, ou null se não há cópia local.
export async function lerAcessos(arquivo = ACESSOS, ancora = null) {
  let bruto;
  try {
    bruto = await readFile(arquivo, 'utf8');
  } catch (erro) {
    if (erro.code === 'ENOENT') return null;
    throw erro;
  }
  const lista = JSON.parse(bruto);
  ancora ??= JSON.parse(await readFile(path.join(RAIZ, 'chave.json'), 'utf8')).publica;
  await conferirAcessos(lista, { ancora });
  return lista;
}

// { ancora, publica, id, conhecidas }: "conhecidas" são os ids das chaves que os logins ainda abrem.
export async function montarChave(chave, acessos = null) {
  const ancora = chave.publica;
  const publica = acessos?.conteudo ?? ancora;
  const id = await idDaChave(publica);
  return { ancora, publica, id, conhecidas: acessos?.chaves ?? [id] };
}
export const chaveAtual = async () => montarChave(JSON.parse(await readFile(path.join(RAIZ, 'chave.json'), 'utf8')), await lerAcessos());

// Copia acessos.json da branch "acessos" para cá. Só "a branch não existe" conta como "não ativado":
// qualquer outra falha para tudo, para o site nunca voltar para a senha única por engano.
export async function buscarAcessosNoGit({ pasta = path.dirname(RAIZ), destino = ACESSOS, ancora = null } = {}) {
  const git = (...args) => execFileSync('git', args, { cwd: pasta, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  try {
    git('ls-remote', '--exit-code', 'origin', 'refs/heads/acessos');
  } catch (erro) {
    if (erro.status !== 2) throw new Error(`não deu para ver a branch acessos: ${erro.stderr || erro.message}`);
    await rm(destino, { force: true });
    return null;
  }
  git('fetch', '--no-tags', '--depth=1', 'origin', 'refs/heads/acessos');
  await writeFile(destino, git('show', 'FETCH_HEAD:acessos.json'));
  return lerAcessos(destino, ancora);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const lista = await buscarAcessosNoGit();
  console.log(lista ? `lista de acessos: versão ${lista.versao}` : 'lista de acessos: ainda não ativada (vale a senha única)');
}
