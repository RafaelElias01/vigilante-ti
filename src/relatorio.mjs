// Monta o relatório em Markdown (saida/relatorio.md) a partir do resultado de rodar().

import { ROTULOS } from './detalhes.mjs';
import { DIAS_DE_CONFERENCIA, diasDesdeConferencia } from './editais.mjs';
import { DO_CARGO, DO_EDITAL, porUfEOrgao } from './campos.mjs';

function linha(c) {
  const ate = c.inscricaoAte ? `inscrição até ${c.inscricaoAte}` : 'inscrição: ver edital';
  const partes = [`- **${c.uf} · ${c.orgao}**: ${ate}`, `  - ${c.titulo}`, `  - ${c.url}`];
  for (const v of c.vagas.filter((x) => x.situacao !== 'fora')) {
    partes.push(`  - Vaga: ${v.nome} (${v.motivo})`);
    for (const [chave, rotulo] of c.edital ? DO_CARGO : []) if (v.dados[chave]) partes.push(`    - ${rotulo}: ${v.dados[chave]}`);
  }
  if (c.edital) {
    partes.push(`  - Edital oficial (conferido em ${c.edital.conferidoEm}): ${c.edital.editalUrl}`);
    for (const [chave, rotulo] of DO_EDITAL) if (c.edital[chave]) partes.push(`  - ${rotulo}: ${c.edital[chave]}`);
    return partes.join('\n');
  }
  for (const [chave, rotulo] of ROTULOS) {
    if (c.detalhes?.[chave]) partes.push(`  - ${rotulo}: ${c.detalhes[chave].join(' ')}`);
  }
  return partes.join('\n');
}

export function gerarRelatorio({ novosTI, abertosTI, talvez, fora, pendentes, falhas, totalLista }, quando) {
  const partes = ['# Vigilante TI: vagas para tecnólogo em TI no RS, SC e PR', '', `Rodada: ${quando}`, ''];

  partes.push(`## Novos desde a última rodada (${novosTI.length})`, '');
  partes.push(novosTI.length ? [...novosTI].sort(porUfEOrgao).map(linha).join('\n') : 'Nenhuma vaga nova.', '');

  partes.push(`## Todos com inscrição aberta (${abertosTI.length})`, '');
  partes.push(abertosTI.length ? [...abertosTI].sort(porUfEOrgao).map(linha).join('\n') : 'Nenhum.', '');

  const hoje = quando.slice(0, 10);
  const velhos = abertosTI.filter((c) => c.edital && diasDesdeConferencia(c.edital, hoje) > DIAS_DE_CONFERENCIA);
  const alertados = abertosTI.filter((c) => c.alerta);
  if (velhos.length || alertados.length) {
    partes.push('## Reconferir no edital', '');
    for (const c of velhos) partes.push(`- ${c.uf} · ${c.orgao}: conferido há ${diasDesdeConferencia(c.edital, hoje)} dias`);
    for (const c of alertados) partes.push(`- ${c.uf} · ${c.orgao}: outra notícia — ${c.alerta.titulo} (${c.alerta.url})`);
    partes.push('');
  }

  const suspensos = fora.filter((c) => c.edital?.suspenso);
  if (suspensos.length) {
    partes.push('## Suspensos', '');
    for (const c of suspensos) partes.push(`- ${c.uf} · ${c.orgao}: ${c.edital.suspenso.motivo} (${c.edital.suspenso.fonte})`);
    partes.push('');
  }

  partes.push('## Situação da rodada', '');
  partes.push(`- Concursos lidos na lista: ${totalLista}`);
  partes.push(`- Com TI mas fora da regra (professor, nível médio, bacharelado): ${fora.length}`);
  partes.push(`- Citam TI só no texto, sem lista de cargos: ${talvez.length}`);
  for (const c of talvez) partes.push(`  - ${c.uf} · ${c.orgao}: ${c.url}`);
  partes.push(`- Ainda sem abrir (ficam para a próxima rodada): ${pendentes}`);
  partes.push(`- Notícias que falharam: ${falhas.length}`);
  for (const f of falhas) partes.push(`  - ${f.url}: ${f.erro}`);
  partes.push('', '> Confira sempre o edital oficial antes de se inscrever: o vigia lê um site agregador e pode errar.', '');
  return partes.join('\n');
}
