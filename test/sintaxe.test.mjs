// Edição por script já transformou "\n" em quebra de linha real dentro de uma string.
// O cli.mjs não é importado por nenhum teste: aqui todo arquivo é conferido.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { readdirSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

test('todo arquivo .mjs de src, visual, test e apostilas tem sintaxe válida', () => {
  const arquivos = ['src', 'visual', 'test', 'apostilas'].flatMap((pasta) =>
    readdirSync(path.join(RAIZ, pasta), { recursive: true })
      .filter((nome) => nome.endsWith('.mjs'))
      .map((nome) => path.join(RAIZ, pasta, nome)),
  );
  assert.ok(arquivos.length > 10);
  for (const arquivo of arquivos) {
    assert.doesNotThrow(() => execFileSync(process.execPath, ['--check', arquivo], { stdio: 'pipe' }), arquivo);
  }
});
