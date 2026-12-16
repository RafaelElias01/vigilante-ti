import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';

// Cookies bloqueados: tocar em sessionStorage dá erro e a página não pode parar por isso.
for (const nome of ['baixar.html', 'simulado.html']) {
  test(`${nome} funciona com o armazenamento bloqueado`, async () => {
    const html = (await readFile(new URL(`../apostilas/modelo/${nome}`, import.meta.url), 'utf8')).replace(/\r\n/g, '\n');
    const bloco = /const memoria = \{[\s\S]*?\n\};/.exec(html)[0];
    const bloqueado = () => { throw new Error('SecurityError'); };
    const memoria = new Function('sessionStorage', `${bloco} return memoria;`)({ getItem: bloqueado, setItem: bloqueado, removeItem: bloqueado });
    assert.equal(memoria.ler(), '');
    memoria.gravar('x');
    memoria.apagar();
    assert.equal(html.replace(bloco, '').includes('sessionStorage.'), false, 'acesso fora da guarda');
  });
}
