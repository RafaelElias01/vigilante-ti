// Do começo ao fim, com o script de verdade das páginas: senha única, ativação, convidado, exclusão.
// Chave, senhas e nomes inventados.
import assert from 'node:assert/strict';
import { rm } from 'node:fs/promises';
import { after, before, test } from 'node:test';
import { chaveiroDe } from '../apostilas/modelo/acessos.mjs';
import { ativar } from '../apostilas/modelo/administrar.mjs';
import { abrirPrivada, deB64 } from '../apostilas/modelo/cofre.mjs';
import { criarAparelho } from './apoio/navegador.mjs';
import { CODIGO, PAGINAS, PDF, SENHA_UNICA, montarSite } from './apoio/site-de-teste.mjs';

let site;
let aparelhoDoDono;
let convite;
let codigoRecuperacao;
const SENHA_DONO = 'cavalo-bateria-grampo-7';
const aparelho = () => criarAparelho({ site: (n) => site.ler(n), github: (u, o) => site.github(u, o) });
before(async () => { site = await montarSite(); });
after(() => rm(site.pasta, { recursive: true, force: true }));

async function abreTudo(a) {
  for (const [nome, id] of Object.entries(PAGINAS)) {
    const p = await a.abrir(nome);
    await p.esperar(() => p.ve('conteudo'), `${nome} abrir sem pedir senha`);
    assert.ok(!p.ve('entrar'), nome);
    assert.ok(p.ve(id), nome);
    if (nome === 'baixar.html') {
      p.tocar('#baixar button');
      await p.esperar(() => p.document.baixados.length, 'baixar o PDF');
      assert.equal(await p.document.baixados[0].blob.text(), PDF);
    } else assert.match(p.document.querySelector('main').textContent, /Enunciado inventado/, nome);
  }
}
const entrar = async (a, login, senha, nome = 'baixar.html') => {
  const p = await a.abrir(nome);
  await p.esperar(() => p.ve('entrar'), 'formulário');
  p.escrever({ login, senha });
  p.tocar('#entrar button[type=submit]');
  return p;
};
const lerConvite = (texto) => ({ login: /Login: (.*)/.exec(texto)[1], senha: /Senha: (.*)/.exec(texto)[1], link: /Abra: (.*)/.exec(texto)[1] });

test('antes de ativar: a senha única abre, e só é digitada uma vez', async () => {
  const a = aparelho();
  let p = await a.abrir('Simulado-x.html');
  await p.esperar(() => p.ve('entrar'));
  assert.ok(!p.ve('login'), 'login não pode aparecer antes da ativação');
  p.escrever({ senha: 'errada' });
  p.tocar('#entrar button[type=submit]');
  await p.esperar(() => /Senha errada/.test(p.texto('aviso')));
  p.escrever({ senha: SENHA_UNICA });
  p.tocar('#entrar button[type=submit]');
  await p.esperar(() => p.ve('conteudo'));
  await abreTudo(a);
  // A senha não fica guardada, e a chave guardada não dá para copiar.
  const { chave } = a.lojas.get('dados').get('sessao');
  assert.equal(chave.extractable, false);
  assert.doesNotMatch(JSON.stringify([...a.lojas.get('dados')]), new RegExp(SENHA_UNICA));
  p = await a.abrir('Banco-x.html');
  await p.esperar(() => p.ve('conteudo'));
  p.tocar('sair');
  await p.esperar(() => p.ve('entrar'));
});

test('sem internet ou dentro de outra página: avisa e não abre', async () => {
  const a = aparelho();
  a.foraDoAr = true;
  const p = await a.abrir('Provas-x.html');
  await p.esperar(() => /Sem conexão/.test(p.texto('espera')));
  a.foraDoAr = false;
  p.tocar('tentar');
  await p.esperar(() => p.ve('entrar'));
  const moldura = await a.abrir('painel.html', { dentroDeOutra: true });
  assert.match(moldura.texto('espera'), /não dentro de outra/);
  assert.ok(!moldura.ve('ativacao') && !moldura.ve('entrar') && !moldura.ve('painel'));
});

test('ativar o painel em três passos', async () => {
  aparelhoDoDono = aparelho();
  // O dono já estava com a senha única neste aparelho.
  const antes = await aparelhoDoDono.abrir('baixar.html');
  await antes.esperar(() => antes.ve('entrar'));
  antes.escrever({ senha: SENHA_UNICA });
  antes.tocar('#entrar button[type=submit]');
  await antes.esperar(() => antes.ve('conteudo'));

  const p = await aparelhoDoDono.abrir('painel.html');
  await p.esperar(() => p.ve('passo1'));
  p.escrever({ 'senha-hoje': 'chute' });
  p.tocar('#passo1 button');
  await p.esperar(() => /Senha errada/.test(p.texto('erro1')));
  p.escrever({ 'senha-hoje': SENHA_UNICA });
  p.tocar('#passo1 button');
  await p.esperar(() => p.ve('passo2'));
  assert.match(p.de('nova-senha').value, /^[a-z2-9]{4}(-[a-z2-9]{4}){4}$/);
  p.tocar('anotei');
  p.escrever({ 'novo-login': 'Chefia', 'nova-senha': '   ' });
  p.tocar('#passo2 button[type=submit]');
  await p.esperar(() => /Escreva uma senha/.test(p.texto('erro2')));
  p.escrever({ 'nova-senha': SENHA_DONO });
  p.tocar('#passo2 button[type=submit]');
  await p.esperar(() => p.ve('codigo-github'));
  assert.match(p.de('criar-codigo').href, /^https:\/\/github\.com\/settings\/personal-access-tokens\/new\?.*&actions=write$/);
  p.escrever({ codigo: 'github_pat_codigo_errado_0000' });
  p.tocar('salvar-codigo');
  await p.esperar(() => /errado ou venceu/.test(p.texto('erro3')));
  assert.equal(site.naBranch, null);
  p.escrever({ codigo: CODIGO });
  p.tocar('salvar-codigo');
  await p.esperar(() => p.ve('mostrar'));
  codigoRecuperacao = p.texto('segredo');
  assert.match(codigoRecuperacao, /^[a-z2-9]{4}(-[a-z2-9]{4}){5}$/);
  await p.esperar(() => /Pronto/.test(p.texto('texto-andamento')) && p.ve('painel'));
  p.tocar('guardei');
  assert.equal(p.texto('segredo'), '');
  assert.deepEqual(site.recusas, []);
  // O aparelho do dono troca sozinho a senha única pelo login novo.
  await abreTudo(aparelhoDoDono);
  // O código do GitHub fica selado, nunca em claro.
  assert.doesNotMatch(JSON.stringify([...aparelhoDoDono.lojas.get('dados')]), new RegExp(CODIGO));
});

test('depois de ativar, a senha única não entra mais e pede o login', async () => {
  const a = aparelho();
  const p = await entrar(a, 'chefia', SENHA_UNICA);
  await p.esperar(() => /Login ou senha errada/.test(p.texto('aviso')));
  p.escrever({ login: ' CHEFIA ', senha: `${SENHA_DONO} ` });
  p.tocar('#entrar button[type=submit]');
  await p.esperar(() => p.ve('conteudo'));
});

async function criar(nome) {
  const p = await aparelhoDoDono.abrir('painel.html');
  await p.esperar(() => p.ve('painel'));
  p.escrever({ nome });
  p.tocar('#criar button');
  await p.esperar(() => p.ve('mostrar') || p.texto('erro-criar').length > 20);
  return p;
}

test('criar convidado: convite aparece uma vez, "Publicando" e depois "Pronto"', async () => {
  site.noAr = false;
  const p = await criar('Zoraide da Conceição');
  assert.equal(p.texto('copiar'), 'Copiar convite');
  p.tocar('copiar');
  convite = lerConvite(aparelhoDoDono.copiado);
  assert.equal(convite.login, 'zoraidedaconceicao');
  assert.match(convite.senha, /^[a-z2-9]{4}(-[a-z2-9]{4}){3}$/);
  assert.equal(convite.link, 'https://site.exemplo/vigilante-ti/apostilas/baixar.html');
  await p.esperar(() => /Publicando/.test(p.texto('texto-andamento')));
  assert.ok(p.document.querySelector('#criar button').disabled, 'não deixa outra mudança por cima');
  // Fechou e abriu o painel: continua esperando.
  const outra = await aparelhoDoDono.abrir('painel.html');
  await outra.esperar(() => /Publicando/.test(outra.texto('texto-andamento')));
  site.publicar();
  site.noAr = true;
  await outra.esperar(() => /Pronto/.test(outra.texto('texto-andamento')));
  assert.match(outra.texto('convidados'), /Zoraide da Conceição/);
  assert.ok(!outra.ve('mostrar'), 'a senha não aparece de novo');
  // O que é público não tem nome, login nem senha.
  const publico = JSON.stringify(site.acessos);
  for (const segredo of ['Zoraide', convite.login, convite.senha, SENHA_DONO, 'chefia']) assert.ok(!publico.includes(segredo), segredo);
  const repetido = await criar('zoraide da conceicao');
  assert.match(repetido.texto('erro-criar'), /Já existe/);
});

let zoraide;
let beltrano;
test('o convidado entra uma vez e abre todas as páginas; o painel é só do administrador', async () => {
  zoraide = aparelho();
  const p = await entrar(zoraide, 'Zoraide da Conceição', convite.senha);
  await p.esperar(() => p.ve('conteudo'));
  await abreTudo(zoraide);
  const painel = await zoraide.abrir('painel.html');
  await painel.esperar(() => painel.ve('so-admin'));
  assert.ok(!painel.ve('painel'));

  const outro = await criar('Beltrano');
  const dados = lerConvite(outro.texto('segredo'));
  await outro.esperar(() => /Pronto/.test(outro.texto('texto-andamento')));
  beltrano = aparelho();
  const b = await entrar(beltrano, dados.login, dados.senha, 'Provas-x.html');
  await b.esperar(() => b.ve('conteudo'));
});

test('excluir: o aparelho do excluído se apaga, os outros seguem, e conteúdo novo não abre para ele', async () => {
  const sessaoRoubada = structuredClone(zoraide.lojas.get('dados').get('sessao'));
  const listaAntiga = site.acessos;
  const p = await aparelhoDoDono.abrir('painel.html');
  await p.esperar(() => p.ve('painel'));
  const linha = () => p.document.querySelectorAll('#convidados li').find((l) => /Zoraide/.test(l.textContent));
  p.tocar(p.botao('Excluir', linha()));
  assert.match(linha().textContent, /Excluir Zoraide da Conceição\?/);
  p.tocar(p.botao('Não', linha()));
  p.tocar(p.botao('Excluir', linha()));
  p.tocar(p.botao('Sim, excluir', linha()));
  await p.esperar(() => /Pronto/.test(p.texto('texto-andamento')));
  assert.ok(!linha());
  assert.equal(site.acessos.pessoas.length, listaAntiga.pessoas.length - 1);

  const z = await zoraide.abrir('Banco-x.html');
  await z.esperar(() => /acesso foi encerrado/.test(z.texto('aviso')));
  assert.deepEqual([...zoraide.lojas.get('dados').keys()], ['marco'], 'sobrou chave no aparelho');
  await abreTudo(beltrano);
  await abreTudo(aparelhoDoDono);

  // Conteúdo publicado depois usa a chave nova: nem com a sessão copiada e a lista velha abre.
  await site.publicarConteudo(site.acessos.conteudo);
  assert.equal((await site.ler('a.pdf.cifrado')).subarray(0, 4).toString(), 'VTI2');
  await abreTudo(beltrano);
  const velho = await chaveiroDe(listaAntiga, sessaoRoubada.id, sessaoRoubada.chave);
  await assert.rejects(velho.abrir(new Uint8Array(await site.ler('a.pdf.cifrado'))), /chave-ausente/);

  // Lista antiga (verdadeira) ou mexida no ar: quem já viu a nova recusa e não apaga nada.
  const atual = site.acessos;
  for (const [ruim, aviso] of [
    [listaAntiga, /sendo atualizado/],
    [null, /sendo atualizado/],
    [{ ...atual, pessoas: atual.pessoas.slice(1) }, /não passou na conferência/],
    [{ ...atual, versao: atual.versao + 5 }, /não passou na conferência/],
  ]) {
    site.acessos = ruim;
    const b = await beltrano.abrir('Simulado-x.html');
    await b.esperar(() => aviso.test(b.texto('espera')), String(aviso));
    assert.ok(!b.ve('conteudo') && !b.ve('entrar'));
  }
  site.acessos = atual;
  await abreTudo(beltrano);
});

test('nova senha do convidado: a antiga sai, a nova entra', async () => {
  const p = await aparelhoDoDono.abrir('painel.html');
  await p.esperar(() => p.ve('painel'));
  p.tocar(p.botao('Nova senha'));
  p.tocar(p.botao('Sim, senha nova'));
  await p.esperar(() => p.ve('mostrar'));
  const dados = lerConvite(p.texto('segredo'));
  await p.esperar(() => /Pronto/.test(p.texto('texto-andamento')));
  const b = await beltrano.abrir('Corta-x.html');
  await b.esperar(() => b.ve('entrar'));
  b.escrever({ login: dados.login, senha: dados.senha });
  b.tocar('#entrar button[type=submit]');
  await b.esperar(() => b.ve('conteudo'));
});

test('minha conta: trocar a senha exige a de agora, e o aparelho continua dentro', async () => {
  const p = await aparelhoDoDono.abrir('painel.html');
  await p.esperar(() => p.ve('painel'));
  p.tocar('anotei-propria');
  p.escrever({ atual: 'errada', propria: 'nova-senha-do-dono-2027' });
  p.tocar('#trocar button[type=submit]');
  await p.esperar(() => /senha de agora está errada/.test(p.texto('erro-trocar')));
  p.escrever({ atual: SENHA_DONO });
  p.tocar('#trocar button[type=submit]');
  await p.esperar(() => /Pronto/.test(p.texto('texto-andamento')));
  assert.equal(site.acessos.linhagem.length, 2, 'a chave que assina também troca');
  await abreTudo(aparelhoDoDono);
  // O código do GitHub continua valendo depois da troca.
  const outro = await criar('Fulana');
  await outro.esperar(() => /Pronto/.test(outro.texto('texto-andamento')));
  const velha = await entrar(aparelho(), 'chefia', SENHA_DONO);
  await velha.esperar(() => /Login ou senha errada/.test(velha.texto('aviso')));
});

test('esqueci a senha: o código de recuperação abre o painel e cria outra', async () => {
  const a = aparelho();
  const p = await a.abrir('painel.html');
  await p.esperar(() => p.ve('entrar'));
  p.tocar('esqueci');
  p.escrever({ senha: codigoRecuperacao });
  p.tocar('#entrar button[type=submit]');
  await p.esperar(() => p.ve('painel'));
  assert.equal(a.lojas.get('dados').get('sessao'), undefined, 'o código não deixa sessão');
  p.tocar('anotei-propria');
  p.escrever({ propria: 'terceira-senha-do-dono' });
  p.tocar('#trocar button[type=submit]');
  await p.esperar(() => p.ve('codigo-github'));
  p.escrever({ codigo: CODIGO });
  p.tocar('salvar-codigo');
  await p.esperar(() => /Pronto/.test(p.texto('texto-andamento')));
  await abreTudo(a);
  // O outro aparelho do dono estava com a senha anterior: sai.
  const antigo = await aparelhoDoDono.abrir('painel.html');
  await antigo.esperar(() => antigo.ve('entrar'));
});

test('GitHub recusou: o painel avisa e deixa desistir', async () => {
  const a = aparelho();
  const p = await a.abrir('painel.html');
  await p.esperar(() => p.ve('entrar'));
  p.escrever({ login: 'chefia', senha: 'terceira-senha-do-dono' });
  p.tocar('#entrar button[type=submit]');
  await p.esperar(() => p.ve('painel'));
  // Outra mudança chegou antes, por outro aparelho.
  const certa = site.naBranch;
  site.naBranch = { ...certa, versao: certa.versao + 10 };
  p.escrever({ nome: 'Ciclana' });
  p.tocar('#criar button');
  await p.esperar(() => p.ve('codigo-github'));
  p.escrever({ codigo: CODIGO });
  p.tocar('salvar-codigo');
  await p.esperar(() => /não publicou/.test(p.texto('texto-andamento')));
  assert.equal(site.recusas.length, 1);
  site.naBranch = certa;
  p.tocar('desistir');
  await p.esperar(() => p.ve('painel') && !p.ve('andamento'));
  assert.doesNotMatch(p.texto('convidados'), /Ciclana/);
});

test('recomeço (dono perdeu senha e código): o aparelho avisa e só entra de novo com o toque da pessoa', async () => {
  const a = aparelho();
  let p = await entrar(a, 'chefia', 'terceira-senha-do-dono');
  await p.esperar(() => p.ve('conteudo'));
  const pkcs8 = await abrirPrivada(JSON.parse(await site.ler('chave.json')), SENHA_UNICA, true);
  const antes = site.acessos;
  site.acessos = (await ativar({ ancora: site.ancora, ancoraPkcs8: pkcs8, login: 'chefia', senha: 'recomeco-do-dono-2028' })).arq;
  p = await a.abrir('Provas-x.html');
  await p.esperar(() => /administrador deste site foi trocado/.test(p.texto('espera')));
  assert.ok(!p.ve('entrar'));
  p.tocar('tentar');
  await p.esperar(() => p.ve('entrar'));
  site.acessos = antes;
});

test('a chave única continua abrindo só o que foi publicado antes', async () => {
  const privada = await abrirPrivada(JSON.parse(await site.ler('chave.json')), SENHA_UNICA);
  assert.ok(privada);
  assert.equal(deB64(site.acessos.conteudo).length, 65);
});
