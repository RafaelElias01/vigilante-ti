// Código comprido não pode alargar a página: sem quebra, o Chromium encolhe o PDF inteiro
// para caber (aconteceu nas apostilas 09 e 10, com o corpo a 2/3 do tamanho).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('bloco de código quebra a linha no PDF', async () => {
  const css = await readFile(new URL('../modelo/estilo.css', import.meta.url), 'utf8');
  assert.match(css, /(^|\})\s*pre\s*\{[^}]*white-space:\s*pre-wrap/m);
});
