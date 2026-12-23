// Padrões e erros pegos na auditoria de 23/12/2026 (docs/auditorias/auditoria-11.md): se voltarem, o teste falha.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { problemasDeEquilibrio, problemasDeTamanhoPorCapitulo } from '../modelo/equilibrio.mjs';

const raiz = new URL('../11-governanca-de-ti/', import.meta.url);
const questoes = JSON.parse(readFileSync(new URL('questoes.json', raiz), 'utf8'));
const caps = Object.fromEntries(
  readdirSync(new URL('capitulos/', raiz)).map((n) => [n.slice(0, 2), readFileSync(new URL(`capitulos/${n}`, raiz), 'utf8')]),
);
const classe = JSON.parse(readFileSync(new URL('../banco/pge-rs/classificacao.json', import.meta.url), 'utf8'))['11-governanca-de-ti'];
const Q = Object.fromEntries(questoes.map((q) => [q.id, q]));
const doCap = (n) => questoes.filter((q) => q.capitulo.startsWith(n));
const certa = (q) => q.alternativas[q.correta];
const itens = (a) => (/^(Apenas |I, II)/.test(a) ? a.replace(/^Apenas /, '').replace(/\.$/, '').split(/, | e /) : null);
const combinadas = questoes.filter((q) => q.alternativas.every(itens));

test('afirmativas: I a IV, de 1 a 4 verdadeiras, sem afirmativa fixa', () => {
  assert.ok(combinadas.length >= 11);
  const porTamanho = [0, 0, 0, 0, 0];
  const porItem = { I: 0, II: 0, III: 0, IV: 0 };
  let votos = 0;
  for (const q of combinadas) {
    assert.match(q.enunciado, /\nIV\. /, q.id);
    const sets = q.alternativas.map(itens);
    const k = sets[q.correta].length;
    porTamanho[k]++;
    for (const i of sets[q.correta]) porItem[i]++;
    const trios = sets.filter((s) => s.length === 3).length;
    assert.notEqual(trios, 1, `${q.id}: um trio só`);
    if (k < 4) assert.ok(sets.filter((s) => s.length === k).length >= 2, `${q.id}: a certa é a única com ${k} itens`);
    else assert.ok(trios >= 2, `${q.id}: "todas" certa pede trios entre as erradas`);
    const v = sets.map((s) => s.reduce((t, i) => t + sets.filter((o) => o.includes(i)).length, 0) / s.length);
    const max = Math.max(...v);
    if (v[q.correta] === max) votos += 1 / v.filter((n) => n === max).length;
  }
  for (let k = 1; k <= 4; k++) assert.ok(porTamanho[k] >= 2 && porTamanho[k] / combinadas.length <= 0.45, `${k} verdadeiras: ${porTamanho[k]}`);
  for (const [i, n] of Object.entries(porItem)) assert.ok(n / combinadas.length <= 0.7 && n / combinadas.length >= 0.25, `${i} verdadeira em ${n}`);
  assert.ok(combinadas.some((q) => certa(q) === 'Apenas III e IV.'));
  assert.ok(combinadas.some((q) => q.alternativas.some((a, i) => /^I, II, III/.test(a) && i !== q.correta)));
  assert.ok(votos / combinadas.length <= 0.4, `votação acerta ${votos.toFixed(1)}`);
});

test('gabarito: letras como ao acaso', () => {
  assert.deepEqual(problemasDeEquilibrio(questoes), []);
  const seguidas = questoes.slice(1).filter((q, i) => q.correta === questoes[i].correta).length / (questoes.length - 1);
  assert.ok(seguidas > 0.1 && seguidas < 0.3, `letra repetida em sequência em ${seguidas.toFixed(2)}`);
  for (let l = 0; l < 5; l++) {
    const parte = questoes.filter((q) => q.correta === l).length / questoes.length;
    assert.ok(parte > 0.12 && parte < 0.3, `letra ${'ABCDE'[l]} em ${parte.toFixed(2)}`);
  }
  for (const n of Object.keys(caps)) {
    const c = doCap(n);
    assert.ok(c.slice(1).some((q, i) => q.correta === c[i].correta), `capítulo ${n}: nenhuma letra repetida em seguida`);
  }
});

test('o tamanho não denuncia a certa', () => {
  assert.deepEqual(problemasDeTamanhoPorCapitulo(questoes), []);
  const unica = (lista, f) => lista.filter((q) => q.alternativas.every((a, i) => i === q.correta || f(a.length, certa(q).length))).length / lista.length;
  assert.ok(unica(questoes, (o, c) => o < c) <= 0.22, 'a certa é a mais longa demais');
  assert.ok(unica(questoes, (o, c) => o > c) <= 0.25, 'a certa é a mais curta demais');
  for (const n of Object.keys(caps)) assert.ok(unica(doCap(n), (o, c) => o > c) <= 1 / 3, `capítulo ${n}: certa mais curta`);
  for (const q of questoes) {
    const segunda = Math.max(...q.alternativas.filter((_, i) => i !== q.correta).map((a) => a.length));
    const c = certa(q).length;
    assert.ok(c - segunda <= 10 || c <= segunda * 1.15, `${q.id}: certa muito mais longa (${c} contra ${segunda})`);
  }
});

test('nem justificativa colada nem palavra absoluta nas alternativas', () => {
  const marca = /(?<!\p{L})(porque|pois|apenas|somente|sempre|nunca|jamais|exclusiv\p{L}*|obrigat\p{L}*|substitu\p{L}*|dispensa\p{L}*|nenhum\p{L}*|unicamente)(?!\p{L})/iu;
  for (const q of questoes.filter((x) => !combinadas.includes(x))) {
    for (const a of q.alternativas) assert.doesNotMatch(a, marca, q.id);
  }
});

test('relacione, V/F e listas: a votação por posição não entrega', () => {
  const seqs = questoes.filter((q) => q.alternativas.every((a) => a.includes(' – ') && !/^\S+ – [A-ZÁ][a-zá-ú]/.test(a)));
  assert.ok(seqs.length >= 8, `${seqs.length}`);
  for (const q of seqs) {
    const alts = q.alternativas.map((a) => a.replace(/\.$/, '').split(' – '));
    const v = alts.map((a) => a.reduce((t, p, i) => t + alts.filter((o) => o[i] === p).length, 0));
    assert.ok(v.some((x) => x > v[q.correta]), `${q.id}: a certa é a sequência de maioria`);
  }
});

test('comentário explica cada errada, sem posição e sem nota interna', () => {
  for (const q of questoes) {
    assert.doesNotMatch(q.comentario, /[Aa]lternativa [A-E]\b|[Ll]etra [A-E]\b|(primeira|segunda|terceira|quarta|quinta|última) (alternativa|opção|finalidade)|(Primeira|Segunda|Terceira|Quarta):/, q.id);
    assert.doesNotMatch(`${q.enunciado} ${q.comentario}`, /[Cc]onferid[oa]|não abert[oa]|apostila \d|nesta base/, q.id);
    if (combinadas.includes(q)) {
      for (const r of ['I', 'II', 'III', 'IV']) assert.match(q.comentario, new RegExp(`Assertiva ${r}: (correta|errada)\\. `), q.id);
    } else {
      q.alternativas.forEach((a, i) => { if (i !== q.correta) assert.ok(q.comentario.includes(`- ${a} — `), `${q.id}: sem motivo para "${a}"`); });
    }
  }
});

test('uma questão não entrega outra, nem repete caso', () => {
  assert.doesNotMatch(Q.G501.alternativas.join(' '), /aplicativos|benefícios|responsabilidades/);
  assert.doesNotMatch(Q.G017.enunciado, /escopo e aplicabilidade/);
  assert.doesNotMatch(Q.G208.enunciado, /reinicia|toda semana|todo mês o sistema/i);
  const certificacao = questoes.filter((q) => /20000-1\.?$/.test(certa(q)));
  assert.equal(certificacao.length, 1, certificacao.map((q) => q.id).join());
  assert.doesNotMatch(Q.G027.alternativas.join(' '), /problemas|[Gg]erenciar mudanças/);
  assert.doesNotMatch(Q.G032.enunciado, /termo de abertura/i);
  assert.notEqual(certa(Q.G306), 'confidencialidade.');
  assert.doesNotMatch(certa(Q.G308), /^(0|2|3) /);
});

test('três níveis em todo capítulo e lacunas presentes', () => {
  for (const n of Object.keys(caps)) {
    assert.deepEqual([...new Set(doCap(n).map((q) => classe[q.id][1]))].sort(), ['dificil', 'facil', 'media'], `níveis do capítulo ${n}`);
  }
  assert.ok(questoes.some((q) => /Complete:/.test(q.enunciado)));
});

test('respostas que a auditoria achou faltando estão ensinadas', () => {
  const exige = {
    '01': [/direitos de decisão/, /Monarquia de negócio/, /Monarquia de TI/, /[Ff]ederal/, /[Dd]uopólio/, /[Ff]eudal/, /[Aa]narquia/],
    '02': [/Tipo I\b/, /Tipo II\b/, /Tipo III/, /[Hh]elp [Dd]esk/, /ISO\/IEC 20000-1:2005/],
    '03': [/9126/, /requisição de serviço/],
    '05': [/definir o escopo, refinar os objetivos/, /preditivo/, /adaptativo/, /Gantt/, /término para início/, /linha de base do escopo/i, /pacote de trabalho/i, /Pareto/, /[Mm]atriz fraca/, /forte/, /100 × 45 ÷ 40/],
  };
  for (const [n, padroes] of Object.entries(exige)) for (const p of padroes) assert.match(caps[n], p, `capítulo ${n}: ${p}`);
});

test('pegadinhas errado → certo ligadas à banca, desenho com título e sem texto de bastidor', () => {
  for (const [n, h] of Object.entries(caps)) {
    const inicio = h.indexOf('<h3>Pegadinhas');
    assert.ok(inicio >= 0, `capítulo ${n}: sem pegadinhas`);
    const bloco = h.slice(inicio);
    assert.ok((bloco.match(/✘ <strong>Errado:<\/strong>.*✔ <strong>Certo:<\/strong>/g) ?? []).length >= 4, `capítulo ${n}: pegadinhas`);
    assert.match(bloco.slice(0, bloco.indexOf('<div')), /Fundatec/, `capítulo ${n}: banca`);
    for (const svg of h.match(/<svg[\s\S]*?<\/svg>/g)) assert.match(svg, /<title>/, n);
    assert.doesNotMatch(h, /dasarpai|IT Process Maps|refeita em|este capítulo não conferiu|não foram? (conferid|abert)|amostra gratuita|que (mais )?cai\b|A banca cobra|formatos de cobrança mais prováveis/i, `capítulo ${n}`);
    const resumo = h.slice(h.lastIndexOf('class="resumo"'));
    const linhas = resumo.match(/<li>/g).length;
    assert.ok(linhas >= 5 && linhas <= 12, `resumo do capítulo ${n}: ${linhas} linhas`);
  }
});

// Revisão do PR 94.
test('letras espalhadas dentro de cada capítulo', () => {
  for (const n of Object.keys(caps)) {
    const c = doCap(n);
    const v = [0, 1, 2, 3, 4].map((l) => c.filter((q) => q.correta === l).length).sort((a, b) => b - a);
    assert.ok(v[4] >= 1, `capítulo ${n}: letra que nunca é a certa`);
    assert.ok(v[0] / c.length <= 0.3, `capítulo ${n}: uma letra em ${v[0]} de ${c.length}`);
    assert.ok((v[0] + v[1]) / c.length <= 0.55, `capítulo ${n}: duas letras em ${v[0] + v[1]} de ${c.length}`);
  }
});

test('relacione e V/F: colunas embaralhadas e sequência que não se repete', () => {
  const seqs = questoes.filter((q) => /\n\( \) /.test(q.enunciado)).map(certa);
  for (const s of seqs) assert.doesNotMatch(s, /^1 – 2 – 3 – 4/);
  for (const [a, b] of [['G011', 'G031'], ['G032', 'G608'], ['G005', 'G023']]) assert.notEqual(certa(Q[a]), certa(Q[b]), `${a} e ${b}`);
});

test('erros da revisão do PR 94 não voltam', () => {
  assert.doesNotMatch(Q.G305.comentario, /III: correta\. Eficácia/);
  assert.doesNotMatch(Q.G313.enunciado, /qualidade/i);
  assert.doesNotMatch(Q.G214.alternativas.join(' '), /avaliação de produtos/);
  assert.doesNotMatch(Q.G615.enunciado, /mais resultados/);
  for (const q of questoes) assert.doesNotMatch(q.comentario, /As outras:/, q.id);
});
