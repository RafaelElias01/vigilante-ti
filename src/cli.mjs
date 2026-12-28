#!/usr/bin/env node
// Linha de comando do vigia.
//   node src/cli.mjs            rodada real (internet), estado em dados/estado.json
//   node src/cli.mjs --offline  rodada de ensaio com as páginas salvas em test/fixtures,
//                               estado em dados/offline/ (não mistura com o real)
//   node src/cli.mjs --montar   só monta a página com a coleta de hoje já salva (sem ler o
//                               site); sem coleta de hoje, ou com regra, fontes, UFs ou
//                               editais mudados, faz a rodada
//   node src/cli.mjs --montar --de-ontem   idem, e aceita a coleta de ontem (mudança de convidado
//                               de madrugada, antes da rodada diária, não lê o site)
// Saída: saida/relatorio.md (ou saida/offline/relatorio.md) e um resumo no terminal.
// Código de saída: 0 = ok; 1 = erro que impediu a rodada (ex.: lista não carregou).

import { carregarCartoes } from './cartoes.mjs';
import { createHash } from 'node:crypto';
import { copyFile, mkdir, readFile, rename, writeFile, rm } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { lerAcessos } from '../apostilas/chaves.mjs';
import { montarPainel } from '../apostilas/modelo/montagem.mjs';
import { aplicarEditais, validarEditais } from './editais.mjs';
import { gerarAviso } from './aviso.mjs';
import { buscarComRetentativa } from './buscar.mjs';
import { ARQUIVOS_DA_ARTE, ESTILO, gerarSite } from './pagina.mjs';
import { gerarRelatorio } from './relatorio.mjs';
import { ESTADO_VAZIO, dataIso, rodar } from './vigia.mjs';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const AGENTE = 'vigilante-ti/0.1 (uso pessoal; 1 pedido por vez)';
const ROTA_FIXTURE = {
  'https://www.pciconcursos.com.br/concursos/sul/': 'pci-sul-trecho.html',
  'https://www.pciconcursos.com.br/noticias/camara-de-paranagua-pr-abre-concurso-publico-com-20-vagas-efetivas':
    'pci-noticia-trecho.html',
};

export function hojeEmBrasilia(agora = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(agora);
}

const dormir = (ms) => new Promise((r) => setTimeout(r, ms));

const buscarNaInternet = (url) =>
  buscarComRetentativa(url, {
    pedir: (u) => fetch(u, { headers: { 'user-agent': AGENTE, accept: 'text/html' }, signal: AbortSignal.timeout(20_000) }),
    dormir,
  });

// Tudo que muda o resultado da coleta: a regra, as fontes, as UFs e os editais conferidos
// (edital novo pode promover uma vaga, e só a rodada completa avisa e salva isso).
export function chaveDaColeta(regra, config, editais) {
  return createHash('sha256').update(JSON.stringify([regra, config.ufs, config.fontes, editais])).digest('hex').slice(0, 16);
}

// A coleta salva só vale se é de hoje (ou de ontem, quando pedido) e foi feita com a mesma chave.
export function podeReaproveitar(salvo, chave, hoje, deOntem = false) {
  const ontem = new Date(Date.parse(`${hoje}T12:00:00Z`) - 864e5).toISOString().slice(0, 10);
  return salvo?.chave === chave && (salvo.hoje === hoje || (deOntem && salvo.hoje === ontem)) && Array.isArray(salvo.lido?.abertosTI);
}

async function lerColeta(arquivo) {
  try {
    return JSON.parse(await readFile(arquivo, 'utf8'));
  } catch (e) {
    if (e.code === 'ENOENT' || e instanceof SyntaxError) return null; // sem coleta: faz a rodada
    throw e;
  }
}

async function buscarNoFixture(url) {
  const arquivo = ROTA_FIXTURE[url];
  if (!arquivo) {
    if (!url.includes('/noticias/')) throw new Error('sem página salva no modo --offline');
    return '<article><div itemprop="articleBody"><p>Sem página salva no ensaio.</p></div></article>';
  }
  return readFile(path.join(RAIZ, 'test', 'fixtures', arquivo), 'utf8');
}

async function lerEstado(arquivo) {
  let bruto;
  try {
    bruto = await readFile(arquivo, 'utf8');
  } catch (e) {
    if (e.code === 'ENOENT') return structuredClone(ESTADO_VAZIO);
    throw e;
  }
  const estado = JSON.parse(bruto); // JSON quebrado: para aqui e não sobrescreve
  if (estado?.versao !== 1 || typeof estado.concursos !== 'object') {
    throw new Error(`${arquivo}: formato desconhecido; não vou sobrescrever`);
  }
  return estado;
}

// Grava em arquivo temporário e renomeia: se cair no meio, o antigo fica inteiro.
async function gravarSeguro(arquivo, conteudo) {
  await mkdir(path.dirname(arquivo), { recursive: true });
  const tmp = `${arquivo}.tmp`;
  await writeFile(tmp, conteudo, 'utf8');
  await rename(tmp, arquivo);
}

// Mudou a lógica ou as palavras: o que está salvo é relido.
async function impressaoDaRegra(config) {
  const hash = createHash('sha256').update(JSON.stringify([config.palavrasTI, config.palavrasExcluir, config.resumoVago]));
  for (const nome of ['classifica', 'detalhes', 'editais', 'filtro', 'texto', 'vigia', 'fontes/pci']) {
    const fonte = await readFile(path.join(RAIZ, 'src', `${nome}.mjs`), 'utf8');
    hash.update(fonte.replace(/\r\n/g, '\n'));
  }
  return hash.digest('hex').slice(0, 12);
}

export async function principal(args = process.argv.slice(2)) {
  const offline = args.includes('--offline');
  const sub = offline ? 'offline' : '';
  const arqEstado = path.join(RAIZ, 'dados', sub, 'estado.json');
  const arqRelatorio = path.join(RAIZ, 'saida', sub, 'relatorio.md');

  const config = JSON.parse(await readFile(path.join(RAIZ, 'config', 'vigia.json'), 'utf8'));
  const editais = JSON.parse(await readFile(path.join(RAIZ, 'config', 'editais.json'), 'utf8'));
  const erros = validarEditais(editais);
  if (erros.length) throw new Error(`config/editais.json: ${erros.join(' | ')}`);
  const estado = await lerEstado(arqEstado);
  let hoje = hojeEmBrasilia();
  const regra = await impressaoDaRegra(config);
  const arqColeta = path.join(RAIZ, 'dados', sub, 'resultado.json');
  const salvo = args.includes('--montar') ? await lerColeta(arqColeta) : null;
  const chave = chaveDaColeta(regra, config, editais);
  const soMontar = podeReaproveitar(salvo, chave, hoje, args.includes('--de-ontem'));
  if (soMontar) hoje = salvo.hoje; // a página diz a data da coleta, não a da montagem
  const lido = soMontar
    ? salvo.lido
    : await rodar({
        config,
        estado,
        hoje,
        regra,
        prazos: Object.fromEntries(Object.entries(editais).map(([url, e]) => [url, e.inscricaoAte])),
        buscar: offline ? buscarNoFixture : buscarNaInternet,
        dormir: offline ? async () => {} : dormir,
      });

  // Copiado antes: aplicarEditais marca `avisadoEm` nos objetos da coleta.
  const coleta = JSON.stringify({ chave, hoje, lido });
  const resultado = aplicarEditais(lido, editais, hoje);
  if (!offline) {
    for (const [url, e] of Object.entries(editais)) {
      if (e.suspenso || dataIso(e.inscricaoAte) < hoje) continue; // fora da lista de propósito
      if (![...resultado.abertosTI, ...resultado.fora].some((x) => x.url === url)) {
        console.warn(`::warning::edital conferido que não entrou em nenhuma lista (endereço errado, encerrado ou fora da lista): ${url}`);
      }
    }
  }

  // Só existem quando há vaga nova: o publicar.yml abre a issue a partir deles.
  // Ao só montar, o aviso já saiu na rodada que coletou.
  const aviso = soMontar ? null : gerarAviso(resultado.novosTI, resultado.abertosTI);
  for (const [nome, texto] of [['aviso-titulo.txt', aviso?.titulo], ['aviso.md', aviso?.corpo]]) {
    const arq = path.join(RAIZ, 'saida', sub, nome);
    if (texto) await gravarSeguro(arq, texto);
    else await rm(arq, { force: true });
  }

  // Relatório primeiro; o estado (que marca "já avisado") só depois.
  await gravarSeguro(arqRelatorio, gerarRelatorio(resultado, `${hoje}${offline ? ' (ensaio offline)' : ''}`));
  const pastaSite = path.join(RAIZ, 'saida', sub, 'site');
  const publicado = path.join(RAIZ, 'apostilas', 'publicado');
  const apostilas = JSON.parse(await readFile(path.join(publicado, 'lista.json'), 'utf8'));
  const concursos = JSON.parse(await readFile(path.join(RAIZ, 'config', 'concursos.json'), 'utf8'));
  const previstos = JSON.parse(await readFile(path.join(RAIZ, 'config', 'previstos.json'), 'utf8'));
  const videos = JSON.parse(await readFile(path.join(RAIZ, 'config', 'videos.json'), 'utf8'));
  const cartoes = await carregarCartoes(RAIZ);
  await mkdir(path.join(pastaSite, 'apostilas'), { recursive: true });
  for (const a of apostilas) {
    for (const nome of [a.cifrado, a.simulado]) await copyFile(path.join(publicado, nome), path.join(pastaSite, 'apostilas', nome));
  }
  // Entrada com login: a chave única (trancada pela senha), a lista de acessos e o painel.
  // A lista vem da branch "acessos" (apostilas/chaves.mjs copia); sem ela, vale a senha única.
  const { publica: ancora } = JSON.parse(await readFile(path.join(RAIZ, 'apostilas', 'chave.json'), 'utf8'));
  await copyFile(path.join(RAIZ, 'apostilas', 'chave.json'), path.join(pastaSite, 'apostilas', 'chave.json'));
  const acessos = offline ? null : await lerAcessos();
  await gravarSeguro(path.join(pastaSite, 'apostilas', 'acessos.json'), `${JSON.stringify(acessos ?? { ativado: false })}\n`);
  await gravarSeguro(path.join(pastaSite, 'apostilas', 'painel.html'), await montarPainel(ancora));
  // Os botões "Baixar PDF" apontam para esta página.
  await copyFile(path.join(publicado, 'baixar.html'), path.join(pastaSite, 'apostilas', 'baixar.html'));
  // Banco de questões por concurso (cifrado, como o simulado).
  const bancos = JSON.parse(await readFile(path.join(publicado, 'banco.json'), 'utf8').catch((e) => { if (e.code === 'ENOENT') return '[]'; throw e; }));
  for (const b of bancos) {
    if (!/^Banco-[\w-]+\.html$/.test(b.arquivo)) throw new Error(`banco.json: nome de arquivo inválido: ${b.arquivo}`);
    await copyFile(path.join(publicado, b.arquivo), path.join(pastaSite, 'apostilas', b.arquivo));
  }
  // Provas reais (cifradas); o botão sai junto do banco do mesmo concurso.
  const provas = JSON.parse(await readFile(path.join(publicado, 'provas.json'), 'utf8').catch((e) => { if (e.code === 'ENOENT') return '[]'; throw e; }));
  for (const p of provas) {
    if (!/^Provas-[\w-]+\.html$/.test(p.arquivo)) throw new Error(`provas.json: nome de arquivo inválido: ${p.arquivo}`);
    await copyFile(path.join(publicado, p.arquivo), path.join(pastaSite, 'apostilas', p.arquivo));
    const banco = bancos.find((b) => b.id === p.id);
    if (banco) banco.provas = p;
  }
  // Cronograma de estudos (cifrado); o botão sai junto do banco do mesmo concurso.
  const cronogramas = JSON.parse(await readFile(path.join(publicado, 'cronograma.json'), 'utf8').catch((e) => { if (e.code === 'ENOENT') return '[]'; throw e; }));
  for (const c of cronogramas) {
    if (!/^Cronograma-[\w-]+\.html$/.test(c.arquivo)) throw new Error(`cronograma.json: nome de arquivo inválido: ${c.arquivo}`);
    await copyFile(path.join(publicado, c.arquivo), path.join(pastaSite, 'apostilas', c.arquivo));
    const banco = bancos.find((b) => b.id === c.id);
    if (banco) banco.cronograma = c;
  }
  // Método CORTA (cifrado, como as provas reais).
  const corta = JSON.parse(await readFile(path.join(publicado, 'corta.json'), 'utf8').catch((e) => { if (e.code === 'ENOENT') return '[]'; throw e; }));
  for (const p of corta) {
    if (!/^Corta-[\w-]+\.html$/.test(p.arquivo)) throw new Error(`corta.json: nome de arquivo inválido: ${p.arquivo}`);
    await copyFile(path.join(publicado, p.arquivo), path.join(pastaSite, 'apostilas', p.arquivo));
    const banco = bancos.find((b) => b.id === p.id);
    if (banco) banco.corta = p;
  }
  for (const [nome, html] of Object.entries(gerarSite(resultado, hoje, apostilas, concursos, bancos, previstos, videos, cartoes))) {
    await gravarSeguro(path.join(pastaSite, nome), html);
  }
  await gravarSeguro(path.join(pastaSite, 'estilo.css'), ESTILO);
  for (const nome of ARQUIVOS_DA_ARTE) await copyFile(path.join(RAIZ, 'src', 'arte', nome), path.join(pastaSite, nome));
  if (!soMontar) {
    await gravarSeguro(arqEstado, `${JSON.stringify(resultado.estado, null, 2)}\n`);
    await gravarSeguro(arqColeta, coleta);
  }

  console.log(`Vigilante TI ${offline ? '(offline) ' : ''}· ${hoje}`);
  if (soMontar) console.log('  página montada com a coleta de hoje, sem ler o site');
  console.log(`  lidos na lista: ${resultado.totalLista}`);
  console.log(`  vagas novas: ${resultado.novosTI.length} · abertas: ${resultado.abertosTI.length} · TI fora da regra: ${resultado.fora.length}`);
  console.log(`  pendentes: ${resultado.pendentes} · falhas: ${resultado.falhas.length}`);
  for (const c of resultado.novosTI) console.log(`  NOVO ${c.uf} ${c.orgao}: ${c.vagas.filter((v) => v.situacao !== 'fora').map((v) => v.nome).join('; ')}`);
  console.log(`  relatório: ${path.relative(RAIZ, arqRelatorio)}`);
  return resultado;
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  principal().catch((erro) => {
    console.error(`ERRO: ${erro?.message || erro}`);
    process.exitCode = 1;
  });
}
