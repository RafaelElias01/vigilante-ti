// Regra do dono (2026-12-09): só vaga de NÍVEL SUPERIOR em TI que aceite TECNÓLOGO.
// Vaga que exige bacharelado não serve; nível médio/técnico e professor também não.
// Devolve a situação de um cargo que já foi reconhecido como de TI:
//   'tecnologo' -> o próprio texto cita tecnólogo
//   'conferir'  -> superior (ou nível não informado) e o diploma só está no edital
//   'fora'      -> não serve (com o motivo)

import { normalizar } from './texto.mjs';

const TECNOLOGO = /\btecnolog[oa]s?\b|curso superior de tecnologia/;
const BACHARELADO = /\bbacharel/;

export function classificarVaga({ nome, grupo = '' }, frases = []) {
  const n = normalizar(nome);
  const g = normalizar(grupo);
  const base = n.split('(')[0].trim();
  // Frases da notícia que citam este cargo pelo nome (onde pode estar o requisito).
  const sobreOCargo = base ? frases.map(normalizar).filter((f) => f.includes(base)) : [];
  const tudo = [n, g, ...sobreOCargo].join(' | ');
  const citaTecnologo = TECNOLOGO.test(tudo);
  const fora = (motivo) => ({ nome, situacao: 'fora', motivo });

  if (/\b(professora?|docente|instrutora?)\b/.test(n)) return fora('vaga de professor');
  const superior = /superior/.test(`${n} ${g}`);
  if (!superior && !citaTecnologo) {
    if (/^(tecnico|auxiliar|assistente|agente|operador|monitor|estagiari)/.test(n)) return fora('nível médio ou técnico');
    if (/\b(medio|tecnico|fundamental)\b/.test(g)) return fora('nível médio ou técnico');
  }
  if (BACHARELADO.test(tudo) && !citaTecnologo) return fora('exige bacharelado');
  if (/\bengenheir[oa]\b/.test(n)) return fora('cargo de engenheiro exige bacharelado');
  if (citaTecnologo) return { nome, situacao: 'tecnologo', motivo: 'o texto cita tecnólogo' };
  return { nome, situacao: 'conferir', motivo: 'confira no edital se aceita diploma de tecnólogo' };
}
