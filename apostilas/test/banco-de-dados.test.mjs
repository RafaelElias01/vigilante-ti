// Apostila 06: cada falha da auditoria de 22/12/2026 (docs/auditorias/auditoria-06.md) vira um caso aqui.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const raiz = fileURLToPath(new URL('..', import.meta.url));
const ler = (nome) => readFileSync(`${raiz}/06-banco-de-dados/${nome}`, 'utf8');
const nomes = readdirSync(`${raiz}/06-banco-de-dados/capitulos`).filter((n) => n.endsWith('.html')).sort();
const cap = new Map(nomes.map((n) => [n.slice(0, 2), ler(`capitulos/${n}`)]));
const questoes = JSON.parse(ler('questoes.json'));
const prova = JSON.parse(ler('prova-pge-rs-2021.json'));
const classes = JSON.parse(readFileSync(`${raiz}/banco/pge-rs/classificacao.json`, 'utf8'))['06-banco-de-dados'];
const texto = (c) => cap.get(c).replace(/<svg[\s\S]*?<\/svg>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ');

test('o que caiu na prova do cargo é ensinado', () => {
  assert.match(texto('12'), /relacional tradicional prioriza no CAP[\s\S]{0,60}consistência e disponibilidade/);
  assert.match(texto('12'), /Elasticsearch é orientado a documentos/);
  assert.match(cap.get('12'), /<tr><td>Documento<\/td><td>[^<]*Elasticsearch/);
  assert.match(texto('06'), /primeiro quem referencia \(filha\), depois quem é referenciada \(pai\)/);
  assert.match(texto('07'), /ORDER BY 3/);
  assert.match(texto('06'), /TRUNCATE é DML → ✓ a banca não aceitou/);
  assert.match(cap.get('06'), /CHECK \(situacao IN \('A','E'\)\)/);
  assert.match(texto('06'), /CONSTRAINT nome é opcional/);
  const enunciados = questoes.map((q) => `${q.enunciado} ${q.alternativas.join(' ')}`);
  for (const termo of [/DROP TABLE emprestimo/, /ORDER BY 3/, /TRUNCATE/, /teorema CAP/, /Elasticsearch, de documentos/]) {
    assert.ok(enunciados.some((e) => termo.test(e)), `sem questão sobre ${termo}`);
  }
});

test('selo de cada capítulo bate com a contagem da prova', () => {
  for (const [c, html] of cap) {
    const caiu = prova.questoes.filter((q) => q.capitulos.includes(c)).map((q) => q.n);
    const selo = html.match(/<p><strong>([●○])[^<]*<\/strong> Ordem de estudo: \d+º[^<]*<\/p>/);
    assert.ok(selo, `${c}: sem selo e ordem`);
    assert.equal(selo[1], caiu.length ? '●' : '○', `${c}: selo errado`);
    if (caiu.length) for (const n of caiu) assert.match(selo[0], new RegExp(`\\b${n}\\b`), `${c}: falta a questão ${n}`);
  }
  assert.equal(prova.questoes.length, 7);
  assert.match(texto('01'), /7 das 26 questões/);
  const ordem = [...cap.values()].map((h) => Number(h.match(/Ordem de estudo: (\d+)º/)[1])).sort((a, b) => a - b);
  assert.deepEqual(ordem, Array.from({ length: 15 }, (_, i) => i + 1));
});

test('todo capítulo tem pegadinhas errado → certo', () => {
  for (const [c, html] of cap) assert.ok((html.match(/<li>✗ [\s\S]*?→ ✓ /g) || []).length >= 3, c);
});

test('não há frequência afirmada sem contagem', () => {
  for (const [c, html] of cap) assert.doesNotMatch(html, /mais ca(i|em)\b|mais cobrad|banca gosta|caem três/i, c);
});

test('5FN, árvore B+ e avisos de versão', () => {
  assert.doesNotMatch(cap.get('05'), /5FN: sem/);
  assert.doesNotMatch(cap.get('11'), /Na B\+,[^<]*?Na B\+,/);
  assert.match(texto('11'), /só existem a partir do PostgreSQL 11/);
  assert.match(texto('11'), /EXECUTE PROCEDURE/);
  assert.match(texto('14'), /surgiu no Oracle 12c/);
});

test('básico do Oracle, CASE e funções no SELECT', () => {
  const tudo = texto('06') + texto('07');
  for (const termo of ['VARCHAR2', 'NUMBER(p,s)', 'NVL(', 'DUAL', 'SYSDATE', 'ROWNUM', 'NEXTVAL', 'CASE WHEN', 'SUBSTRING', 'EXTRACT']) {
    assert.ok(tudo.includes(termo), termo);
  }
});

test('os quatro NoSQL do edital têm diferenças explicadas', () => {
  for (const termo of ['CQL', 'multi-master', 'replica set', 'sharding', 'RDB', 'AOF', 'EXPIRE', 'índice invertido']) {
    assert.ok(texto('12').includes(termo), termo);
  }
});

test('cada capítulo tem questão de afirmativas e há difíceis nos capítulos 01, 02 e 12', () => {
  for (const n of nomes) {
    const id = n.replace('.html', '');
    assert.ok(questoes.some((q) => q.capitulo === id && /\nIV\. /.test(q.enunciado)), id);
  }
  for (const c of ['01', '02', '12']) {
    assert.ok(questoes.some((q) => q.capitulo.startsWith(c) && classes[q.id]?.[1] === 'dificil'), `${c}: sem difícil`);
  }
});

test('alternativas não se explicam com porque ou pois', () => {
  const ruins = questoes.filter((q) => q.alternativas.filter((a) => /\b(porque|pois)\b/i.test(a)).length >= 3);
  assert.deepEqual(ruins.map((q) => q.id), []);
});

const afirmativas = questoes.filter((q) => /\nIV\. /.test(q.enunciado));
const certasDe = (q) => q.alternativas[q.correta].match(/\b(IV|I{1,3})\b/g);

test('nas questões de afirmativas variam quais e quantas são verdadeiras', () => {
  const porTamanho = Map.groupBy(afirmativas, (q) => certasDe(q).length);
  assert.ok(porTamanho.size >= 3, 'quase sempre a mesma quantidade de verdadeiras');
  for (const [n, grupo] of porTamanho) assert.ok(grupo.length / afirmativas.length <= 0.45, `${grupo.length} com ${n} verdadeiras`);
  const combinacoes = Map.groupBy(afirmativas, (q) => certasDe(q).join());
  for (const [c, grupo] of combinacoes) assert.ok(grupo.length / afirmativas.length <= 0.25, `combinação ${c} em ${grupo.length}`);
});

test('a afirmativa I não é sempre verdadeira (nem sempre falsa)', () => {
  for (const item of ['I', 'II', 'III', 'IV']) {
    const fatia = afirmativas.filter((q) => certasDe(q).includes(item)).length / afirmativas.length;
    assert.ok(fatia >= 0.25 && fatia <= 0.75, `${item} verdadeira em ${Math.round(fatia * 100)}%`);
  }
});

// Ciclo na posição da certa (ex.: C, E, A, D, B repetido): em 10 seguidas, quase tudo igual a k posições depois.
function ciclos(lista) {
  const achados = [];
  for (let ini = 0; ini + 10 <= lista.length; ini++) {
    const j = lista.slice(ini, ini + 10);
    for (let k = 1; k <= 5; k++) {
      const iguais = j.slice(k).filter((x, i) => x.correta === j[i].correta).length;
      if (iguais >= Math.ceil((10 - k) * 0.8)) achados.push(`${j[0].id} passo ${k}`);
    }
  }
  return achados;
}

test('a posição da certa não segue ciclo', () => {
  assert.deepEqual(ciclos(questoes), []);
  const plantado = 'CEADBCEADB'.split('').map((correta, i) => ({ id: `X${i}`, correta }));
  assert.ok(ciclos(plantado).length > 0);
});
