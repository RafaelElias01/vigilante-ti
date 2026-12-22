// Monta a página pública (index.html + estilo.css) com as vagas abertas.
// Sem JavaScript. Todo texto vindo do site é escapado.

import { ROTULOS } from './detalhes.mjs';
import { DO_CARGO, DO_EDITAL, porUfEOrgao } from './campos.mjs';

export const ESTADOS = { RS: 'Rio Grande do Sul', SC: 'Santa Catarina', PR: 'Paraná' };

export function escapar(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
}

const dataBr = (iso) => iso.split('-').reverse().join('/');

// Quantidade ao lado do nome; o leitor de tela ouve "3 concursos".
const conta = (n, nome) => `<span class="conta${n ? '' : ' zero'}">${n}<span class="oculto"> ${n === 1 ? nome.slice(0, -1) : nome}</span></span>`;

// Ícones decorativos, desenhados no próprio HTML (a CSP não deixa carregar imagem).
const ICONE_MARCA = '<svg class="marca-icone" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3Z" fill="currentColor" opacity=".18"/><path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5l-8-3Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M6.8 12.2c1.3-2 3.1-3 5.2-3s3.9 1 5.2 3c-1.3 2-3.1 3-5.2 3s-3.9-1-5.2-3Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><circle cx="12" cy="12.2" r="1.7" fill="currentColor"/></svg>';
// Enfeite do topo: folha de respostas com uma bolinha marcada por linha.
const MARCADAS = [2, 0, 3, 1];
const GABARITO = `<svg class="gabarito" viewBox="0 0 150 120" aria-hidden="true" focusable="false">${MARCADAS.map((certa, l) =>
  [0, 1, 2, 3, 4].map((c) => `<circle cx="${15 + c * 30}" cy="${15 + l * 30}" r="10" ${c === certa ? 'fill="#ffe35a"' : 'fill="none" stroke="currentColor" stroke-width="2.5"'}/>`).join('')).join('')}</svg>`;
const ICONE_AVISO = '<svg class="aviso-icone" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5v5.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/><circle cx="12" cy="16.6" r="1.3" fill="currentColor"/></svg>';

const linhas = (campos, dados) =>
  campos.map(([chave, rotulo]) => `<dt>${rotulo}</dt><dd>${dados[chave] ? escapar(dados[chave]) : '<span class="vazio">Não confirmado. Ver edital.</span>'}</dd>`).join('');

export const SELOS = {
  tecnologo: ['ok', 'Aceita tecnólogo', 'Cita tecnólogo'],
  conferir: ['ver', 'Edital não cita tecnólogo: confirmar', 'Conferir diploma no edital'],
};

const topo = (c, hoje) => `<p class="topo"><span class="uf">${escapar(c.uf)}</span> <span class="prazo">Inscrição até <strong>${escapar(c.inscricaoAte || 'ver edital')}</strong></span>${c.avisadoEm === hoje ? ' <span class="selo novo">Novo</span>' : ''}</p>`;

function vagaComSelo(c, v) {
  const [classe, noEdital, naNoticia] = SELOS[v.situacao];
  return `<span class="vaga">${escapar(v.nome)}</span> <span class="selo ${classe}">${c.edital ? noEdital : naNoticia}</span>`;
}

function cartao(c, hoje) {
  const vagas = c.vagas
    .filter((v) => v.situacao !== 'fora')
    .map((v) => {
      const dados = c.edital ? `<dl class="dados">${linhas(DO_CARGO, v.dados)}</dl>` : '';
      return `<li>${vagaComSelo(c, v)}${dados}</li>`;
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
  return `<article class="cartao ficha">
<div class="ficha-topo">${topo(c, hoje)}
<h2>${escapar(c.orgao)}</h2>
<p>${escapar(c.titulo)}</p>
${origem}
<div class="acoes">${botoes}</div></div>
<ul class="vagas">${vagas}</ul>
<dl class="dados">${c.edital ? linhas(DO_EDITAL, c.edital) : daNoticia}</dl>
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

const lista = (apostilas, nivel) => `<div class="lista">${apostilas.map((a) => cartaoApostila(a, nivel)).join('\n')}</div>`;

// Nome do arquivo da página de cada vaga: o fim do endereço da notícia.
export function paginasDosConcursos(lista) {
  const nomes = new Map();
  const usados = new Set();
  for (const c of lista) {
    const fim = String(c.url).split('/').filter(Boolean).pop() || '';
    const base = `concurso-${fim.toLowerCase().replace(/[^a-z0-9-]+/g, '-').slice(0, 80)}`;
    let nome = `${base}.html`;
    for (let n = 2; usados.has(nome); n++) nome = `${base}-${n}.html`;
    usados.add(nome);
    nomes.set(c, nome);
  }
  return nomes;
}

// Cartão curto da página inicial: o resto fica na página do concurso.
function resumo(c, hoje, pagina) {
  const vagas = c.vagas
    .filter((v) => v.situacao !== 'fora')
    .map((v) => `<li>${vagaComSelo(c, v)}</li>`)
    .join('');
  return `<article class="cartao">
${topo(c, hoje)}
<h3>${escapar(c.orgao)}</h3>
<p>${escapar(c.titulo)}</p>
${c.edital ? `<p class="selo ok">Conferido no edital em ${dataBr(c.edital.conferidoEm)}</p>` : ''}
<ul class="vagas">${vagas}</ul>
<div class="acoes"><a class="botao" href="${pagina}">Ver detalhes<span class="oculto"> de ${escapar(c.orgao)}</span></a></div>
</article>`;
}

// Um cartão por concurso de preparação (config/concursos.json), com página própria.
// O que não está em concurso nenhum fica em "Outras matérias".
const doConcurso = (apostilas, c) => apostilas.filter((a) => c.apostilas.includes(a.numero));

// Banco de questões do concurso (apostilas/publicado/banco.json), quando existe.
const bancoDe = (bancos, c) => bancos.find((b) => b.id === c.id);
const milhar = (n) => n.toLocaleString('pt-BR');

function cartaoBanco(b, nome, nivel) {
  const de = `<span class="oculto"> de ${escapar(nome)}</span>`;
  const caiu = b.jaCaiu ? `${milhar(b.jaCaiu)} já caíram em prova` : 'só inéditas por enquanto';
  return `<article class="cartao destaque">
<p class="topo"><span class="uf">Banco de questões</span></p>
<${nivel}>Todas as questões, por item do edital</${nivel}>
<ul class="fatos"><li>${milhar(b.questoes)} questões comentadas (${milhar(b.novas)} novas com esquema)</li><li>Filtros por matéria, item do edital, dificuldade e já caiu ou inédita (${caiu})</li></ul>
<p class="nota">Pede a senha das apostilas.</p>
<div class="acoes"><a class="botao" href="apostilas/${escapar(b.arquivo)}">Abrir o banco de questões${de}</a></div>
</article>`;
}

function blocosPorConcurso(apostilas, concursos, bancos = []) {
  const cartoes = concursos.map((c) => {
    const quantas = doConcurso(apostilas, c).length;
    const banco = bancoDe(bancos, c);
    const de = `<span class="oculto"> de ${escapar(c.nome)}</span>`;
    return `<article class="cartao">
<h3>${escapar(c.nome)}</h3>
<p class="nota">${escapar(c.nota)}</p>
<ul class="fatos"><li>${quantas} ${quantas === 1 ? 'apostila' : 'apostilas'} com simulado</li>${banco ? `<li>Banco com ${milhar(banco.questoes)} questões</li>` : ''}</ul>
<div class="acoes"><a class="botao" href="preparo-${escapar(c.id)}.html">Ver apostilas${de}</a>${banco ? `\n<a class="secundario" href="apostilas/${escapar(banco.arquivo)}">Banco de questões${de}</a>` : ''}</div>
</article>`;
  });
  const usadas = new Set(concursos.flatMap((c) => c.apostilas));
  const outras = apostilas.filter((a) => !usadas.has(a.numero));
  const resto = outras.length
    ? `<section class="sub-bloco" aria-labelledby="c-outras"><h3 class="concurso" id="c-outras">Outras matérias ${conta(outras.length, 'apostilas')}</h3>
<p class="nota">Não fazem parte do edital acima.</p>${lista(outras, 'h4')}</section>`
    : '';
  return `<div class="grade">${cartoes.join('\n')}</div>\n${resto}`;
}

function secaoApostilas(apostilas, concursos, bancos = []) {
  if (!apostilas.length) return '';
  const titulo = concursos.length ? 'Apostilas grátis por concurso' : 'Apostilas grátis';
  const corpo = concursos.length ? blocosPorConcurso(apostilas, concursos, bancos) : lista(apostilas, 'h3');
  return `<section class="bloco bloco-lado" id="apostilas" aria-labelledby="t-apostilas"><h2 id="t-apostilas">${titulo} ${conta(apostilas.length, 'apostilas')}</h2><div>${corpo}</div></section>`;
}

const AVISO = `<div class="aviso">${ICONE_AVISO}<p><strong>Confira sempre o edital.</strong> Cartão marcado como conferido traz os dados do cargo de TI lidos no edital oficial; os demais trazem textos copiados de notícias do PCI Concursos. O edital pode ser retificado depois da conferência. Vaga que exige bacharelado, nível médio ou de professor fica de fora quando a notícia deixa isso claro.</p></div>`;

// Concurso anunciado e ainda sem edital (config/previstos.json, mantido à mão com fonte oficial).
function cartaoPrevisto(p, temPreparo) {
  const de = `<span class="oculto"> de ${escapar(p.orgao)}</span>`;
  const documentos = p.documentos.startsWith('https://') ? p.documentos : '#';
  const apostilas = temPreparo ? `<a class="botao" href="preparo-${escapar(p.preparo)}.html">Ver apostilas${de}</a>\n` : '';
  return `<article class="cartao">
<p class="topo"><span class="uf">${escapar(p.uf)}</span> <span>Edital ainda não publicado</span></p>
<h3>${escapar(p.orgao)}</h3>
<ul class="vagas"><li><span class="vaga">${escapar(p.cargo)}</span> (${escapar(p.nivel)})<br>${escapar(p.vagas)} <span class="selo ver">Conferir diploma no edital</span></li></ul>
<p>${escapar(p.banca)}</p>
<p class="nota">Situação conferida em ${dataBr(p.conferidoEm)}.</p>
<div class="acoes">${apostilas}<a class="secundario" href="${escapar(documentos)}" rel="noopener noreferrer">${escapar(p.rotuloDocumentos)}${de}</a></div>
</article>`;
}

// Sai sozinho da lista quando o vigia passa a mostrar o concurso como aberto (todas as palavras no nome do órgão).
const semAcento = (s) => String(s).normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const jaAbriu = (p, abertos) => abertos.some((c) => c.uf === p.uf && p.palavrasDoOrgao.every((t) => semAcento(c.orgao).includes(semAcento(t))));

function secaoPrevistos(previstos, preparos) {
  if (!previstos.length) return '';
  return `<section class="bloco bloco-lado" id="vao-abrir" aria-labelledby="t-vao-abrir"><h2 id="t-vao-abrir">Vão abrir ${conta(previstos.length, 'concursos')}</h2><div>
<p class="nota">Concursos anunciados, ainda sem edital. Vagas e requisitos podem mudar. Lista mantida à mão, com documentos oficiais.</p>
<div class="grade">${previstos.map((p) => cartaoPrevisto(p, preparos.has(p.preparo))).join('\n')}</div></div></section>`;
}

// Moldura comum a todas as páginas.
function moldura({ titulo, hoje, atalhos, interna = false, miolo }) {
  return `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; img-src data:; base-uri 'none'; form-action 'none'">
<title>${titulo}</title>
<link rel="icon" href="data:,">
<link rel="stylesheet" href="estilo.css">
</head>
<body>
<header class="cabecalho${interna ? ' interno' : ''}">
<div class="faixa">
<div class="marca">${ICONE_MARCA}<div><h1>Vigilante TI</h1>
<p class="lema">Concursos de nível superior em TI para tecnólogo no RS, SC e PR.</p></div></div>
${GABARITO}
<p class="atualizado">Atualizado em <time datetime="${escapar(hoje)}">${dataBr(hoje)}</time></p>
<nav class="${interna ? 'voltar' : 'placar'}" aria-label="Atalhos">${atalhos}</nav>
</div>
</header>
<main>
${miolo}
</main>
<footer><div class="faixa"><p>Fonte: <a href="https://www.pciconcursos.com.br/concursos/sul/" rel="noopener noreferrer">PCI Concursos</a>. Página sem vínculo com bancas ou órgãos.</p><p>A atualização é diária. Se a data no topo tiver mais de 3 dias, ela parou.</p></div></footer>
</body>
</html>
`;
}

export function gerarPagina({ abertosTI, talvez, pendentes }, hoje, apostilas = [], concursos = [], bancos = [], previstos = []) {
  const ordenados = [...abertosTI].sort(porUfEOrgao);
  const paginas = paginasDosConcursos(ordenados);
  const secoes = Object.entries(ESTADOS)
    .map(([uf, nome]) => {
      const itens = ordenados.filter((c) => c.uf === uf);
      const corpo = itens.length
        ? `<div class="grade">${itens.map((c) => resumo(c, hoje, paginas.get(c))).join('\n')}</div>`
        : '<p class="vazio caixa-vazia">Nenhuma vaga aberta que sirva hoje.</p>';
      return `<section class="bloco bloco-lado" id="${uf}" aria-labelledby="t-${uf}"><h2 id="t-${uf}">${nome} ${conta(itens.length, 'concursos')}</h2>${corpo}</section>`;
    })
    .join('\n');
  const atalhos = Object.keys(ESTADOS)
    .map((uf) => `<a href="#${uf}">${uf} ${conta(ordenados.filter((c) => c.uf === uf).length, 'concursos')}</a>`)
    .join('');
  const outros = talvez.length
    ? `<section class="bloco bloco-lado" aria-labelledby="t-talvez"><h2 id="t-talvez">Citam TI só no texto ${conta(talvez.length, 'concursos')}</h2><ul class="links">${[...talvez]
        .sort(porUfEOrgao)
        .map((c) => `<li><a href="${escapar(c.url)}" rel="noopener noreferrer">${escapar(c.uf)} · ${escapar(c.orgao)}</a></li>`)
        .join('')}</ul></section>`
    : '';
  const falta = pendentes ? `<p class="aviso discreto">Ainda faltam ${pendentes} concursos para ler; entram na próxima atualização.</p>` : '';

  return moldura({
    titulo: 'Vigilante TI: vagas para tecnólogo no Sul',
    hoje,
    atalhos: `${atalhos}${apostilas.length ? `<a href="#apostilas">Apostilas ${conta(apostilas.length, 'apostilas')}</a>` : ''}`,
    miolo: `${AVISO}\n${falta}\n${secaoPrevistos(previstos.filter((p) => !jaAbriu(p, [...abertosTI, ...talvez])), new Set(apostilas.length ? concursos.map((c) => c.id) : []))}\n${secoes}\n${outros}\n${secaoApostilas(apostilas, concursos, bancos)}`,
  });
}

// Todas as páginas do site: { nome do arquivo: HTML }.
export function gerarSite(resultado, hoje, apostilas = [], concursos = [], bancos = [], previstos = []) {
  const site = { 'index.html': gerarPagina(resultado, hoje, apostilas, concursos, bancos, previstos) };
  const voltar = (ancora) => `<a href="index.html#${escapar(ancora)}">Voltar aos concursos</a>`;
  for (const [c, nome] of paginasDosConcursos([...resultado.abertosTI].sort(porUfEOrgao))) {
    site[nome] = moldura({
      titulo: `${escapar(c.orgao)} - Vigilante TI`,
      hoje,
      interna: true,
      atalhos: voltar(c.uf),
      miolo: `${AVISO}\n${cartao(c, hoje)}`,
    });
  }
  if (apostilas.length) {
    for (const c of concursos) {
      const doEdital = doConcurso(apostilas, c);
      const banco = bancoDe(bancos, c);
      site[`preparo-${c.id}.html`] = moldura({
        titulo: `${escapar(c.nome)} - Vigilante TI`,
        hoje,
        interna: true,
        atalhos: voltar('apostilas'),
        miolo: `<section class="bloco preparo" aria-labelledby="t-preparo"><h2 id="t-preparo">${escapar(c.nome)} ${conta(doEdital.length, 'apostilas')}</h2>
<p class="nota">${escapar(c.nota)}</p>${banco ? `${cartaoBanco(banco, c.nome, 'h3')}` : ''}${lista(doEdital, 'h3')}</section>`,
      });
    }
  }
  return site;
}

export const ESTILO = `/* Vigilante TI: caneta azul e marca-texto (contraste AA nos dois temas) */
:root{color-scheme:light dark;
--fundo:#f3f4fa;--cartao:#fff;--texto:#14162e;--suave:#4b5071;--borda:#dadeee;--borda-forte:#8d93b5;
--acento:#2138c8;--acento-fundo:#e7eaff;--sobre-acento:#fff;
--marca:#ffe35a;--sobre-marca:#14162e;
--ok:#0a6540;--ver:#8a4500;
--topo:#2138c8;--topo-texto:#fff;--topo-suave:#dfe4ff;--topo-linha:#6f80ea;--topo-ativo:#182ba6}
@media (prefers-color-scheme:dark){:root{
--fundo:#0c0e1c;--cartao:#15182c;--texto:#e9ebf8;--suave:#aab0d0;--borda:#2a2f4e;--borda-forte:#6b73a0;
--acento:#a5b4ff;--acento-fundo:#222a57;--sobre-acento:#0c0e1c;
--marca:#ffe35a;--sobre-marca:#14162e;
--ok:#7ddfae;--ver:#ffc27a;
--topo:#18226b;--topo-texto:#fff;--topo-suave:#cfd6ff;--topo-linha:#4d5bb8;--topo-ativo:#26338c}}
*{box-sizing:border-box}
html{scroll-behavior:smooth;-webkit-text-size-adjust:100%}
@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}*{transition:none!important}}
body{margin:0;min-height:100vh;display:flex;flex-direction:column;background:var(--fundo);color:var(--texto);font:1rem/1.55 "Segoe UI Variable Text",system-ui,-apple-system,"Segoe UI",Roboto,sans-serif;overflow-wrap:anywhere}
main,.faixa{width:100%;max-width:75rem;margin:0 auto;padding:0 1.25rem}
main{flex:1;padding-bottom:4rem}
a{color:var(--acento);text-underline-offset:.2em}
:focus-visible{outline:3px solid var(--acento);outline-offset:3px;border-radius:.35rem}
h1,h2,h3,h4{margin:0;line-height:1.2;letter-spacing:-.02em;text-wrap:balance}
p{text-wrap:pretty}
h1{font-size:clamp(2rem,1.4rem + 2.8vw,3.25rem);font-weight:800;letter-spacing:-.035em;line-height:1.05}
h2{font-size:clamp(1.5rem,1.35rem + .7vw,1.9rem);font-weight:750}
h3,h4{font-size:1.25rem;font-weight:700}
section{scroll-margin-top:1rem}
.conta{color:var(--suave);font-weight:500;font-variant-numeric:tabular-nums}
/* Cabeçalho */
.cabecalho{background:var(--topo);color:var(--topo-texto)}
.cabecalho .faixa{display:grid;gap:1.25rem;padding-top:1.5rem;padding-bottom:1.5rem}
.cabecalho :focus-visible{outline-color:var(--marca)}
.marca{display:flex;align-items:flex-start;gap:.9rem}
.marca-icone{width:2.75rem;height:2.75rem;flex:none;color:var(--marca)}
.lema{margin:.5rem 0 0;max-width:34rem;color:var(--topo-suave);font-size:1.1rem;line-height:1.4}
.atualizado{margin:0;color:var(--topo-suave)}
.atualizado time{color:var(--topo-texto);font-weight:650;font-variant-numeric:tabular-nums}
.gabarito{display:none}
.interno h1{font-size:1.75rem}
.interno .marca-icone{width:2.25rem;height:2.25rem}
.interno .lema{margin-top:.3rem;font-size:1rem}
.interno .faixa{gap:.6rem;padding-bottom:.75rem}
nav a,.botao,.secundario,.links a{display:inline-flex;align-items:center;min-height:44px;min-width:44px}
nav a{color:var(--topo-texto);font-weight:650;text-decoration:none}
.placar{display:grid;grid-template-columns:repeat(3,1fr);gap:.6rem}
.placar a{justify-content:space-between;gap:.5rem;padding:.55rem .9rem;border:1px solid var(--topo-linha);border-radius:.75rem;transition:background .15s,border-color .15s}
.placar a:nth-child(4){grid-column:1/-1}
@media (hover:hover){.placar a:hover{background:var(--topo-ativo);border-color:var(--topo-suave)}}
.placar .conta{color:var(--marca);font-size:1.6rem;font-weight:800;line-height:1.1}
.placar .zero{color:var(--topo-suave);font-weight:500}
.voltar a{gap:.6rem;text-decoration:underline;text-decoration-color:var(--topo-linha);text-decoration-thickness:2px}
.voltar a::before{content:"";margin-left:.2rem;width:.6rem;height:.6rem;border:solid currentColor;border-width:0 0 2.5px 2.5px;transform:rotate(45deg)}
.voltar a:hover{text-decoration-color:currentColor}
/* Avisos */
.aviso{display:flex;gap:.8rem;align-items:flex-start;padding:1.25rem 0;color:var(--suave);border-bottom:1px solid var(--borda)}
.aviso p{margin:0;max-width:62rem}
.aviso strong{color:var(--texto)}
.aviso-icone{width:1.5rem;height:1.5rem;flex:none;color:var(--acento)}
.aviso.discreto{display:block;margin:0;color:var(--texto)}
/* Seções: o nome fica ao lado dos cartões em tela larga */
.bloco{padding:2rem 0;border-bottom:1px solid var(--borda)}
.bloco:last-child{border-bottom:0;padding-bottom:0}
.bloco>h2{margin:0 0 1rem}
:is(h2,h3)>.conta{margin-left:.1em}
.grade{display:grid;gap:1rem;grid-template-columns:repeat(auto-fill,minmax(min(100%,21rem),1fr))}
/* Cartões */
.grade>:only-child{grid-column:1/-1}
.cartao{display:flex;flex-direction:column;min-width:0;padding:1.25rem;background:var(--cartao);border:1px solid var(--borda);border-radius:1rem;transition:border-color .15s}
.cartao:hover{border-color:var(--borda-forte)}
.cartao>p{margin:.4rem 0 0}
.topo{display:flex;flex-wrap:wrap;align-items:center;gap:.4rem .7rem;color:var(--suave)}
.cartao>.topo{margin:0 0 .8rem}
.uf{color:var(--acento);font-weight:750}
.prazo strong{padding:.1em .4em;border-radius:.3em;background:var(--marca);color:var(--sobre-marca);font-weight:750;font-variant-numeric:tabular-nums;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.novo{padding:0 .65rem;border-radius:999px;background:var(--texto);color:var(--cartao);font-weight:650}
.vagas{margin:1rem 0 0;padding:0;list-style:none}
.vagas li{padding:.8rem 0;border-top:1px solid var(--borda)}
.vaga{display:block;font-weight:650;line-height:1.35}
/* Situação: bolinha cheia = confirmado, vazia = conferir (não depende só da cor) */
.vaga+.selo{margin-top:.25rem}
.ok,.ver{display:flex;align-items:baseline;gap:.5rem;font-weight:600}
.ok::before,.ver::before{content:"";flex:none;width:.8rem;height:.8rem;border:2px solid currentColor;border-radius:50%;transform:translateY(.1rem)}
.ok::before{background:currentColor}
.ok{color:var(--ok)}
.ver{color:var(--ver)}
.vazio,.nota{color:var(--suave)}
.fatos{margin:.8rem 0 0;padding:0;list-style:none}
.fatos li{padding:.15rem 0}
.acoes{display:flex;flex-wrap:wrap;gap:.6rem;margin-top:auto;padding-top:1rem}
.acoes>a{flex:1 1 11rem}
.botao,.secundario{justify-content:center;padding:.5rem 1.2rem;border:1.5px solid var(--acento);border-radius:.7rem;font-weight:650;line-height:1.3;text-align:center;text-decoration:none;transition:background .15s,color .15s}
.botao{background:var(--acento);color:var(--sobre-acento)}
@media (hover:hover){.botao:hover{background:var(--texto);border-color:var(--texto);color:var(--cartao)}}
.secundario{color:var(--acento)}
@media (hover:hover){.secundario:hover{background:var(--acento-fundo)}}
.caixa-vazia{align-self:start;margin:0;padding:1rem 1.25rem;border:1.5px dashed var(--borda-forte);border-radius:1rem}
/* Dados do edital ou da notícia */
dl{margin:0}
dt{color:var(--suave)}
dd{margin:0 0 .8rem;font-weight:500}
dd:last-child{margin-bottom:0}
.ficha{margin-top:1.5rem;padding:0;overflow:hidden}
.ficha:hover{border-color:var(--borda)}
.ficha-topo{padding:1.25rem;border-bottom:1px solid var(--borda)}
.ficha-topo>p{margin:.6rem 0 0}
.ficha-topo>.topo{margin:0 0 .9rem}
.ficha-topo .acoes{padding-top:1.25rem}
.ficha .vagas{margin:0}
.ficha .vagas li{padding:1.25rem;border-top:0;border-bottom:1px solid var(--borda)}
.ficha .vaga{font-size:1.15rem}
.ficha .vagas .dados{margin-top:1rem}
.ficha>.dados{padding:1.25rem}
/* Apostilas: lista de linhas, com número à esquerda */
.lista{display:grid;background:var(--cartao);border:1px solid var(--borda);border-radius:1rem}
.lista .cartao{background:none;border:0;border-radius:0}
.lista .cartao+.cartao{border-top:1px solid var(--borda)}
.lista .topo{margin-bottom:.3rem}
.sub-bloco{margin-top:2.25rem}
.sub-bloco>.nota{margin:.35rem 0 1rem}
.preparo>.nota{margin:0 0 1.25rem;max-width:44rem}
.destaque{margin-bottom:1rem;background:var(--acento-fundo);border-color:transparent}
/* Lista de "citam TI" */
.links{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,21rem),1fr));gap:0 1.5rem;margin:0;padding:0;list-style:none}
.links li{border-bottom:1px solid var(--borda)}
.links a{width:100%;padding:.6rem 0;font-weight:550;text-decoration:none}
.links a:hover{text-decoration:underline}
/* Rodapé */
footer{border-top:1px solid var(--borda);color:var(--suave)}
footer .faixa{padding-top:1.5rem;padding-bottom:2rem}
footer p{margin:.25rem 0}
.oculto{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap}
@media (min-width:600px){
.placar{grid-template-columns:repeat(3,1fr) 1.6fr}
.placar a:nth-child(4){grid-column:auto}
.dados{display:grid;grid-template-columns:12rem 1fr;gap:.7rem 1.5rem}
.dados dd{margin:0}
.acoes>a{flex:0 1 auto}
.ficha-topo,.ficha .vagas li,.ficha>.dados{padding:1.75rem}
}
@media (min-width:768px){
.cabecalho .faixa{position:relative;padding-top:2.5rem;padding-bottom:2rem}
.marca-icone{width:3.5rem;height:3.5rem}
.marca{gap:1.1rem}
.placar{max-width:44rem}
.interno .faixa{grid-template-columns:1fr auto;align-items:start;padding-top:1.5rem;padding-bottom:.75rem}
.interno .gabarito{display:none}
.interno nav{grid-column:1/-1}
.lista .cartao{display:grid;grid-template-columns:8rem 1fr auto;column-gap:1.5rem;align-items:start;padding:1.25rem 1.5rem}
.lista .cartao>*{grid-column:2}
.lista .topo{grid-column:1;grid-row:1;margin:0;line-height:1.5}
.lista .fatos{display:flex;flex-wrap:wrap;gap:0 1.5rem;margin-top:.35rem}
.lista .nota{margin-top:0}
.lista .acoes{grid-column:3;grid-row:1/span 3;align-self:center;margin:0;padding:0;flex-direction:column}
}
@media (min-width:1024px){
.gabarito{display:block;position:absolute;right:1.25rem;top:2.5rem;height:7.5rem;width:auto;color:var(--topo-linha)}
.bloco{padding:2.75rem 0}
.bloco-lado{display:grid;grid-template-columns:15rem minmax(0,1fr);gap:0 2rem}
.bloco-lado>h2{position:sticky;top:1.5rem;align-self:start}
.preparo .lista .acoes{flex-direction:row}
}
`;
