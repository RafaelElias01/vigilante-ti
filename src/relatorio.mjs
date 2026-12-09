// Monta o relatório em Markdown (saida/relatorio.md) a partir do resultado de rodar().

function linha(c) {
  const ate = c.inscricaoAte ? `inscrição até ${c.inscricaoAte}` : 'inscrição: ver edital';
  const cargos = c.cargosTI.length ? `\n  - Cargos de TI: ${c.cargosTI.join('; ')}` : '';
  return `- **${c.uf} · ${c.orgao}**: ${ate}\n  - ${c.titulo}\n  - ${c.url}${cargos}`;
}

function porUfEOrgao(a, b) {
  return a.uf.localeCompare(b.uf) || a.orgao.localeCompare(b.orgao, 'pt-BR');
}

export function gerarRelatorio({ novosTI, abertosTI, pendentes, falhas, totalLista }, quando) {
  const partes = [`# Vigilante TI: concursos de TI em RS, SC e PR`, '', `Rodada: ${quando}`, ''];

  partes.push(`## Novos desde a última rodada (${novosTI.length})`, '');
  partes.push(novosTI.length ? [...novosTI].sort(porUfEOrgao).map(linha).join('\n') : 'Nenhum concurso de TI novo.', '');

  partes.push(`## Todos com inscrição aberta (${abertosTI.length})`, '');
  partes.push(abertosTI.length ? [...abertosTI].sort(porUfEOrgao).map(linha).join('\n') : 'Nenhum.', '');

  partes.push('## Situação da rodada', '');
  partes.push(`- Concursos lidos na lista: ${totalLista}`);
  partes.push(`- Ainda sem abrir (ficam para a próxima rodada): ${pendentes}`);
  partes.push(`- Notícias que falharam: ${falhas.length}`);
  for (const f of falhas) partes.push(`  - ${f.url}: ${f.erro}`);
  partes.push('', '> Confira sempre o edital oficial antes de se inscrever: o vigia lê um site agregador e pode errar.', '');
  return partes.join('\n');
}
