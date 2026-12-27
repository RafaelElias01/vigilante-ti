import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { publicarCorta } from '../apostilas/corta.mjs';
import { montarChave } from '../apostilas/chaves.mjs';
import { cabecalho, abrir, abrirPrivada, criarChave, deB64, idDaChave } from '../apostilas/modelo/cofre.mjs';
import { extrairDados } from '../apostilas/reembrulhar.mjs';
import { gerarSite } from '../src/pagina.mjs';

const ler = (nome) => readFile(new URL(`../apostilas/${nome}`, import.meta.url), 'utf8');
const q = { p: 'pge', n: 1, g: 'A', e: 'Enunciado inventado de teste', a: ['a', 'b', 'c', 'd', 'e'], passos: [] };
const dados = { id: 'teste', textos: {}, figuras: {}, falhas: [], questoes: [q] };

test('a página do método CORTA sai cifrada e abre com a senha', async () => {
  const destino = await mkdtemp(path.join(os.tmpdir(), 'corta-'));
  const chaveJson = await criarChave('senha-de-teste-123', 1000);
  const chave = await montarChave(chaveJson);
  await publicarCorta(dados, { destino, chave });
  const html = await readFile(path.join(destino, 'Corta-teste.html'), 'utf8');
  assert.ok(!html.includes(q.e), 'questão em claro');
  const cifra = extrairDados(html, chave.ancora);
  const aberto = JSON.parse(new TextDecoder().decode(await abrir(deB64(cifra), await abrirPrivada(chaveJson, 'senha-de-teste-123'))));
  assert.equal(aberto.questoes[0].e, q.e);
});

test('o método publicado está cifrado e só roda o próprio script', async () => {
  const chave = JSON.parse(await ler('chave.json'));
  for (const p of JSON.parse(await ler('publicado/corta.json'))) {
    const html = (await ler(`publicado/${p.arquivo}`)).replace(/\r\n/g, '\n');
    // Um dos dois formatos, com a chave que o json diz.
    const { formato, chave: id } = cabecalho(deB64(extrairDados(html, chave.publica)));
    assert.equal(p.chave, formato === 1 ? await idDaChave(chave.publica) : id);
    const script = /<script>([\s\S]*?)<\/script>/.exec(html)[1];
    assert.ok(html.includes(`script-src 'sha256-${createHash('sha256').update(script).digest('base64')}'`));
    assert.doesNotMatch(html, /"julgo"|"veredito"|"resumo"/, 'questão em claro');
  }
});

test('o concurso leva ao método CORTA', () => {
  const bancos = [{ id: 'pge-rs', arquivo: 'Banco-pge-rs.html', questoes: 10, novas: 1, jaCaiu: 0, corta: { arquivo: 'Corta-pge-rs.html', questoes: 1 } }];
  const concursos = [{ id: 'pge-rs', nome: 'PGE-RS', nota: '', apostilas: [1] }];
  const apostilas = [{ numero: 1, titulo: 'T', nome: 'a.pdf', cifrado: 'a.pdf.cifrado', simulado: 's.html', paginas: 1, questoes: 1 }];
  const site = gerarSite({ abertosTI: [], talvez: [], pendentes: 0 }, '2026-12-27', apostilas, concursos, bancos);
  for (const pagina of ['index.html', 'preparo-pge-rs.html']) assert.ok(site[pagina].includes('href="apostilas/Corta-pge-rs.html"'), pagina);
});
