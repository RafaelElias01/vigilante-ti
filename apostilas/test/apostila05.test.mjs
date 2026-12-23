// Erros pegos na auditoria de 22/12/2026 (docs/auditorias/auditoria-05.md): se voltarem, o teste falha.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';

const raiz = new URL('../05-seguranca-da-informacao/', import.meta.url);
const caps = Object.fromEntries(
  readdirSync(new URL('capitulos/', raiz)).map((n) => [n.slice(0, 2), readFileSync(new URL(`capitulos/${n}`, raiz), 'utf8')]),
);
const questoes = JSON.parse(readFileSync(new URL('questoes.json', raiz), 'utf8'));
const classe = JSON.parse(readFileSync(new URL('../banco/pge-rs/classificacao.json', import.meta.url), 'utf8'))['05-seguranca-da-informacao'];
const doCap = (n) => questoes.filter((q) => q.capitulo.startsWith(n));

test('frequência sem contagem de prova não volta aos capítulos', () => {
  const proibido = /mais cobrad|que mais ca[ei]|mais caem|o que mais cai|que as provas de TI cobram|as bancas cobram|As provas cobram|muito cobrad|A banca troca|muitas bancas|ataques mais cobrados/i;
  for (const [n, h] of Object.entries(caps)) assert.doesNotMatch(h, proibido, `capítulo ${n}`);
});

test('todo capítulo diz a prioridade no cargo; 05 e 06 caíram, 12 está fora, 08 é de Redes', () => {
  for (const [n, h] of Object.entries(caps)) assert.match(h, /<p class="marca">[^<]*(Prioridade|FORA)/, `capítulo ${n}`);
  assert.match(caps['06'], /CAIU na prova de 2021[^<]*Q31/);
  assert.match(caps['05'], /CAIU na prova de 2021[^<]*Q32/);
  assert.match(caps['12'], /<p class="marca">[^<]*FORA do programa/);
  assert.match(caps['08'], /<p class="marca">[^<]*item 5 \(Redes\)/);
});

test('pegadinha errado → certo nos capítulos do programa e exemplo onde faltava', () => {
  for (const [n, h] of Object.entries(caps)) if (n !== '12') assert.match(h, /✘ <strong>Errado:<\/strong>.*✔ <strong>Certo:<\/strong>/, `capítulo ${n}`);
  for (const n of ['02', '08', '12', '13', '14']) assert.match(caps[n], /class="exemplo"/, `capítulo ${n}`);
  assert.match(caps['05'], /Como a Fundatec cobrou/);
  assert.match(caps['06'], /Como a Fundatec cobrou/);
});

test('prevenção pedida no item 4.3 está ensinada', () => {
  assert.match(caps['02'], /Prevenção contra códigos maliciosos/);
  assert.match(caps['03'], /Prevenção contra phishing e pharming/);
  for (const ataque of ['Exploração de vulnerabilidades', 'Varredura', 'Falsificação de e-mail', 'Interceptação', 'Força bruta', 'Desfiguração', 'Negação de serviço']) {
    assert.ok(caps['03'].slice(caps['03'].indexOf('Prevenção contra os ataques do edital')).includes(ataque), ataque);
  }
  assert.match(caps['03'], /<strong>Spam<\/strong> é o e-mail não solicitado/);
});

test('itens do edital que só apareciam pelo nome', () => {
  const dominios = caps['10'].slice(caps['10'].indexOf('O que cada área do edital manda fazer'));
  for (const area of ['Política de segurança', 'Organização da segurança', 'Gestão de ativos', 'Recursos humanos', 'Física e do ambiente', 'Controle de acesso', 'Incidentes', 'Continuidade do negócio']) {
    assert.match(dominios, new RegExp(`<tr><td>${area}</td>`), area);
  }
  assert.match(dominios, /ANTES[\s\S]*DURANTE[\s\S]*SAÍDA/);
  assert.match(caps['01'], /Serviços de segurança/);
  assert.match(caps['04'], /Diffie-Hellman combina a chave, mas não diz com quem[\s\S]*homem no meio/);
  assert.match(caps['06'], /IETF Public-Key Infrastructure \(X\.509\)/);
});

test('figura da família 27000 não chama a 27701 de norma de apoio', () => {
  assert.doesNotMatch(caps['10'], /Normas de apoio/);
});

test('capítulos 13 a 15: difíceis, afirmativas, comentários que ensinam e sem distrator absurdo', () => {
  for (const n of ['13', '14', '15']) {
    const q = doCap(n);
    const niveis = new Set(q.map((x) => classe[x.id][1]));
    assert.deepEqual([...niveis].sort(), ['dificil', 'facil', 'media'], `níveis do capítulo ${n}`);
    assert.ok(q.filter((x) => /\nI\. /.test(x.enunciado)).length >= 3, `afirmativas no capítulo ${n}`);
    const media = q.reduce((s, x) => s + x.comentario.length, 0) / q.length;
    assert.ok(media >= 300, `comentários do capítulo ${n}: ${Math.round(media)}`);
    for (const x of q) assert.doesNotMatch(x.alternativas.join(' | '), /\bCIPA\b|[Dd]esfragmentação|Desativar as atualizações|Escolha do antivírus|Evitar gastos com treinamento|sempre o controle mais caro/, x.id);
  }
});

test('formatos da banca: afirmativas com IV, todas corretas, EXCETO e lacunas', () => {
  const com = (f) => questoes.filter(f).length;
  assert.ok(com((q) => /\nIV\. /.test(q.enunciado)) >= 10);
  assert.ok(com((q) => q.alternativas.some((a) => /^Todas estão/.test(a))) >= 10);
  assert.ok(com((q) => q.enunciado.includes('EXCETO')) >= 6);
  assert.ok(com((q) => q.enunciado.includes('lacunas') || q.enunciado.startsWith('Preencha')) >= 8);
});

// Revisão do PR 81: em 16 de 18 questões com I a IV a certa era a única "Apenas" com três itens.
const itens = (a) => (/^Todas/.test(a) ? ['I', 'II', 'III', 'IV'] : a.replace(/^Apenas /, '').split(/, | e /));
const comQuatro = questoes.filter((q) => /\nIV\. /.test(q.enunciado));

test('I a IV: o tamanho da alternativa certa não a denuncia', () => {
  const porTamanho = [0, 0, 0, 0, 0];
  for (const q of comQuatro) {
    const tamanhos = q.alternativas.map((a) => itens(a).length);
    const certa = tamanhos[q.correta];
    porTamanho[certa]++;
    const trios = tamanhos.filter((t) => t === 3).length;
    assert.notEqual(trios, 1, `${q.id}: um trio só`);
    if (certa === 4) assert.ok(trios >= 2, `${q.id}: "Todas" certa precisa de trios entre as erradas`);
    else assert.ok(tamanhos.filter((t) => t === certa).length >= 2, `${q.id}: a certa é a única com ${certa} itens`);
  }
  for (let t = 1; t <= 4; t++) {
    assert.ok(porTamanho[t] >= 2, `quase nunca há ${t} afirmativas verdadeiras`);
    assert.ok(porTamanho[t] / comQuatro.length <= 0.4, `${porTamanho[t]} de ${comQuatro.length} com ${t} verdadeiras`);
  }
});

test('I a IV: nem "Todas" nem a votação das afirmativas entregam o gabarito', () => {
  const comTodas = comQuatro.filter((q) => q.alternativas.some((a) => /^Todas/.test(a)));
  const certaTodas = comTodas.filter((q) => /^Todas/.test(q.alternativas[q.correta])).length;
  assert.ok(certaTodas * 2 <= comTodas.length, `"Todas" certa em ${certaTodas} de ${comTodas.length}`);
  // Quem não sabe nada e escolhe a alternativa com as afirmativas mais repetidas não pode passar de 40%.
  const acertos = comQuatro.reduce((soma, q) => {
    const sets = q.alternativas.map(itens);
    const votos = (s) => s.reduce((v, i) => v + sets.filter((o) => o.includes(i)).length, 0) / s.length;
    const notas = sets.map(votos);
    const melhores = notas.filter((n) => n === Math.max(...notas)).length;
    return soma + (notas[q.correta] === Math.max(...notas) ? 1 / melhores : 0);
  }, 0);
  assert.ok(acertos / comQuatro.length <= 0.4, `votação acerta ${acertos.toFixed(1)} de ${comQuatro.length}`);
});

test('blocos novos têm desenho', () => {
  for (const [cap, titulo] of [['01', 'Serviços de segurança'], ['02', 'Prevenção contra códigos maliciosos'], ['03', 'Prevenção contra phishing'], ['03', 'Prevenção contra os ataques'], ['14', 'Treino discursivo']]) {
    const bloco = caps[cap].slice(caps[cap].indexOf(`<h3>${titulo}`)).split('<h3>')[1];
    assert.match(bloco, /<svg[\s\S]*?<title>/, `${cap}: ${titulo}`);
  }
});
