// Confere o esquema (SVG em linha) das questões do banco: só desenho, nada que rode ou busque fora.
// Sem acesso a disco; usado pelo gerador e pelo teste.
const ELEMENTOS = new Set(['svg', 'title', 'g', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'path', 'text', 'tspan', 'defs', 'marker']);
const ATRIBUTOS = new Set([
  'x', 'y', 'width', 'height', 'rx', 'ry', 'cx', 'cy', 'r', 'x1', 'y1', 'x2', 'y2', 'dx', 'dy', 'points', 'd', 'fill', 'stroke',
  'stroke-width', 'stroke-dasharray', 'stroke-linecap', 'stroke-linejoin', 'font-size', 'font-weight', 'font-family',
  'font-style', 'text-anchor', 'dominant-baseline', 'transform', 'viewbox', 'xmlns', 'role', 'id', 'marker-end',
  'marker-start', 'markerwidth', 'markerheight', 'refx', 'refy', 'orient', 'opacity', 'fill-opacity', 'aria-label',
]);
const ENTIDADES = /&(?!(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);)/i;

export function conferirEsquema(svg) {
  const erros = [];
  if (typeof svg !== 'string' || !svg.trim()) return ['sem esquema'];
  if (svg.length > 9000) erros.push('esquema maior que 9 KB');
  const texto = svg.trim();
  if (!/^<svg\s[^>]*>\s*<title>[^<]{3,}<\/title>/.test(texto)) erros.push('esquema deve abrir com <svg ...> e <title>');
  if (!texto.endsWith('</svg>')) erros.push('esquema deve terminar em </svg>');
  if (/<!|<\?|\]\]>/.test(texto)) erros.push('esquema com comentário, CDATA ou declaração');
  const caixa = /^<svg\s[^>]*viewBox="0 0 (\d+(?:\.\d+)?) (\d+(?:\.\d+)?)"/.exec(texto);
  if (!caixa) erros.push('svg sem viewBox="0 0 L A"');
  else if (Number(caixa[1]) < 300 || Number(caixa[1]) > 680) erros.push('largura do viewBox fora de 300 a 680');
  const pilha = [];
  const etiqueta = /<(\/?)([a-zA-Z][\w:.-]*)((?:\s+[^\s=>/]+\s*=\s*(?:"[^"]*"|'[^']*'))*)\s*(\/?)>/g;
  let fim = 0;
  let m;
  while ((m = etiqueta.exec(texto))) {
    const solto = texto.slice(fim, m.index);
    if (solto.includes('<') || solto.includes('>')) erros.push('marcação inválida no esquema');
    if (ENTIDADES.test(solto)) erros.push('& solto no texto do esquema (use &amp;)');
    fim = m.index + m[0].length;
    const [, fecha, nome, attrs, auto] = m;
    if (!ELEMENTOS.has(nome)) {
      erros.push(`elemento proibido <${nome}>`);
      continue;
    }
    if (fecha) {
      if (pilha.pop() !== nome) erros.push(`</${nome}> fora de ordem`);
      continue;
    }
    for (const a of attrs.matchAll(/([^\s=]+)\s*=\s*("([^"]*)"|'([^']*)')/g)) {
      const chave = a[1].toLowerCase();
      const valor = a[3] ?? a[4];
      if (!ATRIBUTOS.has(chave)) erros.push(`atributo proibido ${a[1]}`);
      if (/javascript:|data:|expression\(/i.test(valor)) erros.push(`valor proibido em ${a[1]}`);
      if (/url\(/i.test(valor) && !(/^marker-(end|start)$/.test(chave) && /^url\(#[\w-]+\)$/.test(valor))) erros.push(`url() proibido em ${a[1]}`);
      if (ENTIDADES.test(valor)) erros.push(`& solto em ${a[1]}`);
    }
    if (!auto) pilha.push(nome);
  }
  if (texto.slice(fim).trim()) erros.push('marcação inválida no fim do esquema');
  if (pilha.length) erros.push('esquema com elemento sem fechar');
  for (const tamanho of texto.matchAll(/font-size\s*=\s*["']?(\d+(?:\.\d+)?)/g)) if (Number(tamanho[1]) < 11) erros.push('fonte menor que 11 no esquema');
  return [...new Set(erros)];
}
