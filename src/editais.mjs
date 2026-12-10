// Dados conferidos À MÃO no edital oficial (config/editais.json), por endereço da notícia.
// Quando existem, valem no lugar do que foi copiado da notícia. Não acessa rede nem disco.

const SITUACAO = { sim: 'tecnologo', nao: 'fora', conferir: 'conferir' };
const MOTIVO = {
  sim: 'o edital aceita tecnólogo',
  nao: 'o edital não aceita tecnólogo',
  conferir: 'o edital não diz se aceita tecnólogo',
};
const ehHttps = (s) => typeof s === 'string' && /^https:\/\/\S+$/.test(s);
const texto = (s) => typeof s === 'string' && s.trim() !== '';

// Lista de problemas do arquivo; vazia = pode publicar.
export function validarEditais(editais) {
  const erros = [];
  for (const [url, e] of Object.entries(editais)) {
    const erro = (m) => erros.push(`${url}: ${m}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.conferidoEm || '')) erro('conferidoEm deve ser aaaa-mm-dd');
    if (!ehHttps(e.editalUrl)) erro('editalUrl deve começar com https://');
    if (!Array.isArray(e.cargos) || e.cargos.length === 0) {
      erro('sem cargos');
      continue;
    }
    for (const c of e.cargos) {
      if (!texto(c.nome)) erro('cargo sem nome');
      if (!Object.hasOwn(SITUACAO, c.aceitaTecnologo)) erro(`${c.nome}: aceitaTecnologo deve ser sim, nao ou conferir`);
      // Sem a frase do edital não há como conferir a decisão.
      if (!texto(c.requisito)) erro(`${c.nome}: falta o requisito copiado do edital`);
    }
  }
  return erros;
}

function conferido(concurso, edital) {
  const vagas = edital.cargos.map((c) => ({
    nome: c.nome,
    situacao: SITUACAO[c.aceitaTecnologo],
    motivo: MOTIVO[c.aceitaTecnologo],
    dados: c,
  }));
  return { ...concurso, vagas, edital };
}

// Troca os concursos conferidos; o que não tem nenhum cargo aceito sai para "fora".
export function aplicarEditais(resultado, editais) {
  const fora = [...resultado.fora];
  const aplicar = (lista, guardarFora) =>
    lista.flatMap((c) => {
      if (!Object.hasOwn(editais, c.url)) return [c];
      const novo = conferido(c, editais[c.url]);
      if (novo.vagas.some((v) => v.situacao !== 'fora')) return [novo];
      if (guardarFora) fora.push(novo);
      return [];
    });
  return { ...resultado, abertosTI: aplicar(resultado.abertosTI, true), novosTI: aplicar(resultado.novosTI, false), fora };
}
