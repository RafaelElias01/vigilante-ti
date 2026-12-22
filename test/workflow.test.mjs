// A rodada diária que falha precisa avisar o dono (issue). O GitHub só manda o e-mail padrão
// de workflow com falha, que passa batido: o publicar.yml abre uma issue.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const yml = readFileSync(path.join(RAIZ, '.github/workflows/publicar.yml'), 'utf8');

test('publicar.yml tem o passo que avisa rodada diária que falhou', () => {
  const inicio = yml.indexOf('- name: avisa rodada que falhou');
  assert.ok(inicio > 0, 'falta o passo "avisa rodada que falhou"');
  const passo = yml.slice(inicio);
  assert.match(passo, /^ {8}if: failure\(\) && github\.event_name == 'schedule'$/m);
  assert.match(passo, /gh issue create/);
  assert.match(passo, /gh issue comment/, 'falha repetida comenta na issue aberta, sem abrir outra');
  assert.match(passo, /\.title == /, 'procura a issue aberta pelo título exato');
  assert.match(passo, /\|\| gh issue create/, 'se a atribuição falhar, abre a issue mesmo assim');
  // issues: write no bloco de permissões do topo (antes de "jobs:")
  assert.match(yml.slice(0, yml.indexOf('\njobs:')), /^permissions:[\s\S]*^ {2}issues: write$/m);
});

test('o passo de falha vem depois do deploy e do aviso de vaga nova', () => {
  assert.ok(yml.indexOf('avisa rodada que falhou') > yml.indexOf('avisa vaga nova'));
});
