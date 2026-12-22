// Pede uma página com até 2 novas tentativas, só para falha passageira (rede, tempo
// esgotado, 429 ou 5xx). Quem faz o pedido e quem espera vêm de fora (testável sem rede).
const ESPERAS_MS = [5_000, 15_000];
const MAIOR_ESPERA_MS = 60_000;

// Retry-After vem em segundos ou como data HTTP.
function esperaPedida(valor) {
  if (!valor) return 0;
  const ms = /^\s*\d+\s*$/.test(valor) ? Number(valor) * 1000 : Date.parse(valor) - Date.now();
  return ms > 0 ? ms : 0;
}

export async function buscarComRetentativa(url, { pedir, dormir, esperas = ESPERAS_MS }) {
  for (let tentativa = 0; ; tentativa++) {
    let falha;
    let pedidaMs = 0;
    try {
      const resp = await pedir(url);
      if (resp.ok) return await resp.text();
      falha = new Error(`HTTP ${resp.status} em ${url}`);
      if (resp.status !== 429 && resp.status < 500) throw Object.assign(falha, { definitiva: true });
      pedidaMs = esperaPedida(resp.headers?.get('retry-after'));
    } catch (e) {
      falha = e;
    }
    // O site pediu uma espera longa: desistir é mais educado do que insistir antes da hora.
    if (falha.definitiva) throw falha;
    // Rede, tempo esgotado, 429 ou 5xx: o vigia distingue de página quebrada.
    if (tentativa >= esperas.length || pedidaMs > MAIOR_ESPERA_MS) throw Object.assign(falha, { passageira: true });
    await dormir(Math.max(esperas[tentativa], pedidaMs));
  }
}
