// Monta o banco de questões de um concurso: as questões das apostilas, classificadas por item do edital
// e dificuldade (classificacao.json), mais as questões só do banco (questoes.json, cada uma com esquema).
// A página mostra os textos com textContent (código com < aparece como texto).
// "origem" diz se a questão é inédita ou já caiu em prova (esta exige fonte conferida: banca, ano, prova).
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validarBanco } from '../modelo/sorteio.mjs';
import { DA_ENTRADA } from '../modelo/origem.mjs';
import { conferirEsquema } from './esquema.mjs';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));
export const BANCOS = [{ id: 'pge-rs', titulo: 'PGE-RS · Analista de Informática', edital: 'Edital PGE-RS 01/2021' }];
export const DIFICULDADES = ['facil', 'media', 'dificil'];
export const ORIGENS = ['inedita', 'ja-caiu'];

const lerJson = async (...partes) => JSON.parse(await readFile(path.join(...partes), 'utf8'));

// Fora do edital: a questão segue na apostila, mas não entra no banco do concurso.
export const FORA = 'FORA';

export function conferirNova(q, itens) {
  const erros = [];
  if (!itens.has(q.item) || q.item === FORA) erros.push(`${q.id}: item ${q.item} fora do edital`);
  if (!DIFICULDADES.includes(q.dificuldade)) erros.push(`${q.id}: dificuldade inválida`);
  if (!ORIGENS.includes(q.origem)) erros.push(`${q.id}: origem inválida`);
  if (q.origem === 'ja-caiu' && !(q.fonte && q.fonte.banca && q.fonte.ano && q.fonte.prova)) erros.push(`${q.id}: "já caiu" sem fonte (banca, ano, prova)`);
  if (!/^Certa:/.test(q.comentario || '')) erros.push(`${q.id}: comentário deve começar com "Certa:"`);
  for (const e of conferirEsquema(q.esquema)) erros.push(`${q.id}: ${e}`);
  return erros;
}

// apostilas: a lista APOSTILAS do gerador (número, pasta, título).
export async function montarBanco(id, apostilas) {
  const dados = BANCOS.find((b) => b.id === id);
  if (!dados) throw new Error(`banco desconhecido: ${id}`);
  const pasta = path.join(RAIZ, id);
  const listaItens = await lerJson(pasta, 'itens.json');
  const itens = new Map(listaItens.map((i) => [i.id, i]));
  const classificacao = await lerJson(pasta, 'classificacao.json');
  const novas = await lerJson(pasta, 'questoes.json');
  const erros = [...validarBanco(novas.map((q) => ({ ...q, capitulo: 'banco' })))];
  const questoes = [];

  for (const [nomePasta, classes] of Object.entries(classificacao)) {
    const apostila = apostilas.find((a) => a.pasta === nomePasta);
    if (!apostila) {
      erros.push(`${nomePasta}: apostila inexistente`);
      continue;
    }
    const doApostila = await lerJson(RAIZ, '..', nomePasta, 'questoes.json');
    const vistas = new Set();
    for (const q of doApostila) {
      const classe = classes[q.id];
      if (!classe) {
        erros.push(`${nomePasta}/${q.id}: questão sem classificação`);
        continue;
      }
      vistas.add(q.id);
      const [item, dificuldade] = classe;
      if (!itens.has(item)) erros.push(`${nomePasta}/${q.id}: item ${item} inexistente`);
      if (!DIFICULDADES.includes(dificuldade)) erros.push(`${nomePasta}/${q.id}: dificuldade inválida`);
      if (item === FORA) continue;
      questoes.push({
        id: `${nomePasta.slice(0, 2)}-${q.id}`,
        item,
        dificuldade,
        origem: 'inedita',
        apostila: apostila.numero,
        enunciado: q.enunciado,
        alternativas: q.alternativas,
        correta: q.correta,
        comentario: q.comentario,
      });
    }
    for (const qid of Object.keys(classes)) if (!vistas.has(qid)) erros.push(`${nomePasta}/${qid}: classificada mas não existe`);
  }

  for (const q of novas) {
    erros.push(...conferirNova(q, itens));
    questoes.push({ ...q, id: `B-${q.id}` });
  }
  const ids = new Set();
  for (const q of questoes) {
    if (ids.has(q.id)) erros.push(`${q.id}: id repetido`);
    ids.add(q.id);
  }
  if (erros.length) throw new Error(erros.join('\n'));

  const usados = new Set(questoes.map((q) => q.item));
  return {
    ...dados,
    itens: listaItens.filter((i) => i.id !== FORA && usados.has(i.id)).map(({ id: item, materia, texto }) => ({ id: item, materia, texto })),
    apostilas: apostilas.map(({ numero, titulo }) => ({ numero, titulo })),
    questoes,
  };
}

// Arquivos que mudam o banco: se algum mudar, o banco publicado é cifrado de novo.
export function arquivosDoBanco(id, classificacao) {
  return [
    `banco/${id}/itens.json`,
    `banco/${id}/classificacao.json`,
    `banco/${id}/questoes.json`,
    ...Object.keys(classificacao).map((p) => `${p}/questoes.json`),
    'banco/montar.mjs',
    'banco/esquema.mjs',
    'catalogo.mjs', // número e título das apostilas, mostrados na página
    'modelo/montagem.mjs', // CSP e montagem da página
    'modelo/banco.html',
    ...DA_ENTRADA,
    'modelo/sorteio.mjs',
    'modelo/revisao.mjs',
    'modelo/revisao.css',
  ];
}
