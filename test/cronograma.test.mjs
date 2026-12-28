import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { APOSTILAS } from '../apostilas/catalogo.mjs';
import { montarCronograma, PROVAS_DO_CARGO, repartir } from '../apostilas/cronograma.mjs';
import { abrir, abrirPrivada, cifrar, criarChave, deB64, paraB64 } from '../apostilas/modelo/cofre.mjs';
import { montarPaginaCronograma, paginasDasSecoes, paraPublicar } from '../apostilas/modelo/montagem.mjs';
import { dataValida, diaDaSemana, minutosDe, planejar, somarDias } from '../apostilas/modelo/plano.mjs';
import { extrairDados } from '../apostilas/reembrulhar.mjs';
import { gerarSite } from '../src/pagina.mjs';

const plano = await montarCronograma('pge-rs', APOSTILAS);
const opcoes = { inicio: '2026-12-28', porDia: 2, feitos: {}, hoje: '2026-12-27' };
const todos = (dias) => dias.flatMap((d) => d.itens);

test('o quadro da prova fecha com o edital: 50 questões e 100 pontos', () => {
  const { partes } = PROVAS_DO_CARGO['pge-rs'];
  assert.equal(partes.reduce((n, p) => n + p.questoes, 0), 50);
  assert.equal(partes.reduce((n, p) => n + p.pontos, 0), 100);
});

test('o cronograma tem blocos das três matérias e nada fora do edital', () => {
  const ids = plano.blocos.map((b) => b.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const g of ['ti', 'pt', 'dir']) assert.ok(plano.blocos.some((b) => b.g === g), g);
  assert.ok(!plano.blocos.some((b) => b.a === 2), 'Raciocínio Lógico não está no programa');
  assert.doesNotMatch(plano.blocos.map((b) => b.t).join('\n'), /Licitações|Improbidade|Planilhas/);
});

test('o plano começa no dia escolhido, folga no domingo e passa por todo o TI uma vez', () => {
  const dias = planejar(plano.blocos, opcoes);
  assert.equal(dias[0].data, '2026-12-28');
  assert.ok(dias.every((d) => diaDaSemana(d.data) !== 0), 'domingo é folga');
  assert.ok(dias.every((d) => d.itens.length <= 2));
  const feitos = todos(dias).map((b) => b.id);
  assert.equal(new Set(feitos).size, feitos.length, 'bloco repetido');
  for (const b of plano.blocos) assert.ok(feitos.includes(b.id), b.id);
  assert.ok(todos(dias).some((b) => b.revisao), 'Português e Direito voltam em revisão');
});

test('dia pulado não vira atraso; feito hoje continua na tela de hoje', () => {
  const primeiro = planejar(plano.blocos, opcoes)[0].itens[0];
  const depois = planejar(plano.blocos, { ...opcoes, hoje: '2026-12-30' });
  assert.equal(depois[0].data, '2026-12-30');
  assert.ok(depois[0].itens.some((b) => b.g === 'ti' && b.id === primeiro.id));
  const marcado = planejar(plano.blocos, { ...opcoes, hoje: '2026-12-28', feitos: { [primeiro.id]: '2026-12-28' } });
  assert.equal(marcado[0].itens.length, 2);
  assert.deepEqual([marcado[0].itens[0].id, marcado[0].itens[0].feito], [primeiro.id, true]);
  const amanha = planejar(plano.blocos, { ...opcoes, hoje: '2026-12-29', feitos: { [primeiro.id]: '2026-12-28' } });
  assert.ok(!todos(amanha).some((b) => b.id === primeiro.id));
  // Adiantado no domingo, antes do começo: aparece como feito hoje e sai dos outros dias.
  const adiantado = planejar(plano.blocos, { ...opcoes, feitos: { [primeiro.id]: '2026-12-27' } });
  assert.deepEqual([adiantado[0].data, adiantado[0].itens.map((b) => [b.id, b.feito])], ['2026-12-27', [[primeiro.id, true]]]);
  assert.equal(adiantado[1].data, '2026-12-28');
  assert.ok(!todos(adiantado.slice(1)).some((b) => b.id === primeiro.id));
});

test('o ritmo muda a quantidade de blocos e o fim do plano', () => {
  const fim = (porDia) => planejar(plano.blocos, { ...opcoes, porDia }).at(-1).data;
  assert.ok(fim(3) < fim(2) && fim(2) < fim(1));
  assert.ok(dataValida('2027-01-31') && !dataValida('2027-02-30') && !dataValida(''));
  assert.equal(somarDias('2026-12-31', 1), '2027-01-01');
});

test('a página sai cifrada, abre com a senha e só roda o próprio script', async () => {
  const chave = await criarChave('senha-de-teste-123', 1000);
  const cifrado = paraB64(await cifrar(new TextEncoder().encode(JSON.stringify(plano)), chave));
  const html = paraPublicar(await montarPaginaCronograma(plano, { cifrado: { ancora: chave.publica, dados: cifrado } }));
  assert.ok(!html.includes(plano.blocos[0].t), 'plano em claro');
  const script = /<script>([\s\S]*?)<\/script>/.exec(html)[1];
  assert.doesNotThrow(() => new Function(script));
  assert.ok(html.includes(`script-src 'sha256-${createHash('sha256').update(script).digest('base64')}'`));
  const dados = extrairDados(html, chave.publica);
  const aberto = JSON.parse(new TextDecoder().decode(await abrir(deB64(dados), await abrirPrivada(chave, 'senha-de-teste-123'))));
  assert.equal(aberto.blocos.length, plano.blocos.length);
});

test('a inicial leva ao cronograma quando ele está publicado', async () => {
  const lista = JSON.parse(await readFile(new URL('../apostilas/publicado/lista.json', import.meta.url), 'utf8'));
  const concursos = [{ id: 'pge-rs', nome: 'PGE', nota: '', apostilas: [1] }];
  const bancos = [{ id: 'pge-rs', arquivo: 'Banco-pge-rs.html', questoes: 1, novas: 0, jaCaiu: 0, cronograma: { arquivo: 'Cronograma-pge-rs.html' } }];
  const pagina = gerarSite({ abertosTI: [], talvez: [], pendentes: 0 }, '2026-12-27', lista, concursos, bancos)['index.html'];
  assert.match(pagina, /class="a-crono" href="apostilas\/Cronograma-pge-rs\.html">Cronograma</);
});

test('a página da seção é a do título, não a da palavra solta no texto', () => {
  const paginas = ['CAPÍTULO 1\nA Lixeira guarda o que foi apagado.', 'Lixeira', 'Um título longo que\nquebra em duas linhas'];
  assert.deepEqual(paginasDasSecoes(paginas, [1], [['Lixeira', 'Um título longo que quebra em duas linhas']])[0].secoes, [2, 3]);
  assert.throws(() => paginasDasSecoes(paginas, [1], [['Não existe']]), /seção não encontrada/);
});

test('palavra sozinha numa figura, antes do título, não engana a página', () => {
  const paginas = ['CAPÍTULO 1\nAutotutela\nPoderes', 'Autotutela\nA Administração revê os próprios atos.'];
  assert.deepEqual(paginasDasSecoes(paginas, [1], [[{ titulo: 'Autotutela', comeco: 'aadministração' }]])[0].secoes, [2]);
});

test('todo assunto do ranking tem nome inteiro, sem corte', () => {
  for (const x of plano.maisCai.itens) assert.ok(x.nome.length <= 70 && !x.nome.includes('…'), `${x.item}: ${x.nome}`);
});

test('o tempo do bloco acompanha a quantidade de questões', () => {
  const b = (n, revisao) => ({ g: 'ti', questoes: Array(n).fill('q'), revisao });
  assert.equal(minutosDe(b(4)), 25);
  assert.equal(minutosDe(b(30)), 45);
  assert.equal(minutosDe(b(0)), 25);
  assert.equal(minutosDe(b(0, true)), 10);
});

test('nenhuma parte fica sem seção, e as questões vêm na última', () => {
  const s = (palavras) => ({ palavras });
  assert.deepEqual(repartir([s(10000), s(10), s(10)], 3).map((g) => g.length), [1, 1, 1]);
  assert.equal(repartir([s(10)], 3).length, 1);
  for (const b of plano.blocos) {
    assert.ok(b.secoes.length, b.id);
    const [p, de] = b.parte?.split(' de ') ?? [1, 1];
    assert.equal(b.questoes.length > 0, p === de, b.id);
  }
});

test('o que mais cai soma as provas antigas e não corta número de lei', () => {
  const { itens, provas } = plano.maisCai;
  assert.deepEqual(provas.map((p) => p.total), [50, 60, 60]);
  assert.equal(itens.filter((x) => x.g === 'pt').reduce((n, x) => n + x.vezes[0], 0), 16);
  assert.equal(itens.filter((x) => x.g === 'dir').reduce((n, x) => n + x.vezes[0], 0), 8);
  assert.equal(itens.filter((x) => x.g === 'ti').reduce((n, x) => n + x.vezes[0], 0), 26);
  assert.match(itens.find((x) => x.item === 'D3.2').nome, /11\.742/);
  assert.equal(new Set(itens.map((x) => x.nome)).size, itens.length);
});
