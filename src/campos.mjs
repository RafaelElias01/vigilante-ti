// Rótulos e ordenação comuns à página e ao relatório.

// Campos do edital: [chave, rótulo]. Os do cargo vêm de cada vaga; os gerais, do concurso.
export const DO_CARGO = [['remuneracao', 'Salário'], ['cargaHoraria', 'Carga horária'], ['vagas', 'Vagas'], ['requisito', 'Requisito (copiado do edital)'], ['taxa', 'Taxa de inscrição']];
export const DO_EDITAL = [['numero', 'Edital'], ['banca', 'Banca'], ['inscricao', 'Inscrições'], ['prova', 'Prova'], ['observacao', 'Atenção']];

export function porUfEOrgao(a, b) {
  return a.uf.localeCompare(b.uf) || a.orgao.localeCompare(b.orgao, 'pt-BR');
}
