import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

const ler = async (nome) => (await readFile(new URL(`../apostilas/modelo/${nome}`, import.meta.url), 'utf8')).replace(/\r\n/g, '\n');

// Cookies bloqueados: tocar no armazenamento dá erro e a página não pode parar por isso.
test('a entrada funciona com o armazenamento bloqueado', async () => {
  const { guarda } = await import('../apostilas/modelo/entrada.mjs');
  globalThis.indexedDB = { open() { throw new Error('SecurityError'); } };
  try {
    assert.equal(await guarda.ler('x'), undefined);
    await guarda.gravar('x', 1);
    assert.equal(await guarda.ler('x'), 1, 'vale enquanto a página está aberta');
    await guarda.apagar('x');
    assert.equal(await guarda.ler('x'), undefined);
  } finally {
    delete globalThis.indexedDB;
  }
});

test('nenhuma página guarda a senha: a entrada é uma só e só ela mexe no login', async () => {
  for (const nome of ['baixar.html', 'simulado.html', 'banco.html', 'provas.html', 'corta.html', 'cronograma.html']) {
    const html = await ler(nome);
    assert.doesNotMatch(html, /sessionStorage|abrirPrivada|id="senha"|vigilante-senha/, nome);
    assert.match(html, /__ENTRADA__[\s\S]*__ACESSO__[\s\S]*entrada\(\{/, nome);
  }
  assert.doesNotMatch(await ler('entrada.mjs'), /(gravar|setItem)\([^)]*senha/);
});
