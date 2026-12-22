// As apostilas 14 a 17 (antes prévias em concursos/camara-porto-alegre-2026/) já saíram com o gabarito em ciclo (E B D A C) e a certa quase sempre a mais longa.
// Aqui elas passam, além da conta de apostilas/test/apostila.test.mjs, por uma conferência mais rígida.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { problemasDeEquilibrio } from '../apostilas/modelo/equilibrio.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

const bancos = [];
// Apostilas 14 em diante nasceram como prévias do concurso da Câmara; seguem com a conta mais rígida.
const PASTA_APOSTILAS = path.join(RAIZ, 'apostilas');
for (const pasta of readdirSync(PASTA_APOSTILAS, { withFileTypes: true })) {
  const arquivo = path.join(PASTA_APOSTILAS, pasta.name, 'questoes.json');
  if (pasta.isDirectory() && Number(pasta.name.slice(0, 2)) >= 14 && existsSync(arquivo)) bancos.push({ nome: pasta.name, arquivo });
}

test('há apostilas do bloco da Câmara (14 em diante) para conferir', () => {
  assert.ok(bancos.length >= 4, `só achei ${bancos.length} apostilas`);
});

for (const { nome, arquivo } of bancos) {
  test(`apostila ${nome}: gabarito sem padrão, certa não é a mais longa e formato válido`, () => {
    const q = JSON.parse(readFileSync(arquivo, 'utf8'));
    assert.ok(q.length >= 20, 'poucas questões');
    const ids = new Set(q.map((x) => x.id));
    assert.equal(ids.size, q.length, 'id repetido');
    for (const x of q) {
      assert.equal(x.alternativas.length, 5, `${x.id}: não tem 5 alternativas`);
      assert.ok(Number.isInteger(x.correta) && x.correta >= 0 && x.correta <= 4, `${x.id}: gabarito inválido`);
      assert.ok(x.comentario && x.comentario.length > 40, `${x.id}: sem comentário`);
      assert.doesNotMatch(x.alternativas.join(' '), /todas as anteriores|nenhuma das anteriores|alternativas? \(?[A-E]\)/i, `${x.id}: alternativa cita outra`);
      assert.doesNotMatch(x.alternativas.join(' '), /alternativas? [A-E]\b/, `${x.id}: alternativa cita outra pela letra`);
      // Quem reordena as alternativas e esquece o gabarito ensinaria a resposta errada.
      assert.ok(x.comentario.startsWith(`Certa: "${x.alternativas[x.correta]}"`), `${x.id}: o comentário não elogia a alternativa marcada como certa`);
      x.alternativas.forEach((a, i) => i === x.correta || assert.ok(x.comentario.includes(a), `${x.id}: o comentário não cita a errada ${i}`));
    }
    assert.deepEqual(problemasDeEquilibrio(q), []);
    for (let i = 2; i < q.length; i++) {
      assert.ok(!(q[i].correta === q[i - 1].correta && q[i].correta === q[i - 2].correta), `mesma letra três vezes seguidas em ${q[i].id}`);
    }
  });
}
