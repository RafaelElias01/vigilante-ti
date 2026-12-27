import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { copyFile, mkdtemp, readdir, readFile, rm } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { montarBaixar } from '../apostilas/modelo/montagem.mjs';
import { cabecalho, idDaChave } from '../apostilas/modelo/cofre.mjs';
import { ancoraDoRepositorio, origem } from '../apostilas/modelo/origem.mjs';
import { reembrulhar } from '../apostilas/reembrulhar.mjs';
import { gerarPagina, gerarSite } from '../src/pagina.mjs';

const ler = (nome) => readFile(new URL(`../apostilas/publicado/${nome}`, import.meta.url));
const lista = JSON.parse(await ler('lista.json'));
const vazio = { abertosTI: [], talvez: [], pendentes: 0 };

test('o que está publicado corresponde ao conteúdo atual', async () => {
  const publicados = (await readdir(new URL('../apostilas/publicado/', import.meta.url))).sort();
  const bancos = JSON.parse(await ler('banco.json'));
  const provas = JSON.parse(await ler('provas.json'));
  const cronogramas = JSON.parse(await ler('cronograma.json'));
  const corta = JSON.parse(await ler('corta.json'));
  const esperados = ['baixar.html', 'lista.json', 'banco.json', 'provas.json', 'cronograma.json', 'corta.json', ...lista.flatMap((a) => [a.cifrado, a.simulado]), ...bancos.map((b) => b.arquivo), ...provas.map((p) => p.arquivo), ...cronogramas.map((c) => c.arquivo), ...corta.map((p) => p.arquivo)].sort();
  assert.deepEqual(publicados, esperados, 'arquivo a mais na pasta publicada (PDF em claro?)');
  const pastas = (await readdir(new URL('../apostilas/', import.meta.url))).filter((n) => /^\d\d-/.test(n));
  assert.deepEqual(lista.map((a) => a.pasta).sort(), pastas.sort(), 'há apostila sem publicar');
  for (const a of lista) {
    assert.equal(a.origem, await origem(a.pasta), `rode: node apostilas/gerar.mjs --publicar (${a.titulo})`);
    const cifrado = await ler(a.cifrado);
    const { formato, chave } = cabecalho(cifrado);
    assert.equal(a.chave, formato === 1 ? await idDaChave(await ancoraDoRepositorio()) : chave);
    assert.ok(!cifrado.includes('%PDF'), `${a.cifrado} está em claro`);
  }
});

test('a página leva às apostilas e o simulado só roda o próprio script', async () => {
  const pagina = gerarSite(vazio, '2026-12-12', lista)['index.html'];
  for (const a of lista) {
    assert.ok(pagina.includes(`href="apostilas/baixar.html#${a.numero}"`));
    assert.ok(pagina.includes(`href="apostilas/${a.simulado}"`));
  }
  for (const nome of [...lista.map((a) => a.simulado), 'baixar.html']) {
    const html = (await ler(nome)).toString().replace(/\r\n/g, '\n');
    const script = /<script>([\s\S]*?)<\/script>/.exec(html)[1];
    assert.ok(html.includes(`script-src 'sha256-${createHash('sha256').update(script).digest('base64')}'`), nome);
    assert.doesNotMatch(html, /"enunciado"/, `${nome} tem questão em claro`);
  }
  assert.doesNotMatch(gerarPagina(vazio, '2026-12-12'), /Apostilas/);
});

// baixar.html não entra na impressão digital de cada apostila: compara com o modelo aqui.
test('a página de baixar publicada é a do modelo atual', async () => {
  const ler = async (nome) => JSON.parse(await readFile(new URL(`../apostilas/${nome}`, import.meta.url), 'utf8'));
  const publicada = await readFile(new URL('../apostilas/publicado/baixar.html', import.meta.url), 'utf8');
  const esperada = await montarBaixar(await ancoraDoRepositorio(), await ler('publicado/lista.json'));
  assert.equal(publicada.replace(/\r\n/g, '\n'), esperada.replace(/\r\n/g, '\n'));
});

// Provas e CORTA não são geradas pelo workflow a partir do texto (ele não está no git).
test('Provas reais e Método CORTA publicados estão no modelo atual, com o mesmo conteúdo cifrado', async () => {
  const pasta = await mkdtemp(path.join(os.tmpdir(), 'reembrulhar-'));
  try {
    const nomes = ['provas.json', 'corta.json', 'Provas-pge-rs.html', 'Corta-pge-rs.html'];
    for (const nome of nomes) await copyFile(new URL(`../apostilas/publicado/${nome}`, import.meta.url), path.join(pasta, nome));
    assert.equal((await reembrulhar(pasta)).length, 2);
    for (const nome of nomes) assert.ok((await readFile(path.join(pasta, nome))).equals(await ler(nome)), `rode: node apostilas/reembrulhar.mjs (${nome})`);
  } finally {
    await rm(pasta, { recursive: true, force: true });
  }
});
