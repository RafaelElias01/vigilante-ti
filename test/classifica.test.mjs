import assert from 'node:assert/strict';
import { test } from 'node:test';
import { classificarVaga } from '../src/classifica.mjs';
import { extrairDetalhes } from '../src/detalhes.mjs';

const situacao = (nome, grupo = '', frases = []) => classificarVaga({ nome, grupo }, frases).situacao;

test('regra do dono: tecnólogo serve; médio, técnico, professor e bacharelado não', () => {
  assert.equal(situacao('Tecnólogo em Informática'), 'tecnologo');
  assert.equal(situacao('Analista de Tecnologia da Informação (1 vaga)', 'Nível superior'), 'conferir');
  assert.equal(situacao('Profissional em TI (1 vaga)'), 'conferir');
  assert.equal(situacao('Técnico em Informática (1 vaga)'), 'fora');
  assert.equal(situacao('Programador', 'Nível médio e técnico'), 'fora');
  assert.equal(situacao('Professor de Computação'), 'fora');
  assert.equal(situacao('Instrutor de Informática'), 'fora');
  assert.equal(situacao('Engenheiro de Software', 'Nível superior'), 'fora');
  assert.equal(situacao('Analista de Sistemas (bacharelado)'), 'fora');
});

test('requisito escrito na notícia vale para o cargo citado', () => {
  const soBacharel = ['Para Analista de Sistemas, exige-se bacharelado em Computação.'];
  const aceita = ['Para Analista de Sistemas, exige-se bacharelado ou curso de tecnólogo em TI.'];
  assert.equal(situacao('Analista de Sistemas (1 vaga)', '', soBacharel), 'fora');
  assert.equal(situacao('Analista de Sistemas (1 vaga)', '', aceita), 'tecnologo');
});

test('"Técnico de nível superior" não é tratado como nível médio', () => {
  assert.equal(situacao('Técnico de Nível Superior em Informática'), 'conferir');
  assert.equal(situacao('Analista de Tecnologia da Informação'), 'conferir');
});

test('extrai salário, carga horária e taxa; ignora diploma de professor', () => {
  const d = extrairDetalhes(
    'A remuneração vai de R$ 4.300,26 a R$ 14.318,45. A jornada é de 40 horas semanais. A taxa é de R$ 70,00. ' +
      'Para Professor, é exigido diploma de graduação em Pedagogia. O requisito é graduação em Sistemas de Informação.',
  );
  assert.deepEqual(d.salario, ['A remuneração vai de R$ 4.300,26 a R$ 14.318,45.']);
  assert.deepEqual(d.cargaHoraria, ['A jornada é de 40 horas semanais.']);
  assert.deepEqual(d.taxa, ['A taxa é de R$ 70,00.']);
  assert.deepEqual(d.requisitos, ['O requisito é graduação em Sistemas de Informação.']);
});

test('achados do review: plural, rótulo de nível e requisito de outro cargo', () => {
  assert.equal(situacao('Professores de Informática'), 'fora');
  assert.equal(situacao('Engenheiros de Software'), 'fora');
  assert.equal(situacao('Instrutores de Informática'), 'fora');
  const abertura = 'Há cargos de níveis médio, técnico e superior';
  assert.equal(situacao('Técnico em Informática', abertura), 'fora');
  assert.equal(situacao('Analista de TI', 'Quadro técnico:'), 'conferir');
  const outro = ['Para Analista Jurídico exige-se bacharelado em Direito.'];
  assert.equal(situacao('Analista (Tecnologia da Informação)', '', outro), 'conferir');
});

test('segunda revisão: área do curso, recusa e diploma de outro cargo', () => {
  const area = ['Analista de Sistemas: bacharelado ou curso superior de Tecnologia da Informação.'];
  assert.equal(situacao('Analista de Sistemas', '', area), 'fora');
  const recusa = ['Para Analista de Sistemas não serão aceitos tecnólogos.'];
  assert.equal(situacao('Analista de Sistemas', '', recusa), 'fora');
  const outro = ['Há vagas para Contador, com bacharelado em Ciências Contábeis, e Analista de Sistemas.'];
  assert.equal(situacao('Analista de Sistemas', '', outro), 'conferir');
  assert.deepEqual(extrairDetalhes('Serão aceitos tecnólogos com diploma na área.').requisitos, [
    'Serão aceitos tecnólogos com diploma na área.',
  ]);
});

test('diploma de cargo citado depois não contamina a vaga de TI', () => {
  const depois = ['Há vagas para Analista de Sistemas e Contador, este com bacharelado em Ciências Contábeis.'];
  assert.equal(situacao('Analista de Sistemas', '', depois), 'conferir');
  const tecnologoDeOutro = ['Há vagas para Analista de Sistemas e Fiscal, que aceita tecnólogo em Gestão.'];
  assert.equal(situacao('Analista de Sistemas', '', tecnologoDeOutro), 'conferir');
});

test('"Tecnologia" (área) não conta como recusa de tecnólogo', () => {
  const f = ['Analista de Tecnologia da Informação: não serão aceitos protocolos fora do prazo.'];
  assert.equal(situacao('Analista de Tecnologia da Informação', '', f), 'conferir');
});
