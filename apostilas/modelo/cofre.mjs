// Cofre das apostilas: o GitHub cifra com a chave pública (sem precisar da senha) e o navegador
// abre com a senha. Sem acesso a disco nem rede: o gerador embute este arquivo nas páginas publicadas.
// Formato do arquivo cifrado: "VTI1" + tamanho do embrulho (2 bytes) + embrulho RSA da chave AES
// + iv (12 bytes) + conteúdo em AES-256-GCM.

export const MAGICA = 'VTI1';
export const RSA = { name: 'RSA-OAEP', hash: 'SHA-256' };
const sutil = () => globalThis.crypto.subtle;
const aleatorio = (n) => globalThis.crypto.getRandomValues(new Uint8Array(n));

export const paraB64 = (bytes) => {
  let texto = '';
  for (let i = 0; i < bytes.length; i += 0x8000) texto += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(texto);
};
export const deB64 = (texto) => Uint8Array.from(atob(texto), (c) => c.charCodeAt(0));

async function chaveDaSenha(senha, sal, iteracoes) {
  const base = await sutil().importKey('raw', new TextEncoder().encode(senha.normalize('NFC')), 'PBKDF2', false, ['deriveKey']);
  return sutil().deriveKey({ name: 'PBKDF2', hash: 'SHA-256', salt: sal, iterations: iteracoes }, base, { name: 'AES-GCM', length: 256 }, false, ['encrypt', 'decrypt']);
}

// Guarda a chave privada cifrada com a senha. Trocar a senha não muda os arquivos já cifrados.
export async function guardarPrivada(pkcs8, senha, iteracoes = 600000) {
  const sal = aleatorio(16);
  const iv = aleatorio(12);
  const cifra = new Uint8Array(await sutil().encrypt({ name: 'AES-GCM', iv }, await chaveDaSenha(senha, sal, iteracoes), pkcs8));
  return { cifra: paraB64(cifra), iv: paraB64(iv), sal: paraB64(sal), iteracoes };
}

export async function criarChave(senha, iteracoes = 600000) {
  const par = await sutil().generateKey({ ...RSA, modulusLength: 3072, publicExponent: new Uint8Array([1, 0, 1]) }, true, ['encrypt', 'decrypt']);
  const publica = new Uint8Array(await sutil().exportKey('spki', par.publicKey));
  const privada = new Uint8Array(await sutil().exportKey('pkcs8', par.privateKey));
  return { versao: 1, publica: paraB64(publica), privada: await guardarPrivada(privada, senha, iteracoes) };
}

// Senha errada dá erro com a mensagem 'senha'.
export async function abrirPrivada(chave, senha, extraivel = false) {
  const { cifra, iv, sal, iteracoes } = chave.privada;
  let pkcs8;
  try {
    pkcs8 = await sutil().decrypt({ name: 'AES-GCM', iv: deB64(iv) }, await chaveDaSenha(senha, deB64(sal), iteracoes), deB64(cifra));
  } catch {
    throw new Error('senha');
  }
  return extraivel ? new Uint8Array(pkcs8) : sutil().importKey('pkcs8', pkcs8, RSA, false, ['decrypt']);
}

export async function cifrar(bytes, chave) {
  const publica = await sutil().importKey('spki', deB64(chave.publica), RSA, false, ['encrypt']);
  const segredo = aleatorio(32);
  const iv = aleatorio(12);
  const embrulho = new Uint8Array(await sutil().encrypt(RSA, publica, segredo));
  const aes = await sutil().importKey('raw', segredo, 'AES-GCM', false, ['encrypt']);
  const dados = new Uint8Array(await sutil().encrypt({ name: 'AES-GCM', iv }, aes, bytes));
  const saida = new Uint8Array(6 + embrulho.length + 12 + dados.length);
  saida.set(new TextEncoder().encode(MAGICA), 0);
  saida.set([embrulho.length >> 8, embrulho.length & 255], 4);
  saida.set(embrulho, 6);
  saida.set(iv, 6 + embrulho.length);
  saida.set(dados, 18 + embrulho.length);
  return saida;
}

export async function abrir(bytes, privada) {
  if (new TextDecoder().decode(bytes.subarray(0, 4)) !== MAGICA) throw new Error('arquivo não é do cofre');
  const tamanho = (bytes[4] << 8) | bytes[5];
  const segredo = await sutil().decrypt(RSA, privada, bytes.subarray(6, 6 + tamanho));
  const aes = await sutil().importKey('raw', segredo, 'AES-GCM', false, ['decrypt']);
  const iv = bytes.subarray(6 + tamanho, 18 + tamanho);
  return new Uint8Array(await sutil().decrypt({ name: 'AES-GCM', iv }, aes, bytes.subarray(18 + tamanho)));
}
