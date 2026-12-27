// Porteiro da lista de acessos (workflow acessos.yml). O texto vem do painel e pode vir de quem
// roubou o código do GitHub: só passa se o administrador atual assinou.
// Uso: ACESSOS='...' node apostilas/conferir-acessos.mjs atual.json nova.json
//   atual.json: a lista em vigor (sem o arquivo = primeira ativação); nova.json: onde gravar.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { LIMITE, canonico, conferirAcessos } from './modelo/acessos.mjs';
import { lerAcessos, RAIZ } from './chaves.mjs';

// Devolve a lista aprovada, com "nova: false" quando é a mesma que já vale (só pede para publicar de novo).
export async function aprovar(texto, { atual, ancora, agora = Date.now() }) {
  if (!texto || texto.length > LIMITE + 5000) throw new Error('lista de acessos: vazia ou grande demais');
  let lista;
  try {
    lista = JSON.parse(texto);
  } catch {
    throw new Error('lista de acessos: não é JSON');
  }
  if (atual && canonico(lista) === canonico(atual)) return { lista: atual, nova: false };
  await conferirAcessos(lista, { ancora, atual, agora });
  return { lista, nova: true };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try {
    const [arqAtual, arqNova] = process.argv.slice(2);
    if (!arqAtual || !arqNova) throw new Error('uso: conferir-acessos.mjs atual.json nova.json');
    const { publica: ancora } = JSON.parse(await readFile(path.join(RAIZ, 'chave.json'), 'utf8'));
    const { lista, nova } = await aprovar(process.env.ACESSOS, { atual: await lerAcessos(arqAtual, ancora), ancora });
    if (nova) await writeFile(arqNova, `${JSON.stringify(lista)}\n`);
    console.log(nova ? `aprovada: versão ${lista.versao}` : 'é a lista que já vale; só vai publicar de novo');
  } catch (erro) {
    console.error(erro.message);
    process.exitCode = 1;
  }
}
