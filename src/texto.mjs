// Utilidades de texto: tirar tags HTML, decodificar entidades e normalizar
// (minúsculas, sem acento) para comparar palavras-chave.

const ENTIDADES = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ', ordm: 'º', ordf: 'ª',
  ndash: '–', mdash: '—', lsquo: '‘', rsquo: '’', ldquo: '“', rdquo: '”', laquo: '«', raquo: '»',
  hellip: '…', deg: '°', middot: '·', bull: '•', sect: '§', reg: '®', copy: '©',
};
// Letras acentuadas do português: &aacute; &Ecirc; &atilde; &ccedil; &agrave; ...
const ACENTOS = { acute: '́', circ: '̂', tilde: '̃', grave: '̀', uml: '̈', cedil: '̧' };
for (const letra of 'aeioucnAEIOUCN') {
  for (const [nome, marca] of Object.entries(ACENTOS)) {
    const c = (letra + marca).normalize('NFC');
    if (c.length === 1) ENTIDADES[letra + nome] = c;
  }
}

// Nome de entidade diferencia maiúscula: &Atilde; = Ã, &atilde; = ã.

export function decodificarEntidades(s) {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (inteiro, nome) => {
    if (nome[0] === '#') {
      const cod = nome[1].toLowerCase() === 'x' ? parseInt(nome.slice(2), 16) : parseInt(nome.slice(1), 10);
      return Number.isFinite(cod) && cod > 0 && cod <= 0x10ffff ? String.fromCodePoint(cod) : inteiro;
    }
    return ENTIDADES[nome] ?? ENTIDADES[nome.toLowerCase()] ?? inteiro;
  });
}

// Remove scripts/estilos e tags; <br>, </li>, </p> viram separador " · ".
export function textoDeHtml(html) {
  const semCodigo = html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ');
  const comSeparador = semCodigo.replace(/<br\s*\/?>|<\/(li|p|h\d|div)>/gi, ' · ');
  const semTags = comSeparador.replace(/<[^>]*>/g, ' ');
  return limparEspacos(decodificarEntidades(semTags))
    .replace(/(\s*·\s*)+/g, ' · ')
    .replace(/^\s*·\s*|\s*·\s*$/g, '');
}

export function limparEspacos(s) {
  return s.replace(/\s+/g, ' ').trim();
}

// "Técnico em Informática" -> "tecnico em informatica"
export function normalizar(s) {
  return s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
}
