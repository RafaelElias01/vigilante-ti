// Lista de acessos (acessos.json): quem entra no site. É pública e não tem nome, login nem senha.
// Aqui fica o que toda página protegida e o GitHub precisam: conferir a lista e abrir com um login.
// O que só o administrador faz (criar, excluir) está em administrar.mjs.
//
// Âncora de confiança: a chave pública do chave.json, que vai gravada dentro de cada página e está
// na main. Ela assina a primeira chave do administrador (só quem sabe a senha única faz isso); cada
// chave seguinte é assinada pela anterior ("linhagem"); a última assina a lista.
import { abrir, abrir2, abrirSelo, cabecalho, deB64, destrancar, hkdf, idDaChave, importarPrivada, paraB64 } from './cofre.mjs';

export const ITERACOES = 600000;
export const LIMITE = 60000; // o GitHub aceita até 65.535 caracteres por disparo
const PSS = { name: 'RSA-PSS', hash: 'SHA-256' };
const ECDSA = { name: 'ECDSA', namedCurve: 'P-256' };
export const ASSINAR = { name: 'ECDSA', hash: 'SHA-256' };
const sutil = () => globalThis.crypto.subtle;
const emBytes = (t) => new TextEncoder().encode(t);

// Mesmo texto para o mesmo conteúdo, qualquer que seja a ordem dos campos.
export function canonico(v) {
  if (Array.isArray(v)) return `[${v.map(canonico).join(',')}]`;
  if (v && typeof v === 'object') return `{${Object.keys(v).sort().map((k) => `${JSON.stringify(k)}:${canonico(v[k])}`).join(',')}}`;
  return JSON.stringify(v);
}
export const aAssinar = ({ assinatura, ...corpo }) => emBytes(`vigilante-ti/acessos/1\n${canonico(corpo)}`);
export const aAtivar = (publica) => emBytes(`vigilante-ti/ativacao/1\n${publica}`);
export const aPassar = (publica) => emBytes(`vigilante-ti/passagem/1\n${publica}`);

// "Maria Silva" e "maria silva" são o mesmo login: mariasilva.
export const normalizarLogin = (t) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]/g, '');

// Do login e da senha saem o id (público) e a tranca (secreta), que não revelam um ao outro.
export async function derivar(login, senha, sal, iteracoes = ITERACOES) {
  const base = await sutil().importKey('raw', emBytes(senha.trim().normalize('NFC')), 'PBKDF2', false, ['deriveBits']);
  const salDoLogin = emBytes(`vigilante-ti/login/1\n${sal}\n${normalizarLogin(login)}`);
  const raiz = new Uint8Array(await sutil().deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: salDoLogin, iterations: iteracoes }, base, 256));
  const vazio = new Uint8Array(0);
  return { id: paraB64(await hkdf(raiz, vazio, 'id', 16)), tranca: await hkdf(raiz, vazio, 'tranca') };
}

// Formato fechado: só estes campos, só base64 e números. Texto livre (um nome) não passa.
const b64 = (v, minimo, maximo = minimo) => {
  if (typeof v !== 'string' || !/^[A-Za-z0-9+/]+={0,2}$/.test(v) || v.length % 4) return false;
  const n = deB64(v).length;
  return n >= minimo && n <= maximo && paraB64(deB64(v)) === v;
};
const campos = (v, nomes) => v && typeof v === 'object' && !Array.isArray(v) && Object.keys(v).sort().join() === [...nomes].sort().join();
const lista = (v, minimo, maximo) => Array.isArray(v) && v.length >= minimo && v.length <= maximo;
export function conferirFormato(a) {
  const exigir = (certo, erro) => { if (!certo) throw new Error(`lista de acessos: ${erro}`); };
  exigir(campos(a, ['formato', 'versao', 'anterior', 'sal', 'linhagem', 'conteudo', 'chaves', 'pessoas', 'cadeia', 'caixa', 'donos', 'assinatura']), 'campos a mais ou a menos');
  exigir(a.formato === 1, 'formato desconhecido');
  for (const n of [a.versao, a.anterior]) exigir(Number.isSafeInteger(n) && n >= 0, 'versão inválida');
  exigir(a.versao > a.anterior, 'versão inválida');
  exigir(b64(a.sal, 16) && b64(a.conteudo, 65) && b64(a.assinatura, 64), 'campo inválido');
  exigir(b64(a.cadeia, 29, 45000) && b64(a.caixa, 29, 45000), 'caixa inválida');
  exigir(lista(a.linhagem, 1, 300) && a.linhagem.every((l, i) => campos(l, ['publica', 'assinatura']) && b64(l.publica, 65) && b64(l.assinatura, i ? 64 : 384)), 'linhagem inválida');
  exigir(lista(a.chaves, 1, 1000) && a.chaves.every((c) => b64(c, 8)) && new Set(a.chaves).size === a.chaves.length, 'chaves inválidas');
  exigir(lista(a.donos, 2, 2) && a.donos.every((d) => b64(d, 125)), 'donos inválidos');
  exigir(lista(a.pessoas, 2, 200) && a.pessoas.every((p) => campos(p, ['id', 'publica', 'privada', 'mestra']) && b64(p.id, 16) && b64(p.publica, 65) && b64(p.privada, 100, 300) && b64(p.mestra, 125)), 'pessoa inválida');
  exigir(new Set(a.pessoas.map((p) => p.id)).size === a.pessoas.length, 'pessoa repetida');
  exigir(JSON.stringify(a).length <= LIMITE, 'grande demais');
}

// Confere tudo; dá erro se algo não bate.
//   ancora: a pública do chave.json (gravada na página ou lida da main, nunca da própria lista).
//   atual:  só no GitHub. undefined = não comparar; null = ainda não existe lista (ativação).
export async function conferirAcessos(a, { ancora, atual, agora } = {}) {
  conferirFormato(a);
  const falhou = (erro) => { throw new Error(`lista de acessos: ${erro}`); };
  const rsa = await sutil().importKey('spki', deB64(ancora), PSS, false, ['verify']);
  const [primeira, ...outras] = a.linhagem;
  if (!(await sutil().verify({ name: 'RSA-PSS', saltLength: 32 }, rsa, deB64(primeira.assinatura), aAtivar(primeira.publica)))) falhou('administrador não reconhecido');
  const publica = (l) => sutil().importKey('raw', deB64(l.publica), ECDSA, false, ['verify']);
  let dono = await publica(primeira);
  for (const l of outras) {
    if (!(await sutil().verify(ASSINAR, dono, deB64(l.assinatura), aPassar(l.publica)))) falhou('troca de administrador não reconhecida');
    dono = await publica(l);
  }
  if (!(await sutil().verify(ASSINAR, dono, deB64(a.assinatura), aAssinar(a)))) falhou('assinatura errada');
  if (!a.chaves.includes(await idDaChave(a.conteudo))) falhou('chave de conteúdo fora da lista');
  if (atual === undefined) return;
  // Relógio adiantado travaria as próximas versões.
  if (a.versao > Math.floor(agora / 1000) + 3600) falhou('versão no futuro: acerte o relógio do aparelho');
  if (atual === null) {
    if (a.anterior !== 0) falhou('a primeira lista não pode vir de outra');
    return;
  }
  if (a.versao <= atual.versao) falhou('versão antiga');
  if (a.anterior !== atual.versao) falhou('outra mudança chegou antes; refaça no painel');
  if (a.sal !== atual.sal) falhou('sal trocado');
  if (atual.linhagem.some((l, i) => canonico(l) !== canonico(a.linhagem[i] ?? null))) falhou('administrador trocado sem a chave do atual');
  if (atual.chaves.some((c) => !a.chaves.includes(c))) falhou('faltam chaves antigas: conteúdo já publicado deixaria de abrir');
}

// Molho de chaves de quem entrou. chaves = [{ id, rsa }] ou [{ id, d, x, y }].
export function criarChaveiro(chaves) {
  const prontas = new Map();
  const privadaDe = (c) => {
    if (!prontas.has(c.id)) prontas.set(c.id, c.rsa ? sutil().importKey('pkcs8', deB64(c.rsa), { name: 'RSA-OAEP', hash: 'SHA-256' }, false, ['decrypt']) : importarPrivada(c));
    return prontas.get(c.id);
  };
  return {
    async abrir(bytes) {
      const { formato, chave } = cabecalho(bytes);
      const certa = chaves.find((c) => (formato === 1 ? c.rsa : c.id === chave));
      if (!certa) throw new Error('chave-ausente');
      return formato === 1 ? abrir(bytes, await privadaDe(certa)) : abrir2(bytes, await privadaDe(certa));
    },
  };
}
// Antes da ativação: a chave única, aberta com a senha de sempre.
export const chaveiroGeral = (privada) => ({ abrir: (bytes) => abrir(bytes, privada) });

const deJson = (bytes) => JSON.parse(new TextDecoder().decode(bytes));
export async function abrirCadeia(a, id, privada) {
  const pessoa = a.pessoas.find((p) => p.id === id);
  if (!pessoa) throw new Error('sem-acesso');
  const mestra = await abrirSelo(deB64(pessoa.mestra), privada, 'mestra');
  return deJson(await destrancar(deB64(a.cadeia), mestra, 'cadeia'));
}
export const chaveiroDe = async (a, id, privada) => criarChaveiro(await abrirCadeia(a, id, privada));

// Login e senha → sessão { id, chave } com chave que não dá para copiar. null = não confere.
export async function entrarCom(a, login, senha) {
  const { id, tranca } = await derivar(login, senha, a.sal);
  const pessoa = a.pessoas.find((p) => p.id === id);
  if (!pessoa) return null;
  return { id, chave: await importarPrivada(deJson(await destrancar(deB64(pessoa.privada), tranca, `privada/${id}`))) };
}
