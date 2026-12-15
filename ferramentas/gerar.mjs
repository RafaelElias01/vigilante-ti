// Monta o caderno de um modulo em HTML (A4, numerado ao imprimir) com a RESPOSTA E O COMENTARIO
// LOGO ABAIXO DE CADA QUESTAO (regra do dono: nunca gabarito no fim).
// Uso: node ferramentas/gerar.mjs <modulo> [--concurso <id>]      (ex.: governanca-gestao-ti)
//      node apostilas/gerar-caderno.mjs 02-governanca-gestao-ti    (comando antigo, atalho fino)
// Entrada: modulos/<modulo>/capitulos/*.html (teoria), questoes.json e modulo.json.
// Saida (E3): gerado/<concurso>/<antes>.html, onde <antes> e o nome antigo da pasta (01-portugues): igual a linha de base.
// A E4 troca esse nome pela numeracao da trilha do concurso.
import { readFile, readdir, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { validarBanco } from './lib/sorteio.mjs';
import { RAIZ, resolverModulo } from './lib/modulos.mjs';

const args = process.argv.slice(2);
const iConc = args.indexOf('--concurso');
const concurso = iConc >= 0 ? args[iConc + 1] : 'pge-rs-analista-informatica';
const pedido = args.find((a, i) => !a.startsWith('--') && args[i - 1] !== '--concurso');
const USO = 'Uso: node ferramentas/gerar.mjs <modulo> [--concurso <id>]';
if (!pedido) { console.error(USO); process.exit(2); }
if (!/^[a-z0-9][a-z0-9-]*$/.test(concurso ?? '')) { console.error(`--concurso precisa de um id (letras minusculas, numeros e hifen).\n${USO}`); process.exit(2); }

const esc = (t) => String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const LETRAS = ['A', 'B', 'C', 'D', 'E'];

const mod = await resolverModulo(pedido);
const dir = mod.dir;
const meta = JSON.parse(await readFile(path.join(dir, 'modulo.json'), 'utf8'));
const pasta = path.basename(meta.antes || mod.nome);
const banco = JSON.parse(await readFile(path.join(dir, 'questoes.json'), 'utf8'));
const erros = validarBanco(banco);
const contagem = [0, 0, 0, 0, 0];
for (const q of banco) if (Number.isInteger(q.correta) && q.correta >= 0 && q.correta <= 4) contagem[q.correta]++;
if (!erros.length && banco.length >= 10 && Math.max(...contagem) > Math.ceil(banco.length * 0.3)) {
  erros.push(`gabarito concentrado numa letra (${LETRAS.map((l, i) => `${l}=${contagem[i]}`).join(', ')}); distribua melhor`);
}
const nomes = (await readdir(path.join(dir, 'capitulos'))).filter((n) => n.endsWith('.html')).sort();
const ids = new Set(nomes.map((n) => n.replace(/\.html$/, '')));
for (const nome of nomes) {
  const h = await readFile(path.join(dir, 'capitulos', nome), 'utf8');
  if ((h.match(/<h2[\s>]/g) || []).length !== 1) erros.push(`${nome}: precisa de exatamente um <h2>`);
  if (/<\/?(section|style|script)\b/i.test(h)) erros.push(`${nome}: tag proibida (section, style ou script)`);
}
for (const q of banco) if (!ids.has(q.capitulo)) erros.push(`${q.id}: capítulo "${q.capitulo}" não existe`);
if (erros.length) { console.error(erros.join('\n')); process.exit(1); }

let n = 0;
const partes = [];
for (const nome of nomes) {
  const id = nome.replace(/\.html$/, '');
  partes.push(`<section class="cap">${await readFile(path.join(dir, 'capitulos', nome), 'utf8')}`);
  const qs = banco.filter((q) => q.capitulo === id);
  if (qs.length) partes.push('<h3 class="ex">Exercícios no estilo da banca (Fundatec)</h3>');
  for (const q of qs) {
    n++;
    partes.push(`<div class="q"><p class="enun"><b>QUESTÃO ${n}</b> – ${esc(q.enunciado)}</p><ol type="A">${q.alternativas
      .map((a) => `<li>${esc(a)}</li>`).join('')}</ol><div class="resp"><b>Resposta: ${LETRAS[q.correta]}</b><p>${esc(q.comentario)}</p></div></div>`);
  }
  partes.push('</section>');
}

const html = `<!doctype html><html lang="pt-BR"><head><meta charset="utf-8"><title>${esc(pasta)}</title><style>
@page{size:A4;margin:18mm 16mm 22mm;@bottom-center{content:"Página " counter(page) " de " counter(pages);font:9pt sans-serif;color:#444}}
body{font:11pt/1.45 Georgia,serif;color:#111}
h2{font:700 16pt sans-serif;border-bottom:2px solid #222;padding-bottom:3px;break-before:page}
section.cap:first-of-type h2{break-before:auto}
h3.ex{font:700 12pt sans-serif;margin-top:18px;background:#eee;padding:4px 8px}
.q{break-inside:avoid;margin:12px 0;border-bottom:1px dotted #aaa;padding-bottom:8px}
.enun{white-space:pre-wrap;margin-bottom:4px}
ol[type=A]{margin:4px 0 6px 22px;padding:0}ol[type=A] li{white-space:pre-wrap;margin:2px 0}
.resp{border-left:4px solid #1a6;background:#f2faf5;padding:4px 10px;font-size:10pt}.resp p{margin:3px 0;white-space:pre-wrap}
table{border-collapse:collapse}td,th{border:1px solid #777;padding:3px 6px}
.atencao,.resumo{border:1px solid #999;padding:6px 10px;margin:8px 0}.atencao{border-color:#b30;background:#fff4f0}
</style></head><body>${partes.join('\n')}</body></html>`;
const dirSaida = path.join(RAIZ, 'gerado', concurso);
await mkdir(dirSaida, { recursive: true });
const saida = path.join(dirSaida, `${pasta}.html`);
await writeFile(saida, html);
console.log(`${saida}: ${nomes.length} capítulos, ${n} questões; gabarito ${LETRAS.map((l, i) => `${l}=${contagem[i]}`).join(' ')}`);
