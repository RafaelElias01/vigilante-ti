// Trecho citado numa questão tem de existir no texto-base (e na linha indicada).
// Só confere o que é citação sem ambiguidade, para não dar falso positivo:
//  - "trecho" (l. NN)  e alternativa que é só um termo seguido de (l. NN);
//  - em questão com 'Leia: "..."', alternativa que é só um trecho entre aspas.
// Uma substituição proposta ("x" por "y") não leva (l. NN) no "y" e fica de fora.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const limpa = (s) => s.toLowerCase().replace(/\s+/g, ' ').replace(/^[\s.,:;]+|[\s.,:;]+$/g, '');

export function citacoesSemTexto(q) {
  const erros = [];
  const linhas = new Map([...q.enunciado.matchAll(/^(\d\d)  (.*)$/gm)].map((m) => [Number(m[1]), m[2]]));
  if (linhas.size) {
    const tudo = limpa([...linhas.values()].join(' '));
    const confere = (trecho, de, ate) => {
      const onde = [];
      for (let n = Number(de); n <= Number(ate ?? de); n++) onde.push(linhas.get(n) ?? '');
      for (const parte of trecho.split('[...]').map(limpa).filter(Boolean)) {
        if (!tudo.includes(parte)) erros.push(`${q.id}: "${parte}" não está no texto`);
        else if (!limpa(onde.join(' ')).includes(parte)) erros.push(`${q.id}: "${parte}" não está na linha ${de}${ate ? `-${ate}` : ''}`);
      }
    };
    const pergunta = q.enunciado.split('\n').filter((l) => !/^\d\d  /.test(l)).join('\n');
    for (const s of [pergunta, ...q.alternativas]) {
      for (const m of s.matchAll(/"([^"]+)"[,:]? \(l\. (\d\d)(?:-(\d\d))?\)/g)) confere(m[1], m[2], m[3]);
    }
    for (const a of q.alternativas) {
      const m = a.match(/^(?:os?|as?) ([^"()]+) \(l\. (\d\d)(?:-(\d\d))?\)\.?$/);
      if (m) confere(m[1], m[2], m[3]);
    }
  }
  const leia = q.enunciado.match(/^Leia: "([^"]+)"/);
  if (leia) {
    for (const a of q.alternativas) {
      const m = a.match(/^"([^"]+)"\.?$/);
      if (m && !limpa(leia[1]).includes(limpa(m[1]))) erros.push(`${q.id}: "${m[1]}" não está no trecho`);
    }
  }
  return erros;
}

test('trecho citado em questão com texto-base existe no texto', () => {
  const erros = [];
  for (const pasta of readdirSync(raiz).filter((p) => /^\d\d-/.test(p))) {
    const arq = `${raiz}/${pasta}/questoes.json`;
    if (existsSync(arq)) erros.push(...JSON.parse(readFileSync(arq, 'utf8')).flatMap(citacoesSemTexto));
  }
  assert.deepEqual(erros, []);
});

test('a conferência de citação acusa erro plantado', () => {
  const enunciado = 'Texto: x\n01  A culpa era das telas,\n02  diziam.';
  const q = { id: 'X', enunciado, alternativas: ['as telas (l. 01).', 'os ruídos das telas (l. 01).', '"culpa" (l. 02): y'] };
  assert.equal(citacoesSemTexto(q).length, 2);
});
