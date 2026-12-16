// Monta a página pública (index.html + estilo.css) com as vagas abertas.
// Sem JavaScript. Todo texto vindo do site é escapado.

import { ROTULOS } from './detalhes.mjs';
import { porUfEOrgao } from './relatorio.mjs';

export const ESTADOS = { RS: 'Rio Grande do Sul', SC: 'Santa Catarina', PR: 'Paraná' };

export function escapar(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

const dataBr = (iso) => iso.split('-').reverse().join('/');

// Número em destaque (pílula); o leitor de tela ouve "3 concursos".
const conta = (n, nome) => `<span class="conta">${n}<span class="oculto"> ${n === 1 ? nome.slice(0, -1) : nome}</span></span>`;

// Ícones decorativos, desenhados no próprio HTML (a CSP não deixa carregar imagem).
const ICONE_MARCA = '<svg class="marca-icone" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3Z" fill="currentColor" opacity=".18"/><path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M6.8 12.2c1.3-2 3.1-3 5.2-3s3.9 1 5.2 3c-1.3 2-3.1 3-5.2 3s-3.9-1-5.2-3Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="12.2" r="1.7" fill="currentColor"/></svg>';
const ICONE_AVISO = '<svg class="aviso-icone" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5v5.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="16.6" r="1.3" fill="currentColor"/></svg>';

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
      const dados = c.edital ? `<dl class="dados">${linhas(DO_CARGO, v.dados)}</dl>` : '';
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
<p class="topo"><span class="uf">${escapar(c.uf)}</span> <span class="prazo">Inscrição até <strong>${escapar(c.inscricaoAte || 'ver edital')}</strong></span>${c.avisadoEm === hoje ? ' <span class="selo novo">Novo</span>' : ''}</p>
<h3>${escapar(c.orgao)}</h3>
<p>${escapar(c.titulo)}</p>
${origem}
<ul class="vagas">${vagas}</ul>
<dl class="dados">${c.edital ? linhas(DO_EDITAL, c.edital) : daNoticia}</dl>
<div class="acoes">${botoes}</div>
</article>`;
}

function cartaoApostila(a, nivel) {
  const numero = String(a.numero).padStart(2, '0');
  const de = `<span class="oculto"> da apostila de ${escapar(a.titulo)}</span>`;
  return `<article class="cartao">
<p class="topo"><span class="uf">Apostila ${numero}</span></p>
<${nivel}>${escapar(a.titulo)}</${nivel}>
<ul class="fatos"><li>${a.paginas} páginas</li><li>Simulado com ${a.questoes} questões comentadas</li></ul>
<p class="nota">Pede a senha das apostilas.</p>
<div class="acoes"><a class="botao" href="apostilas/baixar.html#${a.numero}">Baixar PDF${de}</a>
<a class="secundario" href="apostilas/${escapar(a.simulado)}">Fazer o simulado${de}</a></div>
</article>`;
}

const grade = (apostilas, nivel) => `<div class="grade">${apostilas.map((a) => cartaoApostila(a, nivel)).join('\n')}</div>`;

// Um bloco por concurso (config/concursos.json); a mesma apostila pode entrar em vários.
// O que não está em concurso nenhum fica em "Outras matérias".
function blocosPorConcurso(apostilas, concursos) {
  const bloco = (id, nome, nota, lista) =>
    `<section aria-labelledby="c-${id}"><h3 class="concurso" id="c-${id}">${escapar(nome)} ${conta(lista.length, 'apostilas')}</h3>
<p class="nota">${escapar(nota)}</p>${grade(lista, 'h4')}</section>`;
  const usadas = new Set(concursos.flatMap((c) => c.apostilas));
  const outras = apostilas.filter((a) => !usadas.has(a.numero));
  return [
    ...concursos.map((c) => bloco(escapar(c.id), c.nome, c.nota, apostilas.filter((a) => c.apostilas.includes(a.numero)))),
    ...(outras.length ? [bloco('outras', 'Outras matérias', 'Não fazem parte do edital acima.', outras)] : []),
  ].join('\n');
}

function secaoApostilas(apostilas, concursos) {
  if (!apostilas.length) return '';
  const titulo = concursos.length ? 'Apostilas grátis por concurso' : 'Apostilas grátis';
  const corpo = concursos.length ? blocosPorConcurso(apostilas, concursos) : grade(apostilas, 'h3');
  return `<section id="apostilas" aria-labelledby="t-apostilas"><h2 id="t-apostilas">${titulo} ${conta(apostilas.length, 'apostilas')}</h2>${corpo}</section>`;
}

export function gerarPagina({ abertosTI, talvez, pendentes }, hoje, apostilas = [], concursos = []) {
  const ordenados = [...abertosTI].sort(porUfEOrgao);
  const secoes = Object.entries(ESTADOS)
    .map(([uf, nome]) => {
      const itens = ordenados.filter((c) => c.uf === uf);
      const corpo = itens.length
        ? `<div class="grade">${itens.map((c) => cartao(c, hoje)).join('\n')}</div>`
        : '<p class="vazio caixa-vazia">Nenhuma vaga aberta que sirva hoje.</p>';
      return `<section id="${uf}" aria-labelledby="t-${uf}"><h2 id="t-${uf}">${nome} ${conta(itens.length, 'concursos')}</h2>${corpo}</section>`;
    })
    .join('\n');
  const atalhos = Object.keys(ESTADOS)
    .map((uf) => `<a href="#${uf}">${uf} ${conta(ordenados.filter((c) => c.uf === uf).length, 'concursos')}</a>`)
    .join('');
  const outros = talvez.length
    ? `<section aria-labelledby="t-talvez"><h2 id="t-talvez">Citam TI só no texto ${conta(talvez.length, 'concursos')}</h2><ul class="links">${[...talvez]
        .sort(porUfEOrgao)
        .map((c) => `<li><a href="${escapar(c.url)}" rel="noopener noreferrer">${escapar(c.uf)} · ${escapar(c.orgao)}</a></li>`)
        .join('')}</ul></section>`
    : '';
  const falta = pendentes ? `<p class="aviso discreto">Ainda faltam ${pendentes} concursos para ler; entram na próxima atualização.</p>` : '';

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
<header class="cabecalho">
<div class="faixa">
<div class="marca">${ICONE_MARCA}<div><h1>Vigilante TI</h1>
<p class="lema">Concursos de nível superior em TI para tecnólogo no RS, SC e PR.</p></div></div>
<p class="atualizado">Atualizado em <time datetime="${escapar(hoje)}">${dataBr(hoje)}</time></p>
<nav aria-label="Atalhos">${atalhos}${apostilas.length ? `<a href="#apostilas">Apostilas ${conta(apostilas.length, 'apostilas')}</a>` : ''}</nav>
</div>
</header>
<main>
<div class="aviso">${ICONE_AVISO}<p><strong>Confira sempre o edital.</strong> Cartão marcado como conferido traz os dados do cargo de TI lidos no edital oficial; os demais trazem textos copiados de notícias do PCI Concursos. O edital pode ser retificado depois da conferência. Vaga que exige bacharelado, nível médio ou de professor fica de fora quando a notícia deixa isso claro.</p></div>
${falta}
${secoes}
${outros}
${secaoApostilas(apostilas, concursos)}
</main>
<footer><div class="faixa"><p>Fonte: <a href="https://www.pciconcursos.com.br/concursos/sul/" rel="noopener noreferrer">PCI Concursos</a>. Página sem vínculo com bancas ou órgãos.</p><p>A atualização é diária. Se a data no topo tiver mais de 3 dias, ela parou.</p></div></footer>
</body>
</html>
`;
}

export const ESTILO = `/* Vigilante TI: visual 2026-12 (cores conferidas para contraste AA nos dois temas) */
:root{color-scheme:light dark;
--fundo:#f3f6fb;--cartao:#fff;--texto:#0f172a;--suave:#475569;--borda:#e2e8f0;--borda-forte:#cbd5e1;
--acento:#1d4ed8;--acento-fundo:#e8efff;--sobre-acento:#fff;
--ok:#166534;--ok-fundo:#dcfce7;--ver:#854d0e;--ver-fundo:#fef3c7;--novo:#5b21b6;--novo-fundo:#ede9fe;
--topo:#0b1630;--topo-texto:#f8fafc;--topo-suave:#cbd5e1;--topo-chip:#16254a;--topo-borda:#2a3d6b;--foco-topo:#93c5fd;
--sombra:0 1px 2px rgba(15,23,42,.06),0 6px 20px rgba(15,23,42,.06);--sombra-alta:0 2px 4px rgba(15,23,42,.08),0 14px 32px rgba(15,23,42,.12)}
@media (prefers-color-scheme:dark){:root{
--fundo:#070d1a;--cartao:#0f1729;--texto:#e2e8f0;--suave:#a3b1c6;--borda:#1e2a44;--borda-forte:#2e3d5e;
--acento:#8ab4ff;--acento-fundo:#16274a;--sobre-acento:#071022;
--ok:#86efac;--ok-fundo:#0d2e1c;--ver:#fcd34d;--ver-fundo:#3a2a06;--novo:#ddd6fe;--novo-fundo:#2e1a5c;
--topo:#0c1a3a;--topo-texto:#f8fafc;--topo-suave:#c3cee0;--topo-chip:#13254f;--topo-borda:#2b4277;--foco-topo:#bfdbfe;
--sombra:0 1px 2px rgba(0,0,0,.4);--sombra-alta:0 2px 4px rgba(0,0,0,.45),0 14px 32px rgba(0,0,0,.35)}}
*{box-sizing:border-box}
html{scroll-behavior:smooth}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
body{margin:0;background:var(--fundo);color:var(--texto);font:1rem/1.6 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;overflow-wrap:anywhere;-webkit-font-smoothing:antialiased}
main,.faixa{max-width:72rem;margin:0 auto;padding:1rem}
main{padding-top:1.5rem;padding-bottom:2.5rem}
a{color:var(--acento);text-underline-offset:.15em}
:focus-visible{outline:3px solid var(--acento);outline-offset:2px;border-radius:.4rem}
h1,h2,h3{line-height:1.25;letter-spacing:-.015em}
h1{margin:0;font-size:clamp(1.75rem,1.2rem + 2.4vw,2.5rem);font-weight:800}
h2{display:flex;align-items:center;flex-wrap:wrap;gap:.6rem;font-size:1.4rem;margin:2.5rem 0 1rem}
h3,h4{font-size:1.15rem;margin:.4rem 0 .25rem;line-height:1.25}
h3.concurso{display:flex;align-items:center;flex-wrap:wrap;gap:.6rem;font-size:1.25rem;margin:2rem 0 .25rem}
section{scroll-margin-top:1rem}
.conta{display:inline-flex;align-items:center;justify-content:center;min-width:1.9em;padding:0 .55em;border-radius:999px;background:var(--acento-fundo);color:var(--acento);font-size:1rem;font-weight:700;line-height:1.6;letter-spacing:0}
/* Cabeçalho */
.cabecalho{background:var(--topo);color:var(--topo-texto);border-bottom:1px solid var(--topo-borda);position:relative}
.cabecalho::after{content:"";position:absolute;left:0;right:0;bottom:-1px;height:3px;background:linear-gradient(90deg,#3b82f6,#22d3ee 50%,#a78bfa)}
.cabecalho .faixa{padding-top:1.75rem;padding-bottom:1.75rem;display:grid;gap:1rem}
.cabecalho :focus-visible{outline-color:var(--foco-topo)}
.marca{display:flex;align-items:center;gap:.9rem}
.marca-icone{width:3rem;height:3rem;flex:none;color:#7cc4ff}
.lema{margin:.2rem 0 0;color:var(--topo-suave);font-size:1.05rem}
.atualizado{margin:0;justify-self:start;display:inline-flex;align-items:center;gap:.5rem;padding:.2rem .8rem;border:1px solid var(--topo-borda);border-radius:999px;background:var(--topo-chip);color:var(--topo-texto)}
.atualizado::before{content:"";width:.55rem;height:.55rem;border-radius:50%;background:#4ade80;box-shadow:0 0 0 3px rgba(74,222,128,.25)}
nav{display:flex;flex-wrap:wrap;gap:.5rem}
nav a,.botao,.secundario,.links a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px}
nav a{gap:.5rem;padding:0 .9rem;border:1px solid var(--topo-borda);border-radius:999px;background:var(--topo-chip);color:var(--topo-texto);font-weight:600;text-decoration:none;transition:background .15s,border-color .15s}
nav a:hover{background:#1d3266;border-color:#4b6aa8}
nav .conta{background:#26407a;color:#fff}
/* Avisos */
.aviso{display:flex;gap:.8rem;align-items:flex-start;margin:0 0 1rem;padding:1rem 1.1rem;border:1px solid var(--borda);border-left:4px solid var(--acento);border-radius:.9rem;background:var(--cartao);box-shadow:var(--sombra)}
.aviso p{margin:0}
.aviso-icone{width:1.5rem;height:1.5rem;flex:none;margin-top:.1rem;color:var(--acento)}
.aviso.discreto{display:block;border-left-color:var(--ver);color:var(--texto)}
/* Cartões */
.grade{display:grid;gap:1rem;grid-template-columns:repeat(auto-fill,minmax(min(100%,22rem),1fr))}
.cartao{background:var(--cartao);border:1px solid var(--borda);border-radius:1rem;padding:1.15rem;display:flex;flex-direction:column;min-width:0;box-shadow:var(--sombra);transition:box-shadow .2s,transform .2s,border-color .2s}
.cartao:hover{box-shadow:var(--sombra-alta);border-color:var(--borda-forte);transform:translateY(-2px)}
.cartao>p{margin:.35rem 0}
.topo{display:flex;flex-wrap:wrap;align-items:center;gap:.5rem;margin:0;color:var(--suave)}
.cartao>.topo{margin:0 0 .25rem}
.uf{display:inline-flex;align-items:center;padding:0 .65rem;border-radius:.5rem;background:var(--acento-fundo);color:var(--acento);font-weight:800;letter-spacing:.02em}
.prazo strong{color:var(--texto)}
.vagas{padding:0;margin:.75rem 0;list-style:none;display:grid;gap:.6rem}
.vagas li{padding:.7rem .8rem;border:1px solid var(--borda);border-radius:.75rem;background:var(--fundo)}
.vaga{font-weight:650}
.selo{display:inline-block;padding:0 .6rem;border-radius:999px;font-weight:600}
.ok{background:var(--ok-fundo);color:var(--ok)}
.novo{background:var(--novo-fundo);color:var(--novo)}
.ver{background:var(--ver-fundo);color:var(--ver)}
.cartao>.selo{align-self:flex-start;margin:.5rem 0 0}
dl{margin:0 0 1rem}
dt{font-weight:650;color:var(--suave);margin-top:.7rem}
dd{margin:.1rem 0 0}
.dados{border-top:1px solid var(--borda);padding-top:.15rem}
.vagas .dados{margin:.5rem 0 0}
.nota{color:var(--suave)}
.fatos{display:flex;flex-wrap:wrap;gap:.5rem;padding:0;margin:.6rem 0;list-style:none}
.fatos li{padding:.15rem .7rem;border:1px solid var(--borda);border-radius:999px;background:var(--fundo)}
.acoes{margin-top:auto;padding-top:.5rem;display:flex;flex-wrap:wrap;gap:.6rem}
.acoes>a{flex:1 1 12rem}
.botao,.secundario{padding:.5rem 1.1rem;border-radius:.75rem;font-weight:650;text-decoration:none;text-align:center;transition:filter .15s,background .15s,border-color .15s}
.botao{background:var(--acento);color:var(--sobre-acento);border:1px solid var(--acento)}
.botao:hover{filter:brightness(1.12)}
.secundario{border:1px solid var(--borda-forte);color:var(--acento);background:transparent}
.secundario:hover{background:var(--acento-fundo);border-color:var(--acento)}
/* Lista de "citam TI" */
.links{list-style:none;padding:0;margin:0;display:flex;flex-wrap:wrap;gap:.5rem}
.links a{padding:.4rem 1rem;border:1px solid var(--borda);border-radius:999px;background:var(--cartao);text-decoration:none;box-shadow:var(--sombra)}
.links a:hover{border-color:var(--acento)}
.vazio{color:var(--suave)}
.caixa-vazia{margin:0;padding:1.25rem;border:2px dashed var(--borda-forte);border-radius:1rem;text-align:center}
/* Rodapé */
footer{border-top:1px solid var(--borda);background:var(--cartao);color:var(--suave)}
footer p{margin:.35rem 0}
.oculto{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (min-width:768px){.cabecalho .faixa{grid-template-columns:1fr auto;align-items:center;padding-top:2.25rem;padding-bottom:2.25rem}.atualizado{justify-self:end}nav{grid-column:1/-1}}
`;
