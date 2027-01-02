// O GitHub (Linux) não tem a letra do modelo (Segoe UI) e o PDF gerado lá sai maior (a 03 foi de 128 para 141).
// Não roda no apostilas.yml, que gera justamente ali; roda no PC e nos testes do PR, e barra o merge.
// Conteúdo novo que aumente mesmo a apostila: atualizar o número aqui, depois de gerar no Windows.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const PAGINAS = [108, 116, 128, 127, 99, 115, 92, 100, 108, 159, 69, 33, 67, 43, 22, 36, 28];
const FOLGA = 1.05;

test('apostilas publicadas não saíram de uma geração com outra letra', { skip: process.env.GITHUB_WORKFLOW === 'apostilas' }, () => {
  const lista = JSON.parse(readFileSync(new URL('../apostilas/publicado/lista.json', import.meta.url), 'utf8'));
  for (const a of lista.apostilas ?? lista) {
    const base = PAGINAS[a.numero - 1];
    assert.ok(base, `apostila ${a.numero} sem número de referência em PAGINAS`);
    assert.ok(a.paginas <= base * FOLGA, `apostila ${a.numero}: ${a.paginas} páginas (esperado até ${Math.floor(base * FOLGA)}). Gerar no Windows.`);
  }
});
