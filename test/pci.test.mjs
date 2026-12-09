import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { lerListaPci, lerNoticiaPci } from '../src/fontes/pci.mjs';

const fixture = (nome) => readFile(new URL(`./fixtures/${nome}`, import.meta.url), 'utf8');

test('lista real do PCI (trecho de 2026-12-09): lê 6 concursos, 2 por UF', async () => {
  const itens = lerListaPci(await fixture('pci-sul-trecho.html'));
  assert.equal(itens.length, 6);
  assert.deepEqual(itens.map((i) => i.uf), ['PR', 'PR', 'RS', 'RS', 'SC', 'SC']);
  const [paranagua] = itens;
  assert.equal(paranagua.orgao, 'Câmara de Paranaguá');
  assert.equal(paranagua.titulo, 'Câmara de Paranaguá - PR abre concurso público com 20 vagas efetivas');
  assert.equal(paranagua.inscricaoAte, '06/01/2027');
  assert.match(paranagua.resumo, /^20 vagas até R\$ 10\.055,18 · Vários Cargos · Médio \/ Técnico \/ Superior$/);
  assert.ok(paranagua.url.startsWith('https://www.pciconcursos.com.br/noticias/'));
  for (const i of itens) {
    assert.ok(i.orgao && i.titulo && i.url, `item incompleto: ${JSON.stringify(i)}`);
  }
});

test('lista: ignora link que não é do próprio site', () => {
  const html = '<div class="na" data-url="https://malicioso.example/x"><div class="ca"><a href="#" title="X">X</a></div><div class="cc">RS</div></div>';
  assert.deepEqual(lerListaPci(html), []);
});

test('lista: decodifica entidades HTML no título', () => {
  const html = '<div class="na" data-url="https://www.pciconcursos.com.br/noticias/a"><div class="ca"><a href="#" title="Prefeitura de Xanxer&ecirc; &amp; C&#226;mara">Xanxerê</a></div><div class="cc">SC</div><div class="cd">1 vaga</div><div class="ce"><span>01/02/2027</span></div>';
  const [item] = lerListaPci(html);
  assert.equal(item.titulo, 'Prefeitura de Xanxerê & Câmara');
  assert.equal(item.uf, 'SC');
});

test('notícia real (Câmara de Paranaguá): lê os cargos dos <li>', async () => {
  const n = lerNoticiaPci(await fixture('pci-noticia-trecho.html'));
  assert.equal(n.titulo, 'Câmara de Paranaguá - PR abre concurso público com 20 vagas efetivas');
  assert.ok(n.cargos.includes('Técnico em Informática (1 vaga e cadastro reserva)'), n.cargos.join(' | '));
  assert.ok(n.cargos.includes('Advogado (1 vaga e cadastro reserva)'));
  assert.ok(n.texto.length > 200);
});

test('notícia sem articleBody devolve vazio (sinal de HTML mudado)', () => {
  assert.deepEqual(lerNoticiaPci('<html><body>nada</body></html>'), { titulo: '', cargos: [], texto: '' });
});
