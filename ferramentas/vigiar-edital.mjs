// Vigia diaria: o edital do 8o concurso da PGE/RS (servicos auxiliares) saiu?
// Uso: node ferramentas/vigiar-edital.mjs   (sem dependencias; Node 22+)
// Fontes: (1) pagina oficial de concursos da PGE (muda?) e (2) manchetes do Google Noticias.
// Guarda o estado em ferramentas/estado-vigia.json e o aviso em ALERTA-EDITAL.txt.
// Mensagem do dono: o edital oficial manda; manchete e so pista ("confira o edital").
import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const AQUI = dirname(fileURLToPath(import.meta.url));
const ESTADO = join(AQUI, 'estado-vigia.json');
const ALERTA = join(AQUI, '..', 'ALERTA-EDITAL.txt');
const LOG = join(AQUI, 'vigia.log');

const PAGINA = 'https://www.pge.rs.gov.br/concurso-publicos';
const CONSULTAS = [
  'PGE RS concurso edital servidores',
  'PGE RS edital publicado Fundatec analista tecnologia da informação',
];
const SAIU = /edital\s+(publicado|divulgado|oficial|aberto|saiu)|inscri[cç][õo]es\s+abertas|publicado\s+o\s+edital|edital\s+\d+\/2026|abre\s+inscri/i;
const AINDA_NAO = /ainda\s+n[aã]o|iminente|previsto|expectativa|sai\s+em|quando\s+sai|banca\s+(definida|em)/i;

const ler = async (f, padrao) => { try { return JSON.parse(await readFile(f, 'utf8')); } catch { return padrao; } };
const get = async (url) => {
  const r = await fetch(url, { headers: { 'user-agent': 'Mozilla/5.0 (estudo pessoal)' }, signal: AbortSignal.timeout(30000) });
  if (!r.ok) throw new Error(`${url} -> HTTP ${r.status}`);
  return r.text();
};
const sha = (s) => createHash('sha256').update(s).digest('hex').slice(0, 16);
const texto = (html) => html.replace(/<script[\s\S]*?<\/script>|<style[\s\S]*?<\/style>/gi, ' ').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
const desescapa = (s) => s.replace(/&amp;/g, '&').replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, '<').replace(/&gt;/g, '>');

const hoje = new Date().toISOString();
const estado = await ler(ESTADO, { paginaHash: null, vistas: [] });
const falhas = [];
const achados = [];

// (1) pagina oficial
try {
  const h = sha(texto(await get(PAGINA)));
  if (estado.paginaHash && estado.paginaHash !== h) achados.push(`A pagina oficial de concursos da PGE MUDOU: ${PAGINA}`);
  estado.paginaHash = h;
} catch (e) { falhas.push(String(e.message)); }

// (2) manchetes
const vistas = new Set(estado.vistas);
for (const q of CONSULTAS) {
  try {
    const url = `https://news.google.com/rss/search?q=${encodeURIComponent(q)}&hl=pt-BR&gl=BR&ceid=BR:pt-419`;
    const xml = await get(url);
    for (const m of xml.matchAll(/<item>([\s\S]*?)<\/item>/g)) {
      const t = desescapa((m[1].match(/<title>([\s\S]*?)<\/title>/) || [, ''])[1]);
      const l = desescapa((m[1].match(/<link>([\s\S]*?)<\/link>/) || [, ''])[1]);
      const d = (m[1].match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [, ''])[1];
      if (!/PGE/i.test(t) || vistas.has(t)) continue;
      vistas.add(t);
      if (SAIU.test(t) && !AINDA_NAO.test(t)) achados.push(`Manchete nova (${d}): ${t}\n  ${l}`);
    }
  } catch (e) { falhas.push(String(e.message)); }
}
estado.vistas = [...vistas].slice(-400);
estado.ultima = hoje;
await writeFile(ESTADO, JSON.stringify(estado, null, 1));

let linha = `${hoje} | achados=${achados.length} | falhas=${falhas.length}`;
if (falhas.length) linha += ` | ${falhas.join(' ; ')}`;
await writeFile(LOG, linha + '\n', { flag: 'a' });
console.log(linha);

if (achados.length) {
  const corpo = [
    'POSSIVEL EDITAL DA PGE/RS PUBLICADO (' + hoje.slice(0, 10) + ')',
    '',
    ...achados,
    '',
    'Isto e so uma pista. Confira o edital oficial: https://www.pge.rs.gov.br/concurso-publicos e o portal da Fundatec (provas e editais).',
    'Depois: baixar o edital, conferir requisito do cargo de TI (tecnologo?), vagas, programa, numero de alternativas, e ajustar as apostilas.',
  ].join('\n');
  await writeFile(ALERTA, corpo);
  console.log('\n' + corpo);
  process.exitCode = 2;
}
