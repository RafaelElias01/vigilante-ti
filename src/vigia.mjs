// Núcleo do vigia: lê as fontes, filtra RS/SC/PR e TI, lembra o que já viu.
// Não faz leitura/escrita de disco nem rede direto: recebe `buscar` e `dormir`
// por parâmetro, para o teste rodar sem internet.
//
// Situação de cada concurso no estado:
//   'pendente' -> ainda falta abrir a notícia (limite por rodada ou falha)
//   'ti'       -> há vaga de TI que serve (ou pode servir) a tecnólogo
//   'fora'     -> há TI, mas nenhuma serve (professor, nível médio, bacharelado)
//   'talvez'   -> TI só no texto corrido da notícia, sem lista de cargos
//   'sem-ti'   -> nada de TI

import { classificarVaga } from './classifica.mjs';
import { dividirFrases, extrairDetalhes } from './detalhes.mjs';
import { criarFiltro } from './filtro.mjs';
import { lerListaPci, lerNoticiaPci } from './fontes/pci.mjs';
import { normalizar } from './texto.mjs';

const LEITORES = {
  'pci-lista': { lista: lerListaPci, noticia: lerNoticiaPci },
};

const UFS_DO_BRASIL = new Set('AC AL AM AP BA CE DF ES GO MA MG MS MT PA PB PE PI PR RJ RN RO RR RS SC SE SP TO'.split(' '));

// <li> que é matéria de prova, não cargo.
const MATERIA = /\b(nocoes|conhecimentos?)\b|^informatica( basica)?$|^(lingua|matematica|raciocinio)\b/;
// Frase que, sozinha, já mostra que a menção a TI não serve.
const NAO_SERVE = /\b(professor(es|a|as)?|instrutor(es|a)?|docentes?|tecnicos? em|nivel medio|bacharel\w*)\b/;

// Separa "Professor, Analista de Sistemas e Técnico" em cargos, sem partir nomes
// como "Redes e Comunicação de Dados" (só corta o " e " antes de outro cargo).
const ENTRE_CARGOS =
  /[,;]| e (?=(?:professor|instrutor|analista|tecn[oó]logo|t[eé]cnico|programador|desenvolvedor|especialista|profissional|auxiliar|assistente|agente|engenheiro))/i;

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

export const inscricaoAberta = (c, hoje) => {
  const fim = dataIso(c.inscricaoAte);
  return !fim || fim >= hoje;
};

/**
 * @param {object} p
 * @param {object} p.config     conteúdo de config/vigia.json
 * @param {object} p.estado     estado anterior ({ versao, concursos })
 * @param {(url:string)=>Promise<string>} p.buscar  baixa uma página e devolve o HTML
 * @param {(ms:number)=>Promise<void>} [p.dormir]   pausa entre pedidos
 * @param {string} p.hoje       data de hoje, "aaaa-mm-dd" (horário de Brasília)
 * @param {string} [p.regra]    impressão digital da lógica; mudou, relê as notícias
 * @param {Record<string,string>} [p.prazos] fim da inscrição lido no edital, por endereço (dd/mm/aaaa)
 * @param {()=>number} [p.relogio]  milissegundos, para o limite de tempo da rodada
 */
export async function rodar({ config, estado, buscar, dormir = async () => {}, hoje, regra = '', prazos = {}, relogio = Date.now }) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(hoje || '')) throw new Error('hoje deve ser aaaa-mm-dd');
  const ufs = new Set((config.ufs || []).map((u) => u.toUpperCase()));
  const filtro = criarFiltro(config);
  const vago = criarFiltro({ palavrasTI: config.resumoVago || [] });
  const concursos = structuredClone(estado?.concursos || {});
  const falhas = [];
  const fila = [];
  const vistosAgora = new Set();
  let totalLista = 0;

  // Um pedido por vez, com pausa antes de todos menos o primeiro da rodada.
  const pausa = config.pausaEntrePedidosMs ?? 1500;
  let pedidos = 0;
  const buscarEducado = async (url) => {
    if (pedidos++ > 0) await dormir(pausa);
    return buscar(url);
  };

  // Esquece inscrição encerrada há mais de 30 dias e o que sumiu da lista há mais de 14.
  const limiteInscricao = somarDias(hoje, -30);
  const limiteSumico = somarDias(hoje, -14);
  const encerradoHaMuito = (inscricaoAte) => {
    const fim = dataIso(inscricaoAte);
    return Boolean(fim) && fim < limiteInscricao;
  };

  for (const fonte of config.fontes || []) {
    const leitor = LEITORES[fonte.tipo];
    if (!leitor) throw new Error(`fonte ${fonte.id}: tipo desconhecido "${fonte.tipo}"`);
    const itens = leitor.lista(await buscarEducado(fonte.url));
    if (itens.length === 0) {
      // Página veio mas nada foi lido: o site provavelmente mudou o HTML.
      throw new Error(`fonte ${fonte.id}: lista vazia (o HTML do site mudou?) ${fonte.url}`);
    }
    // UF sumida na maioria, ou nenhum concurso das nossas: o HTML mudou. Melhor parar
    // (a página antiga fica no ar) do que publicar "nenhuma vaga".
    const semUf = itens.filter((i) => !UFS_DO_BRASIL.has(i.uf)).length;
    if (semUf * 2 > itens.length || !itens.some((i) => ufs.has(i.uf))) {
      throw new Error(`fonte ${fonte.id}: UF não reconhecida (o HTML do site mudou?) ${fonte.url}`);
    }
    totalLista += itens.length;

    // Endereço repetido na lista: uma vez só, com o prazo mais distante.
    const unicos = new Map();
    for (const i of itens) {
      if (!ufs.has(i.uf)) continue;
      const outro = unicos.get(i.url);
      if (!outro || dataIso(i.inscricaoAte) > dataIso(outro.inscricaoAte)) unicos.set(i.url, i);
    }

    for (const lido of unicos.values()) {
      // Vale a data mais distante entre a do edital e a da lista (que pode ter prorrogado).
      const doEdital = Object.hasOwn(prazos, lido.url) ? prazos[lido.url] : '';
      const item = dataIso(doEdital) > dataIso(lido.inscricaoAte) ? { ...lido, inscricaoAte: doEdital } : lido;
      if (vistosAgora.has(item.url) || encerradoHaMuito(item.inscricaoAte)) continue;
      vistosAgora.add(item.url);
      const antigo = concursos[item.url];
      // O PCI retifica cargos e título depois de publicar: mudou, relê.
      const mudou = antigo && (antigo.titulo !== item.titulo || antigo.resumo !== item.resumo);
      if (antigo && antigo.situacao !== 'pendente' && antigo.regra === regra && !mudou) {
        antigo.inscricaoAte = item.inscricaoAte || antigo.inscricaoAte;
        antigo.ultimoVisto = hoje;
        continue;
      }
      // Releitura (regra mudou): mantém situação, vagas e detalhes antigos até a
      // notícia ser relida com sucesso, para nada sumir da página por uma falha.
      const registro = {
        situacao: 'pendente',
        vagas: [],
        detalhes: {},
        avisadoEm: null,
        regra: '',
        ...antigo,
        ...(mudou && { regra: '' }), // se a releitura falhar, tenta de novo na próxima rodada
        fonte: fonte.id,
        url: item.url,
        orgao: item.orgao,
        titulo: item.titulo,
        uf: item.uf,
        resumo: item.resumo,
        inscricaoAte: item.inscricaoAte || antigo?.inscricaoAte || '',
        primeiroVisto: antigo?.primeiroVisto || hoje,
        ultimoVisto: hoje,
      };
      concursos[item.url] = registro;
      const temTI = filtro.ehTI(`${item.titulo} · ${item.resumo}`);
      const alvo = { registro, leitor, item };
      // Toda notícia com TI é aberta (primeiro): é de lá que saem salário, horas etc.
      if (temTI) fila.unshift(alvo);
      // "Vários Cargos", "Analista"...: a área só aparece na notícia.
      else if (!item.cargosResumo || vago.ehTI(item.cargosResumo)) fila.push(alvo);
      // Resumo já diz os cargos ("Motorista, Servente") e nenhum é de TI.
      else Object.assign(registro, { situacao: 'sem-ti', vagas: [], detalhes: {}, regra });
    }
  }

  // Limite por rodada para não pesar no site; o resto fica "pendente" para a próxima.
  const max = config.maxNoticiasPorRodada ?? 40;
  const prazo = relogio() + (config.tempoMaxRodadaMs ?? 600_000);
  let tentadas = 0;
  for (const { registro, leitor, item } of fila.slice(0, max)) {
    if (relogio() > prazo) break;
    tentadas++;
    try {
      const noticia = leitor.noticia(await buscarEducado(registro.url));
      if (!noticia.texto) throw new Error('notícia sem corpo (o HTML do site mudou?)');
      const frases = dividirFrases(noticia.texto);
      delete registro.cargosLidos; // releitura: a lista antiga não vale mais
      let cargos = noticia.cargos.filter((c) => filtro.ehTI(c.nome) && !MATERIA.test(normalizar(c.nome)));
      // Notícia sem lista com TI, mas o resumo/título cita TI: usa o que o resumo diz.
      if (cargos.length === 0 && filtro.ehTI(`${item.titulo} · ${item.cargosResumo}`)) {
        const partes = (texto) => texto.split(ENTRE_CARGOS).map((s) => s.trim()).filter((s) => filtro.ehTI(s));
        const doResumo = partes(item.cargosResumo);
        const nomes = doResumo.length ? doResumo : partes(item.titulo);
        cargos = (nomes.length ? nomes : [item.titulo]).map((nome) => ({ nome, grupo: '' }));
      }
      if (cargos.length) {
        // A própria lista diz a escolaridade: sem "Superior", nada ali serve.
        const semSuperior = item.escolaridade && !/superior/i.test(item.escolaridade);
        registro.vagas = cargos.map((c) => {
          const vaga = classificarVaga(c, frases);
          return semSuperior && vaga.situacao === 'conferir'
            ? { ...vaga, situacao: 'fora', motivo: 'nível médio ou técnico' }
            : vaga;
        });
        registro.situacao = registro.vagas.some((v) => v.situacao !== 'fora') ? 'ti' : 'fora';
      } else {
        registro.vagas = [];
        // "informática" solta no texto costuma ser matéria de prova: não conta.
        const noTexto = filtro.palavrasEncontradas(noticia.texto).filter((p) => p !== 'informatica');
        const comTI = frases.filter((f) => filtro.palavrasEncontradas(f).some((p) => p !== 'informatica'));
        const serve = comTI.some((f) => {
          const n = normalizar(f);
          return /tecnolog[oa]s?\b/.test(n) || !NAO_SERVE.test(n);
        });
        registro.situacao = !noTexto.length ? 'sem-ti' : serve ? 'talvez' : 'fora';
        if (registro.situacao === 'sem-ti') registro.cargosLidos = noticia.cargos.slice(0, 60).map((c) => c.nome);
      }
      if (registro.situacao === 'ti' || registro.situacao === 'talvez') {
        registro.detalhes = extrairDetalhes(noticia.texto);
      }
      registro.regra = regra;
    } catch (erro) {
      falhas.push({ url: registro.url, erro: String(erro?.message || erro), passageira: Boolean(erro?.passageira) });
    }
  }

  // Com o site lento o tempo da rodada acaba antes de chegar a 10 falhas: aí bastam 3
  // falhas passageiras (página quebrada para sempre não conta).
  const estourou = tentadas < Math.min(fila.length, max);
  // Piso de 10: poucas páginas quebradas para sempre não podem travar a atualização.
  // Maioria falhando = site fora, bloqueando ou com HTML novo: melhor parar com
  // erro (a página antiga fica no ar) do que publicar uma lista vazia.
  const siteLento = estourou && falhas.filter((f) => f.passageira).length >= 3;
  if ((falhas.length >= 10 || siteLento) && falhas.length * 2 > tentadas) {
    throw new Error(`${falhas.length} de ${tentadas} notícias falharam: ${falhas[0].erro}`);
  }

  for (const [url, c] of Object.entries(concursos)) {
    const ultimo = c.ultimoVisto || c.primeiroVisto || hoje;
    if (encerradoHaMuito(c.inscricaoAte) || ultimo < limiteSumico) delete concursos[url];
  }

  // Avisa uma vez só, e só se a inscrição ainda está aberta; encerrado é marcado
  // como avisado em silêncio para não aparecer depois.
  const novosTI = [];
  for (const c of Object.values(concursos)) {
    if (c.situacao === 'ti' && !c.avisadoEm) {
      c.avisadoEm = hoje;
      if (inscricaoAberta(c, hoje)) novosTI.push(c);
    }
  }
  const atuais = Object.values(concursos).filter((c) => vistosAgora.has(c.url));
  const abertos = (situacao) => atuais.filter((c) => c.situacao === situacao && inscricaoAberta(c, hoje));

  return {
    estado: { versao: 1, concursos },
    novosTI,
    abertosTI: abertos('ti'),
    talvez: abertos('talvez'),
    fora: abertos('fora'),
    pendentes: atuais.filter((c) => c.situacao === 'pendente').length,
    falhas,
    totalLista,
  };
}
