// Localiza modulos (pastas com questoes.json) e capitulos. So le disco; sem dependencias.
// Layout: modulos/<id>/ (questoes.json, capitulos/, modulo.json). O nome antigo (02-governanca-gestao-ti) tambem resolve.
import { readdir, readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const BASES = ['modulos'];

const existe = async (p) => { try { await access(p); return true; } catch { return false; } };

export async function listarModulos() {
  const achados = [];
  for (const base of BASES) {
    let nomes = [];
    try { nomes = await readdir(path.join(RAIZ, base), { withFileTypes: true }); } catch { continue; }
    for (const d of nomes) {
      if (!d.isDirectory()) continue;
      const dir = path.join(RAIZ, base, d.name);
      if (await existe(path.join(dir, 'questoes.json'))) achados.push({ nome: d.name, dir });
    }
  }
  return achados;
}

// "governanca-gestao-ti" acha modulos/governanca-gestao-ti e tambem o nome antigo 02-governanca-gestao-ti.
export async function resolverModulo(nome) {
  const todos = await listarModulos();
  const exato = todos.find((m) => m.nome === nome);
  if (exato) return exato;
  // Nome antigo (ex.: 02-governanca-gestao-ti): casa com o campo "antes" do modulo.json, nunca so pelo nome sem numero.
  const candidatos = [];
  for (const m of todos) {
    try {
      const meta = JSON.parse(await readFile(path.join(m.dir, 'modulo.json'), 'utf8'));
      if (meta.antes && path.basename(meta.antes) === nome) candidatos.push(m);
    } catch (e) {
      if (e.code !== 'ENOENT') throw new Error(`modulo.json invalido em ${m.dir}: ${e.message}`);
    }
  }
  if (!candidatos.length) {
    // ultimo recurso: mesmo nome sem o numero, so se for unico
    const sem = (n) => n.replace(/^\d+-/, '');
    const iguais = todos.filter((x) => sem(x.nome) === sem(nome));
    if (iguais.length === 1) return iguais[0];
  }
  if (candidatos.length > 1) throw new Error(`nome antigo "${nome}" e ambiguo: ${candidatos.map((c) => c.nome).join(', ')}`);
  if (!candidatos.length) throw new Error(`modulo "${nome}" nao encontrado (procurei em ${BASES.join(', ')})`);
  return candidatos[0];
}

export async function lerBanco(mod) {
  return JSON.parse(await readFile(path.join(mod.dir, 'questoes.json'), 'utf8'));
}

export async function listarCapitulos(mod) {
  const nomes = await readdir(path.join(mod.dir, 'capitulos'));
  return nomes.filter((n) => n.endsWith('.html')).sort().map((n) => n.replace(/\.html$/, ''));
}

export const lerCapitulo = (mod, id) => readFile(path.join(mod.dir, 'capitulos', `${id}.html`), 'utf8');

export async function importarSorteio() {
  for (const rel of ['ferramentas/lib/sorteio.mjs']) {
    const f = path.join(RAIZ, rel);
    if (await existe(f)) return import(new URL(`file:///${f.replace(/\\/g, '/')}`).href);
  }
  throw new Error('sorteio.mjs nao encontrado');
}

export const textoPuro = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ')
  .replace(/<[^>]+>/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&nbsp;/g, ' ')
  .replace(/\s+/g, ' ').trim();
