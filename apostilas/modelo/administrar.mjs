// O que só o administrador faz com a lista de acessos. Entra apenas no painel (e nos testes).
// Cada mudança gera a lista inteira de novo, com chave mestra nova, e assina.
import { abrirSelo, criarPar, deB64, destrancar, idDaChave, importarPrivada, paraB64, selar, trancar } from './cofre.mjs';
import { ASSINAR, LIMITE, aAssinar, aAtivar, aPassar, abrirCadeia, derivar, normalizarLogin } from './acessos.mjs';

export const LOGIN_RECUPERACAO = 'recuperacao';
export const MINIMO_ADMIN = 16;
const sutil = () => globalThis.crypto.subtle;
const sortear = (n) => globalThis.crypto.getRandomValues(new Uint8Array(n));
const emJson = (v) => new TextEncoder().encode(JSON.stringify(v));

// Sem 0, O, 1, l e i, que se confundem. 4 grupos = 79 bits; 6 grupos (recuperação) = 118 bits.
const LETRAS = 'abcdefghjkmnpqrstuvwxyz23456789';
export function gerarSenha(grupos = 4) {
  let letras = '';
  while (letras.length < grupos * 4) for (const b of sortear(32)) if (b < 248 && letras.length < grupos * 4) letras += LETRAS[b % 31];
  return letras.match(/.{4}/g).join('-');
}

export function conferirSenhaAdmin(senha) {
  const limpa = senha.trim();
  if (limpa.length < MINIMO_ADMIN) throw new Error(`Use pelo menos ${MINIMO_ADMIN} letras ou números.`);
  if (new Set(limpa).size < 8) throw new Error('Senha repetitiva demais. Misture mais letras e números.');
}

async function criarPessoa(login, senha, sal) {
  const { id, tranca } = await derivar(login, senha, sal);
  const { publica, guardavel } = await criarPar();
  const privada = paraB64(await trancar(emJson(guardavel), tranca, `privada/${id}`));
  return { pessoa: { id, publica, privada }, sessao: { id, chave: await importarPrivada(guardavel) } };
}
async function criarChaveConteudo() {
  const { publica, guardavel } = await criarPar();
  return { publica, chave: { id: await idDaChave(publica), ...guardavel } };
}
async function criarAssinante() {
  const par = await sutil().generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
  return {
    publica: paraB64(new Uint8Array(await sutil().exportKey('raw', par.publicKey))),
    privada: paraB64(new Uint8Array(await sutil().exportKey('pkcs8', par.privateKey))),
  };
}
const assinar = async (privada, bytes) => {
  const chave = await sutil().importKey('pkcs8', deB64(privada), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  return paraB64(new Uint8Array(await sutil().sign(ASSINAR, chave, bytes)));
};

// Espaços até um múltiplo de 1024: o tamanho da caixa não conta quantos convidados há.
const comFolga = (caixa) => {
  const texto = JSON.stringify(caixa);
  const tamanho = new TextEncoder().encode(texto).length;
  return new TextEncoder().encode(texto + ' '.repeat((1024 - (tamanho % 1024)) % 1024));
};

// caixa (só o administrador abre): { assinante, admin: { id, login }, recuperacao: id, convidados: [{ id, nome, login }] }
async function fechar({ anterior, sal, linhagem, conteudo, cadeia, pessoas, caixa, agora }) {
  const mestra = sortear(32);
  const chaveDaCaixa = sortear(32);
  const dono = (id) => pessoas.find((p) => p.id === id).publica;
  const corpo = {
    formato: 1,
    versao: Math.max(anterior + 1, Math.floor(agora / 1000)),
    anterior,
    sal,
    linhagem,
    conteudo,
    chaves: cadeia.map((c) => c.id),
    // Em ordem de id (sorteado): a posição não diz quem é quem.
    pessoas: (await Promise.all(pessoas.map(async ({ id, publica, privada }) => ({ id, publica, privada, mestra: paraB64(await selar(mestra, publica, 'mestra')) })))).sort((x, y) => (x.id < y.id ? -1 : 1)),
    cadeia: paraB64(await trancar(emJson(cadeia), mestra, 'cadeia')),
    caixa: paraB64(await trancar(comFolga(caixa), chaveDaCaixa, 'caixa')),
    donos: await Promise.all([caixa.admin.id, caixa.recuperacao].map(async (id) => paraB64(await selar(chaveDaCaixa, dono(id), 'caixa')))),
  };
  const arq = { ...corpo, assinatura: await assinar(caixa.assinante, aAssinar(corpo)) };
  if (JSON.stringify(arq).length > LIMITE) throw new Error('A lista de acessos ficou grande demais. Peça ajuda ao Claude para enxugar.');
  return arq;
}

// Primeira vez. "ancoraPkcs8" é a chave única, aberta com a senha de hoje: ela entra na cadeia
// (o que já está publicado continua abrindo) e assina o primeiro administrador.
export async function ativar({ ancora, ancoraPkcs8, login, senha, agora = Date.now() }) {
  conferirSenhaAdmin(senha);
  const loginLimpo = normalizarLogin(login);
  if (loginLimpo.length < 2 || loginLimpo === LOGIN_RECUPERACAO) throw new Error('Escolha outro login, com pelo menos 2 letras.');
  const sal = paraB64(sortear(16));
  const codigo = gerarSenha(6);
  const admin = await criarPessoa(loginLimpo, senha, sal);
  const recuperacao = await criarPessoa(LOGIN_RECUPERACAO, codigo, sal);
  const assinante = await criarAssinante();
  const rsa = await sutil().importKey('pkcs8', ancoraPkcs8, { name: 'RSA-PSS', hash: 'SHA-256' }, false, ['sign']);
  const prova = paraB64(new Uint8Array(await sutil().sign({ name: 'RSA-PSS', saltLength: 32 }, rsa, aAtivar(assinante.publica))));
  const conteudo = await criarChaveConteudo();
  const arq = await fechar({
    anterior: 0,
    sal,
    linhagem: [{ publica: assinante.publica, assinatura: prova }],
    conteudo: conteudo.publica,
    cadeia: [{ id: await idDaChave(ancora), rsa: paraB64(ancoraPkcs8) }, conteudo.chave],
    pessoas: [admin.pessoa, recuperacao.pessoa],
    caixa: { assinante: assinante.privada, admin: { id: admin.sessao.id, login: loginLimpo }, recuperacao: recuperacao.sessao.id, convidados: [] },
    agora,
  });
  return { arq, sessao: admin.sessao, codigo };
}

// Abre a caixa do administrador. Quem não é dá erro 'nao-admin'.
export async function abrirAdmin(arq, id, privada) {
  const cadeia = await abrirCadeia(arq, id, privada);
  for (const dono of arq.donos) {
    const chave = await abrirSelo(deB64(dono), privada, 'caixa').catch(() => null);
    if (chave) return { arq, cadeia, caixa: JSON.parse(new TextDecoder().decode(await destrancar(deB64(arq.caixa), chave, 'caixa'))) };
  }
  throw new Error('nao-admin');
}

// Tirar alguém gira a chave de conteúdo: o que for publicado depois não abre com a chave antiga.
async function mudar(adm, { pessoas = adm.arq.pessoas, caixa = adm.caixa, linhagem = adm.arq.linhagem, girar = false, agora }) {
  const nova = girar ? await criarChaveConteudo() : null;
  return fechar({
    anterior: adm.arq.versao,
    sal: adm.arq.sal,
    linhagem,
    conteudo: nova ? nova.publica : adm.arq.conteudo,
    cadeia: nova ? [...adm.cadeia, nova.chave] : adm.cadeia,
    pessoas,
    caixa,
    agora,
  });
}

export async function criarConvidado(adm, nomeDigitado, agora = Date.now()) {
  const nome = nomeDigitado.trim().replace(/\s+/g, ' ');
  const login = normalizarLogin(nome);
  if (login.length < 2 || nome.length > 40) throw new Error('Escreva um nome com 2 a 40 letras.');
  if (login === LOGIN_RECUPERACAO || login === adm.caixa.admin.login || adm.caixa.convidados.some((c) => c.login === login)) throw new Error('Já existe alguém com esse nome. Use um apelido ou sobrenome.');
  const senha = gerarSenha();
  const { pessoa } = await criarPessoa(login, senha, adm.arq.sal);
  const caixa = { ...adm.caixa, convidados: [...adm.caixa.convidados, { id: pessoa.id, nome, login }] };
  return { arq: await mudar(adm, { pessoas: [...adm.arq.pessoas, pessoa], caixa, agora }), convite: { nome, login, senha } };
}

const convidadoDe = (adm, id) => {
  const convidado = adm.caixa.convidados.find((c) => c.id === id);
  if (!convidado) throw new Error('Esse convidado não existe mais.');
  return convidado;
};
export async function excluirConvidado(adm, id, agora = Date.now()) {
  convidadoDe(adm, id);
  const caixa = { ...adm.caixa, convidados: adm.caixa.convidados.filter((c) => c.id !== id) };
  return { arq: await mudar(adm, { pessoas: adm.arq.pessoas.filter((p) => p.id !== id), caixa, girar: true, agora }) };
}
export async function novaSenhaDoConvidado(adm, id, agora = Date.now()) {
  const { nome, login } = convidadoDe(adm, id);
  const senha = gerarSenha();
  const { pessoa } = await criarPessoa(login, senha, adm.arq.sal);
  const caixa = { ...adm.caixa, convidados: adm.caixa.convidados.map((c) => (c.id === id ? { id: pessoa.id, nome, login } : c)) };
  return { arq: await mudar(adm, { pessoas: [...adm.arq.pessoas.filter((p) => p.id !== id), pessoa], caixa, girar: true, agora }), convite: { nome, login, senha } };
}

// Senha nova do administrador ("senha") ou código de recuperação novo (sem "senha").
// Troca também a chave que assina: quem tinha a senha antiga não assina mais nada.
export async function renovarAdmin(adm, { senha = null, agora = Date.now() } = {}) {
  if (senha !== null) conferirSenhaAdmin(senha);
  const { admin, recuperacao } = adm.caixa;
  const codigo = senha === null ? gerarSenha(6) : null;
  const nova = senha === null ? await criarPessoa(LOGIN_RECUPERACAO, codigo, adm.arq.sal) : await criarPessoa(admin.login, senha, adm.arq.sal);
  const sai = senha === null ? recuperacao : admin.id;
  const assinante = await criarAssinante();
  const passagem = { publica: assinante.publica, assinatura: await assinar(adm.caixa.assinante, aPassar(assinante.publica)) };
  const caixa = {
    ...adm.caixa,
    assinante: assinante.privada,
    ...(senha === null ? { recuperacao: nova.sessao.id } : { admin: { id: nova.sessao.id, login: admin.login } }),
  };
  const arq = await mudar(adm, { pessoas: [...adm.arq.pessoas.filter((p) => p.id !== sai), nova.pessoa], caixa, linhagem: [...adm.arq.linhagem, passagem], girar: true, agora });
  return { arq, codigo, sessao: senha === null ? null : nova.sessao };
}
