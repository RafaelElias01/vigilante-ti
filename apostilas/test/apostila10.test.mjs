// Erros pegos na auditoria de 23/12/2026 (docs/auditorias/auditoria-10.md): se voltarem, o teste falha.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { problemasDeEquilibrio, problemasDeTamanhoPorCapitulo } from '../modelo/equilibrio.mjs';

const raiz = new URL('../10-algoritmos-programacao/', import.meta.url);
const ler = (n) => JSON.parse(readFileSync(new URL(n, raiz), 'utf8'));
const caps = Object.fromEntries(
  readdirSync(new URL('capitulos/', raiz)).sort().map((n) => [n.slice(0, 2), readFileSync(new URL(`capitulos/${n}`, raiz), 'utf8')]),
);
const questoes = ler('questoes.json');
const provas = ler('provas-fundatec.json').questoes;
const classe = JSON.parse(readFileSync(new URL('../banco/pge-rs/classificacao.json', import.meta.url), 'utf8'))['10-algoritmos-programacao'];
const porCapitulo = Object.keys(caps).map((n) => questoes.filter((q) => q.capitulo.startsWith(n)));

test('o que caiu em 2021 é ensinado', () => {
  for (const p of [/json\.loads/, /<code>dict<\/code>/, /<code>list<\/code>/, /<code>float<\/code>/, /json\.dumps/]) assert.match(caps['15'], p);
  for (const p of [/extends Exception/, /throw new/, /catch \(/, /finally/, /abstract class/, /final class/, /serializado/, /HTTPS/, /PHP 5/]) assert.match(caps['17'], p, `cap 17: ${p}`);
  for (const p of [/sinal é o do dividendo/, /comentário de uma linha/, /splice/, /forEach/, /arguments/, /protótipo/]) assert.match(caps['13'], p, `cap 13: ${p}`);
});

test('itens do edital que faltavam', () => {
  const exige = {
    11: [/permits/],
    12: [/__name__/, /javac -d/, /java -jar/, /breakpoint/, /traceback/i],
    14: [/display: flex/, /display: grid/, /Colapso de margem/],
    16: [/102/, /302/, /503/],
    18: [/Router\.map/, /\{\{#each @model/, /@tracked/],
  };
  for (const [n, padroes] of Object.entries(exige)) for (const p of padroes) assert.match(caps[n], p, `capítulo ${n}: ${p}`);
});

test('PHP dos exemplos do capítulo 17 não usa sintaxe do PHP 7', () => {
  for (const [bloco] of caps['17'].matchAll(/<pre><code>[\s\S]*?<\/code><\/pre>/g)) assert.doesNotMatch(bloco, /\?\?|\(int \$|\)\s*:\s*int\b/);
});

test('esquema da Promise: duas saídas de Pendente, sem quarto estado', () => {
  const svg = caps['13'].match(/<svg[^>]*>\s*<title>Estados de uma Promise[\s\S]*?<\/svg>/)[0];
  assert.equal((svg.match(/<line x1="204"/g) ?? []).length, 2);
  assert.equal((svg.match(/<line /g) ?? []).length, 2);
  assert.doesNotMatch(svg, /<text[^>]*font-weight="bold"[^>]*>async\/await</);
});

test('exemplo em C vem marcado como fora do edital', () => {
  for (const [n, h] of Object.entries(caps)) {
    for (const m of h.matchAll(/<pre><code>[\s\S]*?<\/code><\/pre>/g)) {
      if (/#include|printf\(|int main\(void\)/.test(m[0]) && !/<\?php|System\.out/.test(m[0])) {
        assert.match(h.slice(Math.max(0, m.index - 200), m.index), /não está no edital/, `capítulo ${n}`);
      }
    }
  }
});

const codigo = (re) => questoes.filter((q) => re.test(q.enunciado)).length;
test('linguagens do edital mandam nas questões; C não volta', () => {
  assert.equal(codigo(/\bem C\b|#include|printf\(|malloc|sizeof/), 0);
  assert.ok(codigo(/Python/) >= 18, `Python: ${codigo(/Python/)}`);
  assert.ok(codigo(/JavaScript|console\.log/) >= 25, 'JavaScript');
  assert.ok(codigo(/PHP|<\?php/) >= 25, 'PHP');
  assert.ok(codigo(/json\.loads|módulo json/) >= 5, 'json');
});

// O simulado usa pre-line: bloco indentado de Python viraria outro programa.
test('questão de Python não depende de indentação', () => {
  for (const q of questoes) if (/Python/.test(q.enunciado)) assert.doesNotMatch(q.enunciado, /:\n[ \t]+\S/, q.id);
});

test('três níveis em todo capítulo', () => {
  for (const q of porCapitulo) {
    assert.deepEqual([...new Set(q.map((x) => classe[x.id][1]))].sort(), ['dificil', 'facil', 'media'], q[0].capitulo);
  }
});

test('formatos da banca', () => {
  assert.ok(codigo(/Julgue/) >= 1, 'V ou F');
  assert.ok(codigo(/INCORRETA|EXCETO/) >= 1, 'EXCETO');
  assert.ok(codigo(/lacuna|____/) >= 2, 'lacunas');
  assert.ok(codigo(/três arquivos PHP/) >= 2, 'par com o mesmo código');
  assert.ok(codigo(/Procergs|TRE-RS|Ciasc|Celepar|Banrisul|Badesul|Prefeitura/) / questoes.length <= 0.1, 'órgão inventado');
});

test('toda questão tem cinco alternativas distintas e comentário que explica', () => {
  assert.equal(new Set(questoes.map((q) => q.id)).size, questoes.length);
  assert.equal(new Set(questoes.map((q) => q.enunciado + q.alternativas.join())).size, questoes.length);
  for (const x of questoes) {
    assert.equal(new Set(x.alternativas).size, 5, x.id);
    assert.ok(x.comentario.length >= 100, x.id);
    assert.ok(classe[x.id], `${x.id} sem classificação`);
  }
  assert.deepEqual(Object.keys(classe).sort(), questoes.map((x) => x.id).sort());
});

test('nada de bastidor, frequência sem contagem ou posição no comentário', () => {
  const bastidor = /conferid[oa]s? (rodando|compilando|no |em )|\(conferid|rodando (a|o)\b|código rodado|testad[oa] no|valgrind|explicad[oa]s acima|No teste rodado/i;
  const frequencia = /as bancas (adoram|cobram|pedem)|a banca adora|muito cobrad|mais cobrad|caem muito|que caem|cai em prova|caem em prova|pergunta clássica/i;
  for (const x of questoes) {
    assert.doesNotMatch(x.comentario + x.enunciado, bastidor, x.id);
    assert.doesNotMatch(x.comentario, /[;.] [A-E] (tem|usa|escreve|deixa|traz) /, x.id);
    assert.doesNotMatch(x.comentario, /(?<![\p{L}])(a|na) (primeira|segunda|terceira|quarta|quinta) (errada|alternativa|opção)/iu, x.id);
  }
  for (const [n, h] of Object.entries(caps)) {
    assert.doesNotMatch(h, bastidor, `capítulo ${n}`);
    assert.doesNotMatch(h, frequencia, `capítulo ${n}`);
  }
});

test('pegadinhas ligadas à banca, desenho com título e resumo em todo capítulo', () => {
  for (const [n, h] of Object.entries(caps)) {
    const i = h.indexOf('<h3>Pegadinhas');
    assert.ok(i > 0, `capítulo ${n}: sem pegadinhas`);
    assert.ok((h.slice(i).match(/✘ <strong>Errado:<\/strong>.*✔ <strong>Certo:<\/strong>/g) ?? []).length >= 4, n);
    assert.match(h.slice(i, h.indexOf('<div', i)), /Fundatec/, n);
    for (const svg of h.match(/<svg[\s\S]*?<\/svg>/g)) assert.match(svg, /<title>/, n);
    assert.match(h, /class="resumo"/, n);
  }
});

test('o que se diz que a Fundatec cobrou na PGE-RS está no arquivo de dados', () => {
  assert.equal(provas.length, 6);
  for (const [n, h] of Object.entries(caps)) {
    for (const [, lista] of h.matchAll(/PGE-RS 2021,? \(?((?:Q\d+(?:, | e )?)+)/g)) {
      for (const [, q] of lista.matchAll(/Q(\d+)/g)) {
        // o capítulo 12 aponta a Q47, ensinada no 17
        assert.ok(provas.some((p) => p.questao === Number(q) && (p.capitulo === n || n === '12')), `capítulo ${n}: Q${q}`);
      }
    }
  }
});

test('nenhuma questão usa o código das questões reais', () => {
  for (const q of questoes) assert.doesNotMatch(q.enunciado, /f32\(|bugfix/i, q.id);
});

const itens = (a) => a.replace(/^Apenas /, '').replace(/\.$/, '').split(/, | e /);
const assertivas = questoes.filter((q) => /\nI\. /.test(q.enunciado) && q.alternativas.every((a) => /^(Apenas )?I[IV]*[,. ]/.test(a)));

test('afirmativas: sempre I a IV, de 1 a 4 verdadeiras, a I nem sempre', () => {
  assert.ok(assertivas.length >= 15, `${assertivas.length}`);
  const porTamanho = [0, 0, 0, 0, 0];
  let comI = 0;
  for (const q of assertivas) {
    assert.match(q.enunciado, /\nIV\. /, `${q.id}: só três afirmativas`);
    const tamanhos = q.alternativas.map((a) => itens(a).length);
    const certa = tamanhos[q.correta];
    porTamanho[certa]++;
    if (itens(q.alternativas[q.correta]).includes('I')) comI++;
    const trios = tamanhos.filter((t) => t === 3).length;
    assert.notEqual(trios, 1, `${q.id}: um trio só`);
    if (certa === 4) assert.ok(trios >= 2, `${q.id}: a de quatro certa precisa de trios entre as erradas`);
    else assert.ok(tamanhos.filter((t) => t === certa).length >= 2, `${q.id}: a certa é a única com ${certa} itens`);
  }
  for (let t = 1; t <= 4; t++) {
    assert.ok(porTamanho[t] >= 2, `${porTamanho[t]} questões com ${t} verdadeiras`);
    assert.ok(porTamanho[t] / assertivas.length <= 0.4, `${porTamanho[t]} com ${t} verdadeiras`);
  }
  assert.ok(comI / assertivas.length >= 0.35 && comI / assertivas.length <= 0.75, `a I é verdadeira em ${comI} de ${assertivas.length}`);
  const todas = assertivas.filter((q) => q.alternativas.includes('I, II, III e IV.'));
  const certas = todas.filter((q) => q.alternativas[q.correta] === 'I, II, III e IV.');
  assert.ok(todas.length >= 4 && certas.length * 2 <= todas.length, `"todas" certa em ${certas.length} de ${todas.length}`);
});

test('afirmativas: a votação não entrega o gabarito', () => {
  const acertos = assertivas.reduce((soma, q) => {
    const sets = q.alternativas.map(itens);
    const votos = sets.map((s) => s.reduce((v, i) => v + sets.filter((o) => o.includes(i)).length, 0) / s.length);
    const max = Math.max(...votos);
    return soma + (votos[q.correta] === max ? 1 / votos.filter((n) => n === max).length : 0);
  }, 0);
  assert.ok(acertos / assertivas.length <= 0.4, `votação acerta ${acertos.toFixed(1)} de ${assertivas.length}`);
});

// Em relacione, lacunas e V/F a certa não pode ser a sequência montada com o item mais votado em cada posição.
test('sequências: a votação por posição não entrega o gabarito', () => {
  const seqs = questoes.filter((q) => q.alternativas.every((a) => a.includes(' – ')));
  assert.ok(seqs.length >= 4, `${seqs.length} sequências`);
  for (const q of seqs) {
    const alts = q.alternativas.map((a) => a.split(' – '));
    const votos = alts.map((a) => a.reduce((v, t, i) => v + alts.filter((o) => o[i] === t).length, 0));
    assert.ok(votos[q.correta] < Math.max(...votos), `${q.id}: a certa é a sequência de maioria`);
  }
});

// Em "qual a saída", montar a resposta com o pedaço mais votado em cada posição não pode apontar a certa.
test('saída de código: a votação por posição não entrega o gabarito', () => {
  let n = 0;
  const acerto = { soma: 0, maioria: 0 };
  for (const q of questoes) {
    if (!/sa[ií]da|impress[oa]|imprime/i.test(q.enunciado) || q.alternativas.some((a) => a.length > 60)) continue;
    let alts = q.alternativas.map((a) => a.match(/[[\](){}]|[^\s,;:[\](){}]+/g));
    if (q.alternativas.every((a) => /^[A-Za-z0-9]+$/.test(a)) && q.alternativas.some((a) => /[A-Z]/.test(a))) alts = q.alternativas.map((a) => [...a]);
    if (alts.every((a) => a.length < 2)) continue;
    n++;
    const freq = (i, v) => alts.filter((o) => o[i] === v).length;
    const teto = (i) => Math.max(...alts.map((o) => (o[i] === undefined ? 0 : freq(i, o[i]))));
    const votos = {
      soma: alts.map((a) => a.reduce((s, v, i) => s + freq(i, v), 0)),
      maioria: alts.map((a) => a.filter((v, i) => freq(i, v) === teto(i)).length),
    };
    for (const [nome, v] of Object.entries(votos)) {
      const max = Math.max(...v);
      if (v[q.correta] === max) acerto[nome] += 1 / v.filter((x) => x === max).length;
    }
  }
  assert.ok(n >= 50, `${n} questões de saída`);
  for (const [nome, v] of Object.entries(acerto)) assert.ok(v / n <= 0.25, `${nome}: ${v.toFixed(1)} de ${n}`);
});

test('gabarito: letra repete como ao acaso, sem cota, e tamanho não denuncia', () => {
  assert.deepEqual(problemasDeEquilibrio(questoes), []);
  assert.deepEqual(problemasDeTamanhoPorCapitulo(questoes), []);
  let pares = 0;
  let repetidas = 0;
  for (const q of porCapitulo) for (let i = 1; i < q.length; i++) { pares++; repetidas += q[i].correta === q[i - 1].correta; }
  assert.ok(repetidas / pares >= 0.13 && repetidas / pares <= 0.28, `${repetidas} repetições em ${pares} pares`);
  const contagens = new Set(porCapitulo.map((q) => [0, 1, 2, 3, 4].map((l) => q.filter((x) => x.correta === l).length).sort().join()));
  assert.ok(contagens.size >= 8, 'capítulos com a mesma contagem de letras');
  for (let l = 0; l < 5; l++) {
    const fatia = questoes.filter((q) => q.correta === l).length / questoes.length;
    assert.ok(fatia >= 0.14 && fatia <= 0.26, `letra ${l}: ${fatia}`);
  }
  const unica = (f) => questoes.filter((q) => q.alternativas.every((a, i) => i === q.correta || f(a.length, q.alternativas[q.correta].length))).length / questoes.length;
  assert.ok(unica((outra, certa) => outra < certa) <= 0.2, `a certa é a mais longa demais: ${unica((o, c) => o < c)}`);
  assert.ok(unica((outra, certa) => outra > certa) <= 0.3, `a certa é a mais curta demais: ${unica((o, c) => o > c)}`);
});

test('palavras absolutas não marcam a errada', () => {
  const absoluta = /(?<![\p{L}])(só|apenas|somente|sempre|nunca|todos|todas|dispensa|exige|nenhum|nenhuma|obrigatori\p{L}*|obrigatóri\p{L}*)(?![\p{L}])/iu;
  const normais = questoes.filter((q) => !assertivas.includes(q));
  const taxa = (lista) => lista.filter((a) => absoluta.test(a)).length / lista.length;
  const certas = normais.map((q) => q.alternativas[q.correta]);
  const erradas = normais.flatMap((q) => q.alternativas.filter((_, i) => i !== q.correta));
  assert.ok(taxa(erradas) <= taxa(certas) + 0.04, `erradas ${(taxa(erradas) * 100).toFixed(1)}%, certas ${(taxa(certas) * 100).toFixed(1)}%`);
});
