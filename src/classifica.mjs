// Regra do dono (2026-12-09): só vaga de NÍVEL SUPERIOR em TI que aceite TECNÓLOGO.
// Vaga que exige bacharelado não serve; nível médio/técnico e professor também não.
// Devolve a situação de um cargo que já foi reconhecido como de TI:
//   'tecnologo' -> o próprio texto cita tecnólogo
//   'conferir'  -> superior (ou nível não informado) e o diploma só está no edital
//   'fora'      -> não serve (com o motivo)

import { normalizar } from './texto.mjs';

const TECNOLOGO = /\btecnolog[oa]s?\b|curso superior de tecnologia/;
const BACHARELADO = /\bbacharel/;

// O parágrafo antes da lista só vale como nível se for um rótulo curto de UM nível
// ("Nível superior"); frase de abertura com vários níveis é ignorada.
function rotuloDeNivel(g) {
  const superior = /\bsuperior\b/.test(g);
  const abaixo = /\b(medio|tecnico|fundamental)\b/.test(g);
  const eRotulo = g.length <= 60 && /\b(nivel|niveis|ensino|medio|fundamental|superior)\b/.test(g);
  return eRotulo && !(superior && abaixo) ? g : '';
}

export function classificarVaga({ nome, grupo = '' }, frases = []) {
  const n = normalizar(nome);
  const g = rotuloDeNivel(normalizar(grupo));
  // Tira só o parêntese de contagem ("(2 vagas)"); "(Tecnologia da Informação)" fica.
  const base = n.replace(/\([^)]*(vaga|cadastro|reserva|\d)[^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  // Frases da notícia que citam este cargo pelo nome (onde pode estar o requisito).
  const sobreOCargo = base ? frases.map(normalizar).filter((f) => f.includes(base)) : [];
  const tudo = [n, g, ...sobreOCargo].join(' | ');
  const citaTecnologo = TECNOLOGO.test(tudo);
  const fora = (motivo) => ({ nome, situacao: 'fora', motivo });

  if (/\b(professor(a|es|as)?|docentes?|instrutor(a|es|as)?)\b/.test(n)) return fora('vaga de professor');
  const superior = /superior/.test(`${n} ${g}`);
  if (!superior && !citaTecnologo) {
    if (/^(tecnicos?|auxiliar(es)?|assistentes?|agentes?|operador(es)?|monitor(es)?|estagiari)\b|^estagiari/.test(n)) return fora('nível médio ou técnico');
    if (/\b(medio|tecnico|fundamental)\b/.test(g)) return fora('nível médio ou técnico');
  }
  if (BACHARELADO.test(tudo) && !citaTecnologo) return fora('exige bacharelado');
  if (/\bengenheir[oa]s?\b/.test(n)) return fora('cargo de engenheiro exige bacharelado');
  if (citaTecnologo) return { nome, situacao: 'tecnologo', motivo: 'o texto cita tecnólogo' };
  return { nome, situacao: 'conferir', motivo: 'confira no edital se aceita diploma de tecnólogo' };
}
