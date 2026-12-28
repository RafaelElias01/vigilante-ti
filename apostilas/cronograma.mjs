// Cronograma de estudos do concurso: um bloco por capítulo das apostilas que caem no edital.
// Sai cifrado, abre com o mesmo login das apostilas (gerar.mjs --publicar). O calendário é montado na própria
// página (modelo/plano.mjs), então mudar o começo ou o ritmo não pede publicação nova.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BANCOS, FORA } from './banco/montar.mjs';
import { secoesDe, soTexto } from './modelo/montagem.mjs';
import { DA_ENTRADA } from './modelo/origem.mjs';

const RAIZ = path.dirname(fileURLToPath(import.meta.url));
const lerJson = async (...partes) => JSON.parse(await readFile(path.join(RAIZ, ...partes), 'utf8'));
const capitulosDe = async (pasta) => (await readdir(path.join(RAIZ, pasta, 'capitulos'))).filter((n) => n.endsWith('.html')).sort();

// Edital PGE-RS 01/2021, item 4.2 (quadro de provas), 4.3 (duração), 4.11 (discursiva) e 6.3.1 (nota final).
export const PROVAS_DO_CARGO = {
  'pge-rs': {
    horas: 5,
    partes: [
      { g: 'ti', nome: 'Específicos de TI', questoes: 26, pontos: 52, minimo: 13 },
      { g: 'pt', nome: 'Português', questoes: 16, pontos: 32, minimo: 8 },
      { g: 'dir', nome: 'Direito e Legislação', questoes: 8, pontos: 16, minimo: 4 },
    ],
    minimoTotal: 30,
    linhas: 30,
    pesoObjetiva: 70,
    pesoDiscursiva: 30,
  },
};

// Desempate na fila de Específicos: vem antes a matéria que mais caiu na prova de 2021.
const ORDEM_TI = [6, 9, 8, 10, 7, 5, 4, 11, 12];
const grupoDe = (numero) => (numero === 1 ? 'pt' : numero === 3 ? 'dir' : 'ti');
// Capítulo grande vira mais de um bloco, para cada um caber no tempo.
const PALAVRAS_POR_BLOCO = 3000;

// Junta seções vizinhas em "partes" grupos de tamanho parecido, sem cortar seção no meio.
export function repartir(secoes, partes) {
  const total = secoes.reduce((n, s) => n + s.palavras, 0);
  const quantos = Math.max(1, Math.min(partes, secoes.length));
  const grupos = Array.from({ length: quantos }, () => []);
  let antes = 0;
  let anterior = -1;
  secoes.forEach((s, i) => {
    // Vale o meio da seção; nenhum grupo é pulado e sobra uma seção para cada grupo seguinte.
    const ideal = Math.floor(((antes + s.palavras / 2) / total) * quantos);
    anterior = Math.min(quantos - 1, anterior + 1, Math.max(ideal, anterior, quantos - (secoes.length - i), 0));
    grupos[anterior].push(s);
    antes += s.palavras;
  });
  return grupos;
}

// Quantas questões de prova antiga caíram em cada item do edital.
async function contarProvas(id) {
  const { provas, nomes } = await lerJson('banco', id, 'incidencia.json');
  const itens = await lerJson('banco', id, 'itens.json');
  const contagem = new Map();
  provas.forEach((p, i) => {
    for (const item of p.itens) {
      if (item === FORA) continue;
      if (!contagem.has(item)) contagem.set(item, provas.map(() => 0));
      contagem.get(item)[i] += 1;
    }
  });
  const materia = (item) => (item[0] === 'P' ? 'pt' : item[0] === 'D' ? 'dir' : 'ti');
  const soma = (v) => v.reduce((a, b) => a + b, 0);
  // Corta no primeiro ":" ou ponto seguido de espaço: ponto de número de lei e de versão fica.
  const curto = (t) => { const c = t.replace(/^CF\/88: /, 'CF/88, ').split(/\(|[:.](?=\s|$)/)[0].trim(); return c.length > 70 ? `${c.slice(0, 68)}…` : c; };
  return {
    provas: provas.map((p) => ({ nome: p.nome, total: p.itens.length })),
    // Na frente o que mais caiu no mesmo cargo (a primeira prova); depois, o total.
    itens: [...contagem]
      .map(([item, vezes]) => ({ item, g: materia(item), nome: nomes[item] ?? curto(itens.find((x) => x.id === item).texto), vezes, total: soma(vezes) }))
      .sort((a, b) => b.vezes[0] - a.vezes[0] || b.total - a.total || a.item.localeCompare(b.item, 'pt', { numeric: true })),
  };
}

// Mistura as apostilas de TI por igual ao longo do plano, sem trocar a ordem dos capítulos de cada uma.
function misturar(blocos) {
  const total = new Map();
  for (const b of blocos) total.set(b.a, (total.get(b.a) ?? 0) + 1);
  const vistos = new Map();
  return blocos
    .map((b) => {
      const i = vistos.get(b.a) ?? 0;
      vistos.set(b.a, i + 1);
      return { b, lugar: (i + 0.5) / total.get(b.a), ordem: ORDEM_TI.indexOf(b.a) };
    })
    .sort((x, y) => x.lugar - y.lugar || x.ordem - y.ordem)
    .map((x) => x.b);
}

// apostilas: a lista APOSTILAS do gerador (número, pasta, título).
// paginas (opcional): pasta → [{ inicio, fim, secoes: [página de cada <h3>] }], lidas do PDF pelo gerar.mjs.
export async function montarCronograma(id, apostilas, paginas = {}) {
  const banco = BANCOS.find((b) => b.id === id);
  if (!banco || !PROVAS_DO_CARGO[id]) throw new Error(`cronograma desconhecido: ${id}`);
  const classificacao = await lerJson('banco', id, 'classificacao.json');
  const maisCai = await contarProvas(id);
  const blocos = [];
  for (const [pasta, classes] of Object.entries(classificacao)) {
    const apostila = apostilas.find((a) => a.pasta === pasta);
    const questoes = await lerJson(pasta, 'questoes.json');
    for (const arquivo of await capitulosDe(pasta)) {
      const capitulo = arquivo.replace(/\.html$/, '');
      const todas = questoes.filter((q) => q.capitulo === capitulo);
      const dentro = todas.filter((q) => classes[q.id]?.[0] && classes[q.id][0] !== FORA);
      // Capítulo com a maior parte das questões fora do edital fica fora do plano.
      if (!dentro.length || dentro.length * 2 < todas.length) continue;
      const porItem = new Map();
      for (const q of dentro) porItem.set(classes[q.id][0], (porItem.get(classes[q.id][0]) ?? 0) + 1);
      const item = [...porItem].sort((x, y) => y[1] - x[1])[0][0];
      const html = await readFile(path.join(RAIZ, pasta, 'capitulos', arquivo), 'utf8');
      const titulo = soTexto(/<h2[^>]*>([\s\S]*?)<\/h2>/.exec(html)[1]);
      const secoes = secoesDe(html);
      const grupos = repartir(secoes, Math.ceil(soTexto(html).split(' ').length / PALAVRAS_POR_BLOCO));
      const partes = grupos.length;
      const noPdf = paginas[pasta]?.[Number(capitulo.slice(0, 2)) - 1];
      // Só os itens com peso no capítulo (o principal ou um quarto das questões): uma questão solta não conta.
      const caiu = maisCai.itens.filter((x) => x.item === item || (porItem.get(x.item) ?? 0) * 4 >= dentro.length);
      let primeira = 0;
      for (let p = 1; p <= partes; p++) {
        const grupo = grupos[p - 1];
        // Questão não diz de que seção é: as do capítulo vêm todas na última parte, com tudo já estudado.
        const daParte = p === partes ? dentro : [];
        const ate = primeira + grupo.length;
        blocos.push({
          id: `${pasta.slice(0, 2)}-${capitulo.slice(0, 2)}${p > 1 ? `-${p}` : ''}`,
          g: grupoDe(apostila.numero),
          a: apostila.numero,
          c: Number(capitulo.slice(0, 2)),
          t: titulo,
          item,
          secoes: grupo.map((s) => s.titulo),
          questoes: daParte.map((q) => `${pasta.slice(0, 2)}-${q.id}`),
          // Cada prova: quantas questões nos itens que o capítulo cobre.
          caiu: maisCai.provas.map((_, i) => caiu.reduce((n, x) => n + x.vezes[i], 0)),
          ...(noPdf && { pagina: primeira ? noPdf.secoes[primeira] : noPdf.inicio, ate: ate < secoes.length ? noPdf.secoes[ate] : noPdf.fim }),
          ...(partes > 1 && { parte: `${p} de ${partes}` }),
        });
        primeira = ate;
      }
    }
  }
  const de = (g) => blocos.filter((b) => b.g === g);
  return { id, titulo: banco.titulo, edital: banco.edital, prova: PROVAS_DO_CARGO[id], maisCai, blocos: [...misturar(de('ti')), ...de('pt'), ...de('dir')] };
}

// Arquivos que mudam o cronograma: se algum mudar, ele é cifrado de novo.
export async function arquivosDoCronograma(id) {
  const classificacao = await lerJson('banco', id, 'classificacao.json');
  const capitulos = await Promise.all(Object.keys(classificacao).map(async (p) => [`${p}/questoes.json`, ...(await capitulosDe(p)).map((n) => `${p}/capitulos/${n}`)]));
  return [
    'cronograma.mjs',
    `banco/${id}/classificacao.json`,
    `banco/${id}/incidencia.json`,
    `banco/${id}/itens.json`,
    'modelo/estilo.css', // muda a paginação do PDF
    ...capitulos.flat(),
    'catalogo.mjs',
    'modelo/montagem.mjs',
    'modelo/cronograma.html',
    'modelo/plano.mjs',
    ...DA_ENTRADA,
  ];
}
