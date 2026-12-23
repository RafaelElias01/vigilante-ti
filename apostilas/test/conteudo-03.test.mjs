// Erros de conteúdo já achados na apostila 03 (auditoria de 22/12/2026): cada um falha aqui se voltar.
// A fonte de cada regra está em 03-direito-administrativo/FONTES.md.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const pasta = new URL('../03-direito-administrativo/', import.meta.url);
// Sem as tags e sem quebra de linha, para achar o texto também dentro dos esquemas.
const cap = (nome) => readFileSync(new URL(`capitulos/${nome}.html`, pasta), 'utf8').replace(/\s+/g, ' ');
const questoes = JSON.parse(readFileSync(new URL('questoes.json', pasta), 'utf8'));

const tem = (nome, ...trechos) => {
  const html = cap(nome);
  for (const t of trechos) assert.ok(html.includes(t), `${nome}: falta "${t}"`);
};

test('CE-RS: art. 40 na redação atual e art. 19 com transparência', () => {
  const html = cap('17-constituicao-do-rio-grande-do-sul');
  assert.ok(!html.includes('30 dias após o pedido sem resposta'), 'voltou o art. 40 antigo no esquema');
  assert.ok(!html.includes('após trinta dias sem resposta, licença especial'), 'voltou o art. 40 antigo na descrição');
  tem('17-constituicao-do-rio-grande-do-sul', 'da motivação, da transparência', 'transparência (EC 79/2020)',
    'desenvolver plataformas digitais', 'motivação e transparência.</title>', 'Lei estabelecerá as normas e os prazos');
});

test('a licença especial do Estatuto (art. 157) não some junto com a da Constituição', () => {
  tem('19-estatuto-dos-servidores-do-rs', 'art. 157');
  tem('17-constituicao-do-rio-grande-do-sul', 'art. 157');
});

test('o que caiu na PGE-RS 2021 está ensinado', () => {
  tem('05-agentes-publicos', 'vinculação ou equiparação', '§ 14');
  tem('14-principios-e-direitos-fundamentais', 'vedadas a interferência e a intervenção', 'Escusa de consciência');
  tem('16-organizacao-dos-poderes', 'art. 61, § 1º', 'mesma sessão legislativa', 'maioria absoluta</strong> de Deputados e Senadores');
  tem('18-legislacao-institucional-da-pge', 'habeas corpus', 'admitida uma recondução', 'regulamentado pelo Procurador-Geral', 'Sem promoção por merecimento');
  tem('19-estatuto-dos-servidores-do-rs', 'art. 64', 'art. 29, § 5º', 'Teletrabalho', 'arts. 56 e 57');
});

test('jornada: diz quanto vale hoje e quando passa a 40', () => {
  tem('14-principios-e-direitos-fundamentais', '16/12/2027');
});

test('capítulos fora do programa e o da lei federal estão avisados', () => {
  for (const c of ['07-licitacoes', '08-contratos-administrativos', '11-improbidade-administrativa', '12-acesso-a-informacao-e-lgpd']) tem(c, 'Fora do programa da PGE-RS');
  tem('06-processo-administrativo', 'estadual 15.612/2021');
});

test('todo capítulo tem pegadinhas e, do 13 em diante, exemplo', () => {
  for (const nome of new Set(questoes.map((q) => q.capitulo))) {
    tem(nome, 'Pegadinhas: errado e certo');
    if (Number(nome.slice(0, 2)) >= 13) tem(nome, 'class="exemplo"');
  }
});

test('capítulos 13 a 22 cobram no formato da banca (afirmativas I, II, III)', () => {
  for (const nome of new Set(questoes.map((q) => q.capitulo))) {
    if (Number(nome.slice(0, 2)) < 13) continue;
    const afirmativas = questoes.filter((q) => q.capitulo === nome && /\nI\. /.test(q.enunciado));
    assert.ok(afirmativas.length >= 3, `${nome}: só ${afirmativas.length} questões de afirmativas`);
  }
});

// Achados da revisão do PR 79.
const questao = (id) => questoes.find((q) => q.id === id);

test('Lei 15.612, art. 20, II: parentesco sozinho não é impedimento', () => {
  assert.ok(!cap('21-processo-administrativo-do-rs').includes('Impedimento inclui parente até o terceiro grau'));
  tem('21-processo-administrativo-do-rs', 'não o parentesco sozinho');
  assert.match(questao('D199').enunciado, /parente em terceiro grau que atuou como testemunha/);
  assert.doesNotMatch(questao('D199').enunciado, /impedimento do servidor parente/);
});

test('sindicalizado: proteção a partir do registro; veto: Vice-Presidente do Senado', () => {
  tem('14-principios-e-direitos-fundamentais', 'dispensado a partir do registro da candidatura');
  tem('16-organizacao-dos-poderes', 'o Vice-Presidente do Senado (§§ 5º e 7º)');
});

test('comentários de D133 e D197 sem as frases confusas', () => {
  assert.doesNotMatch(questao('D133').comentario, /por isso não é a resposta/);
  assert.doesNotMatch(questao('D197').comentario, /como ocorre com a fórmula/);
});

test('nepotismo do Executivo é o da administração direta; licença especial exige tempos averbados', () => {
  assert.ok(questao('D161').enunciado.includes('administração direta do Poder Executivo'));
  tem('19-estatuto-dos-servidores-do-rs', 'averbados todos os tempos computáveis');
});
