import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { conferirProvas, marcaDaChave, publicarProvas } from '../apostilas/provas.mjs';
import { abrir, abrirPrivada, criarChave, deB64 } from '../apostilas/modelo/cofre.mjs';
import { gerarSite } from '../src/pagina.mjs';

const ler = (nome) => readFile(new URL(`../apostilas/${nome}`, import.meta.url), 'utf8');
const q = { id: 'x1', numero: 1, item: 'A', fonte: { banca: 'Banca', ano: 2000, prova: 'Teste' }, enunciado: 'Enunciado inventado de teste', alternativas: ['a', 'b', 'c', 'd', 'e'], correta: 0, comentario: 'c' };
const dados = { id: 'teste', titulo: 'Teste', nota: '', itens: [{ id: 'A', materia: 'M' }], questoes: [q], figuras: {} };

test('a página de provas sai cifrada e abre com a senha', async () => {
  const destino = await mkdtemp(path.join(os.tmpdir(), 'provas-'));
  const chave = await criarChave('senha-de-teste-123', 1000);
  await publicarProvas(dados, { destino, chave });
  const html = await readFile(path.join(destino, 'Provas-teste.html'), 'utf8');
  assert.ok(!html.includes(q.enunciado), 'questão em claro');
  const { dados: cifra } = JSON.parse(/const CIFRADO = (.*);\n/.exec(html)[1]);
  const aberto = JSON.parse(new TextDecoder().decode(await abrir(deB64(cifra), await abrirPrivada(chave, 'senha-de-teste-123'))));
  assert.equal(aberto.questoes[0].enunciado, q.enunciado);
});

test('as provas publicadas estão com a chave atual e só rodam o próprio script', async () => {
  const chave = JSON.parse(await ler('chave.json'));
  for (const p of JSON.parse(await ler('publicado/provas.json'))) {
    assert.equal(p.chave, marcaDaChave(chave), 'a senha mudou: rode de novo apostilas/provas.mjs');
    const html = (await ler(`publicado/${p.arquivo}`)).replace(/\r\n/g, '\n');
    const script = /<script>([\s\S]*?)<\/script>/.exec(html)[1];
    assert.ok(html.includes(`script-src 'sha256-${createHash('sha256').update(script).digest('base64')}'`));
    assert.doesNotMatch(html, /"enunciado"|"comentario"/, 'questão em claro');
  }
});

test('questão sem o texto da prova pede link e página do caderno', () => {
  const semTexto = { id: 'x2', numero: 2, item: 'A', fonte: { banca: 'Banca', ano: 2000, prova: 'Teste', url: 'https://exemplo.invalid/caderno.pdf' }, consulta: { pagina: 3 }, correta: 1, comentario: 'c' };
  assert.deepEqual(conferirProvas({ ...dados, questoes: [semTexto] }), []);
  assert.equal(conferirProvas({ ...dados, questoes: [{ ...semTexto, fonte: { ...semTexto.fonte, url: undefined } }] }).length, 1);
});

test('o concurso leva às provas reais', () => {
  const bancos = [{ id: 'pge-rs', arquivo: 'Banco-pge-rs.html', questoes: 10, novas: 1, jaCaiu: 0, provas: { arquivo: 'Provas-pge-rs.html', questoes: 60 } }];
  const concursos = [{ id: 'pge-rs', nome: 'PGE-RS', nota: '', apostilas: [1] }];
  const apostilas = [{ numero: 1, titulo: 'T', nome: 'a.pdf', cifrado: 'a.pdf.cifrado', simulado: 's.html', paginas: 1, questoes: 1 }];
  const site = gerarSite({ abertosTI: [], talvez: [], pendentes: 0 }, '2026-12-24', apostilas, concursos, bancos);
  assert.ok(site['preparo-pge-rs.html'].includes('href="apostilas/Provas-pge-rs.html"'));
});
