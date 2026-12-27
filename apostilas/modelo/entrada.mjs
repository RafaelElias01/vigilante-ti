// Entrada única de todas as páginas com senha: digita uma vez e o aparelho lembra.
// Guarda no navegador só a chave da pessoa, que não dá para copiar (nunca a senha).
// O gerador embute este arquivo nas páginas; aqui é o único lugar que mexe em IndexedDB.
import { abrirPrivada } from './cofre.mjs';
import { chaveiroDe, chaveiroGeral, conferirAcessos, entrarCom } from './acessos.mjs';

// Com o armazenamento bloqueado, o acesso dá erro: vale só enquanto a página estiver aberta.
const memoria = new Map();
async function operar(modo, acao) {
  const banco = await new Promise((pronto, erro) => {
    const pedido = indexedDB.open('vigilante-acesso', 1);
    pedido.onupgradeneeded = () => pedido.result.createObjectStore('dados');
    pedido.onsuccess = () => pronto(pedido.result);
    pedido.onerror = () => erro(pedido.error);
  });
  try {
    return await new Promise((pronto, erro) => {
      const troca = banco.transaction('dados', modo);
      const pedido = acao(troca.objectStore('dados'));
      troca.oncomplete = () => pronto(pedido.result);
      troca.onerror = troca.onabort = () => erro(troca.error);
    });
  } finally {
    banco.close();
  }
}
export const guarda = {
  async ler(nome) { try { return (await operar('readonly', (d) => d.get(nome))) ?? memoria.get(nome); } catch { return memoria.get(nome); } },
  async gravar(nome, valor) { try { await operar('readwrite', (d) => d.put(valor, nome)); memoria.delete(nome); } catch { memoria.set(nome, valor); } },
  async apagar(...nomes) { for (const nome of nomes) { memoria.delete(nome); try { await operar('readwrite', (d) => d.delete(nome)); } catch {} } },
};
// Tudo o que é da pessoa. Fica só o "marco" (última versão vista), que impede voltar para lista antiga.
export const esquecerPessoa = () => guarda.apagar('sessao', 'sessaoNova', 'pendente', 'codigo-github');

// Lista conferida, ou null se o login por pessoa ainda não foi ativado.
// Erros: 'rede', 'antigo' (lista sumiu ou voltou no tempo), 'invalido', 'trocado' (outro administrador).
export async function buscarAcessos(ancora) {
  let resposta;
  try {
    resposta = await fetch(`acessos.json?t=${Date.now()}`, { cache: 'no-store' });
  } catch {
    throw new Error('rede');
  }
  if (!resposta.ok && resposta.status !== 404) throw new Error('rede');
  const arq = resposta.ok ? await resposta.json().catch(() => { throw new Error('invalido'); }) : { ativado: false };
  const marco = await guarda.ler('marco');
  if (arq?.ativado === false) {
    if (marco) throw new Error('antigo');
    return null;
  }
  await conferirAcessos(arq, { ancora }).catch(() => { throw new Error('invalido'); });
  const raiz = arq.linhagem[0].publica;
  if (marco && marco.raiz !== raiz) throw new Error('trocado');
  if (marco && arq.versao < marco.versao) throw new Error('antigo');
  if (arq.versao !== marco?.versao) await guarda.gravar('marco', { versao: arq.versao, raiz });
  return arq;
}

// Sessão guardada que ainda vale. Quem foi excluído não está mais na lista: apaga tudo do aparelho.
export async function sessaoValida(arq, ancora) {
  const sessao = await guarda.ler('sessao');
  if (!arq) {
    if (sessao?.tipo === 'geral' && sessao.ancora === ancora) return { sessao };
    if (sessao) await guarda.apagar('sessao');
    return {};
  }
  const vale = (s) => s?.tipo === 'pessoa' && arq.pessoas.some((p) => p.id === s.id);
  if (vale(sessao)) return { sessao };
  // Senha própria trocada no painel: a sessão nova já esperava a publicação.
  const nova = await guarda.ler('sessaoNova');
  if (vale(nova)) {
    await guarda.gravar('sessao', nova);
    await guarda.apagar('sessaoNova');
    return { sessao: nova };
  }
  if (!sessao) return {};
  if (sessao.tipo === 'geral') await guarda.apagar('sessao');
  else await esquecerPessoa();
  return { motivo: sessao.tipo === 'geral' ? 'Agora cada pessoa tem o seu login. Entre com o seu.' : 'Este acesso foi encerrado ou a senha mudou. Peça um convite novo.' };
}

export const AVISOS = {
  rede: 'Sem conexão com o site. Confira a internet e tente de novo.',
  antigo: 'O site está sendo atualizado. Espere um minuto e tente de novo.',
  invalido: 'A lista de acessos não passou na conferência. Espere um minuto e tente de novo.',
  trocado: 'O administrador deste site foi trocado. Se você já sabia, toque no botão e entre de novo.',
};

// Olho da senha: mostra o que foi digitado; volta a esconder ao enviar.
export function ligarOlho() {
  const senha = document.getElementById('senha');
  const olho = document.getElementById('olho');
  const mostrar = (sim) => {
    senha.type = sim ? 'text' : 'password';
    olho.setAttribute('aria-pressed', String(sim));
  };
  olho.addEventListener('click', () => mostrar(senha.type === 'password'));
  document.getElementById('entrar').addEventListener('submit', () => mostrar(false));
}

// Falha ao carregar a lista: mostra o aviso e o botão certo.
export function mostrarFalha(codigo) {
  const de = (id) => document.getElementById(id);
  de('espera').textContent = AVISOS[codigo] ?? 'Algo deu errado. Tente de novo.';
  de('espera').className = 'erro';
  const botao = de('tentar');
  botao.hidden = false;
  if (codigo === 'trocado') botao.textContent = 'Entrar de novo';
  botao.addEventListener('click', async () => {
    if (codigo === 'trocado') { await esquecerPessoa(); await guarda.apagar('marco'); }
    location.reload();
  });
}

// Liga o formulário. "aoEntrar(chaveiro)" recebe quem abre os arquivos cifrados.
export async function entrada({ ancora, aoEntrar }) {
  const de = (id) => document.getElementById(id);
  // A versão antiga guardava a senha na aba.
  try { sessionStorage.removeItem('vigilante-senha'); } catch {}
  ligarOlho();
  de('conteudo').hidden = true;
  de('espera').hidden = false;
  de('sair').addEventListener('click', async () => {
    await guarda.apagar('sessao', 'sessaoNova');
    location.reload();
  });

  const formulario = (aviso = '') => {
    de('espera').hidden = true;
    de('entrar').hidden = false;
    de('aviso').textContent = aviso;
  };
  const entrou = async (sessao) => {
    const chaveiro = sessao.tipo === 'geral' ? chaveiroGeral(sessao.chave) : await chaveiroDe(arq, sessao.id, sessao.chave);
    await aoEntrar(chaveiro);
    de('espera').hidden = true;
    de('entrar').hidden = true;
    de('conteudo').hidden = false;
    de('conta').hidden = false;
  };
  const erroAoAbrir = (erro) => (erro?.message === 'chave-ausente'
    ? 'Esta página acabou de mudar. Espere um minuto e abra de novo.'
    : 'Não deu para abrir. Digite de novo ou tente mais tarde.');

  let arq;
  try {
    arq = await buscarAcessos(ancora);
  } catch (erro) {
    return mostrarFalha(erro.message);
  }
  de('campo-login').hidden = !arq;
  de('login').required = Boolean(arq);
  de('entrar').addEventListener('submit', async (evento) => {
    evento.preventDefault();
    const aviso = de('aviso');
    const botao = de('entrar').querySelector('button[type=submit]');
    if (botao.disabled) return;
    botao.disabled = true;
    aviso.textContent = 'Conferindo...';
    try { await tentarEntrar(aviso); } finally { botao.disabled = false; }
  });
  const tentarEntrar = async (aviso) => {
    let sessao;
    try {
      if (arq) {
        const pessoa = await entrarCom(arq, de('login').value, de('senha').value);
        if (!pessoa) return void (aviso.textContent = 'Login ou senha errada. Confira e tente de novo.');
        sessao = { tipo: 'pessoa', ...pessoa };
      } else {
        const resposta = await fetch('chave.json', { cache: 'no-store' });
        if (!resposta.ok) throw new Error('rede');
        const chave = await resposta.json();
        if (chave.publica !== ancora) throw new Error('rede');
        sessao = { tipo: 'geral', ancora, chave: await abrirPrivada(chave, de('senha').value) };
      }
    } catch (erro) {
      aviso.textContent = erro?.message === 'senha' ? 'Senha errada. Confira e tente de novo.' : AVISOS.rede;
      return;
    }
    try {
      await entrou(sessao);
    } catch (erro) {
      return void (aviso.textContent = erroAoAbrir(erro));
    }
    aviso.textContent = '';
    de('senha').value = '';
    await guarda.gravar('sessao', sessao);
    // Pede ao navegador para não apagar a sessão quando faltar espaço.
    try { await navigator.storage?.persist?.(); } catch {}
  };

  const { sessao, motivo } = await sessaoValida(arq, ancora);
  if (!sessao) return formulario(motivo);
  try {
    await entrou(sessao);
  } catch (erro) {
    formulario(erroAoAbrir(erro));
  }
}
