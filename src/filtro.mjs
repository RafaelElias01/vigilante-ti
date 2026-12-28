// Decide se um texto fala de cargo de TI (Tecnologia da Informação).
// As palavras ficam em config/vigia.json ("palavrasTI"), já sem acento e em minúsculas.
// A comparação é por palavra inteira: "programador" acha "Programador",
// mas "redes" não acha "Rede de ensino".

import { normalizar } from './texto.mjs';

// "Analista de Suporte Administrativo" e "de Infraestrutura - Engenharia Civil" não são TI.
const RUIDO = /analistas? de (suporte|infraestrutura)\s*[-–(:]?\s*(administrativ|juridic|educacional|pedagogic|operacional|escolar|de negocio|engenharia(?!\s+(d[aeo]\s+)?(computacao|software|redes|telecom|sistemas|dados|informacao|ti\b))|civil|urban)\w*/g;

function escapar(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

export function criarFiltro({ palavrasTI = [], palavrasExcluir = [] }) {
  const montar = (lista) =>
    lista.map((p) => {
      // Cada palavra do termo aceita plural: "analistas de sistemas", "programadores".
      const termo = normalizar(p).split(' ').map((w) => `${escapar(w)}(?:es|s)?`).join(' ');
      return { p, re: new RegExp(`(^|[^a-z0-9])${termo}($|[^a-z0-9])`) };
    });
  const incluir = montar(palavrasTI);
  const excluir = montar(palavrasExcluir);

  // Devolve as palavras de TI encontradas (vazio = não é TI).
  function palavrasEncontradas(texto) {
    const t = normalizar(texto).replace(RUIDO, ' ');
    if (excluir.some(({ re }) => re.test(t))) return [];
    const achadas = incluir.filter(({ re }) => re.test(t)).map(({ p }) => p);
    // "TI" sozinho só vale em maiúsculas no texto original ("Analista de TI"),
    // para não confundir com o pronome "ti".
    if (/(^|[^A-Za-zÀ-ÿ])TI($|[^A-Za-zÀ-ÿ])/.test(texto)) achadas.push('TI');
    return achadas;
  }

  return {
    ehTI: (texto) => palavrasEncontradas(texto).length > 0,
    palavrasEncontradas,
    cargosDeTI: (cargos) => cargos.filter((c) => palavrasEncontradas(c).length > 0),
  };
}
