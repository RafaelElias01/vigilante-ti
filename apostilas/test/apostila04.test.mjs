// Erros pegos na auditoria de 22/12/2026 (docs/auditorias/auditoria-04.md): se voltarem, o teste falha.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { problemasDeEquilibrio, problemasDeTamanhoPorCapitulo } from '../modelo/equilibrio.mjs';

const raiz = new URL('../04-informatica-basica/', import.meta.url);
const caps = Object.fromEntries(readdirSync(new URL('capitulos/', raiz)).sort()
  .map((n) => [n.slice(0, 2), readFileSync(new URL(`capitulos/${n}`, raiz), 'utf8')]));
const questoes = JSON.parse(readFileSync(new URL('questoes.json', raiz), 'utf8'));
const classe = JSON.parse(readFileSync(new URL('../banco/pge-rs/classificacao.json', import.meta.url), 'utf8'))['04-informatica-basica'];
const doCap = (n) => questoes.filter((q) => q.capitulo.startsWith(n));
const blocoDe = (h, titulo) => h.slice(h.indexOf(`<h3>${titulo}`)).split('<h3>')[1] ?? '';

test('C1: todo capítulo diz se vale para o cargo; 05 a 07 marcados como fora, sem apagar', () => {
  for (const [n, h] of Object.entries(caps)) assert.match(h, /<\/h2>\s*<p class="marca">[^<]*(Prioridade|FORA|Em parte)/, `capítulo ${n}`);
  for (const n of ['05', '06', '07']) assert.match(caps[n], /<p class="marca">○ FORA do programa/, `capítulo ${n}`);
  assert.match(caps['03'], /<p class="marca">★[^<]*CAIU[^<]*Q33/);
  assert.match(caps['11'], /<p class="marca">★[^<]*CAIU[^<]*Q32/);
  assert.match(caps['01'], /<h3>Como usar esta apostila[\s\S]*?<svg[\s\S]*?<title>[^<]*13[^<]*14[^<]*15/);
  for (const n of ['05', '06', '07']) assert.ok(doCap(n).every((q) => classe[q.id][0] === 'FORA'), `questões do ${n}`);
});

test('C2: itens 8.2 e 8.3 do edital ensinados pelo nome', () => {
  const c15 = caps['15'];
  for (const termo of ['VGA', 'DVI', 'HDMI', 'DisplayPort', 'IPS', 'OLED', 'USB 3.0', 'USB 3.1', 'USB4', 'DPI', 'exFAT', 'placa de rede']) assert.ok(c15.includes(termo), `cap. 15: ${termo}`);
  const c14 = caps['14'];
  for (const termo of ['ATX', 'soquete', 'chipset', 'DDR4', 'DDR5', 'SO-DIMM', 'ECC', 'RAID 5', 'RAID 6', 'RAID 10', 'NVMe']) assert.ok(c14.includes(termo), `cap. 14: ${termo}`);
  for (const n of ['14', '15']) assert.match(caps[n], /class="exemplo"/, `exemplo no ${n}`);
});

test('M1: etapas da laser cabem na caixa e "Documentar" não encosta na borda', () => {
  assert.doesNotMatch(caps['14'], /font-size="11" font-weight="bold" fill="#ffffff" text-anchor="middle">Documentar/);
  const laser = caps['15'].match(/<svg[\s\S]*?<\/svg>/g).find((s) => /Transfer/.test(s));
  assert.ok(laser, 'figura da laser');
});

test('A3, A2, A4, M2, M4 e DHCP: o que a banca cobrou está ensinado', () => {
  assert.match(caps['03'], /chmod \+x/);
  assert.match(caps['03'], /\.\/[a-z]+\.sh/);
  assert.match(caps['03'], /PATH/);
  for (const t of ['PowerShell', 'WSL', '3389', 'WSUS', 'Sobre', 'Windows 8']) assert.ok(caps['02'].includes(t), `cap. 02: ${t}`);
  assert.match(caps['02'], /Opções do Explorador de Arquivos/);
  assert.match(caps['02'], /Shift<\/kbd> \+ <kbd>Delete|Shift \+ Delete/);
  for (const f of ['MÉDIASE', 'SOMASES', 'CONT.SES', 'PROCH', 'alça de preenchimento']) assert.ok(caps['06'].includes(f), `cap. 06: ${f}`);
  assert.match(caps['06'], /"[<>]=?[^"]*"/);
  assert.match(caps['05'], /Manter Somente Texto/i);
  assert.match(caps['05'], /mala direta/i);
  assert.match(caps['08'], /broadcast/i);
  assert.match(caps['08'], /ping[^<]*-t|-t<\/code>/);
  assert.match(caps['11'], /[Ii]rretratabilidade/);
  assert.match(caps['11'], /hash/i);
  assert.match(caps['12'], /Zoom/);
});

test('A5: pegadinha errado → certo e "Como a Fundatec cobrou" em todo capítulo', () => {
  for (const [n, h] of Object.entries(caps)) {
    assert.match(h, /<h3>Pegadinhas: errado e certo<\/h3>/, `capítulo ${n}`);
    assert.ok((h.match(/<li>✘ <strong>Errado:<\/strong>[^<]*✔ <strong>Certo:<\/strong>/g) ?? []).length >= 3, `capítulo ${n}`);
    assert.match(h, /class="exemplo"/, `exemplo no ${n}`);
  }
});

test('blocos novos têm desenho', () => {
  for (const [cap, titulo] of [['01', 'Como usar esta apostila'], ['03', 'Executar um script'], ['03', 'Pipe e redirecionamento']]) {
    assert.match(blocoDe(caps[cap], titulo), /<svg[\s\S]*?<title>/, `${cap}: ${titulo}`);
  }
  for (const n of ['13', '14', '15']) assert.ok((caps[n].match(/<svg/g) ?? []).length >= 6, `esquemas no ${n}`);
});

test('M3: sem frase de terceiro entre aspas e sem brincadeira como alternativa', () => {
  for (const q of questoes) assert.doesNotMatch(q.alternativas.join(' | '), /Plug and pray/i, q.id);
  for (const n of ['13', '15']) assert.doesNotMatch(caps[n].replace(/<[^>]+>/g, ' '), /"[A-Za-z][a-z]+ [a-z]+ [a-z]+ [a-z]+ [a-z]+[^"]*"/, `inglês entre aspas no ${n}`);
});

test('A1: formatos da banca, três níveis e comentários que ensinam', () => {
  for (const n of Object.keys(caps)) {
    const q = doCap(n);
    assert.ok(q.length >= 12, `${n}: ${q.length} questões`);
    assert.deepEqual([...new Set(q.map((x) => classe[x.id][1]))].sort(), ['dificil', 'facil', 'media'], `níveis do ${n}`);
    assert.ok(q.filter((x) => x.enunciado.includes('____')).length >= 2, `lacunas no ${n}`);
    assert.ok(q.filter((x) => /\nI\. [\s\S]*\nII\. /.test(x.enunciado)).length >= 2, `afirmativas no ${n}`);
    assert.ok(q.some((x) => /EXCETO|INCORRETA/.test(x.enunciado)), `EXCETO no ${n}`);
    const media = q.reduce((s, x) => s + x.comentario.length, 0) / q.length;
    assert.ok(media >= 300, `comentários do ${n}: ${Math.round(media)}`);
  }
  for (const n of ['13', '14', '15']) assert.ok(doCap(n).filter((x) => classe[x.id][1] === 'dificil').length >= 3, `difíceis no ${n}`);
  assert.ok(doCap('06').filter((x) => /\n\s*A\s+B\s/.test(x.enunciado) || /\n1\s/.test(x.enunciado)).length >= 2, 'planilha desenhada no 06');
});

test('gabarito sem padrão e banco classificado por inteiro', () => {
  assert.deepEqual(problemasDeEquilibrio(questoes), []);
  assert.deepEqual(problemasDeTamanhoPorCapitulo(questoes), []);
  for (let l = 0; l < 5; l++) {
    const fatia = questoes.filter((q) => q.correta === l).length / questoes.length;
    assert.ok(fatia >= 0.15 && fatia <= 0.25, `letra ${l}: ${fatia}`);
  }
  assert.deepEqual(Object.keys(classe).sort(), questoes.map((x) => x.id).sort());
});
