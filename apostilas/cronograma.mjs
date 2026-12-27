// Cronograma de estudos do concurso: um bloco por capítulo das apostilas que caem no edital.
// Sai cifrado, abre com o mesmo login das apostilas (gerar.mjs --publicar). O calendário é montado na própria
// página (modelo/plano.mjs), então mudar o começo ou o ritmo não pede publicação nova.
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BANCOS, FORA } from './banco/montar.mjs';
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

const ENTIDADES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const soTexto = (html) => html.replace(/<[^>]+>/g, ' ').replace(/&([a-z]+);/g, (todo, nome) => ENTIDADES[nome] ?? todo).replace(/\s+/g, ' ').trim();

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
export async function montarCronograma(id, apostilas) {
  const banco = BANCOS.find((b) => b.id === id);
  if (!banco || !PROVAS_DO_CARGO[id]) throw new Error(`cronograma desconhecido: ${id}`);
  const classificacao = await lerJson('banco', id, 'classificacao.json');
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
      const partes = Math.ceil(soTexto(html).split(' ').length / PALAVRAS_POR_BLOCO);
      for (let p = 1; p <= partes; p++) {
        blocos.push({
          id: `${pasta.slice(0, 2)}-${capitulo.slice(0, 2)}${p > 1 ? `-${p}` : ''}`,
          g: grupoDe(apostila.numero),
          a: apostila.numero,
          t: titulo,
          item,
          ...(partes > 1 && { parte: `${p} de ${partes}` }),
        });
      }
    }
  }
  const de = (g) => blocos.filter((b) => b.g === g);
  return { id, titulo: banco.titulo, edital: banco.edital, prova: PROVAS_DO_CARGO[id], blocos: [...misturar(de('ti')), ...de('pt'), ...de('dir')] };
}

// Arquivos que mudam o cronograma: se algum mudar, ele é cifrado de novo.
export async function arquivosDoCronograma(id) {
  const classificacao = await lerJson('banco', id, 'classificacao.json');
  const capitulos = await Promise.all(Object.keys(classificacao).map(async (p) => [`${p}/questoes.json`, ...(await capitulosDe(p)).map((n) => `${p}/capitulos/${n}`)]));
  return [
    'cronograma.mjs',
    `banco/${id}/classificacao.json`,
    ...capitulos.flat(),
    'catalogo.mjs',
    'modelo/montagem.mjs',
    'modelo/cronograma.html',
    'modelo/plano.mjs',
    ...DA_ENTRADA,
  ];
}
