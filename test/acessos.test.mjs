// Lista de acessos: cripto, porteiro (o que o workflow aprova) e nada pessoal no arquivo público.
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { before, test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { buscarAcessosNoGit, montarChave } from '../apostilas/chaves.mjs';
import { aprovar } from '../apostilas/conferir-acessos.mjs';
import { LIMITE, chaveiroDe, conferirAcessos, derivar, entrarCom, normalizarLogin } from '../apostilas/modelo/acessos.mjs';
import { abrirAdmin, ativar, criarConvidado, excluirConvidado, gerarSenha, novaSenhaDoConvidado, renovarAdmin } from '../apostilas/modelo/administrar.mjs';
import { abrirPrivada, abrirSelo, cabecalho, cifrar, cifrarPara, criarChave, criarPar, importarPrivada, selar } from '../apostilas/modelo/cofre.mjs';

const RAIZ = fileURLToPath(new URL('..', import.meta.url));
const bytes = (t) => new TextEncoder().encode(t);
const texto = (b) => new TextDecoder().decode(b);
const SENHA = 'senha-forte-do-admin-1';
const AGORA = Date.now() - 3000e3; // no passado, para as versões seguintes caberem no relógio
let chaveJson;
let ancora;
let pkcs8;
let base; // { arq, sessao, codigo }
const passo = (n) => AGORA + n * 1000;
const admin = (arq, sessao = base.sessao) => abrirAdmin(arq, sessao.id, sessao.chave);
const abrirCom = async (arq, login, senha, arquivo) => {
  const s = await entrarCom(arq, login, senha);
  return texto(await (await chaveiroDe(arq, s.id, s.chave)).abrir(arquivo));
};
before(async () => {
  chaveJson = await criarChave('senha-unica-de-teste', 1000);
  ancora = chaveJson.publica;
  pkcs8 = await abrirPrivada(chaveJson, 'senha-unica-de-teste', true);
  base = await ativar({ ancora, ancoraPkcs8: pkcs8, login: 'chefia', senha: SENHA, agora: AGORA });
});

test('selo: só o dono abre, no contexto certo, e a chave importada não se copia', async () => {
  const [a, b] = [await criarPar(), await criarPar()];
  const selo = await selar(bytes('oi'), a.publica, 'mestra');
  const privada = await importarPrivada(a.guardavel);
  assert.equal(privada.extractable, false);
  assert.equal(texto(await abrirSelo(selo, privada, 'mestra')), 'oi');
  await assert.rejects(abrirSelo(selo, privada, 'caixa'));
  await assert.rejects(abrirSelo(selo, await importarPrivada(b.guardavel), 'mestra'));
  selo[90] ^= 1;
  await assert.rejects(abrirSelo(selo, privada, 'mestra'));
});

test('login: acento, espaço e maiúscula não importam; o id muda com o sal, o login e a senha', async () => {
  assert.equal(normalizarLogin(' João da Silva '), 'joaodasilva');
  const sal = base.arq.sal;
  const { id } = await derivar('João', 'abc-def', sal);
  assert.equal((await derivar('joao', ' abc-def\n', sal)).id, id);
  for (const outro of [['joao', 'abc-deg', sal], ['joan', 'abc-def', sal], ['joao', 'abc-def', 'AAAA']]) assert.notEqual((await derivar(...outro)).id, id);
});

test('senha gerada: formato fácil de ler e sem repetição', () => {
  const senhas = new Set(Array.from({ length: 500 }, () => gerarSenha()));
  assert.equal(senhas.size, 500);
  for (const s of senhas) assert.match(s, /^([a-hjkmnp-z2-9]{4}-){3}[a-hjkmnp-z2-9]{4}$/);
});

test('VTI1 e VTI2 abrem com o login, e trocar convidado não mexe nos arquivos', async () => {
  const velho = await cifrar(bytes('antes da ativação'), chaveJson);
  const novo = await cifrarPara(bytes('depois'), base.arq.conteudo);
  assert.equal(cabecalho(velho).formato, 1);
  assert.equal(cabecalho(novo).formato, 2);
  const { arq, convite } = await criarConvidado(await admin(base.arq), 'Zoraide', passo(1));
  for (const [arquivo, certo] of [[velho, 'antes da ativação'], [novo, 'depois']]) assert.equal(await abrirCom(arq, convite.login, convite.senha, arquivo), certo);
  const semZoraide = (await excluirConvidado(await admin(arq), (await admin(arq)).caixa.convidados[0].id, passo(2))).arq;
  assert.equal(await entrarCom(semZoraide, convite.login, convite.senha), null);
  assert.notEqual(semZoraide.conteudo, arq.conteudo, 'a chave de conteúdo gira');
  assert.equal(await abrirCom(semZoraide, 'chefia', SENHA, novo), 'depois');
  assert.equal(await abrirCom(semZoraide, 'recuperacao', base.codigo, velho), 'antes da ativação');
  // gerar.mjs não cifra de novo o que está com chave ainda conhecida.
  const chave = await montarChave(chaveJson, semZoraide);
  assert.equal(chave.publica, semZoraide.conteudo);
  for (const antiga of [(await montarChave(chaveJson)).id, (await montarChave(chaveJson, base.arq)).id]) assert.ok(chave.conhecidas.includes(antiga));
});

test('convidado não vira administrador: não abre a caixa nem a chave que assina', async () => {
  const { arq, convite } = await criarConvidado(await admin(base.arq), 'Zoraide', passo(1));
  const z = await entrarCom(arq, convite.login, convite.senha);
  await assert.rejects(abrirAdmin(arq, z.id, z.chave), /nao-admin/);
});

test('porteiro: aprova a sequência verdadeira, da ativação à troca de senha', async () => {
  let atual = null;
  let sessao = base.sessao;
  const aprovarJa = async (arq) => { atual = (await aprovar(JSON.stringify(arq), { atual, ancora })).lista; };
  await aprovarJa(base.arq);
  const criada = await criarConvidado(await admin(atual), 'Zoraide', passo(1));
  await aprovarJa(criada.arq);
  // A mesma lista de novo só pede para publicar outra vez.
  assert.equal((await aprovar(JSON.stringify(criada.arq), { atual, ancora })).nova, false);
  await aprovarJa((await novaSenhaDoConvidado(await admin(atual), (await admin(atual)).caixa.convidados[0].id, passo(2))).arq);
  const trocada = await renovarAdmin(await admin(atual), { senha: 'outra-senha-do-admin-2', agora: passo(3) });
  await aprovarJa(trocada.arq);
  sessao = trocada.sessao;
  await aprovarJa((await renovarAdmin(await admin(atual, sessao), { agora: passo(4) })).arq);
  assert.equal(atual.linhagem.length, 3);
  assert.equal(await entrarCom(atual, 'recuperacao', base.codigo), null, 'código de recuperação antigo');
});

test('porteiro: recusa o que um ladrão do código do GitHub conseguiria mandar', async () => {
  const atual = (await criarConvidado(await admin(base.arq), 'Zoraide', passo(1))).arq;
  const seguinte = (await criarConvidado(await admin(atual), 'Beltrano', passo(2))).arq;
  const recusa = (arq, erro, em = atual) => assert.rejects(aprovar(typeof arq === 'string' ? arq : JSON.stringify(arq), { atual: em, ancora }), erro);

  // Lista velha verdadeira (replay), pulo de versão e mudança feita em cima de outra.
  await recusa(base.arq, /versão antiga/);
  await recusa((await criarConvidado(await admin(base.arq), 'Ciclano', passo(9))).arq, /outra mudança chegou antes/);
  await recusa((await criarConvidado(await admin(atual), 'Ciclano', Date.now() + 9e7)).arq, /futuro/);
  // Conteúdo mexido.
  await recusa({ ...seguinte, pessoas: seguinte.pessoas.slice(1) }, /assinatura/);
  await recusa({ ...seguinte, versao: seguinte.versao + 1 }, /assinatura/);
  // Administrador próprio, com outra chave única: não vale nem na primeira ativação.
  const falsaJson = await criarChave('senha-do-ladrao', 1000);
  const falsa = await ativar({ ancora: falsaJson.publica, ancoraPkcs8: await abrirPrivada(falsaJson, 'senha-do-ladrao', true), login: 'ladrao', senha: SENHA });
  await recusa(falsa.arq, /administrador não reconhecido/, null);
  await recusa(falsa.arq, /administrador não reconhecido/);
  // Quem sabe a senha única (ou é convidado) consegue fazer uma ativação verdadeira, mas o porteiro
  // já tem um administrador e não aceita outro.
  const outra = await ativar({ ancora, ancoraPkcs8: pkcs8, login: 'ladrao', senha: SENHA });
  await recusa(outra.arq, /outra mudança|sal trocado|administrador trocado/);
  await recusa({ ...outra.arq, anterior: atual.versao }, /assinatura/);
  // Depois da ativação, lista que não é a primeira não serve para começar do zero.
  await recusa(seguinte, /primeira lista/, null);
  // Chave de assinar antiga (senha antiga vazada): não continua a linhagem.
  const trocada = (await renovarAdmin(await admin(atual), { senha: 'outra-senha-do-admin-2', agora: passo(3) })).arq;
  await recusa(seguinte, /versão antiga/, trocada);
  await recusa((await renovarAdmin(await admin(atual), { senha: 'senha-do-ladrao-9999', agora: passo(50) })).arq, /outra mudança|administrador trocado/, trocada);
  // Formato: campo a mais (um nome, por exemplo), texto livre, tamanho, lixo.
  await recusa({ ...seguinte, nome: 'Zoraide' }, /campos/);
  await recusa({ ...seguinte, pessoas: [{ ...seguinte.pessoas[0], nome: 'x' }, ...seguinte.pessoas.slice(1)] }, /pessoa inválida/);
  await recusa({ ...seguinte, sal: 'nome da pessoa' }, /inválid/);
  await recusa('{"__proto__":1}', /campos/);
  for (const lixo of ['', 'null', '[]', '3', '{', ' '.repeat(LIMITE + 6000)]) await recusa(lixo, /lista de acessos/);
});

test('as páginas recusam lista sem a âncora gravada nelas', async () => {
  await conferirAcessos(base.arq, { ancora });
  const outra = await criarChave('x', 1000);
  await assert.rejects(conferirAcessos(base.arq, { ancora: outra.publica }), /administrador não reconhecido/);
});

test('o arquivo público não tem nome, login, senha nem o número de convidados pelo tamanho da caixa', async () => {
  const { arq, convite } = await criarConvidado(await admin(base.arq), 'Zoraide Quixaba', passo(1));
  const publico = JSON.stringify(arq);
  for (const segredo of ['Zoraide', 'Quixaba', 'zoraide', convite.senha, SENHA, 'chefia', base.codigo]) assert.ok(!publico.includes(segredo));
  // Nem escondido em base64.
  const miolo = Buffer.concat(publico.match(/[A-Za-z0-9+/]{16,}={0,2}/g).map((b) => Buffer.from(b, 'base64'))).toString('latin1');
  assert.doesNotMatch(miolo, /oraide|uixaba|chefia/i);
  assert.equal(arq.caixa.length, base.arq.caixa.length);
  assert.deepEqual(Object.keys(arq.pessoas[0]).sort(), ['id', 'mestra', 'privada', 'publica']);
});

test('cabe muita gente antes do limite do GitHub, e passar dele dá aviso claro', async () => {
  const umaPessoa = JSON.stringify(base.arq.pessoas[0]).length + 110;
  const livre = LIMITE - JSON.stringify(base.arq).length;
  assert.ok(livre / umaPessoa > 60, `cabem ${Math.floor(livre / umaPessoa)} convidados`);
});

test('o script do workflow: grava só o que aprovou e sai com erro no resto', async () => {
  const pasta = await mkdtemp(path.join(os.tmpdir(), 'porteiro-'));
  const nova = path.join(pasta, 'nova.json');
  const rodar = (conteudo) => execFileSync(process.execPath, ['apostilas/conferir-acessos.mjs', path.join(pasta, 'atual.json'), nova], { cwd: RAIZ, stdio: 'pipe', env: { ...process.env, ACESSOS: conteudo } });
  try {
    // A chave.json do repositório é a verdadeira: uma ativação com chave de teste não passa.
    assert.throws(() => rodar(JSON.stringify(base.arq)), /administrador não reconhecido/);
    assert.throws(() => rodar('$(touch x)'), /não é JSON/);
    await assert.rejects(readFile(nova), /ENOENT/);
  } finally {
    await rm(pasta, { recursive: true, force: true });
  }
});

// Os comandos de git do acessos.yml, de verdade, num repositório local.
test('o workflow cria a branch acessos, acrescenta a ela, e chaves.mjs lê de volta', async () => {
  const pasta = await mkdtemp(path.join(os.tmpdir(), 'git-acessos-'));
  const git = (onde, ...a) => execFileSync('git', a, { cwd: onde, encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'] });
  const yml = await readFile(path.join(RAIZ, '.github/workflows/acessos.yml'), 'utf8');
  const comando = (nome) => new RegExp(`- name: ${nome}\\n(?: {8}.*\\n)*? {8}run: \\|\\n((?: {10}.*\\n)+)`).exec(yml)[1].replace(/^ {10}/gm, '');
  try {
    git(pasta, 'init', '--bare', '-b', 'main', 'origem.git');
    git(pasta, 'clone', 'origem.git', 'copia');
    const copia = path.join(pasta, 'copia');
    git(copia, '-c', 'user.name=t', '-c', 'user.email=t@t', 'commit', '--allow-empty', '-m', 'x');
    git(copia, 'push', 'origin', 'HEAD:main');
    const destino = path.join(pasta, 'acessos.json');
    assert.equal(await buscarAcessosNoGit({ pasta: copia, destino, ancora }), null, 'sem a branch = não ativado');
    const segunda = (await criarConvidado(await admin(base.arq), 'Zoraide', passo(1))).arq;
    for (const [i, arq] of [base.arq, segunda].entries()) {
      const temp = path.join(pasta, `temp${i}`);
      await mkdir(temp);
      const rodar = (nome) => execFileSync('bash', ['--noprofile', '--norc', '-eo', 'pipefail', '-c', comando(nome)], { cwd: copia, stdio: 'pipe', env: { ...process.env, RUNNER_TEMP: temp } });
      rodar('busca a lista em vigor');
      if (i) assert.deepEqual(JSON.parse(await readFile(path.join(temp, 'atual.json'), 'utf8')), base.arq);
      else await assert.rejects(readFile(path.join(temp, 'atual.json')), /ENOENT/);
      await writeFile(path.join(temp, 'nova.json'), `${JSON.stringify(arq)}\n`);
      rodar('grava na branch acessos');
      assert.deepEqual(await buscarAcessosNoGit({ pasta: copia, destino, ancora }), arq);
    }
    assert.equal(git(copia, 'ls-tree', '-r', '--name-only', 'FETCH_HEAD').trim(), 'acessos.json');
    assert.equal(git(path.join(pasta, 'origem.git'), 'rev-list', '--count', 'acessos').trim(), '2');
    // Sem conseguir falar com o repositório, para: não finge que o login não foi ativado.
    git(copia, 'remote', 'set-url', 'origin', path.join(pasta, 'nao-existe.git'));
    await assert.rejects(buscarAcessosNoGit({ pasta: copia, destino, ancora }), /não deu para ver/);
  } finally {
    await rm(pasta, { recursive: true, force: true });
  }
});

test('acessos.yml: entrada só pelo ambiente, só na main, sem força, e publica sem ler o PCI', async () => {
  const yml = await readFile(path.join(RAIZ, '.github/workflows/acessos.yml'), 'utf8');
  assert.deepEqual(yml.match(/.*\$\{\{.*inputs.*\}\}.*/g).map((l) => l.trim()), ['ACESSOS: ${{ inputs.acessos }}']);
  assert.match(yml, /if: github\.ref == 'refs\/heads\/main'/);
  assert.doesNotMatch(yml, /push.*(--force|-f )/);
  assert.match(yml, /gh workflow run publicar\.yml .*-f montar=true/);
  const publicar = await readFile(path.join(RAIZ, '.github/workflows/publicar.yml'), 'utf8');
  assert.match(publicar, /inputs\.montar && '--montar --de-ontem'/);
  assert.ok(publicar.indexOf('node apostilas/chaves.mjs') < publicar.indexOf('npm run vigiar'));
});

test('painel: só fala com o próprio site e o GitHub, sem unsafe-inline em script', async () => {
  const { montarPainel, montarBaixar } = await import('../apostilas/modelo/montagem.mjs');
  const csp = (html) => /Content-Security-Policy" content="([^"]+)"/.exec(html)[1];
  const painel = csp(await montarPainel(ancora));
  assert.match(painel, /connect-src 'self' https:\/\/api\.github\.com;/);
  assert.match(painel, /script-src 'sha256-[^' ]+';/);
  assert.match(csp(await montarBaixar(ancora, [])), /connect-src 'self';/);
});
