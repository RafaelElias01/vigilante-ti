// Leitor do PCI Concursos (https://www.pciconcursos.com.br).
// Estrutura conferida em 2026-12-09 nas páginas reais (trechos em test/fixtures/):
//   lista  /concursos/sul/  -> cada concurso é um <div class="na" data-url="...">
//          com .ca (órgão + título no atributo title), .cc (UF), .cd (vagas, cargos,
//          escolaridade) e .ce (inscrição até, dd/mm/aaaa).
//   notícia /noticias/<slug> -> <article id="noticia"> com <h1 itemprop="headline">
//          e <div itemprop="articleBody">, cargos em <li>.
// Se o site mudar o HTML, o teste test/pci.test.mjs continua verde (usa o trecho
// salvo), mas a rodada real acusa "lista vazia" (ver vigia.mjs).

import { decodificarEntidades, limparEspacos, textoDeHtml } from '../texto.mjs';

const BASE = 'https://www.pciconcursos.com.br/';

function primeiro(re, s) {
  const m = re.exec(s);
  return m ? m[1] : '';
}

// Só aceita link do próprio site (o vigia depois baixa esse endereço).
function urlDoSite(bruta) {
  const url = decodificarEntidades(bruta).trim();
  return url.startsWith(BASE) ? url : '';
}

export function lerListaPci(html) {
  const pedacos = html.split('<div class="na"').slice(1);
  const itens = [];
  for (const bruto of pedacos) {
    // Corta no fim do próprio item, para o último não "enxergar" o resto da página.
    const fim = bruto.indexOf('<div class="clear">');
    const p = fim < 0 ? bruto : bruto.slice(0, fim);
    const url = urlDoSite(primeiro(/data-url="([^"]+)"/, p));
    if (!url) continue;
    const ca = primeiro(/<div class="ca">([\s\S]*?)<\/a>/, p);
    const titulo = limparEspacos(decodificarEntidades(primeiro(/title="([^"]*)"/, ca)));
    const orgao = textoDeHtml(ca);
    const uf = textoDeHtml(primeiro(/<div class="cc">([\s\S]*?)<\/div>/, p)).toUpperCase();
    const cd = primeiro(/<div class="cd">([\s\S]*?)<\/div>/, p);
    const resumo = textoDeHtml(cd);
    // .cd = "20 vagas até R$ X<br><span>Vários Cargos<br><span>Médio / Superior</span></span>"
    const cargosResumo = textoDeHtml(primeiro(/<br\s*\/?>\s*<span>([\s\S]*?)(?:<br|<\/span>)/i, cd));
    const escolaridade = textoDeHtml(primeiro(/<br\s*\/?>\s*<span>[\s\S]*?<br\s*\/?>\s*<span>([\s\S]*?)<\/span>/i, cd));
    const ce = primeiro(/<div class="ce">([\s\S]*?)<\/div>/, p);
    // "14/12/2026 a 15/01/2027" é um período: o prazo é a última data.
    const inscricaoAte = (ce.match(/\d{2}\/\d{2}\/\d{4}/g) || []).pop() || '';
    itens.push({ fonte: 'pci', url, orgao, titulo: titulo || orgao, uf, resumo, cargosResumo, escolaridade, inscricaoAte });
  }
  return itens;
}

export function lerNoticiaPci(html) {
  const ini = html.indexOf('itemprop="articleBody"');
  if (ini < 0) return { titulo: '', cargos: [], texto: '' };
  const fimArtigo = html.indexOf('</article>', ini);
  const corpo = html.slice(ini, fimArtigo < 0 ? undefined : fimArtigo);
  const titulo = textoDeHtml(primeiro(/<h1[^>]*itemprop="headline"[^>]*>([\s\S]*?)<\/h1>/, html));
  // Cada cargo guarda o último rótulo de nível ("Nível superior", "Nível médio").
  // Parágrafo curto que não é rótulo (cidade) não apaga; texto longo apaga.
  const cargos = [];
  let grupo = '';
  for (const m of corpo.matchAll(/<(p|h[2-4])\b[^>]*>([\s\S]*?)<\/\1>|<li[^>]*>([\s\S]*?)<\/li>/gi)) {
    if (m[3] !== undefined) {
      const nome = textoDeHtml(m[3]);
      if (nome) cargos.push({ nome, grupo });
      continue;
    }
    const rotulo = textoDeHtml(m[2]);
    if (rotulo.length > 60) grupo = '';
    else if (/n[ií]ve(l|is)|ensino|m[eé]dio|fundamental|superior/i.test(rotulo)) grupo = rotulo;
  }
  return { titulo, cargos, texto: textoDeHtml(corpo.replace(/^[^>]*>/, '')) };
}
