// Erros pegos na auditoria de 22/12/2026 (docs/auditorias/auditoria-07.md): se voltarem, o teste falha.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { problemasDeEquilibrio, problemasDeTamanhoPorCapitulo } from '../modelo/equilibrio.mjs';

const raiz = new URL('../07-redes-de-computadores/', import.meta.url);
const ler = (n) => JSON.parse(readFileSync(new URL(n, raiz), 'utf8'));
const caps = Object.fromEntries(
  readdirSync(new URL('capitulos/', raiz)).map((n) => [n.slice(0, 2), readFileSync(new URL(`capitulos/${n}`, raiz), 'utf8')]),
);
const questoes = ler('questoes.json');
const provas = ler('provas-fundatec.json').questoes;
const classe = JSON.parse(readFileSync(new URL('../banco/pge-rs/classificacao.json', import.meta.url), 'utf8'))['07-redes-de-computadores'];
const doCap = (n) => questoes.filter((q) => q.capitulo.startsWith(n));

test('iptables do capítulo 12: a LAN sai e a DMZ é alcançada', () => {
  const codigo = caps['12'].match(/<pre><code>[\s\S]*?<\/code><\/pre>/)[0].replace(/\\\n\s*/g, '');
  assert.match(codigo, /-A FORWARD -s 192\.168\.10\.0\/24 -o eth1 -j ACCEPT/);
  assert.match(codigo, /-t nat -A PREROUTING -i eth1 [^\n]*-j DNAT [^\n]*172\.16\.50\.10/);
  assert.match(caps['12'], /NAT não libera nada/);
});

test('frequência sem contagem não volta', () => {
  const proibido = /cai(?:em)? em (?:toda )?prova|que (?:mais )?caem|que cai\b|ainda cai(?:em)?\b|[Pp]onto de prova|[Dd]etalhe de prova|aparece em prova/;
  for (const [n, h] of Object.entries(caps)) assert.doesNotMatch(h, proibido, `capítulo ${n}`);
  for (const q of questoes) assert.doesNotMatch(`${q.enunciado} ${q.comentario}`, /[Ee]m provas?\b|que (?:mais )?caem/, q.id);
});

test('pontos cobrados pela banca e itens do edital estão ensinados', () => {
  const exige = {
    '01': [/Taxa de dados/], '02': [/Sintaxe/, /Semântica/, /Temporização/], '04': [/VLAN 1/, /não pode ser apagada/],
    '09': [/SYN flood/, /SYN cookies/],
    10: [/origem 0\.0\.0\.0/, /destino 255\.255\.255\.255/, /APIPA/, /Lista de sufixos DNS/, /SASL/, /Telnet/, /RFC 4251/],
    11: [/<code>-l<\/code> \(<code>--listening<\/code>\)/, /netstat -lp/, /RTP/, /RFC 3550/, /não reserva recursos nem garante qualidade/],
    15: [/LDAP/, /Active Directory/, /<strong>DN<\/strong>/, /local, site, domínio, unidade organizacional/, /XMPP/, /pg_hba\.conf/],
  };
  for (const [n, padroes] of Object.entries(exige)) for (const p of padroes) assert.match(caps[n], p, `capítulo ${n}: ${p}`);
  assert.doesNotMatch(caps['15'], /só o 1521 não está registrado/);
  assert.match(caps['10'], /IMAP<\/text>\s*<text[^>]*>ou POP3/);
});

test('todo capítulo tem pegadinhas ligadas à banca, desenho com título e resumo', () => {
  for (const [n, h] of Object.entries(caps)) {
    const bloco = h.slice(h.indexOf('<h3>Pegadinhas'));
    assert.ok((bloco.match(/✘ <strong>Errado:<\/strong>.*✔ <strong>Certo:<\/strong>/g) ?? []).length >= 4, `capítulo ${n}: pegadinhas`);
    assert.match(bloco.slice(0, bloco.indexOf('<div')), /Fundatec/, `capítulo ${n}: banca`);
    assert.match(h, /<svg[\s\S]*?<title>/, n);
  }
  for (const n of ['13', '14', '15']) {
    const resumo = caps[n].slice(caps[n].indexOf('class="resumo"'));
    assert.ok((resumo.match(/<li>/g) ?? []).length >= 7, `resumo do capítulo ${n}`);
  }
});

test('o que se diz que a Fundatec cobrou está no arquivo de dados', () => {
  assert.equal(provas.length, 16);
  for (const [n, h] of Object.entries(caps)) {
    for (const [, prova, lista] of h.matchAll(/\((PGE-RS 2021|AGERGS 2022|BRDE 2025), ((?:Q\d+[^,)]*?(?:, | e )?)+)/g)) {
      for (const [, q] of lista.matchAll(/Q(\d+)/g)) {
        assert.ok(provas.some((p) => p.prova === prova && p.questao === Number(q)), `capítulo ${n}: ${prova} Q${q}`);
      }
    }
    if (/Nas 16 questões/.test(h)) assert.ok(n === '12' || !provas.some((p) => p.capitulo === n), `capítulo ${n} diz não ter questão`);
  }
});

test('três níveis em todo capítulo e formatos da banca', () => {
  for (const n of Object.keys(caps)) {
    const q = doCap(n);
    assert.deepEqual([...new Set(q.map((x) => classe[x.id][1]))].sort(), ['dificil', 'facil', 'media'], `níveis do capítulo ${n}`);
    assert.ok(q.some((x) => /\nIV\. /.test(x.enunciado)), `capítulo ${n}: I a IV`);
    assert.ok(q.some((x) => /^Relacione|^Julgue|^Complete|INCORRETA|EXCETO/m.test(x.enunciado)), `capítulo ${n}: formato`);
  }
  const com = (re) => questoes.filter((q) => re.test(q.enunciado)).length;
  assert.ok(com(/^Relacione/) >= 6, 'relacione');
  assert.ok(com(/^Julgue/) >= 2, 'verdadeiro ou falso');
  assert.ok(com(/^Complete/) >= 6, 'lacunas');
  assert.ok(com(/INCORRETA/) >= 5, 'INCORRETA');
  assert.ok(com(/EXCETO/) >= 4, 'EXCETO');
});

test('capítulos 13 a 15: comentários que ensinam e sem distrator absurdo', () => {
  for (const n of ['13', '14', '15']) {
    const q = doCap(n);
    const media = q.reduce((s, x) => s + x.comentario.length, 0) / q.length;
    assert.ok(media >= 220, `comentários do capítulo ${n}: ${Math.round(media)}`);
    for (const x of q) assert.doesNotMatch(x.alternativas.join(' | '), /RAM\b|emergência|Desativar|Modelo de dados em memória|Navegador desatualizado/, x.id);
  }
});

const itens = (a) => (/^Todas/.test(a) ? ['I', 'II', 'III', 'IV'] : a.replace(/^Apenas /, '').replace(/\.$/, '').split(/, | e /));
const assertivas = questoes.filter((q) => /\nI\. /.test(q.enunciado));

test('afirmativas: sempre I a IV, de 1 a 4 verdadeiras, a I nem sempre', () => {
  assert.ok(assertivas.length >= 15);
  const porTamanho = [0, 0, 0, 0, 0];
  let comI = 0;
  for (const q of assertivas) {
    assert.match(q.enunciado, /\nIV\. /, `${q.id}: só três afirmativas`);
    const tamanhos = q.alternativas.map((a) => itens(a).length);
    const certa = tamanhos[q.correta];
    porTamanho[certa]++;
    if (itens(q.alternativas[q.correta]).includes('I')) comI++;
    const trios = tamanhos.filter((t) => t === 3).length;
    assert.notEqual(trios, 1, `${q.id}: um trio só`);
    if (certa === 4) assert.ok(trios >= 2, `${q.id}: "Todas" certa precisa de trios entre as erradas`);
    else assert.ok(tamanhos.filter((t) => t === certa).length >= 2, `${q.id}: a certa é a única com ${certa} itens`);
  }
  for (let t = 1; t <= 4; t++) {
    assert.ok(porTamanho[t] >= 3, `${porTamanho[t]} questões com ${t} verdadeiras`);
    assert.ok(porTamanho[t] / assertivas.length <= 0.4, `${porTamanho[t]} com ${t} verdadeiras`);
  }
  assert.ok(comI / assertivas.length <= 0.65, `a I é verdadeira em ${comI} de ${assertivas.length}`);
});

test('afirmativas: nem "Todas" nem a votação entregam o gabarito', () => {
  const comTodas = assertivas.filter((q) => q.alternativas.some((a) => /^Todas/.test(a)));
  assert.ok(comTodas.filter((q) => /^Todas/.test(q.alternativas[q.correta])).length * 2 <= comTodas.length + 1);
  const acertos = assertivas.reduce((soma, q) => {
    const sets = q.alternativas.map(itens);
    const votos = sets.map((s) => s.reduce((v, i) => v + sets.filter((o) => o.includes(i)).length, 0) / s.length);
    const max = Math.max(...votos);
    return soma + (votos[q.correta] === max ? 1 / votos.filter((n) => n === max).length : 0);
  }, 0);
  assert.ok(acertos / assertivas.length <= 0.4, `votação acerta ${acertos.toFixed(1)} de ${assertivas.length}`);
});

test('gabarito: posição sem ciclo e tamanho não denuncia', () => {
  assert.deepEqual(problemasDeEquilibrio(questoes), []);
  assert.deepEqual(problemasDeTamanhoPorCapitulo(questoes), []);
  for (const n of Object.keys(caps)) {
    const q = doCap(n);
    for (let l = 0; l < 5; l++) assert.ok(q.filter((x) => x.correta === l).length <= 3, `capítulo ${n}: letra repetida demais`);
  }
  const unica = (f) => questoes.filter((q) => q.alternativas.every((a, i) => i === q.correta || f(a.length, q.alternativas[q.correta].length))).length / questoes.length;
  assert.ok(unica((outra, certa) => outra < certa) <= 0.25, 'a certa é a mais longa demais');
  assert.ok(unica((outra, certa) => outra > certa) <= 0.35, 'a certa é a mais curta demais');
});

// Revisão do PR 85: em relacione, lacunas e V/F a certa era a sequência montada com o item mais votado em cada posição.
test('sequências: a votação por posição não entrega o gabarito', () => {
  const seqs = questoes.filter((q) => q.alternativas.every((a) => a.includes(' – ')));
  assert.ok(seqs.length >= 20, `${seqs.length} sequências`);
  let mais = 0;
  let menos = 0;
  for (const q of seqs) {
    const alts = q.alternativas.map((a) => a.split(' – '));
    const votos = alts.map((a) => a.reduce((v, t, i) => v + alts.filter((o) => o[i] === t).length, 0));
    const certa = votos[q.correta];
    assert.ok(votos.some((v) => v > certa), `${q.id}: a certa é a sequência de maioria`);
    if (certa === Math.min(...votos)) menos += 1 / votos.filter((v) => v === certa).length;
    if (certa === Math.max(...votos)) mais++;
  }
  assert.equal(mais, 0);
  assert.ok(menos / seqs.length <= 0.4, `a de minoria acerta ${menos.toFixed(1)} de ${seqs.length}`);
});

test('erros da revisão do PR 85 não voltam', () => {
  const q = Object.fromEntries(questoes.map((x) => [x.id, x]));
  assert.doesNotMatch(q.N127.alternativas.join(' '), /cliente e a rede local/);
  assert.doesNotMatch(q.N009.comentario, /320 por leitura/);
  assert.doesNotMatch(q.N131.enunciado, /fita isolante|melhora a transmissão/);
});
