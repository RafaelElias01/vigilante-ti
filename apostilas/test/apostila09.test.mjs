// Padrões e erros pegos na auditoria de 22/12/2026 (docs/auditorias/auditoria-09.md): se voltarem, o teste falha.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { problemasDeEquilibrio, problemasDeTamanhoPorCapitulo } from '../modelo/equilibrio.mjs';

const raiz = new URL('../09-sistemas-operacionais/', import.meta.url);
const questoes = JSON.parse(readFileSync(new URL('questoes.json', raiz), 'utf8'));
const caps = Object.fromEntries(
  readdirSync(new URL('capitulos/', raiz)).map((n) => [n.slice(0, 2), readFileSync(new URL(`capitulos/${n}`, raiz), 'utf8')]),
);
const classe = JSON.parse(readFileSync(new URL('../banco/pge-rs/classificacao.json', import.meta.url), 'utf8'))['09-sistemas-operacionais'];
const Q = Object.fromEntries(questoes.map((q) => [q.id, q]));
const doCap = (n) => questoes.filter((q) => q.capitulo.startsWith(n));
const certa = (q) => q.alternativas[q.correta];

test('WSL, WSUS, PATH e o item 6.2 estão ensinados', () => {
  const exige = {
    '10': [/fdisk/, /mkfs\.ext4/, /lspci/, /lsmod/, /modprobe/, /netplan/, /ufw/, /netstat -lp/, /não mostra o gateway/],
    11: [/WSL/, /Windows Subsystem for Linux/, /upstream/, /Windows Update Agent/, /SHA-256/, /Microsoft Update/, /importa <strong>automaticamente<\/strong>/, /MMC/, /Gerenciador de Dispositivos/, /netsh interface ipv4/, /New-NetIPAddress/, /Firewall do Windows/, /Windows 8/],
    13: [/New-ADOrganizationalUnit/, /New-ADUser/, /32 GB/],
    14: [/Segurança<\/text>/, /netstat<\/text>/],
    15: [/PATH/, /command not found/, /127/],
    16: [/Android 8 \(Oreo\)/, /Picture-in-picture/],
  };
  for (const [n, padroes] of Object.entries(exige)) for (const p of padroes) assert.match(caps[n], p, `capítulo ${n}: ${p}`);
});

test('sem frase de frequência, texto de bastidor nem menção a outro edital', () => {
  const proibido = /cai(?:em)? (?:muito|em )|que (?:mais )?caem|que cai\b|bancas cobram|mais cobrad|[Pp]rova costuma|não conferi|Câmara de Porto Alegre|apostila 15/;
  for (const [n, h] of Object.entries(caps)) assert.doesNotMatch(h, proibido, `capítulo ${n}`);
});

test('todo capítulo tem pegadinhas, desenho com título e sem contorno cortado', () => {
  for (const [n, h] of Object.entries(caps)) {
    const bloco = h.slice(h.indexOf('<h3>Pegadinhas'));
    assert.ok((bloco.match(/✘ <strong>Errado:<\/strong>.*✔ <strong>Certo:<\/strong>/g) ?? []).length >= 4, `capítulo ${n}: pegadinhas`);
    assert.match(bloco.slice(0, bloco.indexOf('<div')), /Fundatec/, `capítulo ${n}: banca`);
    for (const svg of h.match(/<svg[\s\S]*?<\/svg>/g)) {
      assert.match(svg, /<title>/, n);
      if (/viewBox="0 0 620/.test(svg)) assert.doesNotMatch(svg, /<rect x="0" [^>]*stroke=/, `capítulo ${n}: retângulo com contorno na borda`);
    }
  }
});

test('três níveis em todo capítulo e formatos variados', () => {
  for (const n of Object.keys(caps)) {
    assert.deepEqual([...new Set(doCap(n).map((q) => classe[q.id][1]))].sort(), ['dificil', 'facil', 'media'], `níveis do capítulo ${n}`);
  }
  const com = (re) => questoes.filter((q) => re.test(q.enunciado)).length;
  assert.ok(com(/^Relacione|\bRelacione /) >= 4, 'relacione');
  assert.ok(com(/Complete:/) >= 3, 'lacunas');
  assert.ok(com(/INCORRETA/) >= 4, 'INCORRETA');
  assert.ok(com(/EXCETO/) >= 4, 'EXCETO');
  assert.ok(com(/^Julgue/) >= 1, 'verdadeiro ou falso');
  assert.ok(com(/\n\$ /) >= 3, 'trecho de terminal');
});

const itens = (a) => (/^Todas/.test(a) ? ['I', 'II', 'III', 'IV'] : a.replace(/^Apenas /, '').replace(/\.$/, '').split(/, | e /));
const assertivas = questoes.filter((q) => /\nI\. /.test(q.enunciado));

test('afirmativas: I a IV, de 1 a 4 verdadeiras, a I nem sempre', () => {
  assert.ok(assertivas.length >= 14);
  const porTamanho = [0, 0, 0, 0, 0];
  let comI = 0;
  for (const q of assertivas) {
    assert.match(q.enunciado, /\nIV\. /, `${q.id}: menos de quatro afirmativas`);
    const tamanhos = q.alternativas.map((a) => itens(a).length);
    const k = tamanhos[q.correta];
    porTamanho[k]++;
    if (itens(certa(q)).includes('I')) comI++;
    const trios = tamanhos.filter((t) => t === 3).length;
    assert.notEqual(trios, 1, `${q.id}: um trio só`);
    if (k === 4) assert.ok(trios >= 2, `${q.id}: "Todas" certa pede trios entre as erradas`);
    else assert.ok(tamanhos.filter((t) => t === k).length >= 2, `${q.id}: a certa é a única com ${k} itens`);
  }
  for (let k = 1; k <= 4; k++) {
    assert.ok(porTamanho[k] >= 2, `${porTamanho[k]} questões com ${k} verdadeiras`);
    assert.ok(porTamanho[k] / assertivas.length <= 0.45, `${porTamanho[k]} com ${k} verdadeiras`);
  }
  assert.ok(comI / assertivas.length <= 0.65, `a I é verdadeira em ${comI} de ${assertivas.length}`);
  const votos = assertivas.reduce((soma, q) => {
    const sets = q.alternativas.map(itens);
    const v = sets.map((s) => s.reduce((t, i) => t + sets.filter((o) => o.includes(i)).length, 0) / s.length);
    const max = Math.max(...v);
    return soma + (v[q.correta] === max ? 1 / v.filter((n) => n === max).length : 0);
  }, 0);
  assert.ok(votos / assertivas.length <= 0.4, `votação acerta ${votos.toFixed(1)} de ${assertivas.length}`);
});

test('gabarito: letras como ao acaso, sem cota e sem proibição de repetir', () => {
  assert.deepEqual(problemasDeEquilibrio(questoes), []);
  const seguidas = questoes.slice(1).filter((q, i) => q.correta === questoes[i].correta).length / (questoes.length - 1);
  assert.ok(seguidas > 0.1 && seguidas < 0.3, `letra repetida em sequência em ${seguidas.toFixed(2)}`);
  const contagens = Object.keys(caps).map((n) => [0, 1, 2, 3, 4].map((l) => doCap(n).filter((q) => q.correta === l).length));
  const cota = contagens.filter((c) => Math.max(...c) - Math.min(...c) === 0);
  assert.equal(cota.length, 0, 'capítulo com a mesma quantidade de cada letra');
  for (let l = 0; l < 5; l++) {
    const parte = questoes.filter((q) => q.correta === l).length / questoes.length;
    assert.ok(parte > 0.12 && parte < 0.3, `letra ${'ABCDE'[l]} em ${parte.toFixed(2)}`);
  }
});

test('o tamanho não denuncia a certa', () => {
  assert.deepEqual(problemasDeTamanhoPorCapitulo(questoes), []);
  const unica = (f) => questoes.filter((q) => q.alternativas.every((a, i) => i === q.correta || f(a.length, certa(q).length))).length / questoes.length;
  assert.ok(unica((outra, c) => outra < c) <= 0.22, 'a certa é a mais longa demais');
  assert.ok(unica((outra, c) => outra > c) <= 0.3, 'a certa é a mais curta demais');
  for (const q of questoes) {
    const segunda = Math.max(...q.alternativas.filter((_, i) => i !== q.correta).map((a) => a.length));
    const c = certa(q).length;
    assert.ok(c - segunda <= 10 || c <= segunda * 1.15, `${q.id}: certa muito mais longa (${c} contra ${segunda})`);
  }
});

test('relacione, lacunas e V/F: a votação por posição não entrega', () => {
  const seqs = questoes.filter((q) => q.alternativas.every((a) => a.includes(' – ')));
  assert.ok(seqs.length >= 7, `${seqs.length} sequências`);
  for (const q of seqs) {
    const alts = q.alternativas.map((a) => a.split(' – '));
    const v = alts.map((a) => a.reduce((t, p, i) => t + alts.filter((o) => o[i] === p).length, 0));
    assert.ok(v.some((x) => x > v[q.correta]), `${q.id}: a certa é a sequência de maioria`);
  }
});

test('listas de valores: a certa não é a única feita das partes mais repetidas', () => {
  for (const id of ['O025', 'O026', 'O044', 'O046', 'O086']) {
    const alts = Q[id].alternativas.map((a) => a.split(/, | e /));
    const v = alts.map((a) => a.reduce((t, p, i) => t + alts.filter((o) => o[i] === p).length, 0));
    assert.ok(v.some((x) => x > v[Q[id].correta]), id);
  }
});

test('comentário não cita alternativa pela posição e explica as erradas', () => {
  for (const q of questoes) {
    assert.doesNotMatch(q.comentario, /[Aa]lternativa [A-E]\b|[Ll]etra [A-E]\b|(primeira|segunda|terceira|quarta|quinta|última) (alternativa|opção)/, q.id);
  }
  for (const n of ['13', '14', '16']) {
    for (const q of doCap(n)) assert.ok(q.comentario.length >= 150, `${q.id}: comentário só dá a certa (${q.comentario.length})`);
  }
});

test('erros da auditoria não voltam: distratores que se desmentem, absurdos e repetidas', () => {
  const todas = ['13', '14', '15', '16'].flatMap(doCap).map((q) => q.alternativas.join(' | ')).join(' | ');
  assert.doesNotMatch(todas, /que lista os processos|, o hipervisor|o papel principal|que executa JavaScript|a loja oficial|no topo da pilha|Paint\b|Bloco de Notas|modelo OSI|Tabela de partições GPT/);
  const perguntam = (re) => questoes.filter((q) => re.test(certa(q))).map((q) => q.id);
  assert.deepEqual(perguntam(/^sfc \/scannow/), ['O107']);
  assert.deepEqual(perguntam(/^Segurança\.?$/), ['O106']);
  assert.equal(perguntam(/^\$\?/).length, 0);
  assert.doesNotMatch(Q.O063.enunciado, /nome inexistente/);
  assert.doesNotMatch(Q.O167.enunciado, /NAT|padrão/);
});

// Revisão do PR 89.
test('comentário e enunciado sem nota interna de conferência', () => {
  for (const q of questoes) assert.doesNotMatch(`${q.enunciado} ${q.comentario}`, /simulador|[Nn]o teste\b|nos testes|[Cc]onferid[oa]|compilando e rodando|como mostrou/, q.id);
});

test('"Todas estão corretas" também aparece como errada', () => {
  const erradas = questoes.filter((q) => q.alternativas.some((a, i) => /^Todas/.test(a) && i !== q.correta));
  assert.ok(erradas.length >= 2, `${erradas.length}`);
});

test('erros da revisão do PR 89 não voltam', () => {
  assert.doesNotMatch(Q.O086.comentario, /diretório de trabalho/);
  assert.doesNotMatch(certa(Q.O168), /MMU/);
  assert.doesNotMatch(certa(Q.O169), /falta de página/);
  assert.doesNotMatch(certa(Q.O187), /nome do arquivo/);
  assert.equal(Q.O150.alternativas.filter((a) => /activit/i.test(a)).length, 1);
  assert.match(caps["06"], /paginação sob demanda/i);
});
