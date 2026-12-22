const certaMaisLonga = (x) => x.alternativas.every((a, i) => i === x.correta || a.length < x.alternativas[x.correta].length);

// O gabarito não pode entregar a resposta pela posição nem pelo tamanho.
// Devolve a lista de problemas; vazia = passou. Usado pelos testes das apostilas.
export function problemasDeEquilibrio(q) {
  const erros = [];
  for (let passo = 1; passo <= 10; passo++) {
    const iguais = q.slice(passo).filter((x, i) => x.correta === q[i].correta).length;
    if (iguais / (q.length - passo) >= 0.5) erros.push(`gabarito se repete a cada ${passo} questões`);
  }
  const giro = q.slice(1).map((x, i) => (x.correta - q[i].correta + 5) % 5);
  if (Math.max(...[0, 1, 2, 3, 4].map((d) => giro.filter((g) => g === d).length)) / giro.length >= 0.4) erros.push('gabarito em sequência');
  const longas = q.filter(certaMaisLonga);
  if (longas.length / q.length >= 0.45) erros.push(`a certa é a mais longa em ${longas.length} de ${q.length}`);
  return erros;
}

// A soma da apostila esconde capítulo viciado: aqui a certa é a mais longa em no máximo 1/3 de cada capítulo.
// Separada da conta acima porque só vale para banco com `capitulo` (o banco por concurso agrupa por item do edital).
export function problemasDeTamanhoPorCapitulo(q) {
  const capitulos = Map.groupBy(q, (x) => x.capitulo);
  return [...capitulos].flatMap(([capitulo, doCapitulo]) => {
    const longas = doCapitulo.filter(certaMaisLonga);
    return longas.length * 3 > doCapitulo.length
      ? [`${capitulo}: a certa é a mais longa em ${longas.length} de ${doCapitulo.length} (${longas.map((x) => x.id).join(', ')})`]
      : [];
  });
}
