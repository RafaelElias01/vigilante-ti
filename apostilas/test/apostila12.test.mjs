// Erros pegos na auditoria de 23/12/2026 (docs/auditorias/auditoria-12.md): se voltarem, o teste falha.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { problemasDeEquilibrio, problemasDeTamanhoPorCapitulo } from '../modelo/equilibrio.mjs';

const raiz = new URL('../12-ingles-tecnico/', import.meta.url);
const caps = Object.fromEntries(readdirSync(new URL('capitulos/', raiz)).sort()
  .map((n) => [n.slice(0, 2), readFileSync(new URL(`capitulos/${n}`, raiz), 'utf8')]));
const questoes = JSON.parse(readFileSync(new URL('questoes.json', raiz), 'utf8'));
const classe = JSON.parse(readFileSync(new URL('../banco/pge-rs/classificacao.json', import.meta.url), 'utf8'))['12-ingles-tecnico'];
const porCapitulo = Object.keys(caps).map((n) => questoes.filter((q) => q.capitulo.startsWith(n)));
const texto = (h) => h.replace(/<[^>]+>/g, ' ').replace(/&quot;/g, '"');
const palavras = (s) => s.toLowerCase().match(/[\p{L}\p{N}']+/gu) ?? [];
const certaDe = (q) => q.alternativas[q.correta];
const erradasDe = (q) => q.alternativas.filter((_, i) => i !== q.correta);

test('nenhuma questão repete cinco palavras seguidas do capítulo', () => {
  const doCapitulo = new Set();
  for (const h of Object.values(caps)) {
    const p = palavras(texto(h));
    for (let i = 0; i + 5 <= p.length; i++) doCapitulo.add(p.slice(i, i + 5).join(' '));
  }
  const repetidas = [];
  for (const q of questoes) {
    for (const s of [q.enunciado, ...q.alternativas]) {
      const p = palavras(s);
      for (let i = 0; i + 5 <= p.length; i++) {
        const g = p.slice(i, i + 5).join(' ');
        if (doCapitulo.has(g)) repetidas.push(`${q.id}: ${g}`);
      }
    }
  }
  assert.deepEqual(repetidas, []);
});

test('textos longos e formatos da banca', () => {
  const longos = new Set(questoes.map((q) => q.enunciado.split('\n\n').slice(0, -1).join('\n\n')).filter((t) => palavras(t).length >= 300));
  assert.ok(longos.size >= 2, `${longos.size} textos longos`);
  const conta = (re) => questoes.filter((q) => re.test(q.enunciado)).length;
  assert.ok(conta(/true \(T\) or false \(F\)/) >= 2, 'V ou F');
  assert.ok(conta(/\nI\. [\s\S]*\nIII\. /) >= 3, 'assertivas');
  assert.ok(conta(/NOT answered/) >= 2, 'não respondida');
  assert.ok(conta(/EXCEPT/) >= 2, 'EXCEPT');
  assert.ok(conta(/____/) >= 6, 'lacunas');
});

test('gabarito sem padrão e três níveis em todo capítulo', () => {
  assert.deepEqual(problemasDeEquilibrio(questoes), []);
  assert.deepEqual(problemasDeTamanhoPorCapitulo(questoes), []);
  for (let l = 0; l < 5; l++) {
    const fatia = questoes.filter((q) => q.correta === l).length / questoes.length;
    assert.ok(fatia >= 0.14 && fatia <= 0.26, `letra ${l}: ${fatia}`);
  }
  const unica = (f) => questoes.filter((q) => q.alternativas.every((a, i) => i === q.correta || f(a.length, certaDe(q).length))).length / questoes.length;
  assert.ok(unica((o, c) => o < c) <= 0.2, 'a certa é a mais longa demais');
  assert.ok(unica((o, c) => o > c) <= 0.2, 'a certa é a mais curta demais');
  for (const q of porCapitulo) assert.deepEqual([...new Set(q.map((x) => classe[x.id][1]))].sort(), ['dificil', 'facil', 'media'], q[0].capitulo);
  assert.deepEqual(Object.keys(classe).sort(), questoes.map((x) => x.id).sort());
});

test('a certa não se denuncia pela explicação colada nem por palavra absoluta', () => {
  const explica = /\b(because|which means|since|so that)\b|,\s*which\b/i;
  for (const q of questoes) {
    const n = erradasDe(q).filter((a) => explica.test(a)).length;
    assert.ok(!(n === 4 && !explica.test(certaDe(q))), `${q.id}: a certa é a única sem explicação`);
    assert.ok(!(n === 0 && explica.test(certaDe(q))), `${q.id}: a certa é a única com explicação`);
  }
  const absoluta = /\b(only|all|always|never|forever|automatically|immediately|every|completely|without|none|neither|no|because)\b/i;
  const normais = questoes.filter((q) => !q.alternativas.every((a) => /^(Only |I, II)/.test(a)));
  const taxa = (l) => l.filter((a) => absoluta.test(a)).length / l.length;
  const erradas = taxa(normais.flatMap(erradasDe));
  const certas = taxa(normais.map(certaDe));
  assert.ok(erradas <= certas + 0.04, `erradas ${erradas.toFixed(2)}, certas ${certas.toFixed(2)}`);
});

test('assertivas e V ou F: a votação não entrega o gabarito', () => {
  const itens = (a) => a.replace(/^Only /, '').replace(/\.$/, '').split(/, | and /);
  const assertivas = questoes.filter((q) => q.alternativas.every((a) => /^(Only |I, II)/.test(a)));
  const tamanhos = new Set();
  for (const q of assertivas) {
    const sets = q.alternativas.map(itens);
    assert.ok(sets.filter((s) => s.length === sets[q.correta].length).length >= 2, `${q.id}: a certa é a única com essa quantidade`);
    tamanhos.add(sets[q.correta].length);
  }
  assert.ok(tamanhos.size >= 2, 'a certa tem sempre a mesma quantidade de itens');
  const vf = questoes.filter((q) => q.alternativas.every((a) => /^[TF]( – [TF])+$/.test(a)));
  assert.equal(new Set(vf.map(certaDe)).size, vf.length, 'sequência certa repetida');
  for (const q of vf) {
    const alts = q.alternativas.map((a) => a.split(' – '));
    const votos = alts.map((a) => a.reduce((v, t, i) => v + alts.filter((o) => o[i] === t).length, 0));
    assert.ok(votos[q.correta] < Math.max(...votos), `${q.id}: a certa é a sequência de maioria`);
  }
});

test('comentário explica a certa e cada errada, sem citar posição', () => {
  for (const q of questoes) {
    assert.ok(q.comentario.startsWith(`Certa: "${certaDe(q)}" `), `${q.id}: comentário não abre pela certa`);
    for (const a of erradasDe(q)) assert.ok(q.comentario.includes(`\n"${a}": `), `${q.id}: falta explicar "${a}"`);
    assert.doesNotMatch(q.comentario, /alternativas? [A-E]\b|\bletra [A-E]\b|(a|na) (primeira|segunda|terceira|quarta|quinta) (alternativa|opção)/i, q.id);
    assert.equal(new Set(q.alternativas).size, 5, q.id);
  }
});

test('capítulos: sem frequência inventada, com pegadinhas ligadas à banca, exemplos e resumo', () => {
  const frequencia = /mais cobrad|a banca (troca|adora)|as bancas (adoram|cobram)|pegadinha preferida|que caem|caem em prova|é exatamente isso que a banca|aparecem muito em quest/i;
  for (const [n, h] of Object.entries(caps)) {
    assert.doesNotMatch(h, frequencia, `capítulo ${n}`);
    const i = h.indexOf('<h3>Pegadinhas');
    assert.ok(i > 0, `capítulo ${n}: sem pegadinhas`);
    const bloco = h.slice(i, h.indexOf('<div', i));
    assert.match(bloco, /Fundatec/, n);
    assert.ok((bloco.match(/✘ <strong>Errado:<\/strong>.*✔ <strong>Certo:<\/strong>/g) ?? []).length >= 4, n);
    for (const svg of h.match(/<svg[\s\S]*?<\/svg>/g)) assert.match(svg, /<title>/, n);
    assert.match(h, /class="resumo"/, n);
  }
});

test('o que faltava na auditoria está ensinado', () => {
  for (const p of [/Artigos: a, an, the/, /<h3>Preposições<\/h3>/, /depend on/]) assert.match(caps['02'], p);
  assert.match(caps['03'], /PEP 257/);
  for (const p of [/Yet<\/strong>/, /Despite<\/strong>/, /nem sempre é o certo/]) assert.match(caps['05'], p);
  assert.doesNotMatch(caps['05'], /substantivo mais próximo que/);
  for (const p of [/command not found/, /RFC 9110/, /pode tentar outras/]) assert.match(caps['07'], p);
  assert.doesNotMatch(caps['07'] + questoes.map((q) => q.comentario).join(), /autenticar de novo não muda|403 Forbidden nega mesmo autenticado/);
  for (const p of [/Quick start/, /Borrowing equipment/, /README\./, /Man page\./, /FAQ\./]) assert.match(caps['08'], p);
});
