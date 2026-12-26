// Refazer erros: a questão errada volta em 1, 7 e 30 dias. Fica só neste aparelho e vale
// para o simulado e o banco. O gerador embute este arquivo nas duas páginas.

export const ETAPAS = [1, 7, 30];
// Etapa igual a ETAPAS.length = aprendida: não volta mais.
const APRENDIDA = ETAPAS.length;
export const CHAVE_REVISAO = 'vigilante-revisao';

// Dia no fuso de quem estuda (AAAA-MM-DD, que dá para comparar como texto).
export function diaDeHoje(agora = new Date()) {
  const dois = (n) => String(n).padStart(2, '0');
  return `${agora.getFullYear()}-${dois(agora.getMonth() + 1)}-${dois(agora.getDate())}`;
}
export function somarDias(dia, quantos) {
  const data = new Date(`${dia}T12:00:00`);
  data.setDate(data.getDate() + quantos);
  return diaDeHoje(data);
}

export const vencida = (item, dia) => Boolean(item) && item.etapa < APRENDIDA && item.dia <= dia;

// Errou: volta para a primeira caixa. Acertou no dia marcado: avança. Acertar antes da hora não conta.
export function anotar(fila, id, acertou, dia) {
  if (!acertou) return { ...fila, [id]: { etapa: 0, dia: somarDias(dia, ETAPAS[0]) } };
  if (!vencida(fila[id], dia)) return fila;
  const etapa = fila[id].etapa + 1;
  return { ...fila, [id]: etapa < APRENDIDA ? { etapa, dia: somarDias(dia, ETAPAS[etapa]) } : { etapa } };
}

// Quantas há em cada caixa, quais são para hoje e quando vem a próxima, entre as questões desta página.
export function situacaoDaFila(fila, ids, dia) {
  const caixas = Array(APRENDIDA + 1).fill(0);
  const deHoje = [];
  let proxima = '';
  for (const id of ids) {
    const item = fila[id];
    if (!item) continue;
    caixas[item.etapa]++;
    if (vencida(item, dia)) deHoje.push(id);
    else if (item.dia && (!proxima || item.dia < proxima)) proxima = item.dia;
  }
  return { caixas, deHoje, proxima };
}

// Guarda no navegador. Com o armazenamento bloqueado, vale só enquanto a página estiver aberta.
export const filaDeRevisao = {
  dados: {},
  carregar() { try { this.dados = JSON.parse(localStorage.getItem(CHAVE_REVISAO) || '{}') || {}; } catch {} return this.dados; },
  mudar(troca) {
    this.carregar(); // outra aba pode ter gravado
    this.dados = troca(this.dados);
    try { localStorage.setItem(CHAVE_REVISAO, JSON.stringify(this.dados)); } catch {}
  },
  anotar(id, acertou) { this.mudar((fila) => anotar(fila, id, acertou, diaDeHoje())); },
  esquecer(ids) { this.mudar((fila) => Object.fromEntries(Object.entries(fila).filter(([id]) => !ids.includes(id)))); },
};

// O quadro com as caixas e o botão. "refazer" recebe os ids de hoje.
export function desenharRevisao(secao, ids, refazer) {
  const criar = (tag, texto, classe) => {
    const e = document.createElement(tag);
    if (texto !== undefined) e.textContent = texto;
    if (classe) e.className = classe;
    return e;
  };
  const { caixas, deHoje, proxima } = situacaoDaFila(filaDeRevisao.carregar(), ids, diaDeHoje());
  const titulo = criar('h2', 'Refazer erros');
  const lista = criar('ul', undefined, 'caixas');
  [['um', 'volta em 1 dia'], ['sete', 'em 7 dias'], ['trinta', 'em 30 dias'], ['ok', 'aprendidas']].forEach(([classe, nome], i) => {
    const caixa = criar('li', undefined, classe);
    caixa.append(criar('strong', String(caixas[i])), criar('span', nome));
    lista.append(caixa);
  });
  const botao = criar('button', deHoje.length ? `Refazer agora (${deHoje.length} para hoje)` : 'Nada para refazer hoje');
  botao.type = 'button';
  botao.disabled = !deHoje.length;
  botao.addEventListener('click', () => refazer(deHoje));
  const data = proxima && `${proxima.slice(8)}/${proxima.slice(5, 7)}`;
  const aviso = criar('p', data && !deHoje.length
    ? `Próxima revisão: ${data}.`
    : 'Errou, a questão entra na fila. Acertou no dia marcado, avança uma caixa. Errou de novo, volta ao começo.');
  secao.replaceChildren(titulo, lista, botao, aviso);
}
