import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { access, readFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

const RAIZ = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');

// Já faltou a baixar.html no site montado: a página apontava para um 404.
test('todo link de apostila da página existe no site montado', async () => {
  const site = path.join(RAIZ, 'saida', 'offline', 'site');
  await rm(site, { recursive: true, force: true }); // sobra de rodada anterior esconderia o 404
  execFileSync(process.execPath, ['src/cli.mjs', '--offline'], { cwd: RAIZ, stdio: 'pipe' });
  const pagina = await readFile(path.join(site, 'index.html'), 'utf8');
  const links = [...pagina.matchAll(/href="(apostilas\/[^"#]+)/g)].map((m) => m[1]);
  // Cada página interna apontada pela inicial existe, e os links dela também.
  const internas = [...pagina.matchAll(/href="((?:concurso|preparo)-[^"#]+\.html)"/g)].map((m) => m[1]);
  // O ensaio usa a data de hoje: o concurso do exemplo um dia encerra, então só o preparo é garantido.
  assert.ok(internas.some((n) => n.startsWith('preparo-')));
  for (const nome of new Set(internas)) {
    const interna = await readFile(path.join(site, nome), 'utf8');
    assert.ok(interna.includes('href="index.html#'), nome);
    assert.ok(interna.includes('<a class="nome" href="index.html">'), `${nome}: o nome no topo não volta à inicial`);
    links.push(...[...interna.matchAll(/href="(apostilas\/[^"#]+)/g)].map((m) => m[1]));
  }
  // As imagens que o estilo usa (o fundo) também vão para o site montado.
  const estilo = await readFile(path.join(site, 'estilo.css'), 'utf8');
  const imagens = [...estilo.matchAll(/url\(([^)":]+)\)/g)].map((m) => m[1]);
  assert.ok(imagens.includes('fundo.webp'));
  links.push(...imagens);
  assert.ok(links.includes('apostilas/baixar.html'));
  // A 404 é servida em qualquer caminho: o nome no topo precisa do endereço a partir da raiz do site.
  assert.ok((await readFile(path.join(site, '404.html'), 'utf8')).includes('<a class="nome" href="/vigilante-ti/index.html">'));
  for (const link of new Set(links)) await access(path.join(site, link));
});
