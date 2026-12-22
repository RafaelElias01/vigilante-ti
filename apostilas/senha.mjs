// Troca a senha das apostilas.
// Uso: SENHA_NOVA='...' node apostilas/senha.mjs
//   cria um par de chaves novo (a senha antiga deixa de abrir o que for publicado dali em diante);
//   o workflow cifra de novo todos os arquivos.
// SENHA_ATUAL='...' SENHA_NOVA='...' node apostilas/senha.mjs --mesma-chave
//   só troca a senha da chave privada, sem cifrar de novo. NÃO revoga a senha antiga: o
//   chave.json velho está no histórico público e a mesma chave abre os arquivos futuros.
// Depois, numa branch apostila/..., o workflow regera simulados e baixar.html.
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { abrirPrivada, criarChave, guardarPrivada } from './modelo/cofre.mjs';

export const MINIMO = 12;

export async function trocarSenha({ arq, atual, nova, mesmaChave = false }) {
  if (!nova || nova.length < MINIMO) throw new Error(`Senha nova curta demais: use pelo menos ${MINIMO} caracteres.`);
  const chave = JSON.parse(await readFile(arq, 'utf8'));
  let pronta;
  if (mesmaChave) {
    if (!atual) throw new Error('Com --mesma-chave informe SENHA_ATUAL.');
    const pkcs8 = await abrirPrivada(chave, atual, true).catch(() => {
      throw new Error('Senha atual errada.');
    });
    chave.privada = await guardarPrivada(pkcs8, nova, chave.privada.iteracoes);
    pronta = chave;
  } else {
    pronta = await criarChave(nova, chave.privada.iteracoes);
  }
  await writeFile(arq, `${JSON.stringify(pronta, null, 2)}\n`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const { SENHA_ATUAL: atual, SENHA_NOVA: nova } = process.env;
  const mesmaChave = process.argv.includes('--mesma-chave');
  trocarSenha({ arq: new URL('./chave.json', import.meta.url), atual, nova, mesmaChave }).then(
    () => {
      if (mesmaChave) console.log('Senha trocada, mesma chave: a senha antiga ainda abre os arquivos (via histórico do git).');
      else console.log('Chave nova criada. Empurre numa branch apostila/... para cifrar de novo todos os arquivos.');
    },
    (erro) => {
      console.error(erro.message);
      console.error("Uso: SENHA_NOVA='...' node apostilas/senha.mjs");
      process.exitCode = 1;
    },
  );
}
