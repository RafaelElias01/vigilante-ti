// Cartões visuais (config/cartoes.json): as questões são as da própria apostila, citadas pelo id.
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export async function carregarCartoes(raiz) {
  const dados = JSON.parse(await readFile(path.join(raiz, 'config', 'cartoes.json'), 'utf8'));
  for (const a of dados.apostilas) {
    const banco = JSON.parse(await readFile(path.join(raiz, 'apostilas', a.pasta, 'questoes.json'), 'utf8'));
    for (const c of a.cartoes) {
      c.questoes = c.questoes.map((id) => {
        const q = banco.find((x) => x.id === id && x.capitulo === c.capitulo);
        if (!q) throw new Error(`cartoes.json: questão ${id} não existe no capítulo ${c.capitulo}`);
        return q;
      });
    }
  }
  return dados;
}
