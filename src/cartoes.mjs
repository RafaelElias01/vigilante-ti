// Cartões visuais (config/cartoes.json). O treino de cada tópico são as questões do capítulo dele na apostila.
import { readFile } from 'node:fs/promises';
import path from 'node:path';

export async function carregarCartoes(raiz) {
  const dados = JSON.parse(await readFile(path.join(raiz, 'config', 'cartoes.json'), 'utf8'));
  for (const a of dados.apostilas) {
    const banco = JSON.parse(await readFile(path.join(raiz, 'apostilas', a.pasta, 'questoes.json'), 'utf8'));
    a.treinos = {};
    for (const { tema } of a.cartoes) {
      const capitulo = a.capitulos[tema - 1];
      a.treinos[tema] = banco.filter((q) => q.capitulo === capitulo);
      if (!a.treinos[tema].length) throw new Error(`cartoes.json: tópico ${tema} sem questões no capítulo ${capitulo}`);
    }
  }
  return dados;
}
