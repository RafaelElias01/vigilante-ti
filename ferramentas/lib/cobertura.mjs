// Cobertura do programa de um concurso: carrega os JSON, valida e gera o COBERTURA.md.
// Sem dependencias. Quem grava arquivo e ferramentas/gerar-cobertura.mjs.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { RAIZ, resolverModulo, listarCapitulos, lerCapitulo, textoPuro } from './modulos.mjs';

export const STATUS = ['coberto', 'parcial', 'fora'];
export const dirConcurso = (id) => path.join(RAIZ, 'concursos', id);

export async function carregarConcurso(id) {
  const dir = dirConcurso(id);
  const ler = async (f) => JSON.parse(await readFile(path.join(dir, f), 'utf8'));
  const concurso = await ler('concurso.json');
  const programa = await ler(concurso.programa);
  const cobertura = await ler('cobertura.json');
  return { dir, concurso, programa, cobertura };
}

const norm = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();

// Devolve { erros, avisos }.
export async function validarCobertura({ concurso, programa, cobertura }) {
  const erros = [];
  const avisos = [];
  const ids = new Set();
  const cache = new Map(); // "modulo/capitulo" -> texto normalizado ou null
  const textoDe = async (ref) => {
    if (cache.has(ref)) return cache.get(ref);
    let texto = null;
    const [m, cap] = ref.split('/');
    try {
      const mod = await resolverModulo(m);
      if ((await listarCapitulos(mod)).includes(cap)) texto = norm(textoPuro(await lerCapitulo(mod, cap)));
    } catch { /* texto fica null */ }
    cache.set(ref, texto);
    return texto;
  };
  for (const item of programa.itens) {
    if (ids.has(item.id)) erros.push(`programa: item ${item.id} repetido`);
    ids.add(item.id);
    const c = cobertura.itens[item.id];
    if (!c) { erros.push(`cobertura: item ${item.id} do programa sem destino`); continue; }
    if (!STATUS.includes(c.status)) { erros.push(`cobertura ${item.id}: status "${c.status}" invalido`); continue; }
    if (c.status !== 'coberto' && !(c.nota && c.nota.trim())) erros.push(`cobertura ${item.id}: status ${c.status} exige nota`);
    const caps = c.capitulos || [];
    if (c.status !== 'fora' && !caps.length) erros.push(`cobertura ${item.id}: status ${c.status} sem capitulos`);
    if (c.status === 'fora' && caps.length) erros.push(`cobertura ${item.id}: status fora com capitulos`);
    const textos = [];
    for (const ref of caps) {
      const t = await textoDe(ref);
      if (t === null) erros.push(`cobertura ${item.id}: capitulo "${ref}" nao existe`);
      else textos.push(t);
    }
    if (c.status === 'coberto') {
      for (const termo of item.termos || []) {
        if (!textos.some((t) => t.includes(norm(termo)))) erros.push(`cobertura ${item.id}: termo "${termo}" nao aparece nos capitulos mapeados (rebaixe para parcial ou ajuste)`);
      }
    }
  }
  for (const id of Object.keys(cobertura.itens)) if (!ids.has(id)) erros.push(`cobertura: ${id} nao existe no programa`);
  return { erros, avisos };
}

const curto = (t, n = 110) => (t.length > n ? `${t.slice(0, n - 1).trimEnd()}…` : t);
const cel = (t) => String(t ?? '').replace(/\|/g, '/').replace(/\s+/g, ' ');

export function gerarCoberturaMd({ concurso, programa, cobertura }) {
  const cont = { coberto: 0, parcial: 0, fora: 0 };
  const linhas = [];
  for (const item of programa.itens) {
    const c = cobertura.itens[item.id] || { status: 'fora', nota: 'sem entrada' };
    cont[c.status]++;
    const caps = (c.capitulos || []).map((x) => `\`${x}\``).join('<br>') || '—';
    linhas.push(`| ${item.id} | ${cel(curto(item.texto))} | ${c.status} | ${caps} | ${cel(c.nota || '')} |`);
  }
  return [
    `# Cobertura do programa: ${concurso.orgao}, ${concurso.cargo}`,
    '',
    '> GERADO por `node ferramentas/gerar-cobertura.mjs ' + concurso.id + '` a partir de `cobertura.json` e do programa. Nao editar a mao.',
    '',
    `Programa: edital ${programa.edicao} (${programa.fonte}). O edital novo ainda nao foi publicado; confira quando sair.`,
    `Itens: ${programa.itens.length} (coberto ${cont.coberto}, parcial ${cont.parcial}, fora ${cont.fora}).`,
    '',
    '| Item | Programa (trecho) | Status | Capitulos | Nota |',
    '|---|---|---|---|---|',
    ...linhas,
    '',
  ].join('\n');
}
