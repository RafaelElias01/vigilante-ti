import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { criarFiltro } from '../src/filtro.mjs';

const config = JSON.parse(await readFile(new URL('../config/vigia.json', import.meta.url), 'utf8'));
const filtro = criarFiltro(config);

test('acha cargos de TI com e sem acento', () => {
  for (const cargo of [
    'Técnico em Informática',
    'Analista de Tecnologia da Informação',
    'Analista de Sistemas',
    'Programador',
    'Desenvolvedor Full Stack',
    'Administrador de Banco de Dados',
    'Analista de Segurança da Informação',
    'Técnico em Redes de Computadores',
    'Analista de TI',
    'Engenheiro de Software',
  ]) {
    assert.ok(filtro.ehTI(cargo), `deveria ser TI: ${cargo}`);
  }
});

test('não confunde cargos de fora da TI', () => {
  for (const cargo of [
    'Advogado',
    'Técnico em Contabilidade',
    'Professor da rede de ensino',
    'Motorista',
    'Operador de Equipamentos Audiovisuais',
    'Tesoureiro',
    'Agente de trânsito', // "ti" dentro de palavra
    'Digo a ti que é importante', // pronome "ti" em minúscula
    'Programa Saúde da Família', // "programa" não é "programacao"
  ]) {
    assert.equal(filtro.ehTI(cargo), false, `não deveria ser TI: ${cargo}`);
  }
});

test('cargosDeTI filtra só os cargos de TI', () => {
  assert.deepEqual(
    filtro.cargosDeTI(['Advogado (1 vaga)', 'Técnico em Informática (1 vaga)', 'Motorista']),
    ['Técnico em Informática (1 vaga)'],
  );
});

test('palavrasExcluir derruba o trecho analisado', () => {
  const f = criarFiltro({ palavrasTI: ['informatica'], palavrasExcluir: ['professor'] });
  assert.equal(f.ehTI('Professor de Informática'), false);
  assert.equal(f.ehTI('Técnico em Informática'), true);
});

test('reconhece plural dos termos de TI', () => {
  for (const c of ['Programadores', 'Desenvolvedores', 'Analistas de Sistemas', 'Tecnólogos em Informática']) {
    assert.ok(filtro.ehTI(c), c);
  }
});
