import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { gerarSite } from '../src/pagina.mjs';

const ler = async (caminho) => JSON.parse(await readFile(new URL(caminho, import.meta.url), 'utf8'));
const concursos = await ler('../config/concursos.json');
const apostilas = await ler('../apostilas/publicado/lista.json');
const vazio = { abertosTI: [], talvez: [], pendentes: 0 };

test('concurso só cita apostila que existe, sem repetir', () => {
  const existem = new Set(apostilas.map((a) => a.numero));
  for (const c of concursos) {
    assert.ok(c.id && c.nome && c.nota, c.id);
    // O id vira nome de arquivo (preparo-<id>.html e Banco-<id>.html): ponto ou espaço derruba a rodada.
    assert.match(c.id, /^[\w-]+$/, c.id);
    assert.equal(new Set(c.apostilas).size, c.apostilas.length, c.id);
    for (const numero of c.apostilas) assert.ok(existem.has(numero), `${c.id}: apostila ${numero}`);
  }
  assert.equal(new Set(concursos.map((c) => c.id)).size, concursos.length);
});

test('a página separa por concurso e a apostila comum aparece em cada um', () => {
  const dois = [
    { id: 'a', nome: 'Concurso A', nota: 'n', apostilas: [1, 3] },
    { id: 'b', nome: 'Concurso B', nota: 'n', apostilas: [1] },
  ];
  const site = gerarSite(vazio, '2026-12-16', apostilas, dois);
  const inicio = site['index.html'];
  assert.ok(inicio.includes('href="preparo-a.html"') && inicio.includes('href="preparo-b.html"'));
  const blocos = [site['preparo-a.html'], site['preparo-b.html'], inicio.split('<h3 class="concurso"')[1]];
  const vezes = (texto, numero) => texto.split(`href="apostilas/baixar.html#${numero}"`).length - 1;
  assert.deepEqual(blocos.map((b) => vezes(b, 1)), [1, 1, 0]);
  assert.deepEqual(blocos.map((b) => vezes(b, 2)), [0, 0, 1]);
  assert.match(blocos[2], /Outras matérias/);
});

test('cada vaga aberta tem a própria página, ligada da inicial e com volta', () => {
  const vaga = (uf, url) => ({ uf, url, orgao: `Órgão ${uf}`, titulo: 't', vagas: [{ nome: 'Analista', situacao: 'conferir' }] });
  const abertosTI = [vaga('SC', 'https://x.test/noticias/mesmo'), vaga('PR', 'https://x.test/outra/mesmo')];
  const site = gerarSite({ abertosTI, talvez: [], pendentes: 0 }, '2026-12-16');
  assert.deepEqual(Object.keys(site).sort(), ['404.html', 'concurso-mesmo-2.html', 'concurso-mesmo.html', 'index.html']);
  for (const nome of ['concurso-mesmo.html', 'concurso-mesmo-2.html']) {
    assert.ok(site['index.html'].includes(`href="${nome}"`), nome);
  }
  assert.ok(site['concurso-mesmo.html'].includes('href="index.html#PR"'));
  assert.ok(site['concurso-mesmo-2.html'].includes('href="index.html#SC"'));
});

// Apostila esquecida na configuração apareceria na página como fora do edital.
test('toda apostila está num concurso ou na lista de fora dos editais; id serve para o HTML', () => {
  const FORA = []; // Todas as apostilas numeradas estão em pelo menos um concurso
  const usadas = new Set(concursos.flatMap((c) => c.apostilas));
  assert.deepEqual(apostilas.map((a) => a.numero).filter((n) => !usadas.has(n)), FORA);
  for (const c of concursos) assert.ok(/^[a-z0-9-]+$/.test(c.id) && c.id !== 'outras', c.id);
});
