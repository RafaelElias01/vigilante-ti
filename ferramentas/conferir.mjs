// Conferencia automatica de modulos e concursos. SO LE arquivos; Node 22+, sem dependencias.
// Uso: node ferramentas/conferir.mjs                      (todos os modulos)
//      node ferramentas/conferir.mjs governanca-gestao-ti  (um modulo; aceita o nome antigo 02-governanca-gestao-ti)
//      node ferramentas/conferir.mjs --concurso pge-rs-analista-informatica  (cobertura do programa + modulos citados)
// Sai com codigo 1 se houver ERRO; AVISO nao bloqueia.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { listarModulos, resolverModulo, lerBanco, listarCapitulos, lerCapitulo, importarSorteio } from './lib/modulos.mjs';
import { carregarConcurso, validarCobertura, gerarCoberturaMd, dirConcurso } from './lib/cobertura.mjs';

const LIMITE = 0.30;
const LETRAS = ['A', 'B', 'C', 'D', 'E'];
const args = process.argv.slice(2);
const idConcurso = args.includes('--concurso') ? args[args.indexOf('--concurso') + 1] : null;
const posicionais = args.filter((a, i) => !a.startsWith('--') && args[i - 1] !== '--concurso');

let totalErros = 0;
let totalAvisos = 0;
const relatar = (titulo, erros, avisos, info = []) => {
  totalErros += erros.length;
  totalAvisos += avisos.length;
  console.log(`\n== ${titulo}: ${erros.length ? `${erros.length} ERRO(S)` : 'ok'}${avisos.length ? `, ${avisos.length} aviso(s)` : ''}`);
  for (const i of info) console.log(`   ${i}`);
  for (const e of erros) console.log(`   ERRO  ${e}`);
  for (const a of avisos) console.log(`   AVISO ${a}`);
};

function conferirCapitulo(id, html) {
  const e = [];
  const h2 = (html.match(/<h2[\s>]/gi) || []).length;
  if (h2 !== 1) e.push(`${id}: precisa de exatamente um <h2> (tem ${h2})`);
  if (/<script/i.test(html)) e.push(`${id}: tem <script>`);
  if (/<style/i.test(html)) e.push(`${id}: tem <style>`);
  if (/<img/i.test(html)) e.push(`${id}: tem <img>`);
  if (/\sstyle\s*=/i.test(html)) e.push(`${id}: tem atributo style=`);
  for (const [tabela] of html.matchAll(/<table[\s\S]*?<\/table>/gi)) {
    for (const [tr] of tabela.matchAll(/<tr[\s\S]*?<\/tr>/gi)) {
      const colunas = (tr.match(/<t[hd][\s>]/gi) || []).length;
      if (colunas > 3) { e.push(`${id}: tabela com ${colunas} colunas (maximo 3)`); break; }
    }
  }
  return e;
}

async function conferirModulo(mod) {
  const erros = [];
  const avisos = [];
  const info = [];
  const { validarBanco } = await importarSorteio();
  const banco = await lerBanco(mod);
  const capitulos = await listarCapitulos(mod);
  const ids = new Set(capitulos);
  erros.push(...validarBanco(banco));
  for (const q of banco) if (!ids.has(q.capitulo)) erros.push(`${q.id}: capitulo "${q.capitulo}" nao existe`);

  // Vies de tamanho: a correta e a mais longa (com empate) em no maximo 30%.
  const longa = banco.filter((q) => q.alternativas?.length === 5 && q.alternativas[q.correta].length >= Math.max(...q.alternativas.map((a) => a.length)));
  const estrita = banco.filter((q) => q.alternativas?.length === 5 && q.alternativas.every((a, i) => i === q.correta || q.alternativas[q.correta].length > a.length));
  const pctLonga = longa.length / banco.length;
  info.push(`${banco.length} questoes, ${capitulos.length} capitulos; correta mais longa: ${(pctLonga * 100).toFixed(1)}% com empate (${longa.length}), ${(estrita.length / banco.length * 100).toFixed(1)}% sem empate (${estrita.length})`);
  if (pctLonga > LIMITE) erros.push(`correta e a mais longa em ${(pctLonga * 100).toFixed(1)}% das questoes (limite ${LIMITE * 100}%)`);

  // Vies de letra (so com 10 questoes ou mais).
  const cont = [0, 0, 0, 0, 0];
  for (const q of banco) cont[q.correta]++;
  info.push(`gabarito ${LETRAS.map((l, i) => `${l}=${cont[i]}`).join(' ')}`);
  if (banco.length >= 10 && Math.max(...cont) / banco.length > LIMITE) {
    erros.push(`gabarito concentrado numa letra (${LETRAS.map((l, i) => `${l}=${cont[i]}`).join(', ')}): mais de ${LIMITE * 100}%`);
  }

  // Comentario: "Por que as demais estao erradas" tem que citar cada errada ATUAL e nao a correta.
  let comLinha = 0;
  let livres = 0;
  for (const q of banco) {
    if (q.alternativas?.length !== 5) continue;
    const linhas = q.comentario.split('\n');
    const i = linhas.findIndex((l) => /^Por que as demais est(ã|a)o erradas:?$/.test(l.trim()));
    if (i < 0) {
      if (/^Fato:/.test(q.comentario) && !/(^|\n)(Assertiva [IVX]+|Primeira|Segunda|Terceira|Quarta):/.test(q.comentario)) {
        erros.push(`${q.id}: comentario "Fato:" sem a linha "Por que as demais estao erradas"`);
      } else livres++;
      continue;
    }
    comLinha++;
    const itens = linhas.slice(i + 1).filter((l) => l.startsWith('- ')).map((l) => l.slice(2));
    const erradas = q.alternativas.filter((_, k) => k !== q.correta);
    for (const alt of erradas) {
      const n = itens.filter((l) => l.startsWith(alt)).length;
      if (n !== 1) erros.push(`${q.id}: alternativa errada "${alt.slice(0, 50)}..." aparece ${n}x na lista do comentario (esperado 1)`);
    }
    if (itens.length !== erradas.length) erros.push(`${q.id}: lista do comentario tem ${itens.length} itens, esperado ${erradas.length}`);
    if (itens.some((l) => l.startsWith(q.alternativas[q.correta]) && !erradas.some((a) => l.startsWith(a)))) {
      erros.push(`${q.id}: a lista de erradas cita a alternativa correta`);
    }
  }
  info.push(`comentarios: ${comLinha} com a linha "Por que as demais" conferida; ${livres} em formato livre (Certa:/Assertivas/V-F), sem lista a conferir`);

  for (const id of capitulos) erros.push(...conferirCapitulo(id, await lerCapitulo(mod, id)));
  const porCap = new Map();
  for (const q of banco) porCap.set(q.capitulo, (porCap.get(q.capitulo) || 0) + 1);
  for (const id of capitulos) if ((porCap.get(id) || 0) < 5) avisos.push(`capitulo ${id}: ${porCap.get(id) || 0} questoes (minimo 5)`);
  relatar(`modulo ${path.basename(mod.dir)}`, erros, avisos, info);
}

async function conferirConcurso(id) {
  const dados = await carregarConcurso(id);
  const { erros, avisos } = await validarCobertura(dados);
  try {
    const atual = await readFile(path.join(dirConcurso(id), 'COBERTURA.md'), 'utf8');
    if (atual.replace(/\r\n/g, '\n') !== gerarCoberturaMd(dados)) erros.push('COBERTURA.md desatualizado: rode node ferramentas/gerar-cobertura.mjs ' + id);
  } catch { erros.push('COBERTURA.md nao existe: rode node ferramentas/gerar-cobertura.mjs ' + id); }
  const n = dados.programa.itens.length;
  const cont = { coberto: 0, parcial: 0, fora: 0 };
  for (const it of dados.programa.itens) cont[dados.cobertura.itens[it.id]?.status]++;
  relatar(`concurso ${id}`, erros, avisos, [`${n} itens do programa ${dados.programa.edicao}: coberto ${cont.coberto}, parcial ${cont.parcial}, fora ${cont.fora}`]);
  const mods = new Set();
  for (const c of Object.values(dados.cobertura.itens)) for (const ref of c.capitulos || []) mods.add(ref.split('/')[0]);
  return [...mods];
}

let modulos = posicionais;
if (idConcurso) modulos = [...new Set([...modulos, ...(await conferirConcurso(idConcurso))])];
else if (!modulos.length) modulos = (await listarModulos()).map((m) => m.nome);
for (const nome of modulos) await conferirModulo(await resolverModulo(nome));

console.log(`\nResumo: ${totalErros} erro(s), ${totalAvisos} aviso(s).`);
process.exit(totalErros ? 1 : 0);
