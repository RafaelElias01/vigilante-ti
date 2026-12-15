// Troca a senha das apostilas sem refazer os arquivos cifrados: só a chave privada em chave.json muda.
// Uso: SENHA_ATUAL='...' SENHA_NOVA='...' node apostilas/senha.mjs
// Depois, numa branch apostila/..., o workflow regera simulados e baixar.html com a chave nova.
import { readFile, writeFile } from 'node:fs/promises';
import { abrirPrivada, guardarPrivada } from './modelo/cofre.mjs';

const arq = new URL('./chave.json', import.meta.url);
const { SENHA_ATUAL: atual, SENHA_NOVA: nova } = process.env;
if (!atual || !nova) {
  console.error("Uso: SENHA_ATUAL='...' SENHA_NOVA='...' node apostilas/senha.mjs");
  process.exit(1);
}
if (nova.length < 16) {
  console.error('Senha nova curta demais: use pelo menos 16 caracteres (ex.: cinco ou seis palavras).');
  process.exit(1);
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
