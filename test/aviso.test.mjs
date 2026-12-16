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
