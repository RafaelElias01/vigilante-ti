// Ferramenta de reserva. No dia a dia, senha e convidado se trocam no painel (apostilas/painel.html).
// Só serve ANTES de ativar o painel: troca a senha única que tranca o chave.json, com a mesma chave.
// Uso: SENHA_ATUAL='...' SENHA_NOVA='...' node apostilas/senha.mjs
// NÃO tira o acesso de quem tem a senha antiga: o chave.json velho está no histórico público.
// Criar chave única nova saiu daqui de propósito: o que já está cifrado (o Método CORTA, por
// exemplo, cujo texto só existe cifrado) deixaria de abrir para sempre.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { abrirPrivada, guardarPrivada } from './modelo/cofre.mjs';

export const MINIMO = 12;

export async function trocarSenha({ arq, atual, nova }) {
  if (!nova || nova.length < MINIMO) throw new Error(`Senha nova curta demais: use pelo menos ${MINIMO} caracteres.`);
  if (!atual) throw new Error('Informe SENHA_ATUAL.');
  const chave = JSON.parse(await readFile(arq, 'utf8'));
  const pkcs8 = await abrirPrivada(chave, atual, true).catch(() => {
    throw new Error('Senha atual errada.');
  });
  chave.privada = await guardarPrivada(pkcs8, nova, chave.privada.iteracoes);
  await writeFile(arq, `${JSON.stringify(chave, null, 2)}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { SENHA_ATUAL: atual, SENHA_NOVA: nova } = process.env;
  trocarSenha({ arq: new URL('./chave.json', import.meta.url), atual, nova }).then(
    () => console.log('Senha única trocada. Vale até o painel ser ativado; a antiga ainda abre a cópia do histórico do git.'),
    (erro) => {
      console.error(erro.message);
      console.error("Uso: SENHA_ATUAL='...' SENHA_NOVA='...' node apostilas/senha.mjs");
      process.exitCode = 1;
    },
  );
}
