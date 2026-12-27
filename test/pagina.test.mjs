import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { test } from 'node:test';
import { ARQUIVOS_DA_ARTE, ESTILO, diasAte, gerarSite } from '../src/pagina.mjs';
import { carregarCartoes } from '../src/cartoes.mjs';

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
  assert.deepEqual(titulos, { 'index.html': ['Vigilante TI'], '404.html': ['Página não encontrada'], 'concurso-alfa.html': ['Alfa'], 'preparo-x.html': ['Concurso X'] });
  assert.equal(todas['preparo-x.html'].split('pedem para entrar').length - 1, 1, 'aviso da senha uma vez só');
  const banco = [{ id: 'x', arquivo: 'B.html', questoes: 1, novas: 0, jaCaiu: 0 }];
  const comBanco = site([], apostilas, [{ id: 'x', nome: 'Concurso X', nota: 'n', apostilas: [1, 2] }], banco)['preparo-x.html'];
  assert.equal(comBanco.split('pedem para entrar').length - 1, 1, 'com banco, também uma vez só');
});

// O GitHub Pages serve a 404 em qualquer caminho que não exista, inclusive dentro de pastas.
test('link de concurso que saiu da lista: página 404 com caminho do site, não relativo', () => {
  const html = site([])['404.html'];
  assert.match(html, /href="\/vigilante-ti\/estilo\.css"/);
  assert.match(html, /href="\/vigilante-ti\/index\.html">Ver concursos abertos/);
  assert.doesNotMatch(html, /href="(estilo\.css|index\.html)/);
});

test('arte 3D: fundo de todas as páginas, liberado pela CSP e com o arquivo no repositório', () => {
  const todas = site([concurso('Alfa', '11/01/2027')]);
  assert.match(todas['index.html'], /img-src 'self' data:/);
  assert.match(ESTILO, /body::before\{[^}]*position:fixed[^}]*url\(fundo\.webp\) center\/cover/);
  for (const html of Object.values(todas)) assert.doesNotMatch(html, /class="banner"/);
  for (const nome of ARQUIVOS_DA_ARTE) assert.ok(statSync(new URL(`../src/arte/${nome}`, import.meta.url)).size > 10000, nome);
});

// Painel translúcido deixava a arte passar por trás do texto e a tela ficava lavada (dono, 2026-12-22).
test('painéis sobre a arte são sólidos nos dois temas', () => {
  for (const nome of ['--painel', '--topo-fundo', '--cartao']) {
    const valores = [...ESTILO.matchAll(new RegExp(`${nome}:([^;}]+)`, 'g'))].map((m) => m[1]);
    assert.equal(valores.length, 2, nome);
    for (const v of valores) assert.match(v, /^#([\da-f]{3}|[\da-f]{6})$/, `${nome}: ${v}`);
  }
});

test('videoaulas: página própria, link no cartão da apostila e só endereço do YouTube', () => {
  const apostilas = [1, 2].map((numero) => ({ numero, titulo: `Matéria ${numero}`, simulado: 's.html', paginas: 1, questoes: 1 }));
  const videos = { conferidoEm: '2026-12-26', apostilas: [{ numero: 1, videos: [
    { titulo: 'Aula <b>', canal: 'Cursinho', tipo: 'Aula avulsa', url: 'https://www.youtube.com/watch?v=abc-_1' },
    { titulo: 'Outro lugar', canal: 'x', tipo: 'Aula avulsa', url: 'https://exemplo.com/watch?v=abc' },
  ] }] };
  const s = site([], apostilas, [], [], [], videos);
  assert.match(s['videos.html'], /href="https:\/\/www\.youtube\.com\/watch\?v=abc-_1"/);
  assert.match(s["videos.html"], /Aula &#60;b&#62;/);
  assert.doesNotMatch(s['videos.html'], /exemplo\.com/);
  assert.match(s['videos.html'], /Ainda sem videoaula[\s\S]*Matéria 2/);
  assert.match(s['index.html'], /href="videos\.html#a1"/);
  assert.doesNotMatch(s['index.html'], /href="videos\.html#a2"/);
  assert.equal(site([], apostilas)['videos.html'], undefined);
});

test('videoaulas por tópico: cada tópico abre a sua lista e o que não tem vídeo é avisado', () => {
  const apostilas = [{ numero: 1, titulo: 'Matéria 1', simulado: 's.html', paginas: 1, questoes: 1 }];
  const videos = { conferidoEm: '2026-12-26', apostilas: [{ numero: 1, temas: ['Tópico <um>', 'Tópico dois'], videos: [
    { titulo: 'Aula do um', canal: 'Cursinho', tipo: 'Aula', temas: [1], url: 'https://www.youtube.com/watch?v=um' },
    { titulo: 'Curso geral', canal: 'Cursinho', tipo: 'Curso em playlist', url: 'https://www.youtube.com/playlist?list=geral' },
  ] }] };
  const s = site([], apostilas, [], [], [], videos)['videos.html'];
  assert.match(s, /<details class="tema"><summary><span>Tópico &#60;um&#62;<\/span>[\s\S]*watch\?v=um/);
  assert.match(s, /class="grade">[\s\S]*playlist\?list=geral[\s\S]*Por tópico/);
  assert.match(s, /Ainda sem vídeo próprio: Tópico dois\./);
});

test('config/videos.json: todo link é do YouTube e toda apostila citada existe', async () => {
  const { readFile } = await import('node:fs/promises');
  const { APOSTILAS } = await import('../apostilas/catalogo.mjs');
  const { apostilas } = JSON.parse(await readFile(new URL('../config/videos.json', import.meta.url), 'utf8'));
  for (const a of apostilas) {
    assert.ok(APOSTILAS.some((x) => x.numero === a.numero), `apostila ${a.numero}`);
    for (const v of a.videos) {
      assert.match(v.url, /^https:\/\/www\.youtube\.com\/(watch\?v=|playlist\?list=)[\w-]+$/);
      assert.ok(v.titulo && v.canal && v.tipo, v.url);
      for (const n of v.temas ?? []) assert.ok(a.temas?.[n - 1], `apostila ${a.numero}: tópico ${n} de ${v.url}`);
    }
  }
});

test('cartões visuais: página própria por tópico, com treino do capítulo', async () => {
  const raiz = fileURLToPath(new URL('..', import.meta.url));
  const cartoes = await carregarCartoes(raiz);
  const videos = JSON.parse(await readFile(new URL('../config/videos.json', import.meta.url), 'utf8'));
  let total = 0;
  for (const a of cartoes.apostilas) {
    const v = videos.apostilas.find((x) => x.numero === a.numero);
    assert.equal(a.capitulos.length, v.temas.length);
    for (const tema of v.temas.keys()) assert.ok(a.cartoes.some((c) => c.tema === tema + 1), `tópico ${tema + 1} sem cartão`);
    for (const c of a.cartoes) {
      total++;
      assert.ok(v.temas[c.tema - 1], `tópico ${c.tema} não existe`);
      assert.ok(c.titulo && c.blocos.length && c.pegadinhas.length, `cartão incompleto no tópico ${c.tema}`);
      assert.ok(a.treinos[c.tema].length >= 3);
    }
  }
  const apostilas = [{ numero: 13, titulo: 'Legislação', nome: 'a.pdf', simulado: 's.html', paginas: 1, questoes: 1 }];
  const paginas = site([], apostilas, [], [], [], videos, cartoes);
  assert.equal(paginas['cartoes.html'].match(/class="tema cartao-visual"/g).length, total);
  for (const [, destino] of paginas['videos.html'].matchAll(/href="cartoes\.html#([^"]+)"/g)) assert.ok(paginas['cartoes.html'].includes(`id="${destino}"`), destino);
  assert.doesNotMatch(paginas['videos.html'], /Ainda sem vídeo próprio/);
  assert.doesNotMatch(paginas['cartoes.html'], /undefined|\[object/);
  // Cada questão aceita o toque na alternativa (sem script), com uma só certa e um grupo próprio.
  const questoes = cartoes.apostilas.flatMap((x) => Object.values(x.treinos).flat()).length;
  assert.equal(paginas['cartoes.html'].match(/<fieldset class="alternativas">/g).length, questoes);
  assert.equal(paginas['cartoes.html'].match(/<label class="certa"><input type="radio"/g).length, questoes);
  assert.equal(new Set([...paginas['cartoes.html'].matchAll(/type="radio" name="([^"]+)"/g)].map((m) => m[1])).size, questoes);
});

test('a página inicial leva a cada área de estudo com um toque', () => {
  const apostilas = [{ numero: 13, titulo: 'Legislação', simulado: 's.html', paginas: 1, questoes: 1 }];
  const concursos = [{ id: 'pge-rs', nome: 'PGE', nota: 'n', apostilas: [13] }];
  const bancos = [{ id: 'pge-rs', arquivo: 'Banco-pge-rs.html', questoes: 1, novas: 0, jaCaiu: 0, provas: { arquivo: 'Provas-pge-rs.html', questoes: 1 } }];
  const videos = { conferidoEm: '2026-12-26', apostilas: [{ numero: 13, temas: ['t'], videos: [{ titulo: 'a', canal: 'b', tipo: 'Aula', url: 'https://www.youtube.com/watch?v=x' }] }] };
  const cartoes = { apostilas: [{ numero: 13, cartoes: [{ tema: 1, blocos: [], pegadinhas: [], questoes: [] }] }] };
  const site = gerarSite({ abertosTI: [], talvez: [], pendentes: 0 }, '2026-12-26', apostilas, concursos, bancos, [], videos, cartoes);
  for (const pagina of ['index.html', 'videos.html', 'cartoes.html', 'preparo-pge-rs.html']) {
    const barra = /<nav class="areas"[^>]*>(.*?)<\/nav>/.exec(site[pagina])[1];
    assert.deepEqual([...barra.matchAll(/href="([^"]+)"/g)].map((m) => m[1]), ['preparo-pge-rs.html', 'videos.html', 'cartoes.html', 'apostilas/Banco-pge-rs.html', 'apostilas/Provas-pge-rs.html', 'apostilas/Banco-pge-rs.html'], pagina);
  }
  assert.match(site['videos.html'], /Voltar ao topo/);
  const semMaterial = gerarSite({ abertosTI: [], talvez: [], pendentes: 0 }, '2026-12-26');
  assert.doesNotMatch(semMaterial['index.html'], /class="areas"/);
});
