import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { access, readFile } from 'node:fs/promises';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

// Já faltou a baixar.html no site montado: a página apontava para um 404.
test('todo link de apostila da página existe no site montado', async () => {
  execFileSync(process.execPath, ['src/cli.mjs', '--offline'], { cwd: RAIZ, stdio: 'ignore' });
  const site = path.join(RAIZ, 'saida', 'offline', 'site');
  const pagina = await readFile(path.join(site, 'index.html'), 'utf8');
  const links = [...pagina.matchAll(/href="(apostilas\/[^"#]+)/g)].map((m) => m[1]);
  assert.ok(links.includes('apostilas/baixar.html'));
  for (const link of new Set(links)) await access(path.join(site, link));
});
