// Texto do aviso de vaga nova. O publicar.yml abre uma issue com ele e o GitHub manda o e-mail.
// Não acessa rede nem disco.

import { paginasDosConcursos, SELOS } from './pagina.mjs';
import { porUfEOrgao } from './campos.mjs';

const SITE = 'https://rafaelelias01.github.io/vigilante-ti/';

// O texto vem de site de terceiros: sem marcação, sem marcar pessoas (@), sem ligar issues (#)
// e sem virar link. O U+200B é um espaço invisível que quebra cada um deles.
const limpo = (s) =>
  String(s ?? '')
    .replace(/\s+/g, ' ')
    .replace(/[<>\[\]`*_|&\\]/g, '')
    .replace(/([@#]|:(?=\/\/)|www(?=\.))/gi, '$1\u200b')
    .trim();

// Acima disso o resto fica só no site: a issue tem limite de tamanho.
const MAXIMO = 30;

// null = nada novo, nenhuma issue.
export function gerarAviso(novosTI, abertosTI) {
  if (!novosTI.length) return null;
  // Os mesmos nomes de arquivo que o site usa.
  const paginas = new Map([...paginasDosConcursos([...abertosTI].sort(porUfEOrgao))].map(([c, nome]) => [c.url, nome]));
  const blocos = [...novosTI].sort(porUfEOrgao).slice(0, MAXIMO).map((c) => {
    const vagas = c.vagas
      .filter((v) => v.situacao !== 'fora')
      .map((v) => `- ${limpo(v.nome)}: ${SELOS[v.situacao][c.edital ? 1 : 2]}`);
    const links = [];
    if (paginas.has(c.url)) links.push(`[Ver no Vigilante TI](${SITE}${paginas.get(c.url)})`);
    if (/^https:\/\/www\.pciconcursos\.com\.br\/[\w\-./]+$/.test(c.url)) links.push(`[Ver a notícia](${c.url})`);
    const atencao = [c.edital?.aviso?.texto, c.alerta && `Há outra notícia deste órgão: ${c.alerta.titulo}`].filter(Boolean).map((a) => `Atenção: ${limpo(a)}`);
    return [`### ${limpo(c.uf)} · ${limpo(c.orgao)}`, `Inscrição até ${limpo(c.inscricaoAte) || 'ver edital'}`, '', ...vagas, ...atencao, '', links.join(' · ')].join('\n');
  });
  if (novosTI.length > MAXIMO) blocos.push(`E mais ${novosTI.length - MAXIMO} no [Vigilante TI](${SITE}).`);
  const titulo = novosTI.length === 1 ? `Vaga nova em TI: ${limpo(novosTI[0].orgao)}` : `${novosTI.length} concursos novos com vaga de TI`;
  return { titulo: titulo.slice(0, 200), corpo: `${blocos.join('\n\n')}\n\nConfira o edital oficial antes de se inscrever.\n` };
}
