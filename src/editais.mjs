// Dados conferidos À MÃO no edital oficial (config/editais.json), por endereço da notícia.
// Quando existem, valem no lugar do que foi copiado da notícia. Não acessa rede nem disco.

import { normalizar } from './texto.mjs';
import { dataIso, inscricaoAberta } from './vigia.mjs';

const SITUACAO = { sim: 'tecnologo', nao: 'fora', conferir: 'conferir' };
const MOTIVO = {
  sim: 'o edital aceita tecnólogo',
  nao: 'o edital não aceita tecnólogo',
  conferir: 'o edital não diz se aceita tecnólogo',
};
const ehHttps = (s) => typeof s === 'string' && /^https:\/\/\S+$/.test(s);
const texto = (s) => typeof s === 'string' && s.trim() !== '';
const NOTICIA = 'https://www.pciconcursos.com.br/noticias/';

// Título de notícia que muda o concurso: suspensão, cancelamento, retificação, novo prazo.
const ALERTA = /\b(suspen|cancel|reabert|reabr|prorrog|retific|anul|adiad|adiament)|\badia\b/;
export const temAlerta = (titulo) => ALERTA.test(normalizar(titulo));
// Depois disso, a conferência do edital é considerada velha.
export const DIAS_DE_CONFERENCIA = 7;
export function diasDesdeConferencia(edital, hoje) {
  return Math.round((Date.parse(`${hoje}T00:00:00Z`) - Date.parse(`${edital.conferidoEm}T00:00:00Z`)) / 864e5);
}

// Lista de problemas do arquivo; vazia = pode publicar.
export function validarEditais(editais) {
  const erros = [];
  for (const [url, e] of Object.entries(editais)) {
    const erro = (m) => erros.push(`${url}: ${m}`);
    // Endereço digitado errado não casaria com concurso nenhum, em silêncio.
    if (!url.startsWith(NOTICIA) || url.endsWith('/')) erro(`o endereço deve ser o da notícia (${NOTICIA}...)`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(e.conferidoEm || '')) erro('conferidoEm deve ser aaaa-mm-dd');
    if (!dataIso(e.inscricaoAte)) erro('inscricaoAte deve ser dd/mm/aaaa');
    if (!ehHttps(e.editalUrl)) erro('editalUrl deve começar com https://');
    if (e.suspenso && !(texto(e.suspenso.motivo) && ehHttps(e.suspenso.fonte))) erro('suspenso precisa de motivo e de fonte https://');
    if (e.aviso && !(texto(e.aviso.texto) && dataIso(e.aviso.ate))) erro('aviso precisa de texto e de ate (dd/mm/aaaa)');
    if (!Array.isArray(e.cargos) || e.cargos.length === 0) {
      erro('sem cargos');
      continue;
    }
    for (const c of e.cargos) {
      if (!texto(c.nome)) erro('cargo sem nome');
      if (!Object.hasOwn(SITUACAO, c.aceitaTecnologo)) erro(`${c.nome}: aceitaTecnologo deve ser sim, nao ou conferir`);
      // Sem a frase do edital não há como conferir a decisão.
      if (!texto(c.requisito)) erro(`${c.nome}: falta o requisito copiado do edital`);
    }
  }
  return erros;
}

// A suspensão ou a retificação costuma sair como OUTRA notícia: liga pelo órgão.
function comAlerta(c, estado, hoje) {
  const outra = Object.values(estado).find((o) => o.url !== c.url && o.uf === c.uf && o.orgao === c.orgao
    && o.ultimoVisto === hoje && temAlerta(o.titulo));
  return outra ? { ...c, alerta: { titulo: outra.titulo, url: outra.url } } : c;
}

function conferido(concurso, edital) {
  const vagas = edital.cargos.map((c) => ({
    nome: c.nome,
    situacao: SITUACAO[c.aceitaTecnologo],
    motivo: MOTIVO[c.aceitaTecnologo],
    dados: c,
  }));
  return { ...concurso, vagas, edital };
}

// O edital manda: todo concurso conferido que está na lista de hoje e com inscrição
// aberta entra pelo edital, mesmo que a notícia tenha sido lida como "talvez",
// "fora", sem TI ou nem tenha sido aberta. O que passa a servir é avisado uma vez.
export function aplicarEditais(resultado, editais, hoje) {
  const semEdital = (lista) => lista.filter((c) => !Object.hasOwn(editais, c.url));
  const abertosTI = semEdital(resultado.abertosTI);
  const talvez = semEdital(resultado.talvez);
  const fora = semEdital(resultado.fora);
  const novosTI = semEdital(resultado.novosTI);
  const jaNovos = new Set(resultado.novosTI.map((c) => c.url));
  for (const c of Object.values(resultado.estado.concursos)) {
    if (!Object.hasOwn(editais, c.url) || c.ultimoVisto !== hoje || !inscricaoAberta(c, hoje)) continue;
    const novo = conferido(c, editais[c.url]);
    // Suspenso não aparece como aberto, nem é avisado como vaga nova.
    if (novo.edital.suspenso) {
      // Sem aviso enquanto suspenso: se a suspensão cair, a vaga é anunciada.
      if (jaNovos.has(c.url)) c.avisadoEm = null;
      fora.push({ ...novo, vagas: novo.vagas.map((v) => ({ ...v, situacao: 'fora', motivo: `suspenso: ${novo.edital.suspenso.motivo}` })) });
      continue;
    }
    if (!novo.vagas.some((v) => v.situacao !== 'fora')) {
      fora.push(novo);
      continue;
    }
    const avisar = !c.avisadoEm || jaNovos.has(c.url);
    if (avisar) c.avisadoEm = hoje; // o mesmo objeto do estado salvo
    const pronto = { ...novo, avisadoEm: c.avisadoEm };
    abertosTI.push(pronto);
    if (avisar) novosTI.push(pronto);
  }
  const alertar = (lista) => lista.map((c) => comAlerta(c, resultado.estado.concursos, hoje));
  return { ...resultado, abertosTI: alertar(abertosTI), talvez: alertar(talvez), fora, novosTI: alertar(novosTI) };
}
