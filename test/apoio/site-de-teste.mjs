// Site de mentira com chave e senha inventadas: as páginas com senha, o painel e o porteiro de
// verdade (conferir-acessos.mjs) no lugar do GitHub. Usado pelo navegador de mentira e pelo Playwright.
import { mkdtemp, readFile, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { aprovar } from '../../apostilas/conferir-acessos.mjs';
import { montarChave } from '../../apostilas/chaves.mjs';
import { publicarCorta } from '../../apostilas/corta.mjs';
import { PROVAS_DO_CARGO } from '../../apostilas/cronograma.mjs';
import { cifrarPara, criarChave, paraB64 } from '../../apostilas/modelo/cofre.mjs';
import { montarBaixar, montarPaginaBanco, montarPaginaCronograma, montarPainel, montarSimulado, paraPublicar } from '../../apostilas/modelo/montagem.mjs';
import { publicarProvas } from '../../apostilas/provas.mjs';

export const SENHA_UNICA = 'senha-unica-de-teste';
export const CODIGO = 'github_pat_codigo_de_mentira_123';
const alternativas = ['a', 'b', 'c', 'd', 'e'];
const questao = { id: 'q1', capitulo: 'c1', enunciado: 'Enunciado inventado', alternativas, correta: 0, comentario: 'Certa: "a".' };
const provas = { id: 'x', titulo: 'Provas de teste', nota: '', itens: [{ id: 'A', materia: 'M' }], figuras: {}, questoes: [{ ...questao, numero: 1, item: 'A', fonte: { banca: 'Banca', ano: 2000, prova: 'Teste' } }] };
const corta = { id: 'x', textos: {}, figuras: {}, falhas: [{ titulo: 'Falha', texto: 't' }], questoes: [{ p: 'pge', n: 1, g: 'A', r: 'A', c: 'certeza', j: 1, t: 1, com: 'c', ped: 'p', e: 'Enunciado inventado', a: alternativas, passos: [] }] };
const banco = { id: 'x', titulo: 'Banco de teste', itens: [{ id: 'A', materia: 'M', texto: 'Item' }], apostilas: [{ numero: 1, titulo: 'T' }], questoes: [{ ...questao, item: 'A', origem: 'inedita', dificuldade: 'facil', apostila: 1 }] };
const cronograma = { id: 'x', titulo: 'Cronograma de teste', edital: 'E', prova: PROVAS_DO_CARGO['pge-rs'], blocos: [['ti', 6], ['pt', 1], ['dir', 3]].map(([g, a]) => ({ id: `0${a}-01`, g, a, t: 'Enunciado inventado', item: 'A', c: 1, secoes: ['Parte'], questoes: ['01-Q1'], caiu: [1], pagina: 3, ate: 4 })), maisCai: { provas: [{ nome: 'Prova', total: 1 }], itens: [{ item: 'A', g: 'ti', nome: 'Enunciado inventado do que mais cai', vezes: [1], total: 1 }] } };
export const PDF = '%PDF-1.7 de mentira';
export const PAGINAS = { 'Simulado-x.html': 'prova', 'Banco-x.html': 'lista', 'Provas-x.html': 'lista', 'Corta-x.html': 'q', 'Cronograma-x.html': 'conteudo', 'baixar.html': 'apostila' };

export async function montarSite() {
  const pasta = await mkdtemp(path.join(os.tmpdir(), 'site-acessos-'));
  const chaveJson = await criarChave(SENHA_UNICA, 1000);
  const ancora = chaveJson.publica;
  const gravar = (nome, conteudo) => writeFile(path.join(pasta, nome), conteudo);
  const cifrado = async (dados, publica) => ({ ancora, dados: paraB64(await cifrarPara(new TextEncoder().encode(JSON.stringify(dados)), publica)) });
  const site = {
    pasta,
    ancora,
    acessos: null, // o que o site mostra
    naBranch: null, // o que o porteiro aprovou
    noAr: true, // false = aprovado, mas o publicar.yml ainda não terminou
    recusas: [],
    async publicarConteudo(publica = ancora) {
      const chave = { ...(await montarChave(chaveJson)), publica };
      await publicarProvas(provas, { destino: pasta, chave });
      await publicarCorta(corta, { destino: pasta, chave });
      await gravar('Simulado-x.html', paraPublicar(await montarSimulado('Teste', { numero: 1, cifrado: await cifrado([questao], publica) })));
      await gravar('Banco-x.html', paraPublicar(await montarPaginaBanco(banco, { cifrado: await cifrado(banco, publica) })));
      await gravar('Cronograma-x.html', paraPublicar(await montarPaginaCronograma(cronograma, { cifrado: await cifrado(cronograma, publica) })));
      await gravar('a.pdf.cifrado', await cifrarPara(new TextEncoder().encode(PDF), publica));
      await gravar('baixar.html', await montarBaixar(ancora, [{ numero: 1, titulo: 'T', nome: 'a.pdf', cifrado: 'a.pdf.cifrado' }]));
    },
    async ler(nome) {
      if (nome === 'acessos.json') return JSON.stringify(site.acessos ?? { ativado: false });
      return readFile(path.join(pasta, nome)).catch(() => null);
    },
    publicar() { site.acessos = site.naBranch; },
    // A API do GitHub, só o que o painel usa. O porteiro é o de verdade.
    async github(url, { method = 'GET', headers, body }) {
      const json = (status, dados) => new Response(dados === undefined ? null : JSON.stringify(dados), { status, headers: { 'content-type': 'application/json' } });
      if (!url.pathname.startsWith('/repos/RafaelElias01/vigilante-ti/actions/workflows/acessos.yml')) return json(404, {});
      if (headers.authorization !== `Bearer ${CODIGO}`) return json(401, {});
      if (method === 'GET') return json(200, { workflow_runs: site.recusas.length ? [{ created_at: new Date().toISOString(), status: 'completed', conclusion: 'failure' }] : [] });
      const { ref, inputs } = JSON.parse(body);
      if (ref !== 'main') return json(422, {});
      try {
        site.naBranch = (await aprovar(inputs.acessos, { atual: site.naBranch, ancora })).lista;
        if (site.noAr) site.publicar();
      } catch (erro) {
        site.recusas.push(erro.message);
      }
      return json(204);
    },
  };
  await gravar('chave.json', JSON.stringify(chaveJson));
  await gravar('painel.html', await montarPainel(ancora));
  await site.publicarConteudo();
  return site;
}
