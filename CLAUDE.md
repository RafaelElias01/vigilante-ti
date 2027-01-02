# Vigilante TI

Vigia concursos de TI no RS, SC e PR (fonte: PCI Concursos, região Sul), gera
`saida/relatorio.md` e a página pública https://rafaelelias01.github.io/vigilante-ti/.
Node 22+, sem dependência em produção (Playwright e axe só no teste visual).

Onde está o resto: `README.md` (visão para leigo e mapa das pastas) · `PENDENCIAS.md` (o que está aberto e de quem é) ·
`docs/plano.md` (feito e próximos passos) · `docs/padrao-conteudo.md` (quando um capítulo está pronto) ·
`docs/notas-apostilas.md` (ler antes de mexer numa apostila: o que muda com o tempo e onde as fontes divergem).

**PREOCUPAÇÃO 001 (dono, 2026-12-22), não afrouxar:** sempre será o conteúdo: qualidade de cursinho e, nos exercícios, ênfase sempre na banca.

## Regra do dono (2026-12-09), não afrouxar
Só vaga de **nível superior em TI que aceite tecnólogo**. "Não pode ser bacharelado".
Médio/técnico e professor ficam de fora. Regra em `src/classifica.mjs`, teste em `test/classifica.test.mjs`.
A notícia quase nunca diz o diploma: nesse caso mostrar "conferir diploma no edital", nunca afirmar que aceita.

## Comandos
- `npm test`: suíte sem internet. Não usar Vitest (quebra no Windows pelo Git Bash).
- `npm run ensaio`: rodada offline com `test/fixtures/`; grava em `dados/offline/` e `saida/offline/`.
- `npm run vigiar`: rodada real; grava `dados/estado.json`, `saida/relatorio.md` e `saida/site/`.
- `npm run visual`: portão visual (obrigatório ao mexer em `src/pagina.mjs`; olhar os prints em `saida/prints/`).
- `npm run apostilas`: gera e atualiza `apostilas/publicado/` (o que vai ao ar); sem isso `npm test` falha.
- `npm run test:apostilas`: numeração, sumário, banco e simulado no celular (precisa de `pdftotext`).

## Vigia e página
- Educação com o site: um pedido por vez, pausa (`pausaEntrePedidosMs`) e limite (`maxNoticiasPorRodada`) em
  `config/vigia.json`. Só caminhos permitidos pelo robots.txt (`/concursos/`, `/noticias/`; conferido em 2026-12-09).
- O site esconde o link do edital: não contornar; a página aponta para a notícia.
- O núcleo (`src/vigia.mjs`) não acessa rede nem disco: recebe `buscar` e `dormir`. Rede e disco ficam em `src/cli.mjs`.
- Leitor novo de fonte = trecho REAL da página salvo em `test/fixtures/` (com data e URL no comentário) + teste.
- Antes de mudar a expectativa de um teste com dado real, conferir no trecho salvo (ex.: Paranaguá tem 2 cargos de TI).
- `config/editais.json` = dados do cargo lidos no edital oficial (trechos em `docs/conferencia-editais.md`). Concurso
  novo: achar o edital no site da banca/órgão e conferir antes de gravar. Data que vem de TABELA de PDF: conferir na
  imagem da página (o texto extraído desalinha; já errou duas).
- `config/videos.json` = página "Videoaulas por matéria": só aulas gratuitas do YouTube publicadas pelo próprio cursinho ou professor, com link visto na hora (dono, 2026-12-26: preferir cursinho). Cada vídeo pode ter `temas` (números dos tópicos, na ordem de `temas` da matéria); canal que só lê lei em áudio/IA não entra.
- Acesso fácil (pedido do dono, 2026-12-26): a inicial, a de preparação e a de vídeos têm um botão colorido por área (`atalhosDeEstudo`, em `src/pagina.mjs`); as páginas com senha têm a `BARRA_DE_AREAS` (`apostilas/modelo/montagem.mjs`). Área nova entra nas duas.
- `config/cartoes.json` = cartões visuais por tópico (números grandes, quadros, passo a passo, caso prático, pegadinhas), na página `cartoes.html`; o treino de cada tópico são as questões do capítulo, com alternativas que respondem ao toque (rádio e CSS; a CSP não deixa usar script). Só dado que está no capítulo (fontes em `FONTES.md`).
- Edital conferido: `suspenso` {motivo, fonte} tira a vaga da lista; `aviso` {texto, ate} aparece no cartão. Outra notícia do mesmo órgão com suspensão/retificação vira alerta, e conferência com mais de 7 dias é avisada (`src/editais.mjs`).
- `config/previstos.json` = seção "Vão abrir", mantida à mão com fonte oficial; apagar o item quando o edital sair.
- Página inicial: painel "Inscrições que encerram primeiro" (ordem de prazo; amarelo = 7 dias ou menos; dias contados da data da atualização). Selo verde só para "aceita/cita tecnólogo"; "Conferido no edital" fica em cor neutra. Testes em `test/pagina.test.mjs` e `visual/visual.mjs`.
- Arte 3D (`src/arte/fundo.webp`) é o fundo da tela inteira, mas nunca passa por trás de texto: painéis sólidos; ela aparece nas margens, na faixa livre do celular e à direita do topo no desktop. `visual.mjs` mede o contraste nos pontos da tela.
- Decisões ficam salvas no estado; `cli.mjs` calcula a impressão da lógica e relê quando ela muda. Módulo novo de decisão entra em `impressaoDaRegra`.
- Maioria das notícias falhando = erro de propósito (a página antiga fica no ar).
- Relatório termina com "confira o edital oficial": o vigia lê agregador e pode errar.
- `publicar.yml` roda todo dia 09:00 UTC; o estado passa entre rodadas pelo cache do Actions (cópia no artefato `estado`).
  No push, `--montar` reaproveita a coleta de hoje sem ler o PCI.

## Repositório público
- Sem dado pessoal; commits com e-mail noreply do GitHub. `dados/` e `saida/` ficam fora do git.
- Segredo (chave de e-mail/Telegram) só em `.env`, nunca no código.
- Capítulos e `questoes.json` são legíveis no GitHub, e o histórico tem PDFs em claro de antes do cofre.
- Texto de prova de terceiro não entra em claro. Norma paga (ISO): não citar cópia integral.

## Apostilas (`apostilas/NN-materia/`)
Cada pasta tem capítulos HTML, `questoes.json`, `FONTES.md` (fonte de cada fato) e `REVISAO.md`. Lista em `apostilas/catalogo.mjs`.
- Regra do dono (2026-12-15), não afrouxar: "Todas as apostilas têm que ser visuais para mim". Todo capítulo tem ao menos um esquema colorido (SVG em linha, com `<title>`, cores fortes com texto branco ou fundo claro com borda), e todo conteúdo novo vem com esquema.
- Não pode ficar incompleta frente ao edital (enquanto o novo não sai, vale o PGE-RS 2021, Fundatec). Estilo didático de cursinho, sem copiar texto, questão ou imagem de cursinho.
- Regra do dono (22/12/2026): conteúdo de estudo é gerado e revisado sempre pelo agente `professor-cursinho`; só está pronto pelos critérios de `docs/padrao-conteudo.md` (nota 8 ou mais em cada um).
- Conteúdo genérico, escrito e revisado por Opus; toda apostila numerada.
- Antes de escrever "a fonte não diz X", baixar o texto inteiro e buscar o termo. Caixas "atenção" e "resumo" se comparam com o corpo e as questões.
- Código de questão só em C, Java ou pseudocódigo: o simulado usa `pre-line` e apaga a indentação do Python.
- Atalhos do Word são os da versão em português (Ctrl + N negrito, Ctrl + G à direita); a página da Microsoft em pt-BR mistura teclas do inglês.
- Gabarito sem padrão e certa mais longa em no máximo 1/3 de cada capítulo (`modelo/equilibrio.mjs`); da 14 em diante, `test/previas.test.mjs` confere também o comentário.
- Apostila nova: entrar em `catalogo.mjs` e no concurso dela em `config/concursos.json` (se não for de edital nenhum, na lista `FORA` de `test/concursos.test.mjs`).
- O que muda o PDF, o simulado ou o banco vai em `apostilas/modelo/montagem.mjs` (entra na impressão digital); `gerar.mjs` só orquestra.
- Refazer erros (`modelo/revisao.mjs` e `.css`): a questão errada volta em 1, 7 e 30 dias, num quadro colorido no simulado e no banco. A fila fica no `localStorage` do aparelho, com o mesmo id nos dois (`NN-id` da apostila).

### Publicar
- Numa branch `apostila/...`, o workflow `apostilas.yml` gera, testa e grava `apostilas/publicado/` na própria branch (dispensa Chromium na máquina). Esse commit do Actions não dispara os testes do PR: mandar um commit vazio depois dele.
- O GitHub (Linux) não tem a letra do modelo: o PDF gerado lá sai com mais páginas. Antes do merge, gerar no Windows (voltar à main só os arquivos que o workflow regravou, nunca `Provas-*` e `Corta-*`, que o gerador não refaz; depois `npm run apostilas`) e conferir as páginas em `lista.json` (`test/paginas-apostilas.test.mjs` barra o PDF inchado).
- Conflito em `apostilas/publicado/`: não mesclar; ficar com um lado, resolver a fonte e gerar de novo.
- Tudo vai ao ar cifrado (`modelo/cofre.mjs`), só com chave pública e sem secret: VTI1 (RSA do `chave.json`, trancada pela senha única) ou VTI2 (P-256, depois que o painel é ativado). Os dois continuam abrindo. `chaves.mjs` diz qual chave usar agora.

### Login, convidados e painel (dono, 2026-12-27: "sem servidor", ele é o único administrador, sem validade)
- `modelo/entrada.mjs` + `.html` + `.css` = a entrada de todas as páginas com senha (não copiar para dentro de página). Digita uma vez; o aparelho guarda só a chave da pessoa em IndexedDB, que não dá para copiar, nunca a senha.
- Enquanto o painel não é ativado (`acessos.json` com `ativado:false`), vale a senha única. Depois, cada um tem login; a senha única só abre arquivo publicado antes.
- `acessos.json` é público e mora na branch `acessos` (só o `acessos.yml` grava). Não pode ter nome, login nem senha: os nomes vão na caixa que só o administrador abre. Formato fechado em `modelo/acessos.mjs`; criar e excluir em `modelo/administrar.mjs`.
- Confiança: a pública do `chave.json` (gravada em cada página) assina o 1º administrador; cada chave nova é assinada pela anterior; a última assina a lista. **Nunca trocar o par de chaves do `chave.json`**: invalida a lista e perde o que só existe cifrado (CORTA).
- Excluir gira a chave de conteúdo e não regrava arquivo. O excluído não abre o que for publicado depois, mas pode ter guardado o que já abriu.
- `modelo/painel.html` é montado ao publicar o site (`src/cli.mjs`), não fica em `publicado/`. Só ele fala com `api.github.com`. O código do GitHub (fine-grained, só Actions) fica selado no aparelho do dono.
- `acessos.yml` → `conferir-acessos.mjs` (porteiro) → branch `acessos` → `publicar.yml` com `montar` (não lê o PCI). Entrada do workflow só por `env`. Falha ao ler a branch para tudo: nunca tratar como "não ativado".
- Senha do administrador: sem mínimo nem regra de formato (ordem do dono, 27/12/2026); não recolocar. A sugerida pelo painel continua forte.
- `senha.mjs` é reserva: troca a senha única (mesma chave), só antes de ativar.
- Mudou modelo de página: `node apostilas/reembrulhar.mjs` põe o conteúdo cifrado das Provas e do CORTA no modelo novo sem abrir (o `apostilas.yml` também faz).
- Testes: `test/acessos.test.mjs` (regras e porteiro), `test/acessos-paginas.test.mjs` (páginas de verdade num navegador de mentira, `test/apoio/`), `apostilas/test/acessos.test.mjs` (Chromium).

## Banco de questões por concurso (`apostilas/banco/`)
- `banco/montar.mjs` junta as questões das apostilas (classificadas em `banco/<id>/classificacao.json`: id da questão → [item do edital, dificuldade]) com as questões só do banco (`banco/<id>/questoes.json`, cada uma com `item`, `dificuldade`, `origem` e `esquema` SVG). Item `FORA` = fora do edital: fica só na apostila.
- `origem`: `inedita` ou `ja-caiu`. "Já caiu" só para questão de prova real com gabarito oficial conferido, com `fonte` {banca, ano, prova}.
- Esquema de questão nova: `banco/esquema.mjs` só deixa desenho (sem script, link, imagem, `style` ou `on*`). A página mostra o SVG como `<img>` (data:), nunca em linha.
- `gerar.mjs --publicar` grava `publicado/Banco-<id>.html` (cifrado, mesmo login) e `publicado/banco.json` (contagens atuais); o site liga o banco no cartão do concurso e na página `preparo-<id>.html`. Questão nova ou reclassificada: mudar o JSON e deixar o workflow publicar.
- Pendências do banco PGE-RS (edital 01/2021) em `banco/pge-rs/REVISAO.md`.
- Provas reais: `apostilas/provas.mjs <json fora do repo>` grava `publicado/Provas-<id>.html` cifrado (só chave pública). O texto das provas não entra no git; o JSON e o gerador das questões ficam na pasta do projeto do Claude (`banco-provas/`). As questões com texto de leitura têm o botão "Ver o texto": painel com as linhas numeradas, já aberto na parte pedida e marcada (`modelo/trechos.mjs`).
- Método CORTA (dono, 2026-12-27): `apostilas/corta.mjs <json fora do repo>` grava `publicado/Corta-<id>.html` cifrado, com o método (`modelo/corta.html`, sem texto de prova) e as questões explicadas, que só vão no JSON cifrado (`banco-provas/corta-pge-rs.json` na pasta do projeto do Claude). O texto de apoio abre no trecho da questão (`modelo/trechos.mjs`). Recuperado em 28/12/2026: neste PC está em `banco-provas/`, ao lado da pasta do repositório; nunca no git.
- Cronograma (dono, 2026-12-27, só com login): `apostilas/cronograma.mjs` faz um bloco por capítulo que cai no edital (questões classificadas em `banco/`), e `gerar.mjs --publicar` grava `publicado/Cronograma-<id>.html` cifrado. O calendário é montado na página (`modelo/plano.mjs`): começo e blocos por dia se ajustam lá, sem publicar, e o "feito" fica no aparelho.

## PGE (`PGE/`)
Projeto de estudo do concurso da PGE/RS (Analista de Informática, Fundatec), juntado ao main em 2026-12-25 com o histórico do branch `pge-codigo`.
Regras e estado em `PGE/README.md`, `PGE/ESTADO.md` e `PGE/docs/PARA-DUET.md`; validador: `node PGE/ferramentas/conferir.mjs --concurso pge-rs-analista-informatica`.
Provas e fontes de terceiros ficam só no PC (`PGE/.gitignore`); não entram no git nem no site.
