// As apostilas 14 a 17 (antes prévias em concursos/camara-porto-alegre-2026/) já saíram com o gabarito em ciclo (E B D A C) e a certa quase sempre a mais longa.
// Aqui elas passam, além da conta de apostilas/test/apostila.test.mjs, por uma conferência mais rígida.
import assert from 'node:assert/strict';
import { readdirSync, readFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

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
    for (let passo = 1; passo <= 10; passo++) {
      const iguais = q.slice(passo).filter((x, i) => x.correta === q[i].correta).length;
      assert.ok(iguais / (q.length - passo) < 0.5, `gabarito se repete a cada ${passo} questões`);
    }
    const giro = q.slice(1).map((x, i) => (x.correta - q[i].correta + 5) % 5);
    assert.ok(Math.max(...[0, 1, 2, 3, 4].map((d) => giro.filter((g) => g === d).length)) / giro.length < 0.4, 'gabarito em sequência');
    for (let i = 2; i < q.length; i++) {
      assert.ok(!(q[i].correta === q[i - 1].correta && q[i].correta === q[i - 2].correta), `mesma letra três vezes seguidas em ${q[i].id}`);
    }
    const longas = q.filter((x) => x.alternativas.every((a, i) => i === x.correta || a.length < x.alternativas[x.correta].length));
    assert.ok(longas.length / q.length < 0.45, `a certa é a mais longa em ${longas.length} de ${q.length}`);
  });
}
