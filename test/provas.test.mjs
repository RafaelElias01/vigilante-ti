import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdtemp, readFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { conferirProvas, publicarProvas } from '../apostilas/provas.mjs';
import { montarChave } from '../apostilas/chaves.mjs';
import { cabecalho, abrir, abrirPrivada, criarChave, deB64, idDaChave } from '../apostilas/modelo/cofre.mjs';
import { linhasCitadas, linhasDoTexto, linhasPedidas } from '../apostilas/modelo/trechos.mjs';
import { extrairDados } from '../apostilas/reembrulhar.mjs';
import { gerarSite } from '../src/pagina.mjs';

const ler = (nome) => readFile(new URL(`../apostilas/${nome}`, import.meta.url), 'utf8');
const q = { id: 'x1', numero: 1, item: 'A', fonte: { banca: 'Banca', ano: 2000, prova: 'Teste' }, enunciado: 'Enunciado inventado de teste', alternativas: ['a', 'b', 'c', 'd', 'e'], correta: 0, comentario: 'c' };
const dados = { id: 'teste', titulo: 'Teste', nota: '', itens: [{ id: 'A', materia: 'M' }], questoes: [q], figuras: {} };

test('a página de provas sai cifrada e abre com a senha', async () => {
  const destino = await mkdtemp(path.join(os.tmpdir(), 'provas-'));
  const chaveJson = await criarChave('senha-de-teste-123', 1000);
  const chave = await montarChave(chaveJson);
  await publicarProvas(dados, { destino, chave });
  const html = await readFile(path.join(destino, 'Provas-teste.html'), 'utf8');
  assert.ok(!html.includes(q.enunciado), 'questão em claro');
  const cifra = extrairDados(html, chave.ancora);
  const aberto = JSON.parse(new TextDecoder().decode(await abrir(deB64(cifra), await abrirPrivada(chaveJson, 'senha-de-teste-123'))));
  assert.equal(aberto.questoes[0].enunciado, q.enunciado);
});

test('as provas publicadas estão cifradas e só rodam o próprio script', async () => {
  const chave = JSON.parse(await ler('chave.json'));
  for (const p of JSON.parse(await ler('publicado/provas.json'))) {
    const html = (await ler(`publicado/${p.arquivo}`)).replace(/\r\n/g, '\n');
    // Um dos dois formatos, com a chave que o json diz.
    const { formato, chave: id } = cabecalho(deB64(extrairDados(html, chave.publica)));
    assert.equal(p.chave, formato === 1 ? await idDaChave(chave.publica) : id);
    const script = /<script>([\s\S]*?)<\/script>/.exec(html)[1];
    assert.ok(html.includes(`script-src 'sha256-${createHash('sha256').update(script).digest('base64')}'`));
    assert.doesNotMatch(html, /"enunciado"|"comentario"/, 'questão em claro');
  }
});

test('discursiva dispensa alternativas, mas pede roteiro', () => {
  const disc = { id: 'x2', numero: 2, item: 'A', fonte: q.fonte, discursiva: true, enunciado: 'Proposta inventada', comentario: 'roteiro' };
  assert.deepEqual(conferirProvas({ ...dados, questoes: [disc] }), []);
  assert.equal(conferirProvas({ ...dados, questoes: [{ ...disc, comentario: '' }] }).length, 1);
});

test('o concurso leva às provas reais', () => {
  const bancos = [{ id: 'pge-rs', arquivo: 'Banco-pge-rs.html', questoes: 10, novas: 1, jaCaiu: 0, provas: { arquivo: 'Provas-pge-rs.html', questoes: 60 } }];
  const concursos = [{ id: 'pge-rs', nome: 'PGE-RS', nota: '', apostilas: [1] }];
  const apostilas = [{ numero: 1, titulo: 'T', nome: 'a.pdf', cifrado: 'a.pdf.cifrado', simulado: 's.html', paginas: 1, questoes: 1 }];
  const site = gerarSite({ abertosTI: [], talvez: [], pendentes: 0 }, '2026-12-24', apostilas, concursos, bancos);
  assert.ok(site['preparo-pge-rs.html'].includes('href="apostilas/Provas-pge-rs.html"'));
});

// Texto de apoio: o painel marca a parte que a questão pede.
const apoio = [
  'Título inventado',
  '01      Primeiro parágrafo inventado começa aqui e segue',
  '02  até terminar nesta segunda linha do exemplo.',
  '03      O segundo parágrafo fala de uma lanterna desafi-',
  '04  nada que ninguém quis consertar durante o inverno.',
  '05.      Um terceiro parágrafo fecha o texto inventado.',
  'Fonte inventada, 2022.',
].join('\n');

test('texto de apoio: linhas numeradas e a parte que a questão pede', () => {
  const linhas = linhasDoTexto(apoio);
  assert.deepEqual(linhas.map((l) => l.numero), [0, 1, 2, 3, 4, 5, 0]);
  assert.deepEqual(linhas.filter((l) => l.paragrafo).map((l) => l.numero), [1, 3, 5]);
  const pedidas = (enunciado, alternativas) => [...linhasPedidas({ enunciado, alternativas }, linhas)].sort();
  assert.deepEqual([...linhasCitadas('lacunas das linhas 1, 2 e 5; ver (l. 07-09) e linhas 26 a 28')], [1, 2, 5, 7, 8, 9, 26, 27, 28]);
  assert.deepEqual(pedidas('A palavra (l. 03-04) significa', ['x']), [3, 4]);
  assert.deepEqual(pedidas('Sobre o segundo parágrafo do texto', []), [3, 4]);
  assert.deepEqual(pedidas('Analise: “fala de uma lanterna desafinada que ninguém quis consertar”.', []), [3, 4]);
  assert.deepEqual(pedidas('Segundo o texto, é correto', ['nada']), []);
  // As marcas de destaque não atrapalham achar a passagem citada.
  assert.deepEqual(pedidas('Analise: ⟦“fala de uma lanterna ⟦desafinada⟧ que ninguém quis consertar”⟧ (⟦l. 03⟧).', []), [3, 4]);
});
