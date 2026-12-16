// Troca a senha das apostilas sem refazer os arquivos cifrados: só a chave privada em chave.json muda.
// Uso: SENHA_ATUAL='...' SENHA_NOVA='...' node apostilas/senha.mjs
// Sem a senha atual: SENHA_NOVA='...' node apostilas/senha.mjs --nova-chave
//   cria um par de chaves novo; o workflow cifra de novo todos os arquivos com ele.
// Depois, numa branch apostila/..., o workflow regera simulados e baixar.html com a chave nova.
import { readFile, writeFile } from 'node:fs/promises';
import { abrirPrivada, criarChave, guardarPrivada } from './modelo/cofre.mjs';

const arq = new URL('./chave.json', import.meta.url);
const { SENHA_ATUAL: atual, SENHA_NOVA: nova } = process.env;
const novaChave = process.argv.includes('--nova-chave');
if (!nova || (!atual && !novaChave)) {
  console.error("Uso: SENHA_ATUAL='...' SENHA_NOVA='...' node apostilas/senha.mjs");
  console.error("Sem a senha atual: SENHA_NOVA='...' node apostilas/senha.mjs --nova-chave");
  process.exit(1);
}
if (nova.length < 8) {
  console.error('Senha nova curta demais: use pelo menos 8 caracteres.');
  process.exit(1);
}
if (novaChave) {
  const antiga = JSON.parse(await readFile(arq, 'utf8'));
  await writeFile(arq, `${JSON.stringify(await criarChave(nova, antiga.privada.iteracoes), null, 2)}\n`);
  console.log('Chave nova criada. Empurre numa branch apostila/... para cifrar de novo todos os arquivos.');
  process.exit(0);
}
const chave = JSON.parse(await readFile(arq, 'utf8'));
let pkcs8;
try {
  pkcs8 = await abrirPrivada(chave, atual, true);
} catch {
  console.error('Senha atual errada.');
  process.exit(1);
}
chave.privada = await guardarPrivada(pkcs8, nova, chave.privada.iteracoes);
await writeFile(arq, `${JSON.stringify(chave, null, 2)}\n`);
console.log('Senha trocada. Rode o gerar (ou empurre numa branch apostila/...) para atualizar a página.');
