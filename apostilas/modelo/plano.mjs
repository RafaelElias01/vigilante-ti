// Calendário do cronograma. Sem tela nem disco: o gerador embute este arquivo na página e o teste usa direto.
// O plano não cobra atraso: o que não foi marcado como feito volta para os próximos dias.

export const PADRAO = { inicio: '2026-12-28', porDia: 2 };
export const MINUTOS_POR_BLOCO = 25;

// [minutos de leitura, minutos de questões] de um bloco: 1 min por questão, com um piso.
export function tempoDe(b) {
  if (b.g === 'rev') return [MINUTOS_POR_BLOCO, 0];
  if (!b.questoes.length) return [b.revisao ? 10 : MINUTOS_POR_BLOCO, 0];
  return [b.revisao ? 10 : 15, Math.max(b.revisao ? 15 : 10, b.questoes.length)];
}
export const minutosDe = (b) => tempoDe(b)[0] + tempoDe(b)[1];

// Segunda (1) a sexta (5): que matéria entra em cada bloco do dia. ti = Específicos, pt = Português, dir = Direito.
export const GRADE = {
  1: { 1: ['ti'], 2: ['pt'], 3: ['ti'], 4: ['dir'], 5: ['ti'] },
  2: { 1: ['ti', 'pt'], 2: ['ti', 'dir'], 3: ['ti', 'ti'], 4: ['ti', 'pt'], 5: ['ti', 'dir'] },
  3: { 1: ['ti', 'ti', 'pt'], 2: ['ti', 'ti', 'dir'], 3: ['ti', 'ti', 'ti'], 4: ['ti', 'ti', 'pt'], 5: ['ti', 'ti', 'dir'] },
};

const meioDia = (iso) => Date.parse(`${iso}T12:00:00Z`);
export const somarDias = (iso, n) => new Date(meioDia(iso) + n * 86400000).toISOString().slice(0, 10);
export const diaDaSemana = (iso) => new Date(meioDia(iso)).getUTCDay();
export const segundaDe = (iso) => somarDias(iso, -((diaDaSemana(iso) + 6) % 7));
export const dataValida = (iso) => /^\d{4}-\d{2}-\d{2}$/.test(iso ?? '') && !Number.isNaN(meioDia(iso)) && somarDias(iso, 0) === iso;

// Sábado: rever erros; na outra metade, discursiva e prova real em semanas alternadas.
function sabado(data, inicio, porDia, feitos) {
  const semana = Math.round((meioDia(segundaDe(data)) - meioDia(segundaDe(inicio))) / (7 * 86400000));
  const tipos = porDia === 1 ? [['erros', 'discursiva', 'prova'][semana % 3]] : ['erros', semana % 2 ? 'prova' : 'discursiva'];
  return tipos.map((tipo) => ({ id: `sab-${data}-${tipo}`, g: 'rev', tipo, feito: Boolean(feitos[`sab-${data}-${tipo}`]) }));
}

// Devolve [{ data, itens: [{ ...bloco, feito }] }] de hoje (ou do começo escolhido) até o fim dos Específicos.
// Português e Direito são menores: quando acabam, voltam em segunda passada ("revisao").
export function planejar(blocos, { inicio, porDia, feitos, hoje }) {
  const filas = { ti: [], pt: [], dir: [] };
  for (const b of blocos) if (!feitos[b.id]) filas[b.g].push(b);
  const volta = { pt: 1, dir: 1 };
  const proximo = (g) => {
    if (!filas[g].length && g !== 'ti') {
      // Procura a primeira volta que ainda tem algo por fazer.
      const todos = blocos.filter((b) => b.g === g);
      while (todos.length && !filas[g].length) {
        const n = ++volta[g];
        filas[g] = todos.map((b) => ({ ...b, id: `${b.id}~${n}`, revisao: true })).filter((b) => !feitos[b.id]);
      }
    }
    return filas[g].shift();
  };
  // Feitos hoje continuam na tela de hoje e ocupam o lugar deles.
  const deHoje = Object.keys(feitos)
    .filter((id) => feitos[id] === hoje)
    .map((id) => {
      const [base, n] = id.split('~');
      const b = blocos.find((x) => x.id === base);
      return b && { ...b, id, revisao: Boolean(n), feito: true };
    })
    .filter(Boolean);
  const dias = [];
  // Quem adiantou um bloco num domingo ou antes do começo também o vê na tela de hoje.
  const primeiro = inicio > hoje && !deHoje.length ? inicio : hoje;
  for (let data = primeiro, n = 0; n < 1000; data = somarDias(data, 1), n++) {
    const feitosNoDia = data === hoje ? deHoje : [];
    if (!filas.ti.length && !feitosNoDia.length) break;
    const semana = diaDaSemana(data);
    if (semana === 0 || data < inicio) {
      if (feitosNoDia.length) dias.push({ data, itens: feitosNoDia });
      continue;
    }
    const itens = [...feitosNoDia];
    if (semana === 6) {
      if (filas.ti.length) itens.push(...sabado(data, inicio, porDia, feitos));
    } else {
      const vagas = [...GRADE[porDia][semana]];
      for (const b of feitosNoDia) {
        const i = vagas.indexOf(b.g);
        if (i >= 0) vagas.splice(i, 1);
        else vagas.pop();
      }
      for (const g of vagas) {
        const b = proximo(g) ?? proximo('ti');
        if (b) itens.push({ ...b, feito: false });
      }
    }
    if (itens.length) dias.push({ data, itens });
  }
  return dias;
}
