// Cofre das apostilas: o GitHub cifra com a chave pública (sem precisar da senha) e o navegador
// abre com a senha. Sem acesso a disco nem rede: o gerador embute este arquivo nas páginas publicadas.
// Dois formatos de arquivo cifrado, e os dois continuam abrindo:
//   VTI1 (chave.json, a senha única de antes): "VTI1" + tamanho do embrulho (2 bytes) + embrulho RSA
//        da chave AES + iv (12 bytes) + conteúdo em AES-256-GCM.
//   VTI2 (depois que o painel é ativado): "VTI2" + id da chave (8 bytes) + selo (ver "selar").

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

// ---- Chaves P-256 (logins, chave de conteúdo do VTI2) ----
const P256 = { name: 'ECDH', namedCurve: 'P-256' };
const texto = (t) => new TextEncoder().encode(t);
export const juntar = (...partes) => {
  const saida = new Uint8Array(partes.reduce((n, p) => n + p.length, 0));
  let i = 0;
  for (const p of partes) { saida.set(p, i); i += p.length; }
  return saida;
};

// Id público de uma chave (8 bytes do SHA-256 da parte pública, em base64).
export const idDaChave = async (publicaB64) => paraB64(new Uint8Array(await sutil().digest('SHA-256', deB64(publicaB64))).subarray(0, 8));

export async function hkdf(segredo, sal, info, bytes = 32) {
  const base = await sutil().importKey('raw', segredo, 'HKDF', false, ['deriveBits']);
  return new Uint8Array(await sutil().deriveBits({ name: 'HKDF', hash: 'SHA-256', salt: sal, info: texto(info) }, base, bytes * 8));
}

// Tranca com uma chave AES de 32 bytes: iv (12) + cifra. "contexto" impede trocar uma peça por outra.
export async function trancar(bytes, chave, contexto) {
  const iv = aleatorio(12);
  const aes = await sutil().importKey('raw', chave, 'AES-GCM', false, ['encrypt']);
  return juntar(iv, new Uint8Array(await sutil().encrypt({ name: 'AES-GCM', iv, additionalData: texto(contexto) }, aes, bytes)));
}
export async function destrancar(bytes, chave, contexto) {
  const aes = await sutil().importKey('raw', chave, 'AES-GCM', false, ['decrypt']);
  return new Uint8Array(await sutil().decrypt({ name: 'AES-GCM', iv: bytes.subarray(0, 12), additionalData: texto(contexto) }, aes, bytes.subarray(12)));
}

// Par novo. "guardavel" é o que se tranca (d, x, y); a pública vai em bytes crus (65), em base64.
export async function criarPar() {
  const par = await sutil().generateKey(P256, true, ['deriveBits']);
  const { d, x, y } = await sutil().exportKey('jwk', par.privateKey);
  return { publica: paraB64(new Uint8Array(await sutil().exportKey('raw', par.publicKey))), guardavel: { d, x, y } };
}
// Chave privada para usar no navegador: NÃO dá para copiar de volta (extractable = false).
export const importarPrivada = ({ d, x, y }) => sutil().importKey('jwk', { kty: 'EC', crv: 'P-256', d, x, y }, P256, false, ['deriveBits']);

// Selo: só o dono da chave privada abre. Chave descartável (65 bytes) + iv + cifra.
export async function selar(bytes, publicaB64, contexto) {
  const destino = await sutil().importKey('raw', deB64(publicaB64), P256, false, []);
  const par = await sutil().generateKey(P256, true, ['deriveBits']);
  const descartavel = new Uint8Array(await sutil().exportKey('raw', par.publicKey));
  const comum = new Uint8Array(await sutil().deriveBits({ name: 'ECDH', public: destino }, par.privateKey, 256));
  return juntar(descartavel, await trancar(bytes, await hkdf(comum, descartavel, `vigilante-ti/selo/${contexto}`), contexto));
}
export async function abrirSelo(selo, privada, contexto) {
  const descartavel = selo.subarray(0, 65);
  const publica = await sutil().importKey('raw', descartavel, P256, false, []);
  const comum = new Uint8Array(await sutil().deriveBits({ name: 'ECDH', public: publica }, privada, 256));
  return destrancar(selo.subarray(65), await hkdf(comum, descartavel, `vigilante-ti/selo/${contexto}`), contexto);
}

// Cifra para a chave de conteúdo em uso: P-256 (65 bytes) vira VTI2; RSA (chave.json) continua VTI1.
export async function cifrarPara(bytes, publicaB64) {
  if (deB64(publicaB64).length !== 65) return cifrar(bytes, { publica: publicaB64 });
  return juntar(texto('VTI2'), deB64(await idDaChave(publicaB64)), await selar(bytes, publicaB64, 'conteudo'));
}
// Diz o formato e, no VTI2, qual chave abre.
export function cabecalho(bytes) {
  const magica = new TextDecoder().decode(bytes.subarray(0, 4));
  if (magica === MAGICA) return { formato: 1 };
  if (magica === 'VTI2') return { formato: 2, chave: paraB64(bytes.subarray(4, 12)) };
  throw new Error('arquivo não é do cofre');
}
export const abrir2 = (bytes, privada) => abrirSelo(bytes.subarray(12), privada, 'conteudo');
