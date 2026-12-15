// Monta a página pública (index.html + estilo.css) com as vagas abertas.
// Sem JavaScript. Todo texto vindo do site é escapado.

import { ROTULOS } from './detalhes.mjs';
import { porUfEOrgao } from './relatorio.mjs';

const ESTADOS = { RS: 'Rio Grande do Sul', SC: 'Santa Catarina', PR: 'Paraná' };

export function escapar(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

const dataBr = (iso) => iso.split('-').reverse().join('/');

// Campos do edital: [chave, rótulo]. Os do cargo vêm de cada vaga; os gerais, do concurso.
export const DO_CARGO = [['remuneracao', 'Salário'], ['cargaHoraria', 'Carga horária'], ['vagas', 'Vagas'], ['requisito', 'Requisito (copiado do edital)'], ['taxa', 'Taxa de inscrição']];
export const DO_EDITAL = [['numero', 'Edital'], ['banca', 'Banca'], ['inscricao', 'Inscrições'], ['prova', 'Prova'], ['observacao', 'Atenção']];

const linhas = (campos, dados) =>
  campos.map(([chave, rotulo]) => `<dt>${rotulo}</dt><dd>${dados[chave] ? escapar(dados[chave]) : '<span class="vazio">Não confirmado. Ver edital.</span>'}</dd>`).join('');

const SELOS = {
  tecnologo: ['ok', 'Aceita tecnólogo', 'Cita tecnólogo'],
  conferir: ['ver', 'Edital não cita tecnólogo: confirmar', 'Conferir diploma no edital'],
};

function cartao(c, hoje) {
  const vagas = c.vagas
    .filter((v) => v.situacao !== 'fora')
    .map((v) => {
      const [classe, noEdital, naNoticia] = SELOS[v.situacao];
      const dados = c.edital ? `<dl>${linhas(DO_CARGO, v.dados)}</dl>` : '';
      return `<li><span class="vaga">${escapar(v.nome)}</span> <span class="selo ${classe}">${c.edital ? noEdital : naNoticia}</span>${dados}</li>`;
    })
    .join('');
  const daNoticia = ROTULOS.map(([chave, rotulo]) => {
    const frases = c.detalhes?.[chave];
    const texto = frases ? escapar(frases.join(' ')) : '<span class="vazio">Não informado na notícia. Ver edital.</span>';
    return `<dt>${rotulo}</dt><dd>${texto}</dd>`;
  }).join('');
  const link = c.url.startsWith('https://www.pciconcursos.com.br/') ? c.url : '#';
  const fora = `<span class="oculto"> de ${escapar(c.orgao)}</span>`;
  const origem = c.edital
    ? `<p class="selo ok">Conferido no edital em ${dataBr(c.edital.conferidoEm)}</p>`
    : '<p class="nota">Ainda não conferido no edital: dados copiados da notícia, valem para o concurso inteiro.</p>';
  const botoes = c.edital
    ? `<a class="botao" href="${escapar(c.edital.editalUrl)}" rel="noopener noreferrer">Abrir edital oficial${fora}</a>
<a class="secundario" href="${escapar(link)}" rel="noopener noreferrer">Ver notícia${fora}</a>`
    : `<a class="botao" href="${escapar(link)}" rel="noopener noreferrer">Ver notícia e edital${fora}</a>`;
  return `<article class="cartao">
<p class="topo"><span class="uf">${escapar(c.uf)}</span> Inscrição até <strong>${escapar(c.inscricaoAte || 'ver edital')}</strong>${c.avisadoEm === hoje ? ' <span class="selo novo">Novo</span>' : ''}</p>
<h3>${escapar(c.orgao)}</h3>
<p>${escapar(c.titulo)}</p>
${origem}
<ul class="vagas">${vagas}</ul>
<dl>${c.edital ? linhas(DO_EDITAL, c.edital) : daNoticia}</dl>
<div class="acoes">${botoes}</div>
</article>`;
}

function secaoApostilas(apostilas) {
  if (!apostilas.length) return '';
  const itens = apostilas
    .map((a) => {
      const numero = String(a.numero).padStart(2, '0');
      const de = `<span class="oculto"> da apostila de ${escapar(a.titulo)}</span>`;
      return `<article class="cartao">
<p class="topo">Apostila ${numero}</p>
<h3>${escapar(a.titulo)}</h3>
<p>${a.paginas} páginas e simulado com ${a.questoes} questões comentadas. Conteúdo geral, para qualquer concurso. Pede a senha das apostilas.</p>
<div class="acoes"><a class="botao" href="apostilas/baixar.html#${a.numero}">Baixar PDF${de}</a>
<a class="secundario" href="apostilas/${escapar(a.simulado)}">Fazer o simulado${de}</a></div>
</article>`;
    })
    .join('\n');
  return `<section id="apostilas" aria-labelledby="t-apostilas"><h2 id="t-apostilas">Apostilas grátis (${apostilas.length})</h2><div class="grade">${itens}</div></section>`;
}

export function gerarPagina({ abertosTI, talvez, pendentes }, hoje, apostilas = []) {
  const ordenados = [...abertosTI].sort(porUfEOrgao);
  const secoes = Object.entries(ESTADOS)
    .map(([uf, nome]) => {
      const itens = ordenados.filter((c) => c.uf === uf);
      const corpo = itens.length
        ? `<div class="grade">${itens.map((c) => cartao(c, hoje)).join('\n')}</div>`
        : '<p class="vazio">Nenhuma vaga aberta que sirva hoje.</p>';
      return `<section id="${uf}" aria-labelledby="t-${uf}"><h2 id="t-${uf}">${nome} (${itens.length})</h2>${corpo}</section>`;
    })
    .join('\n');
  const atalhos = Object.keys(ESTADOS)
    .map((uf) => `<a href="#${uf}">${uf} (${ordenados.filter((c) => c.uf === uf).length})</a>`)
    .join('');
  const outros = talvez.length
    ? `<section aria-labelledby="t-talvez"><h2 id="t-talvez">Citam TI só no texto (${talvez.length})</h2><ul class="links">${[...talvez]
        .sort(porUfEOrgao)
        .map((c) => `<li><a href="${escapar(c.url)}" rel="noopener noreferrer">${escapar(c.uf)} · ${escapar(c.orgao)}</a></li>`)
        .join('')}</ul></section>`
    : '';
  const falta = pendentes ? `<p class="aviso">Ainda faltam ${pendentes} concursos para ler; entram na próxima atualização.</p>` : '';

  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; img-src data:; base-uri 'none'; form-action 'none'">
<title>Vigilante TI: vagas para tecnólogo no Sul</title>
<link rel="icon" href="data:,">
<link rel="stylesheet" href="estilo.css">
</head>
<body>
<header>
<h1>Vigilante TI</h1>
<p>Concursos de nível superior em TI para tecnólogo no RS, SC e PR.</p>
<p>Atualizado em ${dataBr(hoje)}.</p>
<nav aria-label="Atalhos">${atalhos}${apostilas.length ? '<a href="#apostilas">Apostilas</a>' : ''}</nav>
</header>
<main>
<p class="aviso"><strong>Confira sempre o edital.</strong> Cartão marcado como conferido traz os dados do cargo de TI lidos no edital oficial; os demais trazem textos copiados de notícias do PCI Concursos. O edital pode ser retificado depois da conferência. Vaga que exige bacharelado, nível médio ou de professor fica de fora quando a notícia deixa isso claro.</p>
${falta}
${secoes}
${outros}
${secaoApostilas(apostilas)}
</main>
<footer><p>Fonte: <a href="https://www.pciconcursos.com.br/concursos/sul/" rel="noopener noreferrer">PCI Concursos</a>. Página sem vínculo com bancas ou órgãos.</p><p>A atualização é diária. Se a data no topo tiver mais de 3 dias, ela parou.</p></footer>
</body>
</html>
`;
}

export const ESTILO = `:root{color-scheme:light dark;--fundo:#f4f6f8;--cartao:#fff;--texto:#17202a;--suave:#4a5868;--borda:#d5dce4;--acento:#0b5cad;--sobre-acento:#fff;--ok:#12603a;--ok-fundo:#dcf3e6;--ver:#6b4600;--ver-fundo:#fdf0cc}
@media (prefers-color-scheme:dark){:root{--fundo:#0f141a;--cartao:#18202a;--texto:#e8edf3;--suave:#b3c0cd;--borda:#2f3b48;--acento:#7db8f5;--sobre-acento:#08121c;--ok:#a8e6c2;--ok-fundo:#143a27;--ver:#ffdc8a;--ver-fundo:#43330a}}
*{box-sizing:border-box}
body{margin:0;background:var(--fundo);color:var(--texto);font:1rem/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;overflow-wrap:anywhere}
header,main,footer{max-width:72rem;margin:0 auto;padding:1rem}
h1{margin:0;font-size:1.75rem}
h2{font-size:1.3rem;margin:2rem 0 .75rem}
h3{font-size:1.1rem;margin:.25rem 0}
a{color:var(--acento)}
a:focus-visible{outline:3px solid var(--acento);outline-offset:2px}
nav{display:flex;flex-wrap:wrap;gap:.5rem}
nav a,.botao,.links a{display:inline-flex;align-items:center;min-height:44px;min-width:44px}
nav a{justify-content:center;padding:0 1rem;border:1px solid var(--borda);border-radius:.5rem;background:var(--cartao);text-decoration:none}
nav a:hover{border-color:var(--acento)}
.grade{display:grid;gap:1rem;grid-template-columns:repeat(auto-fill,minmax(min(100%,22rem),1fr))}
.cartao{background:var(--cartao);border:1px solid var(--borda);border-radius:.75rem;padding:1rem;display:flex;flex-direction:column;min-width:0}
.topo{margin:0;color:var(--suave)}
.uf{font-weight:700;color:var(--texto)}
.vagas{padding:0;list-style:none}
.vagas li{margin-bottom:.5rem}
.vaga{font-weight:600}
.selo{display:inline-block;padding:0 .5rem;border-radius:1rem}
.ok,.novo{background:var(--ok-fundo);color:var(--ok)}
.ver{background:var(--ver-fundo);color:var(--ver)}
dl{margin:0 0 1rem}
dt{font-weight:700;margin-top:.75rem}
dd{margin:0}
.nota{color:var(--suave)}
.cartao>.selo{align-self:flex-start;margin:.5rem 0 0}
.acoes{margin-top:auto;display:flex;flex-direction:column;gap:.5rem}
.secundario{display:inline-flex;align-items:center;justify-content:center;min-height:44px}
.botao{justify-content:center;padding:0 1rem;border-radius:.5rem;background:var(--acento);color:var(--sobre-acento);font-weight:600;text-decoration:none}
.botao:hover{filter:brightness(1.1)}
.links{list-style:none;padding:0}
.aviso{border-left:4px solid var(--acento);background:var(--cartao);padding:.75rem 1rem}
.vazio{color:var(--suave)}
.oculto{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
`;
