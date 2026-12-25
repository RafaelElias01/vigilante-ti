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

// Normaliza para comparar termo com texto: sem acento, minusculas, aspas curvas/entidades viram aspas retas,
// espacos repetidos viram um (antes, termo com aspas ou espaco duplo nunca casava).
const norm = (s) => s
  .replace(/&quot;|&ldquo;|&rdquo;|&laquo;|&raquo;|&#34;/g, '"').replace(/&#39;|&apos;|&lsquo;|&rsquo;/g, "'").replace(/&nbsp;|&#160;/g, ' ')
  .normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
  .replace(/[“”„«»]/g, '"').replace(/[‘’`´]/g, "'")
  .replace(/\s+/g, ' ').trim();

// Devolve { erros, avisos }.
export async function validarCobertura({ concurso, programa, cobertura }) {
  const erros = [];
  const avisos = [];
  const ids = new Set();
  const cache = new Map(); // "modulo/capitulo" -> { texto } ou { erro }
  // Antes, qualquer excecao (modulo.json quebrado, pasta sem permissao) virava "capitulo nao existe".
  // Agora so diz "nao existe" quando nao existe; o resto mostra a causa real.
  const textoDe = async (ref) => {
    if (cache.has(ref)) return cache.get(ref);
    const [m, cap, ...resto] = String(ref).split('/');
    let r = { erro: `capitulo "${ref}" nao pode ser lido` };
    if (!m || !cap || resto.length) r = { erro: `capitulo "${ref}": referencia invalida (use modulo/capitulo)` };
    else {
      let mod = null;
      try { mod = await resolverModulo(m); } catch (e) {
        r = { erro: /nao encontrado/.test(e.message) ? `capitulo "${ref}": modulo "${m}" nao existe` : `capitulo "${ref}": ${e.message}` };
      }
      if (mod) {
        try {
          r = (await listarCapitulos(mod)).includes(cap)
            ? { texto: norm(textoPuro(await lerCapitulo(mod, cap))) }
            : { erro: `capitulo "${ref}" nao existe` };
        } catch (e) { r = { erro: `capitulo "${ref}": erro ao ler (${e.message})` }; }
      }
    }
    cache.set(ref, r);
    return r;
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
      if (t.erro) erros.push(`cobertura ${item.id}: ${t.erro}`);
      else textos.push(t.texto);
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
  // A frase do edital novo depende da situacao do concurso.json (antes saia sempre, mesmo com edital publicado).
  const situacao = concurso.situacao === 'aguardando-edital'
    ? 'O edital novo ainda nao foi publicado; confira quando sair.'
    : `Situacao do concurso: ${concurso.situacao || 'nao informada'}; confira se o programa acima e o do edital vigente.`;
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
    `Programa: edital ${programa.edicao} (${programa.fonte}). ${situacao}`,
    `Itens: ${programa.itens.length} (coberto ${cont.coberto}, parcial ${cont.parcial}, fora ${cont.fora}).`,
    '',
    '| Item | Programa (trecho) | Status | Capitulos | Nota |',
    '|---|---|---|---|---|',
    ...linhas,
    '',
  ].join('\n');
}
