// Navegador de mentira, só para teste: roda o script de verdade das páginas publicadas (com
// WebCrypto de verdade) sem Chromium. Não desenha nada: aparência e toque quem confere é o
// Playwright (apostilas/test/). Cobre só o que as páginas usam do DOM.
import { createHash } from 'node:crypto';

const VAZIAS = new Set(['meta', 'input', 'img', 'br', 'link', 'hr', 'path', 'circle', 'rect']);
const ENTIDADES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'" };
const semEntidades = (t) => t.replace(/&(amp|lt|gt|quot|apos);/g, (_, e) => ENTIDADES[e]);

class Evento {
  constructor(type, target) { Object.assign(this, { type, target, defaultPrevented: false }); }
  preventDefault() { this.defaultPrevented = true; }
}
class Texto {
  constructor(t) { this.textContent = String(t); }
}
class Elemento {
  constructor(tag, dono) {
    Object.assign(this, { tag, dono, atributos: {}, childNodes: [], pai: null, ouvintes: [], scrollTop: 0, offsetTop: 0, style: {} });
  }
  get tagName() { return this.tag.toUpperCase(); }
  get parentElement() { return this.pai; }
  get children() { return this.childNodes.filter((n) => n instanceof Elemento); }
  get lastElementChild() { return this.children.at(-1) ?? null; }
  getAttribute(n) { return this.atributos[n] ?? null; }
  setAttribute(n, v) { this.atributos[n] = String(v); }
  get textContent() { return this.childNodes.map((n) => n.textContent).join(''); }
  set textContent(t) { this.replaceChildren(...(t === '' ? [] : [t])); }
  set innerHTML(html) { this.replaceChildren(...analisar(html, this.dono)); }
  append(...nos) {
    for (const n of nos) {
      const no = n instanceof Elemento || n instanceof Texto ? n : new Texto(n);
      if (no.pai) no.remove();
      if (no instanceof Elemento) no.pai = this;
      this.childNodes.push(no);
    }
  }
  replaceChildren(...nos) { this.childNodes.forEach((n) => { n.pai = null; }); this.childNodes = []; this.append(...nos); }
  remove() { if (this.pai) this.pai.childNodes = this.pai.childNodes.filter((n) => n !== this); this.pai = null; }
  get dataset() {
    return new Proxy(this.atributos, { get: (a, n) => a[`data-${String(n)}`], set: (a, n, v) => { a[`data-${n}`] = String(v); return true; } });
  }
  get classList() {
    const ler = () => (this.className ? this.className.split(/\s+/) : []);
    return { add: (c) => { this.className = [...new Set([...ler(), c])].join(' '); }, remove: (c) => { this.className = ler().filter((x) => x !== c).join(' '); }, contains: (c) => ler().includes(c) };
  }
  get options() { return this.querySelectorAll('option'); }
  get value() {
    if (this.tag === 'select') return this.escolhido ?? this.options.find((o) => 'selected' in o.atributos)?.value ?? this.options[0]?.value ?? '';
    return this.valor ?? this.atributos.value ?? (this.tag === 'option' ? this.textContent : '');
  }
  set value(v) { if (this.tag === 'select') this.escolhido = this.options.some((o) => o.value === String(v)) ? String(v) : ''; else this.valor = String(v); }
  get checked() { return this.marcado ?? 'checked' in this.atributos; }
  set checked(v) { this.marcado = Boolean(v); }
  reset() { this.querySelectorAll('input').forEach((i) => { i.valor = undefined; i.marcado = undefined; }); this.querySelectorAll('select').forEach((s) => { s.escolhido = undefined; }); }
  todos() { return this.children.flatMap((c) => [c, ...c.todos()]); }
  matches(seletor) { return seletor.split(',').some((s) => combina(this, s.trim())); }
  closest(s) { for (let e = this; e; e = e.pai) if (e.matches(s)) return e; return null; }
  querySelectorAll(s) { return this.todos().filter((e) => e.matches(s)); }
  querySelector(s) { return this.querySelectorAll(s)[0] ?? null; }
  addEventListener(tipo, fn, captura) { this.ouvintes.push({ tipo, fn, captura }); }
  disparar(tipo, sobe = true) {
    const evento = new Evento(tipo, this);
    for (let e = this; e; e = e.pai ?? (e === this.dono ? null : this.dono)) {
      for (const o of [...e.ouvintes]) if (o.tipo === tipo && (sobe || e === this || o.captura)) o.fn(evento);
    }
    return evento;
  }
  click() {
    if (this.disabled) return;
    if (this.tag === 'input' && this.type === 'checkbox') { this.checked = !this.checked; this.disparar('change'); }
    if (this.tag === 'input' && this.type === 'radio') {
      this.dono.querySelectorAll('input').filter((i) => i.name === this.name).forEach((i) => { i.checked = i === this; });
      this.disparar('change');
    }
    this.disparar('click');
    if (this.tag === 'button' && this.type === 'submit') this.closest('form')?.enviar();
    if (this.tag === 'a' && this.download) this.dono.baixados.push({ nome: this.download, blob: this.dono.blobs.get(this.href) });
  }
  // Como o navegador: campo obrigatório vazio não envia.
  enviar() {
    const falta = this.querySelectorAll('input').find((i) => i.required && !i.oculto() && (i.type === 'checkbox' ? !i.checked : !i.value));
    if (falta) throw new Error(`campo obrigatório vazio: ${falta.id}`);
    this.disparar('submit');
  }
  oculto() { for (let e = this; e; e = e.pai) if (e.hidden) return true; return false; }
  focus() {}
  scrollIntoView() {}
}
for (const nome of ['id', 'name', 'href', 'src', 'alt', 'download', 'type']) {
  Object.defineProperty(Elemento.prototype, nome, {
    get() { return this.atributos[nome] ?? (nome === 'type' && this.tag === 'button' ? 'submit' : ''); },
    set(v) { this.atributos[nome] = String(v); },
  });
}
Object.defineProperty(Elemento.prototype, 'className', { get() { return this.atributos.class ?? ''; }, set(v) { this.atributos.class = v; } });
for (const nome of ['hidden', 'disabled', 'required', 'open']) {
  Object.defineProperty(Elemento.prototype, nome, { get() { return nome in this.atributos; }, set(v) { if (v) this.atributos[nome] = ''; else delete this.atributos[nome]; } });
}

function combina(e, seletor) {
  const partes = seletor.split(/\s+/);
  const simples = (el, s) => {
    const pedacos = s.match(/^[a-z][\w-]*|#[\w-]+|\.[\w-]+|\[[^\]]+\]|:[a-z]+/gi) ?? [];
    if (pedacos.join('') !== s) throw new Error(`seletor não coberto: ${s}`);
    return pedacos.every((p) => {
      if (p[0] === '#') return el.id === p.slice(1);
      if (p[0] === '.') return el.classList.contains(p.slice(1));
      if (p === ':checked') return el.checked;
      if (p === ':disabled') return el.disabled;
      if (p[0] === '[') { const [, n, v] = /^\[([\w-]+)(?:=["']?([^"'\]]*)["']?)?\]$/.exec(p); return v === undefined ? n in el.atributos : (n === 'type' ? el.type : el.getAttribute(n)) === v; }
      return el.tag === p;
    });
  };
  if (!simples(e, partes.pop())) return false;
  let pai = e.pai;
  while (partes.length) {
    const s = partes.pop();
    while (pai && !simples(pai, s)) pai = pai.pai;
    if (!pai) return false;
    pai = pai.pai;
  }
  return true;
}

function analisar(html, dono) {
  const raiz = new Elemento('raiz', dono);
  const pilha = [raiz];
  const marcas = /<!--[\s\S]*?-->|<!doctype[^>]*>|<(\/?)([a-z][\w]*)((?:\s+[\w:-]+(?:=(?:"[^"]*"|'[^']*'|[^\s>]+))?)*)\s*(\/?)>/gi;
  let i = 0;
  let m;
  while ((m = marcas.exec(html))) {
    if (m.index > i) pilha.at(-1).append(new Texto(semEntidades(html.slice(i, m.index))));
    i = marcas.lastIndex;
    if (!m[2]) continue;
    const tag = m[2].toLowerCase();
    if (m[1]) { const onde = pilha.findLastIndex((e) => e.tag === tag); if (onde > 0) pilha.length = onde; continue; }
    const e = new Elemento(tag, dono);
    for (const [, n, a, b, c] of m[3].matchAll(/([\w:-]+)(?:=(?:"([^"]*)"|'([^']*)'|([^\s>]+)))?/g)) e.atributos[n] = semEntidades(a ?? b ?? c ?? '');
    pilha.at(-1).append(e);
    if (tag === 'script' || tag === 'style') {
      const fim = html.indexOf(`</${tag}>`, i);
      e.append(new Texto(html.slice(i, fim)));
      i = marcas.lastIndex = fim + tag.length + 3;
    } else if (!VAZIAS.has(tag) && !m[4]) pilha.push(e);
  }
  if (i < html.length) pilha.at(-1).append(new Texto(semEntidades(html.slice(i))));
  return [...raiz.childNodes];
}

// IndexedDB de mentira: guarda cópias, como o de verdade (chave que não dá para copiar continua assim).
function criarIndexedDB(lojas) {
  const pedido = (fazer) => { const p = {}; queueMicrotask(() => { fazer(p); }); return p; };
  return {
    open: () => pedido((p) => {
      p.result = {
        close() {},
        createObjectStore: (nome) => lojas.set(nome, new Map()),
        transaction(nome) {
          const troca = {};
          const loja = lojas.get(nome);
          setImmediate(() => troca.oncomplete?.());
          return Object.assign(troca, { objectStore: () => ({
            get: (k) => ({ result: loja.has(k) ? structuredClone(loja.get(k)) : undefined }),
            put: (v, k) => { loja.set(k, structuredClone(v)); return {}; },
            delete: (k) => { loja.delete(k); return {}; },
          }) });
        },
      };
      if (!lojas.size) p.onupgradeneeded?.();
      p.onsuccess?.();
    }),
  };
}
const criarArmazem = () => {
  const dados = new Map();
  return { getItem: (k) => dados.get(k) ?? null, setItem: (k, v) => dados.set(k, String(v)), removeItem: (k) => dados.delete(k) };
};

// Um aparelho: o que fica guardado passa de uma página para outra.
// site(caminho) devolve o conteúdo do arquivo (ou null = 404); github(url, opcoes) responde pela API.
export function criarAparelho({ site, github = null, base = 'https://site.exemplo/vigilante-ti/apostilas/' }) {
  const lojas = new Map();
  const comum = { localStorage: criarArmazem(), sessionStorage: criarArmazem(), indexedDB: criarIndexedDB(lojas) };
  const aparelho = {
    lojas,
    copiado: null,
    foraDoAr: false,
    async abrir(nome, { dentroDeOutra = false } = {}) {
      const pagina = { erros: [], recargas: 0 };
      const carregar = async () => {
        const vez = ++pagina.recargas;
        const html = Buffer.from(await site(nome.split('#')[0])).toString('utf8').replace(/\r\n/g, '\n');
        const document = new Elemento('documento');
        document.dono = document;
        Object.assign(document, { baixados: [], blobs: new Map(), createElement: (t) => new Elemento(t, document), getElementById: (id) => document.todos().find((e) => e.id === id) ?? null });
        document.append(...analisar(html, document));
        document.body = document.querySelector('body');
        pagina.document = document;
        const codigo = document.querySelector('script').textContent;
        const csp = document.querySelectorAll('meta').find((m) => m.getAttribute('http-equiv'))?.getAttribute('content') ?? '';
        if (!csp.includes(`script-src 'sha256-${createHash('sha256').update(codigo).digest('base64')}'`)) throw new Error('a CSP não deixa o script rodar');
        const conexoes = /connect-src ([^;]*)/.exec(csp)?.[1].split(' ') ?? [];
        const buscar = async (alvo, opcoes = {}) => {
          if (aparelho.foraDoAr) throw new TypeError('sem rede');
          const url = new URL(alvo, base);
          const proprio = url.origin === new URL(base).origin;
          if (!conexoes.includes(proprio ? "'self'" : url.origin)) throw new TypeError(`CSP bloqueou ${url.origin}`);
          if (!proprio) return github(url, opcoes);
          const corpo = await site(url.pathname.split('/').at(-1));
          return corpo === null ? new Response('', { status: 404 }) : new Response(corpo);
        };
        const window = { addEventListener() {}, print() {} };
        window.self = window;
        window.top = dentroDeOutra ? {} : window;
        const Endereco = class extends URL {
          static createObjectURL(b) { const u = `blob:${document.blobs.size}`; document.blobs.set(u, b); return u; }
          static revokeObjectURL() {}
        };
        const globais = {
          ...comum, document, window, fetch: buscar, URL: Endereco,
          location: { hash: nome.includes('#') ? `#${nome.split('#')[1]}` : '', href: `${base}${nome}`, reload: () => { carregar().catch((e) => pagina.erros.push(e)); } },
          navigator: { clipboard: { writeText: async (t) => { aparelho.copiado = t; } } },
          // O relógio anda depressa, e página recarregada não continua a antiga.
          setTimeout: (fn, ms) => setTimeout(() => vez === pagina.recargas && fn(), Math.min(ms, 20)).unref(),
        };
        new Function(...Object.keys(globais), codigo)(...Object.values(globais));
      };
      await carregar();
      return Object.assign(pagina, {
        de: (id) => pagina.document.getElementById(id),
        ve: (id) => { const e = pagina.document.getElementById(id); return Boolean(e) && !e.oculto(); },
        texto: (id) => pagina.document.getElementById(id).textContent,
        escrever(campos) { for (const [id, v] of Object.entries(campos)) { const e = pagina.document.getElementById(id); if (e.oculto()) throw new Error(`campo escondido: ${id}`); e.value = v; } },
        tocar(alvo) {
          const e = typeof alvo === 'string' ? pagina.document.getElementById(alvo) ?? pagina.document.querySelector(alvo) : alvo;
          if (!e || e.oculto()) throw new Error(`não dá para tocar: ${typeof alvo === 'string' ? alvo : 'elemento'}`);
          if (e.disabled) throw new Error(`botão desligado: ${e.textContent}`);
          e.click();
        },
        botao: (texto, dentro = pagina.document) => dentro.querySelectorAll('button').find((b) => b.textContent === texto),
        async esperar(condicao, oque = condicao) {
          // performance.now: o prazo vence mesmo quando o teste para o relógio (Date).
          for (const fim = performance.now() + 20000; performance.now() < fim;) {
            if (pagina.erros.length) throw pagina.erros[0];
            if (condicao()) return;
            await new Promise((r) => setTimeout(r, 10));
          }
          throw new Error(`não aconteceu: ${oque}\n${pagina.document.querySelector('main').textContent.replace(/\s+/g, ' ').slice(0, 1500)}`);
        },
      });
    },
  };
  return aparelho;
}
