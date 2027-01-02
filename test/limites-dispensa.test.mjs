// Limites de dispensa da Lei 14.133 (art. 75, I e II): mudam todo 1º de janeiro.
// 2027: Portaria MGI 10.379/2026 (DOU de 31/12/2026), trecho em apostilas/03-direito-administrativo/FONTES.md.
// Saiu ato novo: conferir no DOU, mudar o capítulo e passar os valores vencidos para ANTIGOS.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const raiz = new URL('../', import.meta.url);
const ler = (a) => readFileSync(new URL(a, raiz), 'utf8').replace(/&nbsp;|\s+/g, ' ');
const CAPITULOS = 'apostilas/03-direito-administrativo/capitulos/';
const ANTIGOS = /130\.?984|65\.?492/;
// Único lugar em que os valores vencidos podem aparecer: esta frase, no cap. 07 (a questão D066 depende dela).
const FRASE_2026 = 'Em 2026, os limites eram R$ 130.984,20 (inciso I) e R$ 65.492,11 (inciso II), pelo Decreto 12.807/2025: não valem mais e só servem para questão datada daquele ano.';

test('cap. 07 traz os limites de 2027 na tabela e no resumo', () => {
  const html = ler(`${CAPITULOS}07-licitacoes.html`);
  const tabela = html.match(/<table>(?:(?!<\/table>).)*Art\. 75<\/th>.*?<\/table>/)?.[0] ?? '';
  assert.match(tabela, /Valor para 2027 \(Portaria MGI 10\.379\/2026\)/);
  assert.match(tabela, /<td>I: obras(?:(?!<\/tr>).)*menos de R\$ 137\.634,36/);
  assert.match(tabela, /<td>II: outros serviços e compras(?:(?!<\/tr>).)*menos de R\$ 68\.817,19/);
  const resumo = html.slice(html.indexOf('<div class="resumo">'));
  assert.match(resumo, /em 2027, compras abaixo de R\$ 68\.817,19/);
});

test('limites de 2026 só na frase do cap. 07 que diz que não valem mais', () => {
  for (const nome of readdirSync(new URL(CAPITULOS, raiz))) {
    let html = ler(CAPITULOS + nome);
    if (nome === '07-licitacoes.html') {
      const partes = html.split(FRASE_2026);
      assert.equal(partes.length, 2, 'a frase "Em 2026, ..." tem de aparecer uma vez no cap. 07');
      assert.match(partes[0], /<p>(?:(?!<\/p>).)*$/, 'a frase "Em 2026, ..." tem de ficar num parágrafo');
      html = partes.join('');
    }
    assert.doesNotMatch(html, ANTIGOS, nome);
  }
  assert.doesNotMatch(ler('config/cartoes.json'), ANTIGOS, 'config/cartoes.json');
});

test('questão só cita os limites de 2026 se o enunciado for datado de 2026', () => {
  for (const arquivo of ['apostilas/03-direito-administrativo/questoes.json', 'apostilas/banco/pge-rs/questoes.json']) {
    const dados = JSON.parse(readFileSync(new URL(arquivo, raiz), 'utf8'));
    const lista = Array.isArray(dados) ? dados : dados.questoes;
    assert.ok(lista.length > 0, arquivo);
    for (const q of lista) {
      if (ANTIGOS.test(JSON.stringify(q))) assert.match(q.enunciado, /\b2026\b/, `${arquivo}: ${q.id}`);
    }
  }
});
