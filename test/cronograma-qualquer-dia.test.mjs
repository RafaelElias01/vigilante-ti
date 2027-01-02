// Em 02/01/2027 (sábado) a tela do cronograma só mostrava a revisão, os testes de acesso falhavam
// e isso parava a publicação. A data é fixada para os três tipos de dia.
import assert from 'node:assert/strict';
import { rm } from 'node:fs/promises';
import { after, before, test } from 'node:test';
import { criarAparelho } from './apoio/navegador.mjs';
import { SENHA_UNICA, montarSite } from './apoio/site-de-teste.mjs';

let site;
before(async () => { site = await montarSite(); });
after(() => rm(site.pasta, { recursive: true, force: true }));

for (const [dia, agora, noDia] of [['sábado', '2027-01-02T12:00:00Z', /Refazer o que errou/], ['domingo', '2027-01-03T12:00:00Z', /Enunciado inventado/], ['segunda', '2027-01-04T12:00:00Z', /Enunciado inventado/]]) {
  test(`o cronograma abre e mostra o conteúdo em qualquer dia: ${dia}`, { timeout: 60000 }, async (t) => {
    t.mock.timers.enable({ apis: ['Date'], now: Date.parse(agora) });
    const a = criarAparelho({ site: (n) => site.ler(n) });
    const p = await a.abrir('Cronograma-x.html');
    await p.esperar(() => p.ve('entrar'), 'formulário');
    p.escrever({ senha: SENHA_UNICA });
    p.tocar('#entrar button[type=submit]');
    await p.esperar(() => p.ve('conteudo'), 'cronograma abrir');
    // Cada quadro é conferido à parte: "O que mais cai" aparece todo dia e não prova que o plano do dia saiu.
    const texto = (id) => p.document.getElementById(id).textContent;
    assert.match(texto('cai'), /Enunciado inventado do que mais cai/);
    assert.match(texto('hoje'), noDia);
  });
}
