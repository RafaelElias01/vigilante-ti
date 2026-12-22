// Banco por concurso: nos itens já corrigidos, a certa não pode entregar a resposta por ser a mais longa.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { problemasDeTamanhoPorCapitulo } from '../modelo/equilibrio.mjs';

const ITENS = ['E9', 'E1.3']; // lista explícita: acrescentar aqui cada item que for corrigido
const questoes = JSON.parse(readFileSync(new URL('../banco/pge-rs/questoes.json', import.meta.url), 'utf8'));

test('banco PGE-RS: a certa é a mais longa em no máximo 1/3 das questões dos itens E9 e E1.3', () => {
  for (const item of ITENS) assert.ok(questoes.some((q) => q.item === item), `item ${item} sem questões`);
  const alvo = questoes.filter((q) => ITENS.includes(q.item)).map((q) => ({ ...q, capitulo: q.item }));
  assert.deepEqual(problemasDeTamanhoPorCapitulo(alvo), []);
});
