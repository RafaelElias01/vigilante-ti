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
  for (const p of pedacos) {
    const url = urlDoSite(primeiro(/data-url="([^"]+)"/, p));
    if (!url) continue;
    const ca = primeiro(/<div class="ca">([\s\S]*?)<\/a>/, p);
    const titulo = limparEspacos(decodificarEntidades(primeiro(/title="([^"]*)"/, ca)));
    const orgao = textoDeHtml(ca);
    const uf = textoDeHtml(primeiro(/<div class="cc">([\s\S]*?)<\/div>/, p)).toUpperCase();
    const resumo = textoDeHtml(primeiro(/<div class="cd">([\s\S]*?)<\/div>/, p));
    const inscricaoAte = primeiro(/<div class="ce">[\s\S]*?(\d{2}\/\d{2}\/\d{4})/, p);
    itens.push({ fonte: 'pci', url, orgao, titulo: titulo || orgao, uf, resumo, inscricaoAte });
  }
  return itens;
}

export function lerNoticiaPci(html) {
  const ini = html.indexOf('itemprop="articleBody"');
  if (ini < 0) return { titulo: '', cargos: [], texto: '' };
  const fimArtigo = html.indexOf('</article>', ini);
  const corpo = html.slice(ini, fimArtigo < 0 ? undefined : fimArtigo);
  const titulo = textoDeHtml(primeiro(/<h1[^>]*itemprop="headline"[^>]*>([\s\S]*?)<\/h1>/, html));
  const cargos = [...corpo.matchAll(/<li[^>]*>([\s\S]*?)<\/li>/gi)]
    .map((m) => textoDeHtml(m[1]))
    .filter(Boolean);
  return { titulo, cargos, texto: textoDeHtml(corpo.replace(/^[^>]*>/, '')) };
}
