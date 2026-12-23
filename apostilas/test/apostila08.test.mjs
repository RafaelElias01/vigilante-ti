// Erros pegos na auditoria de 22/12/2026 (docs/auditorias/auditoria-08.md): se voltarem, o teste falha.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { problemasDeEquilibrio, problemasDeTamanhoPorCapitulo } from '../modelo/equilibrio.mjs';

const raiz = new URL('../08-engenharia-software/', import.meta.url);
const ler = (n) => JSON.parse(readFileSync(new URL(n, raiz), 'utf8'));
const caps = Object.fromEntries(
  readdirSync(new URL('capitulos/', raiz)).map((n) => [n.slice(0, 2), readFileSync(new URL(`capitulos/${n}`, raiz), 'utf8')]),
);
const questoes = ler('questoes.json');
const provas = ler('provas-fundatec.json').questoes;
const classe = JSON.parse(readFileSync(new URL('../banco/pge-rs/classificacao.json', import.meta.url), 'utf8'))['08-engenharia-software'];
const doCap = (n) => questoes.filter((q) => q.capitulo.startsWith(n));
const porCapitulo = Object.keys(caps).map(doCap);

test('discursiva de 2021: definição de Scrum, item não concluído e treino', () => {
  assert.match(caps['03'], /gerar valor por soluções adaptativas para problemas complexos/);
  assert.match(caps['03'], /volta ao Product Backlog/);
  assert.match(caps['03'], /Treino de discursiva/);
});

test('pontos do edital e da banca que faltavam estão ensinados', () => {
  const exige = {
    '01': [/processos de apoio/i, /1995/],
    '04': [/Estudo de viabilidade<\/text>/],
    '07': [/classe <code>final<\/code>/i],
    10: [/SW-CMM/, /Repetível/, /9126<\/strong>[^<]*cobr|edital[^<]*9126/i, /AQU/, /partes da gestão da qualidade/],
    12: [/Paralela/, /Piloto/, /Faseada/],
    15: [/require\('unit\.js'\)/, /test\.assert/, /PA 1\.1/, /N, P, L, F|Não atingido/],
  };
  for (const [n, padroes] of Object.entries(exige)) for (const p of padroes) assert.match(caps[n], p, `capítulo ${n}: ${p}`);
  assert.doesNotMatch(caps['10'], /O controle é uma parte das atividades de garantia/);
});

test('frequência sem contagem não volta', () => {
  const proibido = /muito cobrad|mais cobrad|que mais cae|caem em prova|ainda caem|que cai\b|cai(?:em)? em (?:toda )?prova/i;
  for (const [n, h] of Object.entries(caps)) assert.doesNotMatch(h, proibido, `capítulo ${n}`);
});

test('todo capítulo tem pegadinhas ligadas à banca, desenho com título e resumo', () => {
  for (const [n, h] of Object.entries(caps)) {
    const bloco = h.slice(h.indexOf('<h3>Pegadinhas'));
    assert.ok(h.includes('<h3>Pegadinhas'), `capítulo ${n}: sem pegadinhas`);
    assert.ok((bloco.match(/✘ <strong>Errado:<\/strong>.*✔ <strong>Certo:<\/strong>/g) ?? []).length >= 4, `capítulo ${n}: pegadinhas`);
    assert.match(bloco.slice(0, bloco.indexOf('<div')), /Fundatec/, `capítulo ${n}: banca`);
    assert.match(h, /<svg[\s\S]*?<title>/, n);
    assert.ok((h.slice(h.indexOf('class="resumo"')).match(/<li>/g) ?? []).length >= 6, `resumo do capítulo ${n}`);
  }
  assert.match(caps['11'], /fora do edital/);
});

test('o que se diz que a Fundatec cobrou está no arquivo de dados', () => {
  assert.equal(provas.length, 7);
  for (const [n, h] of Object.entries(caps)) {
    for (const [, lista] of h.matchAll(/PGE-RS 2021, ((?:Q\d+(?:, | e )?)+)/g)) {
      for (const [, q] of lista.matchAll(/Q(\d+)/g)) assert.ok(provas.some((p) => p.questao === Number(q) && p.capitulo === n), `capítulo ${n}: Q${q}`);
    }
  }
});

test('três níveis, afirmativas I a IV e formatos da banca em todo capítulo', () => {
  for (const n of Object.keys(caps)) {
    const q = doCap(n);
    assert.deepEqual([...new Set(q.map((x) => classe[x.id][1]))].sort(), ['dificil', 'facil', 'media'], `níveis do capítulo ${n}`);
    assert.ok(q.some((x) => /\nIV\. /.test(x.enunciado)), `capítulo ${n}: I a IV`);
    assert.ok(q.some((x) => /^(Relacione|Julgue|Complete|Coloque|Observe)|INCORRETA|EXCETO|\n\( \)|___/m.test(x.enunciado)), `capítulo ${n}: formato`);
  }
  const com = (re) => questoes.filter((q) => re.test(q.enunciado)).length;
  assert.ok(com(/Relacione/) >= 8, 'relacione');
  assert.ok(com(/Julgue/) >= 4, 'verdadeiro ou falso');
  assert.ok(com(/Complete/) >= 6, 'lacunas');
  assert.ok(com(/INCORRETA/) >= 6, 'INCORRETA');
  assert.ok(com(/EXCETO/) >= 5, 'EXCETO');
  assert.ok(com(/esquema|Observe|comandos/i) >= 4, 'esquema ou comandos no enunciado');
  assert.ok(com(/Procergs|TRE-RS|Ciasc|Celepar|Banrisul|Prefeitura/) / questoes.length <= 0.15, 'cenário de órgão demais');
});

test('comentários explicam a certa e as erradas; sem distrator descartável', () => {
  for (const x of questoes) assert.ok(x.comentario.startsWith('Certa:') && x.comentario.length >= 180, `${x.id}: ${x.comentario.length}`);
  for (const n of ['13', '14', '15']) {
    const q = doCap(n);
    const media = q.reduce((s, x) => s + x.comentario.length, 0) / q.length;
    assert.ok(media >= 240, `comentários do capítulo ${n}: ${Math.round(media)}`);
  }
});

const itens = (a) => a.replace(/^Apenas /, '').replace(/\.$/, '').split(/, | e /);
const assertivas = questoes.filter((q) => /\nI\. /.test(q.enunciado));

test('afirmativas: sempre I a IV, de 1 a 4 verdadeiras, a I nem sempre', () => {
  assert.ok(assertivas.length >= 15);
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

test('gabarito: repete letra como ao acaso, sem ciclo, e tamanho não denuncia', () => {
  assert.deepEqual(problemasDeEquilibrio(questoes), []);
  assert.deepEqual(problemasDeTamanhoPorCapitulo(questoes), []);
  let pares = 0;
  let repetidas = 0;
  for (const q of porCapitulo) for (let i = 1; i < q.length; i++) { pares++; repetidas += q[i].correta === q[i - 1].correta; }
  assert.ok(repetidas / pares >= 0.12 && repetidas / pares <= 0.3, `${repetidas} repetições em ${pares} pares`);
  const contagens = new Set(porCapitulo.map((q) => [0, 1, 2, 3, 4].map((l) => q.filter((x) => x.correta === l).length).sort().join()));
  assert.ok(contagens.size >= 4, 'todo capítulo com a mesma contagem de letras');
  const unica = (f) => questoes.filter((q) => q.alternativas.every((a, i) => i === q.correta || f(a.length, q.alternativas[q.correta].length))).length / questoes.length;
  assert.ok(unica((outra, certa) => outra < certa) <= 0.25, `a certa é a mais longa demais: ${unica((o, c) => o < c)}`);
  assert.ok(unica((outra, certa) => outra > certa) <= 0.3, `a certa é a mais curta demais: ${unica((o, c) => o > c)}`);
});

test('palavras absolutas não marcam a errada', () => {
  const absoluta = /(?<![\p{L}])(só|apenas|somente|sempre|nunca|todos|todas|dispensa|exige|nenhum|nenhuma|obrigatori\p{L}*)(?![\p{L}])/iu;
  const normais = questoes.filter((q) => !/\nI\. /.test(q.enunciado));
  const taxa = (lista) => lista.filter((a) => absoluta.test(a)).length / lista.length;
  const certas = normais.map((q) => q.alternativas[q.correta]);
  const erradas = normais.flatMap((q) => q.alternativas.filter((_, i) => i !== q.correta));
  assert.ok(taxa(erradas) <= taxa(certas) + 0.02, `erradas ${(taxa(erradas) * 100).toFixed(1)}%, certas ${(taxa(certas) * 100).toFixed(1)}%`);
});

// Em relacione, lacunas, ordenação e V/F a certa não pode ser a sequência montada com o item mais votado em cada posição.
test('sequências: a votação por posição não entrega o gabarito', () => {
  const seqs = questoes.filter((q) => q.alternativas.every((a) => a.includes(' – ')));
  assert.ok(seqs.length >= 18, `${seqs.length} sequências`);
  let mais = 0;
  let menos = 0;
  for (const q of seqs) {
    const alts = q.alternativas.map((a) => a.split(' – '));
    const votos = alts.map((a) => a.reduce((v, t, i) => v + alts.filter((o) => o[i] === t).length, 0));
    const certa = votos[q.correta];
    if (certa === Math.max(...votos)) mais++;
    if (certa === Math.min(...votos)) menos += 1 / votos.filter((v) => v === certa).length;
  }
  assert.equal(mais, 0, 'a certa é a sequência de maioria');
  assert.ok(menos / seqs.length <= 0.4, `a de minoria acerta ${menos.toFixed(1)} de ${seqs.length}`);
});

test('enunciados não repetem os das questões reais de 2021', () => {
  for (const q of questoes) assert.doesNotMatch(q.enunciado, /bugfix123|f32\(|após um estudo de viabilidade|antes da sua entrega, qual norma/i, q.id);
});

// Revisão do PR 87.
test('comentário não cita alternativa pela posição', () => {
  const posicao = /(?<![\p{L}])(a|na) (primeira|segunda|terceira|quarta|quinta)(?![\p{L}])(?! (versão|chamada|maneira|entrega|iteração|edição))/iu;
  for (const x of questoes) assert.doesNotMatch(x.comentario.split('As outras')[1] ?? '', posicao, x.id);
});

test('SW-CMM: a tabela lista tantas áreas-chave quantas o desenho anuncia', () => {
  const bloco = caps['10'].slice(caps['10'].indexOf('SW-CMM 1.1'), caps['10'].indexOf('<h3>CMMI</h3>'));
  for (const nivel of [2, 3, 4, 5]) {
    const anunciado = Number(bloco.match(new RegExp(`>${nivel} [^<]+</text>\\s*<text[^>]*>[^<]*\\((\\d+) áreas\\)`))[1]);
    const listado = bloco.match(new RegExp(`<tr><td>${nivel}</td><td>([^<]+)</td></tr>`))[1].split(';').length;
    assert.equal(listado, anunciado, `nível ${nivel}`);
  }
});

test('uma afirmativa não entrega outra questão, e "I, II, III e IV" não denuncia o gabarito', () => {
  const q = Object.fromEntries(questoes.map((x) => [x.id, x]));
  assert.doesNotMatch(q.E155.enunciado, /volta ao Product Backlog/);
  assert.doesNotMatch(q.E034.enunciado, /viabilidade/);
  const com = assertivas.filter((x) => x.alternativas.includes('I, II, III e IV.'));
  const certas = com.filter((x) => x.alternativas[x.correta] === 'I, II, III e IV.');
  assert.ok(com.length >= 4 && certas.length * 2 <= com.length, `certa em ${certas.length} de ${com.length}`);
});
