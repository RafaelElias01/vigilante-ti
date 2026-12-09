// Tira da notícia as frases sobre salário, carga horária, inscrição, taxa, prova,
// validade e diploma. São frases copiadas, sem interpretar: valem para o concurso
// todo, e o edital diz qual se aplica a cada cargo.

const CAMPOS = [
  ['salario', 'Salário', /(remunera|sal[aá]ri|vencimento|subs[ií]dio|bolsa)[\s\S]*R\$|R\$[\s\S]*(remunera|sal[aá]ri|vencimento)/i],
  ['cargaHoraria', 'Carga horária', /carga hor[aá]ria|jornada|horas? (semanais|por semana)|\d+\s?h(oras)? semanais/i],
  // Só frase de diploma que fala de TI ou de tecnólogo (não a de professor ou isenção).
  ['requisitos', 'Diploma / requisitos', /^(?![\s\S]*(isen[cç]|professor))(?=[\s\S]*(tecn[oó]log[oa]s?\b|bacharel|gradua[cç][aã]o|diploma|requisito))(?=[\s\S]*(tecn[oó]log[oa]s?\b|inform[aá]tica|sistemas|tecnologia da informa|computa[cç][aã]o))/i],
  ['inscricao', 'Inscrições', /inscri[cç][õo]es?[\s\S]*(\d{1,2}[º°]? de [a-zç]+|\d{2}\/\d{2}|site|endere[cç]o)/i],
  ['taxa', 'Taxa', /taxa/i],
  ['prova', 'Prova', /\bprovas?\b[\s\S]*(\d{1,2}[º°]? de [a-zç]+|\d{2}\/\d{2}\/\d{4})/i],
  ['validade', 'Validade', /validade/i],
];
export const ROTULOS = CAMPOS.map(([chave, rotulo]) => [chave, rotulo]);

export function dividirFrases(texto) {
  return texto
    .split(/ · |(?<=[.!?])\s+(?=[A-ZÀ-Ú])/)
    .map((f) => f.trim())
    .filter(Boolean);
}

export function extrairDetalhes(texto) {
  const frases = dividirFrases(texto);
  const detalhes = {};
  for (const [chave, , re] of CAMPOS) {
    const achadas = frases.filter((f) => f.length <= 600 && re.test(f)).slice(0, 3);
    if (achadas.length) detalhes[chave] = achadas;
  }
  return detalhes;
}
