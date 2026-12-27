// Põe o conteúdo já cifrado das Provas reais e do Método CORTA no modelo de página atual, sem abrir:
// não precisa da senha nem do JSON com o texto das provas. Rode depois de mudar um modelo:
//   node apostilas/reembrulhar.mjs      (o workflow apostilas.yml também faz isso)
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { RAIZ } from './chaves.mjs';
import { montarPaginaCorta } from './corta.mjs';
import { cabecalho, deB64, idDaChave } from './modelo/cofre.mjs';
import { paraPublicar } from './modelo/montagem.mjs';
import { montarPaginaProvas } from './provas.mjs';

// O bloco cifrado, da página de agora (DADOS) ou da de antes do login por pessoa (CIFRADO, com a chave junto).
export function extrairDados(html, ancora) {
  const novo = /^const DADOS ?= ?("[A-Za-z0-9+/=]+");$/m.exec(html);
  if (novo) return JSON.parse(novo[1]);
  const antigo = /^const CIFRADO ?= ?(\{.*\});$/m.exec(html);
  if (!antigo) throw new Error('não achei o conteúdo cifrado na página');
  const { chave, dados } = JSON.parse(antigo[1]);
  if (chave.publica !== ancora) throw new Error('a página foi cifrada com outra chave');
  return dados;
}

const TIPOS = [
  { lista: 'provas.json', montar: (html, p, cifrado) => montarPaginaProvas({ id: p.id, titulo: /<title>(.*?)<\/title>/.exec(html)[1] }, { cifrado }) },
  { lista: 'corta.json', montar: (_, p, cifrado) => montarPaginaCorta(p.id, cifrado) },
];

export async function reembrulhar(destino = path.join(RAIZ, 'publicado'), ancora = null) {
  ancora ??= JSON.parse(await readFile(path.join(RAIZ, 'chave.json'), 'utf8')).publica;
  const feitos = [];
  for (const tipo of TIPOS) {
    const arqLista = path.join(destino, tipo.lista);
    const lista = await readFile(arqLista, 'utf8').then(JSON.parse, (e) => { if (e.code === 'ENOENT') return []; throw e; });
    for (const p of lista) {
      const arquivo = path.join(destino, p.arquivo);
      const html = (await readFile(arquivo, 'utf8')).replace(/\r\n/g, '\n');
      const dados = extrairDados(html, ancora);
      const { formato, chave } = cabecalho(deB64(dados));
      p.chave = formato === 1 ? await idDaChave(ancora) : chave;
      await writeFile(arquivo, paraPublicar(await tipo.montar(html, p, { ancora, dados })), 'utf8');
      feitos.push(p.arquivo);
    }
    if (lista.length) await writeFile(arqLista, `${JSON.stringify(lista, null, 2)}\n`, 'utf8');
  }
  return feitos;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  for (const nome of await reembrulhar()) console.log(`${nome}: no modelo atual`);
}
