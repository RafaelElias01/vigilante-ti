import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { test } from 'node:test';
import { ARQUIVOS_DA_ARTE, ESTILO, diasAte, gerarSite } from '../src/pagina.mjs';

const HOJE = '2026-12-22';
const vaga = (situacao, nome = 'Analista de TI') => ({ nome, situacao });
const concurso = (orgao, inscricaoAte, extra = {}) => ({
  uf: 'SC', orgao, titulo: `Notícia de ${orgao}`, inscricaoAte, vagas: [vaga('conferir')],
  url: `https://www.pciconcursos.com.br/noticias/${orgao.toLowerCase()}`, ...extra,
});
const site = (abertosTI, ...resto) => gerarSite({ abertosTI, talvez: [], pendentes: 0 }, HOJE, ...resto);
const painel = (html) => /<section class="bloco prazos"[\s\S]*?<\/section>/.exec(html)?.[0] ?? '';
const ordem = (html, nomes) => [...nomes].sort((a, b) => html.indexOf(a) - html.indexOf(b));

test('dias até o fim da inscrição: hoje, virada de ano, encerrada e data inválida', () => {
  assert.equal(diasAte('22/12/2026', HOJE), 0);
  assert.equal(diasAte('01/01/2027', HOJE), 10);
  assert.equal(diasAte('21/12/2026', HOJE), null);
  for (const ruim of ['', undefined, 'ver edital', '31/02/2027']) assert.equal(diasAte(ruim, HOJE), null);
});

test('quem encerra antes vem primeiro no painel e no estado; sem data vai para o fim', () => {
  const html = site([concurso('Alfa', '15/01/2027'), concurso('Beta', ''), concurso('Gama', '23/12/2026'), concurso('Delta', '22/12/2026')])['index.html'];
  const nomes = ['Alfa', 'Beta', 'Gama', 'Delta'];
  const esperado = ['Delta', 'Gama', 'Alfa', 'Beta'];
  assert.deepEqual(ordem(painel(html), nomes), esperado);
  assert.deepEqual(ordem(html.slice(html.indexOf('id="SC"')), nomes), esperado);
  assert.match(painel(html), /último dia[\s\S]*falta 1 dia<[\s\S]*faltam 24 dias/);
  assert.match(painel(html), /até ver edital<\/span>/);
});

test('sem inscrição aberta o painel some', () => {
  assert.equal(painel(site([])['index.html']), '');
});

test('painel: sem edital conferido mostra o título da notícia (avisa de suspensão)', () => {
  const html = painel(site([concurso('Alfa', '11/01/2027', { titulo: 'Alfa suspende <inscrições>' })])['index.html']);
  assert.match(html, /Alfa suspende &#60;inscrições&#62;/);
  assert.match(html, /Conferir diploma no edital/);
});

test('painel: com edital conferido, o título só aparece se avisar de mudança', () => {
  const edital = { conferidoEm: '2026-12-12', editalUrl: 'https://banca.exemplo.br/e.pdf' };
  const com = (titulo) => painel(site([concurso('Alfa', '11/01/2027', { titulo, edital, vagas: [{ ...vaga('conferir'), dados: {} }] })])['index.html']);
  assert.match(com('Alfa suspende inscrições'), /Alfa suspende inscrições/);
  assert.doesNotMatch(com('Alfa abre concurso'), /Alfa abre concurso/);
});

test('painel: com cargos em situações diferentes, o selo diz de qual cargo é', () => {
  const misto = concurso('Alfa', '11/01/2027', { vagas: [vaga('conferir', 'Analista'), vaga('tecnologo', 'Tecnólogo em Redes')] });
  assert.match(painel(site([misto])['index.html']), /Tecnólogo em Redes<\/span>\s*<span class="selo ok">Cita tecnólogo/);
  assert.doesNotMatch(painel(site([concurso('Beta', '11/01/2027')])['index.html']), /linha-cargo/);
});

test('"Conferido no edital" não usa o selo verde de "aceita tecnólogo"', () => {
  const edital = { conferidoEm: '2026-12-12', editalUrl: 'https://banca.exemplo.br/e.pdf' };
  const html = Object.values(site([concurso('Alfa', '11/01/2027', { edital, vagas: [{ ...vaga('conferir'), dados: {} }] })])).join('\n');
  assert.match(html, /<p class="conferido">Conferido no edital em 12\/12\/2026/);
  assert.doesNotMatch(html, /class="selo ok"/);
});

test('página do concurso leva ao material de estudo; sem apostilas, não', () => {
  const abertos = [concurso('Alfa', '11/01/2027')];
  const apostilas = [{ numero: 1, titulo: 'Português', paginas: 1, questoes: 1, simulado: 'S.html' }];
  const concursos = [{ id: 'x', nome: 'Concurso X', nota: 'n', apostilas: [1] }];
  assert.match(site(abertos, apostilas, concursos)['concurso-alfa.html'], /Onde estudar[\s\S]*href="preparo-x\.html"/);
  assert.doesNotMatch(site(abertos)['concurso-alfa.html'], /Onde estudar/);
});

test('cada página tem um só h1, e nas internas ele é o assunto da página', () => {
  const apostilas = [1, 2].map((numero) => ({ numero, titulo: 'Português', paginas: 1, questoes: 1, simulado: 'S.html' }));
  const todas = site([concurso('Alfa', '11/01/2027')], apostilas, [{ id: 'x', nome: 'Concurso X', nota: 'n', apostilas: [1, 2] }]);
  const titulos = Object.fromEntries(Object.entries(todas).map(([nome, html]) => [nome, [...html.matchAll(/<h1[^>]*>([^<]+)/g)].map((m) => m[1].trim())]));
  assert.deepEqual(titulos, { 'index.html': ['Vigilante TI'], 'concurso-alfa.html': ['Alfa'], 'preparo-x.html': ['Concurso X'] });
  assert.equal(todas['preparo-x.html'].split('a senha das').length - 1, 1, 'aviso da senha uma vez só');
  const banco = [{ id: 'x', arquivo: 'B.html', questoes: 1, novas: 0, jaCaiu: 0 }];
  const comBanco = site([], apostilas, [{ id: 'x', nome: 'Concurso X', nota: 'n', apostilas: [1, 2] }], banco)['preparo-x.html'];
  assert.equal(comBanco.split('a senha das').length - 1, 1, 'com banco, também uma vez só');
});

test('arte 3D: fundo de todas as páginas, liberado pela CSP e com o arquivo no repositório', () => {
  const todas = site([concurso('Alfa', '11/01/2027')]);
  assert.match(todas['index.html'], /img-src 'self' data:/);
  assert.match(ESTILO, /body::before\{[^}]*position:fixed[^}]*url\(fundo\.webp\) center\/cover/);
  for (const html of Object.values(todas)) assert.doesNotMatch(html, /class="banner"/);
  for (const nome of ARQUIVOS_DA_ARTE) assert.ok(statSync(new URL(`../src/arte/${nome}`, import.meta.url)).size > 10000, nome);
});

// O axe não enxerga a arte atrás dos painéis: a legibilidade depende da opacidade deles.
test('painéis sobre a arte continuam quase opacos', () => {
  for (const [nome, minimo] of [['--painel', 0.85], ['--topo-fundo', 0.8]]) {
    const valores = [...ESTILO.matchAll(new RegExp(`${nome}:rgb\\([\\d ]+/([.\\d]+)\\)`, 'g'))].map((m) => Number(m[1]));
    assert.equal(valores.length, 2, nome);
    assert.ok(valores.every((v) => v >= minimo), `${nome}: ${valores}`);
  }
});
