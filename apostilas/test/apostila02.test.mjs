// Erros pegos na auditoria de 22/12/2026 (docs/auditorias/auditoria-02.md): se voltarem, o teste falha.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { problemasDeEquilibrio, problemasDeTamanhoPorCapitulo } from '../modelo/equilibrio.mjs';

const raiz = new URL('../02-raciocinio-logico/', import.meta.url);
const nomes = readdirSync(new URL('capitulos/', raiz)).sort();
const caps = Object.fromEntries(nomes.map((n) => [n.slice(0, 2), readFileSync(new URL(`capitulos/${n}`, raiz), 'utf8')]));
const questoes = JSON.parse(readFileSync(new URL('questoes.json', raiz), 'utf8'));
const doCap = (n) => questoes.filter((q) => q.capitulo.startsWith(n));
const q = Object.fromEntries(questoes.map((x) => [x.id, x]));

test('ordem de estudo: números e problemas primeiro, lógica formal no fim', () => {
  assert.deepEqual(nomes.map((n) => n.replace(/\.html$/, '')), [
    '01-numeros-fracoes-e-medidas', '02-equacoes-sistemas-e-medias', '03-razao-proporcao-e-porcentagem',
    '04-montar-numeros-e-tabelas', '05-problemas-de-logica', '06-conjuntos', '07-analise-combinatoria',
    '08-probabilidade', '09-sequencias-e-padroes', '10-proposicoes-e-conectivos', '11-tabela-verdade',
    '12-equivalencias-e-negacoes', '13-quantificadores-e-diagramas', '14-argumentos-e-validade',
  ]);
  for (const n of ['10', '11', '12', '13', '14']) assert.ok(doCap(n).length <= 9, `capítulo ${n} menor`);
});

test('todo capítulo abre com a marca, diz como a banca cobra, tem pegadinhas, esquema e resumo', () => {
  for (const [n, h] of Object.entries(caps)) {
    assert.match(h, /<\/h2>\s*<p class="marca">[★●◐] Prioridade \d · .* · ordem de estudo: \d+º\.<\/p>/, `capítulo ${n}: marca`);
    assert.match(h, /<h3>Como a banca cobra<\/h3>/, `capítulo ${n}: como a banca cobra`);
    const bloco = h.slice(h.indexOf('<h3>Pegadinhas'));
    assert.ok(h.includes('<h3>Pegadinhas'), `capítulo ${n}: pegadinhas`);
    assert.ok((bloco.match(/✘ <strong>Errado:<\/strong>.*✔ <strong>Certo:<\/strong>/g) ?? []).length >= 4, `capítulo ${n}: 4 pegadinhas`);
    assert.match(bloco.slice(0, bloco.indexOf('<div')), /FCC/, `capítulo ${n}: pegadinhas ligadas à banca`);
    assert.match(h, /<svg[\s\S]*?<title>/, `capítulo ${n}: esquema`);
    const resumo = h.slice(h.indexOf('class="resumo"'));
    assert.ok((resumo.match(/<li>/g) ?? []).length >= 7, `capítulo ${n}: resumo`);
  }
});

test('o que mais caiu na amostra da FCC está ensinado', () => {
  assert.match(caps['02'], /incógnita/);
  assert.match(caps['02'], /[Mm]édia ponderada/);
  assert.match(caps['02'], /1\/6 \+ 1\/4/); // trabalho em conjunto
  assert.match(caps['04'], /[Cc]riptoaritmética/);
  assert.match(caps['01'], /divisor × quociente \+ resto/);
  assert.match(caps['05'], /diametralmente oposto/);
  assert.match(caps['09'], /[Dd]iscriminação de elementos/);
  assert.match(caps['09'], /[Ff]ormação de conceitos/);
  assert.match(caps['03'], /composta/);
});

test('questões que cobravam o que não era ensinado', () => {
  for (const id of ['R126', 'R129', 'R133']) assert.equal(q[id].capitulo, '02-equacoes-sistemas-e-medias', id);
  for (const id of ['R139', 'R168', 'R169']) {
    assert.doesNotMatch(`${q[id].enunciado} ${q[id].comentario}`, /Pitágoras|hipotenusa|escala|área/i, id);
  }
});

test('sem comentário de molde e sem errada sem explicação', () => {
  for (const x of questoes) {
    assert.match(x.comentario, /^Certa: /, `${x.id}: começa pela certa`);
    assert.doesNotMatch(x.comentario, /Sobre as demais opções: Em |(?:^|\. )Em [A-ZÀ-Ú0-9][^,]{0,40}, /, `${x.id}: molde "Em X,"`);
    assert.doesNotMatch(x.comentario, /não correspond/, `${x.id}: errada sem explicação`);
  }
});

test('três níveis em todo capítulo e formato da amostra nos capítulos de número', () => {
  for (const n of Object.keys(caps)) {
    const lista = doCap(n);
    assert.ok(lista.length >= 8, `capítulo ${n}: 8 questões`);
    assert.deepEqual([...new Set(lista.map((x) => x.dificuldade))].sort(), ['dificil', 'facil', 'media'], `capítulo ${n}: níveis`);
  }
  for (const n of ['01', '02', '03', '04', '05', '07']) {
    const lista = doCap(n);
    const longas = lista.filter((x) => x.enunciado.length >= 250).length;
    assert.ok(longas * 2 >= lista.length, `capítulo ${n}: ${longas} de ${lista.length} com enunciado longo`);
  }
});

test('frequência sem contagem não volta', () => {
  const proibido = /cai(?:em)? (?:muito|em (?:toda )?prova)|o que mais cai|que (?:mais )?caem|[Pp]onto de prova|aparece em prova|dois passos ou mais|[Qq]uase toda questão/;
  for (const [n, h] of Object.entries(caps)) assert.doesNotMatch(h, proibido, `capítulo ${n}`);
  for (const x of questoes) assert.doesNotMatch(`${x.enunciado} ${x.comentario}`, /\b(?:da|pela) FCC\b|questão real/, x.id);
  assert.doesNotMatch(caps['09'], /23 letras/);
});

test('gabarito sem padrão e sem cópia duplicada do banco', () => {
  assert.deepEqual(problemasDeEquilibrio(questoes), []);
  assert.deepEqual(problemasDeTamanhoPorCapitulo(questoes), []);
  for (let i = 2; i < questoes.length; i++) {
    assert.ok(!(questoes[i].correta === questoes[i - 1].correta && questoes[i].correta === questoes[i - 2].correta), `${questoes[i].id}: 3 seguidas`);
  }
  assert.ok(!existsSync(new URL('questoes-fcc-novas.json', raiz)));
});
