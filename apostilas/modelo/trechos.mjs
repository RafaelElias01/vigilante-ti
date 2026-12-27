// Texto de apoio das provas: separa as linhas numeradas e acha a parte que a questão pede
// (linha citada, parágrafo ou passagem entre aspas), para marcar e já abrir ali.

export function linhasDoTexto(textoBase) {
  return textoBase.split('\n').map((linha) => {
    const [, numero, recuo, texto] = /^(\d{2})\.?(\s+)(.*)$/.exec(linha) ?? [];
    if (!numero) return { numero: 0, texto: linha.trim(), paragrafo: false };
    return { numero: Number(numero), texto: texto.trim(), paragrafo: recuo.length > 4 };
  }).filter((l) => l.texto);
}

// "l. 07-08", "linhas 11, 12 e 25", "linhas 26 a 36".
export function linhasCitadas(texto) {
  const citadas = new Set();
  for (const [, lista] of texto.matchAll(/(?:\bl\.|\blinhas?)\s*(\d+(?:\s*(?:,|e|a|-|–)\s*\d+)*)/gi)) {
    let anterior = 0;
    let intervalo = false;
    for (const parte of lista.match(/\d+|-|–|\ba\b/g)) {
      if (!/\d/.test(parte)) { intervalo = true; continue; }
      const n = Number(parte);
      if (intervalo) for (let i = anterior + 1; i < n; i++) citadas.add(i);
      citadas.add(n);
      anterior = n;
      intervalo = false;
    }
  }
  return citadas;
}

const ORDINAIS = ['primeiro', 'segundo', 'terceiro', 'quarto', 'quinto', 'sexto', 'sétimo', 'oitavo'];
const soLetras = (t) => t.normalize('NFD').replace(/[^a-zA-Z0-9]/g, '').toLowerCase();

export function linhasPedidas(q, linhas) {
  const texto = [q.enunciado, ...(q.alternativas ?? [])].join('\n').replace(/[⟦⟧]/g, '');
  const pedidas = linhasCitadas(texto);

  // "o terceiro parágrafo": do recuo que o abre até o próximo.
  const numeradas = linhas.filter((l) => l.numero);
  const paragrafos = [];
  for (const l of numeradas) {
    if (l.paragrafo || !paragrafos.length) paragrafos.push([]);
    paragrafos.at(-1).push(l.numero);
  }
  ORDINAIS.forEach((nome, i) => {
    if (new RegExp(`\\b${nome} parágrafo`, 'i').test(texto)) paragrafos[i]?.forEach((n) => pedidas.add(n));
  });

  // Passagem copiada entre aspas (mesmo que o texto a quebre em várias linhas e com hífen).
  let corrido = '';
  const faixas = numeradas.map((l) => {
    const inicio = corrido.length;
    corrido += soLetras(l.texto);
    return { numero: l.numero, inicio, fim: corrido.length };
  });
  for (const [, aspas] of texto.matchAll(/[“"]([^“”"]{25,})[”"]/g)) {
    for (const pedaco of aspas.split(/\[?(?:\.\.\.|…)\]?/).map(soLetras).filter((p) => p.length >= 20)) {
      const onde = corrido.indexOf(pedaco);
      if (onde < 0) continue;
      for (const f of faixas) if (f.fim > onde && f.inicio < onde + pedaco.length) pedidas.add(f.numero);
    }
  }
  return pedidas;
}
