import assert from 'node:assert/strict';
import { test } from 'node:test';
import { gerarAviso } from '../src/aviso.mjs';

const concurso = {
  uf: 'SC',
  orgao: 'Prefeitura @fulano #12 <b>',
  url: 'https://www.pciconcursos.com.br/noticias/exemplo',
  inscricaoAte: '06/01/2027',
  vagas: [
    { nome: 'Analista de Sistemas', situacao: 'conferir' },
    { nome: 'Professor de Informática', situacao: 'fora' },
  ],
};

test('sem vaga nova não há aviso', () => {
  assert.equal(gerarAviso([], [concurso]), null);
});

test('o aviso traz prazo e links, não afirma diploma e não marca ninguém', () => {
  const { titulo, corpo } = gerarAviso([concurso], [concurso]);
  assert.match(corpo, /06\/01\/2027/);
  assert.match(corpo, /Analista de Sistemas: Conferir diploma no edital/);
  assert.doesNotMatch(corpo, /Professor|Aceita tecnólogo/);
  assert.match(corpo, /vigilante-ti\/concurso-exemplo\.html/);
  assert.match(corpo, /confira o edital oficial/i);
  for (const texto of [titulo, corpo]) assert.doesNotMatch(texto, /@fulano|#12|<b>/);
});

test('texto de terceiros não vira link, e o aviso tem tamanho limitado', () => {
  const sujo = { ...concurso, orgao: 'Veja www.falso.example e https://falso.example &commat;x' };
  const { corpo } = gerarAviso([sujo], []);
  assert.doesNotMatch(corpo, /www\.falso|https:\/\/falso|&commat;/);
  const muitos = Array.from({ length: 45 }, (_, i) => ({ ...concurso, url: `${concurso.url}-${i}` }));
  const grande = gerarAviso(muitos, muitos).corpo;
  assert.equal(grande.match(/^### /gm).length, 30);
  assert.match(grande, /E mais 15 no /);
});
