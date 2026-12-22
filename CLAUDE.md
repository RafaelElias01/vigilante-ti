# Vigilante TI

Vigia concursos de TI no RS, SC e PR (fonte: PCI Concursos, região Sul), gera
`saida/relatorio.md` e a página pública https://rafaelelias01.github.io/vigilante-ti/.
Node 22+, sem dependência em produção (Playwright e axe só no teste visual).
Visão geral para leigo: `README.md`. Plano: `docs/plano.md`.

## Regra do dono (2026-12-09), não afrouxar
Só vaga de **nível superior em TI que aceite tecnólogo**. "Não pode ser bacharelado".
Médio/técnico e professor ficam de fora. Regra em `src/classifica.mjs`, teste em `test/classifica.test.mjs`.
A notícia quase nunca diz o diploma: nesse caso mostrar "conferir diploma no edital", nunca afirmar que aceita.

## Comandos
- `npm test`: suíte (`node --test test/*.test.mjs`, sem internet; as apostilas têm o próprio teste). Não usar Vitest (quebra no Windows pelo Git Bash).
- `npm run ensaio`: rodada offline com `test/fixtures/`; grava em `dados/offline/` e `saida/offline/`.
- `npm run vigiar`: rodada real; grava `dados/estado.json`, `saida/relatorio.md` e `saida/site/`.
- `npm run visual`: portão visual (obrigatório ao mexer em `src/pagina.mjs`; olhar os prints em `saida/prints/`).

## Apostilas (`apostilas/`, na página pública)
- Regra do dono (2026-12-15), não afrouxar: "Todas as apostilas têm que ser visuais para mim". Todo capítulo tem ao menos um esquema colorido (SVG em linha, com `<title>`, cores fortes com texto branco ou fundo claro com borda), e todo conteúdo novo vem com esquema. Também: apostila não pode ficar incompleta frente ao edital (enquanto o novo não sai, vale o PGE-RS 2021, Fundatec). Estilo didático de cursinho, sem copiar texto, questão ou imagem de cursinho.
- Regra do dono (22/12/2026): conteúdo de estudo é gerado e revisado sempre pelo agente `professor-cursinho`; só está pronto pelos critérios de `docs/padrao-conteudo.md` (nota 8 ou mais em cada um).
- Conteúdo em `apostilas/NN-materia/` (capítulos HTML, `questoes.json`, `FONTES.md`, `REVISAO.md`); genérico, escrito e revisado por Opus; toda apostila numerada.
- `node apostilas/gerar.mjs --publicar` atualiza `apostilas/publicado/` (o que vai ao ar); sem isso `npm test` falha.
- O que muda o PDF, o simulado ou o banco vai em `apostilas/modelo/montagem.mjs` (entra na impressão digital); `gerar.mjs` só orquestra.
- Conflito em `apostilas/publicado/`: não mesclar; ficar com um lado, resolver a fonte e gerar de novo.
- `node --test apostilas/test/*.test.mjs`: numeração, sumário, banco e simulado no celular (precisa de `pdftotext`).
- Sem Chromium na máquina: numa branch `apostila/...`, o workflow `apostilas.yml` gera, testa e grava `apostilas/publicado/` na própria branch.
- Apostila 01 (Português): 17 capítulos desde 15/12/2026 (05 fonologia e 06 formação de palavras entraram; os antigos 05–15 viraram 07–17).
- Apostila 02 (Raciocínio Lógico): 12 capítulos, 120 questões; sem fonte externa; contas conferidas em Python e, na revisão de 22/12/2026, refeitas em Node (ver `02-raciocinio-logico/FONTES.md`).
- Apostilas 14 a 17 (só do concurso da Câmara de Porto Alegre 2026, FCC; nasceram como prévias): 14 Ruby, Rails, Vue, React e XML-RPC; 15 NPS, RADIUS e XCP-ng; 16 LDAP, Apache, Nginx, TELNET e CVS; 17 XP e mapeamento objeto-relacional. Código Ruby/Rails/Vue/React executado em 22/12/2026 com ferramentas baixadas fora do repositório (versões em `14-ruby-rails-web/FONTES.md`). `test/previas.test.mjs` aplica a elas uma conferência mais rígida de gabarito.
- Revisão de 22/12/2026: antes de escrever "a fonte não diz X", baixar o texto inteiro e buscar o termo (duas revisões afirmaram que a RFC 854 não citava a porta 23, e cita). Caixas "atenção" e "resumo" se comparam com o corpo e as questões.
- Apostila 04 (Informática Básica): atalhos do Word são os da versão em português (Ctrl + N negrito, Ctrl + G à direita); a página de atalhos da Microsoft em pt-BR mistura teclas do inglês. Fórmulas conferidas no LibreOffice Calc headless (ver `04-informatica-basica/FONTES.md`).
- Senha única: PDFs e simulados vão ao ar cifrados (`modelo/cofre.mjs`: AES-256-GCM por arquivo, chave embrulhada em RSA-OAEP; a privada em `chave.json` fica protegida pela senha com PBKDF2 de 600 mil voltas). O Actions cifra só com a chave pública, sem secret. A senha não fica no repositório; trocar com `apostilas/senha.mjs` (cria um par de chaves novo, mínimo 12 caracteres, e o Actions cifra tudo de novo; `--mesma-chave` não revoga a senha antiga). Apostila nova: entrar em `apostilas/catalogo.mjs` e no concurso dela em `config/concursos.json` (se não for de edital nenhum, na lista `FORA` de `test/concursos.test.mjs`).
- O repositório é público: capítulos e `questoes.json` continuam legíveis no GitHub, e o histórico tem PDFs em claro de antes do cofre.
- Apostila 07 (Redes de Computadores): contas de sub-rede/IPv6 conferidas com `ipaddress` do Python; onde as fontes divergem (camadas do TCP/IP, sub-rede zero, janela inicial) está no topo de `07-redes-de-computadores/FONTES.md`.
- Apostila 09 (Sistemas Operacionais): contas (escalonamento, páginas, TLB, banqueiro, disco, RAID, i-node, cron) conferidas em simuladores Python; comandos Linux rodados num contêiner. Mudam e devem ser conferidos: escalonador do Linux (EEVDF no lugar do CFS desde o 6.6), classificação do KVM (Red Hat: tipo 1; Maziero: tipo II; nenhuma questão depende). Divergências de nomes entre autores no topo de cada grupo em `09-sistemas-operacionais/FONTES.md`.
- Apostila 03 (Direito Constitucional, Administrativo e Legislação do RS; pasta 03-direito-administrativo): cada regra de lei com trecho literal em `03-direito-administrativo/FONTES.md`. Valores de dispensa (Lei 14.133, art. 75) mudam todo ano por decreto: conferir em janeiro.
- Apostila 05 (Segurança da Informação): aprofunda o cap. 11 da 04 sem repetir. Mudam com o tempo e devem ser conferidos: tipos de certificado da ICP-Brasil (Res. CG 211/2024 tirou A1, A2 e S1–S4), PNSI (Decreto 12.572/2025 revogou o 9.637/2018), OWASP Top 10 (edição 2025), NIST SP 800-61 (rev. 3 de 2025). Contagens da ISO 27002:2022 (37/8/14/34, 11 novos) só têm fonte secundária: a norma é paga, não citar cópia integral.
- Apostila 06 (Banco de Dados): segue o item 7 do edital PGE-RS 01/2021 (Analista de Informática), tabela de cobertura no topo de `06-banco-de-dados/FONTES.md`. SQL rodado no PostgreSQL 16; PL/SQL do Oracle e MySQL só conferidos na documentação (sem Oracle/MySQL no ambiente). Cada capítulo abre com um "mapa do capítulo" em SVG (regra do dono: apostilas visuais). Nomes que variam: DTL = TCL; backup "diferencial" tem sentido oposto no RMAN (explicado no cap. 14).
- Apostila 10 (Algoritmos e Programação): pseudocódigo estilo VisuAlg, Python 3, C11 e Java 17; todo código dos capítulos e das questões foi rodado. Código de questão só em C, Java ou pseudocódigo: o simulado usa `pre-line` e apaga a indentação do Python. OO aprofunda o cap. 7 da 08 sem repetir.

## Banco de questões por concurso (`apostilas/banco/`)
- `banco/montar.mjs` junta as questões das apostilas (classificadas em `banco/<id>/classificacao.json`: id da questão → [item do edital, dificuldade]) com as questões só do banco (`banco/<id>/questoes.json`, cada uma com `item`, `dificuldade`, `origem` e `esquema` SVG). Item `FORA` = fora do edital: fica só na apostila.
- `origem`: `inedita` ou `ja-caiu`. "Já caiu" só para questão de prova real com gabarito oficial conferido, com `fonte` {banca, ano, prova}. Texto de prova de terceiro não entra em claro no repositório público.
- Esquema de questão nova: `banco/esquema.mjs` só deixa desenho (sem script, link, imagem, `style` ou `on*`). A página mostra o SVG como `<img>` (data:), nunca em linha.
- `gerar.mjs --publicar` grava `publicado/Banco-<id>.html` (cifrado, mesma senha) e `publicado/banco.json`; o site liga o banco no cartão do concurso e na página `preparo-<id>.html`. Questão nova ou reclassificada: mudar o JSON e deixar o workflow publicar.
- PGE-RS (edital 01/2021): 1.489 questões das apostilas + 138 novas (16/12/2026); 1.654 no total em 22/12/2026. Pendências em `banco/pge-rs/REVISAO.md`.

## Regras do projeto
- Educação com o site: um pedido por vez, pausa (`pausaEntrePedidosMs`) e limite
  (`maxNoticiasPorRodada`) em `config/vigia.json`. Só caminhos permitidos pelo robots.txt
  (`/concursos/`, `/noticias/`; conferido em 2026-12-09).
- O núcleo (`src/vigia.mjs`) não acessa rede nem disco: recebe `buscar` e `dormir`. Rede e disco ficam em `src/cli.mjs`.
- Leitor novo de fonte = trecho REAL da página salvo em `test/fixtures/` (com data e URL no comentário) + teste.
- Antes de mudar a expectativa de um teste com dado real, conferir no trecho salvo (ex.: Paranaguá tem 2 cargos de TI).
- `dados/` e `saida/` ficam fora do git. Segredo (chave de e-mail/Telegram) só em `.env`, nunca no código.
- Relatório termina com "confira o edital oficial": o vigia lê agregador e pode errar.
- Repositório e página são PÚBLICOS: sem dado pessoal; commits com e-mail noreply do GitHub.
- `.github/workflows/publicar.yml` roda todo dia 09:00 UTC; estado passa entre rodadas pelo cache do Actions (cópia no artefato `estado`). No push, `--montar` reaproveita a coleta de hoje sem ler o PCI.
- Página inicial: painel "Inscrições que encerram primeiro" (ordem de prazo; amarelo = 7 dias ou menos; dias contados da data da atualização). Selo verde só para "aceita/cita tecnólogo"; "Conferido no edital" fica em cor neutra. Testes em `test/pagina.test.mjs` e `visual/visual.mjs`.
- O site esconde o link do edital: não contornar; a página aponta para a notícia.
- `config/editais.json` = dados do cargo lidos no edital oficial (trechos em `docs/conferencia-editais.md`). Concurso novo: achar o edital no site da banca/órgão e conferir antes de gravar.
  Data que vem de TABELA de PDF: conferir na imagem da página (o texto extraído desalinha; já errou duas).
- Decisões ficam salvas no estado; `cli.mjs` calcula a impressão da lógica e relê quando ela muda. Módulo novo de decisão entra em `impressaoDaRegra`.
- Maioria das notícias falhando = erro de propósito (a página antiga fica no ar).
