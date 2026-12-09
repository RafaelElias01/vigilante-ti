// Núcleo do vigia: lê as fontes, filtra RS/SC/PR e TI, lembra o que já viu.
// Não faz leitura/escrita de disco nem rede direto: recebe `buscar` e `dormir`
// por parâmetro, para o teste rodar sem internet.

import { criarFiltro } from './filtro.mjs';
import { lerListaPci, lerNoticiaPci } from './fontes/pci.mjs';

const LEITORES = {
  'pci-lista': { lista: lerListaPci, noticia: lerNoticiaPci },
};

export const ESTADO_VAZIO = Object.freeze({ versao: 1, concursos: {} });

// "06/01/2027" -> "2027-01-06" (ou '' se não for data válida)
export function dataIso(ddmmaaaa) {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(ddmmaaaa || '');
  if (!m) return '';
  const [, d, mes, a] = m;
  const dt = new Date(`${a}-${mes}-${d}T00:00:00Z`);
  return dt.getUTCDate() === Number(d) && dt.getUTCMonth() + 1 === Number(mes) ? `${a}-${mes}-${d}` : '';
}

function somarDias(iso, dias) {
  const dt = new Date(`${iso}T00:00:00Z`);
  dt.setUTCDate(dt.getUTCDate() + dias);
  return dt.toISOString().slice(0, 10);
}

/**
 * @param {object} p
 * @param {object} p.config     conteúdo de config/vigia.json
 * @param {object} p.estado     estado anterior ({ versao, concursos })
 * @param {(url:string)=>Promise<string>} p.buscar  baixa uma página e devolve o HTML
 * @param {(ms:number)=>Promise<void>} [p.dormir]   pausa entre pedidos
 * @param {string} p.hoje       data de hoje, "aaaa-mm-dd" (horário de Brasília)
 */
export async function rodar({ config, estado, buscar, dormir = async () => {}, hoje }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(hoje || '')) throw new Error('hoje deve ser aaaa-mm-dd');
  const ufs = new Set((config.ufs || []).map((u) => u.toUpperCase()));
  const filtro = criarFiltro(config);
  const concursos = structuredClone(estado?.concursos || {});
  const falhas = [];
  const fila = [];
  let totalLista = 0;

  for (const fonte of config.fontes || []) {
    const leitor = LEITORES[fonte.tipo];
    if (!leitor) throw new Error(`fonte ${fonte.id}: tipo desconhecido "${fonte.tipo}"`);
    const itens = leitor.lista(await buscar(fonte.url));
    if (itens.length === 0) {
      // Página veio mas nada foi lido: o site provavelmente mudou o HTML.
      throw new Error(`fonte ${fonte.id}: lista vazia (o HTML do site mudou?) ${fonte.url}`);
    }
    totalLista += itens.length;

    for (const item of itens) {
      if (!ufs.has(item.uf)) continue;
      const antigo = concursos[item.url];
      if (antigo && antigo.situacao !== 'pendente') {
        antigo.inscricaoAte = item.inscricaoAte || antigo.inscricaoAte;
        continue;
      }
      const registro = {
        fonte: fonte.id,
        url: item.url,
        orgao: item.orgao,
        titulo: item.titulo,
        uf: item.uf,
        resumo: item.resumo,
        inscricaoAte: item.inscricaoAte,
        primeiroVisto: antigo?.primeiroVisto || hoje,
        situacao: 'pendente',
        cargosTI: [],
        avisadoEm: null,
      };
      concursos[item.url] = registro;
      const noResumo = filtro.palavrasEncontradas(`${item.titulo} · ${item.resumo}`);
      if (noResumo.length) {
        registro.situacao = 'ti';
        registro.cargosTI = [`(no resumo: ${noResumo.join(', ')})`];
      } else {
        fila.push({ registro, leitor });
      }
    }
  }

  // Abre a notícia de quem diz só "Vários Cargos". Limite por rodada para não
  // pesar no site; o resto fica "pendente" e é aberto na próxima rodada.
  const max = config.maxNoticiasPorRodada ?? 40;
  const pausa = config.pausaEntrePedidosMs ?? 1500;
  for (const [i, { registro, leitor }] of fila.slice(0, max).entries()) {
    if (i > 0) await dormir(pausa);
    try {
      const noticia = leitor.noticia(await buscar(registro.url));
      if (!noticia.texto) throw new Error('notícia sem corpo (o HTML do site mudou?)');
      let cargosTI = filtro.cargosDeTI(noticia.cargos);
      if (cargosTI.length === 0 && noticia.cargos.length === 0) {
        const achadas = filtro.palavrasEncontradas(noticia.texto);
        if (achadas.length) cargosTI = [`(no texto: ${achadas.join(', ')})`];
      }
      registro.situacao = cargosTI.length ? 'ti' : 'sem-ti';
      registro.cargosTI = cargosTI;
    } catch (erro) {
      falhas.push({ url: registro.url, erro: String(erro?.message || erro) });
    }
  }

  // Esquece concursos com inscrição encerrada há mais de 30 dias.
  const limite = somarDias(hoje, -30);
  for (const [url, c] of Object.entries(concursos)) {
    const fim = dataIso(c.inscricaoAte);
    if (fim && fim < limite) delete concursos[url];
  }

  const novosTI = [];
  for (const c of Object.values(concursos)) {
    if (c.situacao === 'ti' && !c.avisadoEm) {
      c.avisadoEm = hoje;
      novosTI.push(c);
    }
  }
  const abertosTI = Object.values(concursos).filter((c) => {
    const fim = dataIso(c.inscricaoAte);
    return c.situacao === 'ti' && (!fim || fim >= hoje);
  });
  const pendentes = Object.values(concursos).filter((c) => c.situacao === 'pendente').length;

  return {
    estado: { versao: 1, concursos },
    novosTI,
    abertosTI,
    pendentes,
    falhas,
    totalLista,
  };
}
