// Regra do dono (2026-12-09): só vaga de NÍVEL SUPERIOR em TI que aceite TECNÓLOGO.
// Vaga que exige bacharelado não serve; nível médio/técnico e professor também não.
// Devolve a situação de um cargo que já foi reconhecido como de TI:
//   'tecnologo' -> o próprio texto cita tecnólogo
//   'conferir'  -> superior (ou nível não informado) e o diploma só está no edital
//   'fora'      -> não serve (com o motivo)

import { normalizar } from './texto.mjs';

// "curso superior de Tecnologia da Informação" é só o nome da área: não conta.
const TECNOLOGO = /\btecnolog[oa]s?\b|curso superior de tecnologia(?! d[ae] informacao)/;
const NAO_ACEITA = 'nao (serao |sao |sera |e )?(aceit|admitid)';
const RECUSA_TECNOLOGO = new RegExp(
  `${NAO_ACEITA}[^.;]*(${TECNOLOGO.source})|(${TECNOLOGO.source})[^.;]*${NAO_ACEITA}`,
);
const BACHARELADO = /\bbacharel/;

// O parágrafo antes da lista só vale como nível se for um rótulo curto de UM nível
// ("Nível superior"); frase de abertura com vários níveis é ignorada.
function rotuloDeNivel(g) {
  const superior = /\bsuperior\b/.test(g);
  const abaixo = /\b(medio|tecnico|fundamental)\b/.test(g);
  const eRotulo = g.length <= 60 && /\b(nivel|niveis|ensino|medio|fundamental|superior)\b/.test(g);
  return eRotulo && !(superior && abaixo) ? g : '';
}

const LOGO_REQUISITO =
  /^\s*(\([^)]*\))?\s*[,:–-]?\s*(exige|exigid|requer|o requisito|requisito|e exigid|e necessari|e preciso|serao aceit|nao |bacharel|tecnolog|curso|graduacao|diploma|com (bacharel|graduacao|diploma|curso|tecnolog))/;

export function classificarVaga({ nome, grupo = '' }, frases = []) {
  const n = normalizar(nome);
  const g = rotuloDeNivel(normalizar(grupo));
  // Tira só o parêntese de contagem ("(2 vagas)"); "(Tecnologia da Informação)" fica.
  const base = n.replace(/\([^)]*(vaga|cadastro|reserva|\d)[^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  // Requisito só vale se vier LOGO DEPOIS do nome do cargo ("Para X, exige-se...").
  // Frase que segue falando de outro cargo é ignorada: na dúvida, "conferir".
  const sobreOCargo = base
    ? frases
        .map(normalizar)
        .filter((f) => f.includes(base))
        .map((f) => f.slice(f.indexOf(base) + base.length).split(';')[0])
        .filter((resto) => LOGO_REQUISITO.test(resto))
    : [];
  const tudo = [n, g, ...sobreOCargo].join(' | ');
  const citaTecnologo = TECNOLOGO.test(tudo);
  const fora = (motivo) => ({ nome, situacao: 'fora', motivo });

  if (/\b(professor(a|es|as)?|docentes?|instrutor(a|es|as)?|educador(a|es|as)?|oficineir[oa]s?|facilitador(a|es|as)?)\b/.test(n)) return fora('vaga de professor ou função de ensino');
  const superior = /superior/.test(`${n} ${g}`);
  if (!superior && !citaTecnologo) {
    if (/^(tecnicos?|auxiliar(es)?|assistentes?|agentes?|operador(es)?|monitor(es)?|estagiari)\b|^estagiari/.test(n)) return fora('nível médio ou técnico');
    if (/\b(medio|tecnico|fundamental)\b/.test(g)) return fora('nível médio ou técnico');
  }
  if (RECUSA_TECNOLOGO.test(tudo)) return fora('a notícia diz que não aceita tecnólogo');
  if (BACHARELADO.test(tudo) && !citaTecnologo) return fora('exige bacharelado');
  if (/\bengenheir[oa]s?\b/.test(n)) return fora('cargo de engenheiro exige bacharelado');
  if (citaTecnologo) return { nome, situacao: 'tecnologo', motivo: 'o texto cita tecnólogo' };
  return { nome, situacao: 'conferir', motivo: 'confira no edital se aceita diploma de tecnólogo' };
}
