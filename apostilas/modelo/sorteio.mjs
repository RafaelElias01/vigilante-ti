// Regras do banco de questões e do sorteio do simulado. Sem acesso a disco:
// o gerador embute este arquivo dentro do simulado.html.

// Comentário ou enunciado que cita posição quebra quando as alternativas são embaralhadas.
// Sem a opção "i" onde a letra importa: "item a item" e "a letra e" são frases normais.
// (?<![\p{L}]) no lugar de \b, que não funciona antes de "ú".
const POSICOES = [
  /(?<![\p{L}])([Aa]lternativas?|[Ll]etras?|[Oo]p(ç|c)(ã|a)o|[Oo]p(ç|c)(õ|o)es|[Ii]tem|[Ii]tens) +(\([a-eA-E]\)|[a-e]\)|[A-E](?![\p{L}'"-]))/u,
  /(correta|certa|errada|incorreta) é (a )?(letra )?[A-E](?= *([.;,)]|$))/u,
  /(?<![\p{L}])(primeira|segunda|terceira|quarta|quinta|(ú|u)ltima) (alternativa|op(ç|c)(ã|a)o)/iu,
  /(alternativas?|op(ç|c)(ã|a)o|op(ç|c)(õ|o)es) +(anterior(es)?|acima)(?![\p{L}])/iu,
  /(todas|nenhuma) (as|das) anteriores|(duas|tr(ê|e)s) anteriores/iu,
  // "a última" sozinha, sem substantivo: começa a oração e vem antes de um verbo ("a última troca as duas").
  /(^|[;:.] +| e )a (ú|u)ltima +((só|também|já|não|ainda) +)?(troca +(o|a|os|as) |(inverte|mistura|retira|coloca|põe|erra|confunde|ignora|esquece|supõe|soma|conta|usa|junta|trata|diz|acha|toma|é|está|faz|dá)(?![\p{L}]))/iu,
];
export const citaPosicao = (texto) => POSICOES.some((regra) => regra.test(texto));

export function validarBanco(questoes) {
  const erros = [];
  const ids = new Set();
  for (const q of questoes) {
    const erro = (m) => erros.push(`${q.id}: ${m}`);
    if (!q.id || ids.has(q.id)) erro('id vazio ou repetido');
    ids.add(q.id);
    for (const campo of ['capitulo', 'enunciado', 'comentario']) {
      if (typeof q[campo] !== 'string' || !q[campo].trim()) erro(`sem ${campo}`);
    }
    if (!Array.isArray(q.alternativas) || q.alternativas.length !== 5 || new Set(q.alternativas).size !== 5) {
      erro('precisa de 5 alternativas diferentes');
      continue;
    }
    if (!Number.isInteger(q.correta) || q.correta < 0 || q.correta > 4) erro('correta deve ser de 0 a 4');
    if ([q.enunciado, q.comentario, ...q.alternativas].some(citaPosicao)) erro('cita a posição de uma alternativa');
  }
  return erros;
}

export function embaralhar(lista, sorte = Math.random) {
  const copia = [...lista];
  for (let i = copia.length - 1; i > 0; i--) {
    const j = Math.floor(sorte() * (i + 1));
    [copia[i], copia[j]] = [copia[j], copia[i]];
  }
  return copia;
}

// Divide o total entre os capítulos por igual; quem sobra é sorteado. Se um
// capítulo tiver poucas questões, a falta é coberta pelos outros.
export function sortear(questoes, total, sorte = Math.random) {
  const grupos = new Map();
  for (const q of embaralhar(questoes, sorte)) {
    if (!grupos.has(q.capitulo)) grupos.set(q.capitulo, []);
    grupos.get(q.capitulo).push(q);
  }
  const escolhidas = [];
  const ordem = embaralhar([...grupos.keys()], sorte);
  const meta = Math.min(total, questoes.length);
  while (escolhidas.length < meta) {
    for (const capitulo of ordem) {
      if (escolhidas.length >= meta) break;
      const proxima = grupos.get(capitulo).pop();
      if (proxima) escolhidas.push(proxima);
    }
  }
  return escolhidas
    .sort((a, b) => a.capitulo.localeCompare(b.capitulo))
    .map((q) => {
      const alternativas = embaralhar(q.alternativas.map((texto, i) => ({ texto, certa: i === q.correta })), sorte);
      return { ...q, alternativas: alternativas.map((a) => a.texto), correta: alternativas.findIndex((a) => a.certa) };
    });
}
