# Auditoria da apostila 11 (Governança de TI)

Data: 23/12/2026. Só aponta problemas: nada da apostila foi alterado. Versão auditada: `origin/main` em `1bd7b03`
(5 capítulos, 98 questões, 30 esquemas).
Banca de referência: Fundatec, PGE-RS, Edital 01/2021, Analista de Informática.

## Veredito

**Não está pronta. Nenhum dos 5 capítulos atinge 8 em todos os critérios de `docs/padrao-conteudo.md`.**
Os 98 gabaritos conferem, mas: dá para acertar muita questão só pela forma da alternativa; faltam respostas que a
Fundatec já cobrou (inclusive a definição de governança de TI); o capítulo de PMBOK é raso; e não há pegadinha
"errado → certo" ligada às questões reais.

**Peso na prova:** na PGE-RS 2021, os assuntos desta apostila tiveram **1 questão** (Q30, ITIL) e a ISO/IEC 20000
apareceu como alternativa errada na Q35. Conhecimentos Específicos valem peso 2 (dado da auditoria 10; não reconferi
o edital). Uma prova só não permite ranking de temas.

**Começar o estudo por:** ITIL v3 (capítulo 02: estágio de cada processo; incidente x problema x requisição), que é
o que a banca mais cobrou nas provas levantadas; depois a definição de governança (ver Etapa 3) e PMBOK.

## Etapa 1: questões resolvidas às cegas

- 98 de 98 respostas iguais ao gabarito (li enunciado e alternativas sem gabarito e sem comentário). Não notei
  questão sem resposta certa nem com duas.
- Nenhum comentário cita alternativa pela posição ou por letra, nem alternativa que não exista.

## Etapa 2: padrões que entregam a resposta

| Gravidade | Padrão | Prova |
|---|---|---|
| Crítica | **No PMBOK, a certa é a curta e sem justificativa** | G504 a G511 (8 de 8): as erradas vêm com ", porque..." ou uma explicação colada e a certa vem nua ("transferir.", "28 canais.", "6 dias."). O mesmo em G501 e G503. No capítulo 05 a certa é a mais curta em 10 de 15 |
| Alta | **Assertivas quase sempre com três verdadeiras** | De 8 questões com quatro assertivas, 7 têm exatamente três certas (G002, G010, G017, G025, G103, G108, G305) e a outra tem quatro (G205). **I e II são verdadeiras nas 8**; a I é verdadeira nas 9 (com G119). "Apenas III e IV" é oferecida e nunca é a certa |
| Alta | **Palavra absoluta só na errada** | Fora das assertivas e das negativas, "apenas, somente, sempre, exclusiva, todo, obrigatória, substitui, dispensa" etc. aparecem em 35 de 296 erradas e em **0 de 74 certas**. "porque/pois": 22 erradas, 1 certa |
| Alta | **Sequência em ciclo** | G101 a G110 = A, B, C, D, E, A, B, C, D, E (e segue B, C, D). Quem percebe acerta sem ler |
| Alta | **Quase nunca repete letra** | 5 repetições em 97 passagens (o esperado por acaso seriam umas 19); nenhuma nos capítulos 02 (32 questões) e 03 (19) |
| Média | **Uma questão entrega outra** | G501 lista as cinco áreas com definição (responde G002 e G003). G017-III ("a Parte 1, edição 2011, exige o PDCA") responde G211. G205 dá os grupos de G206 e G207. G305-I define confidencialidade (G306). G025 dá os níveis 0 e 2 (G308). G027 lista os processos pedidos em G301 e G303. G032 (4ª assertiva) é quase a resposta de G034 |
| Média | **Questões repetidas** | G007 e G208 são o mesmo caso (sistema cai toda semana, reinicia, resposta Problema). G016, G019 e G210 têm a mesma resposta (certifica a organização na 20000-1) |
| Média | **Cópia do exemplo do capítulo** | G104 repete o exemplo de urgência baixa; G303, G308 e G314 repetem os "Exemplos resolvidos" do capítulo 04 quase com as mesmas palavras: mede memória do parágrafo |
| Média | **Duas alternativas que se contradizem** | G105 (B e E) e G026 (A e B): a resposta está obrigatoriamente entre as duas |
| Baixa | **Distrator que não engana** | G502-D ("ferramenta de chamados... pelo conselho"), G503-B a E, G016-A e D |

Regra do padrão "certa mais longa em no máximo 1/3": atendida nos 5 capítulos. O problema é o inverso, no 05 e em
parte do 01.

## Etapa 3: questões reais e se a apostila ensina a resposta da banca

### PGE-RS 2021 (prova do cargo, gabarito definitivo aberto no site da PGE)

| Q | O que cobrou | Gab. | Ensina? |
|---|---|---|---|
| 30 | ITIL v3: usuário liga ao Service Desk pedindo **informação** sobre software novo | D (Cumprimento de Requisição) | **Sim** (cap. 02). Mas ver o alerta abaixo |
| 35 | Norma para avaliar características de qualidade do software antes da entrega | A (ISO/IEC 9126) | **Em parte.** O cap. 03 diz que a 20000 não serve, sem dizer que a resposta é a 9126 (está só na apostila 08) |

**Alerta (média):** o cap. 03 ensina que, na ISO/IEC 20000, incidente "pode incluir perguntas do tipo 'como eu
faço...?'". Na Q30, pela ITIL v3, pedido de informação é **requisição**. A apostila não põe as duas lado a lado: o
aluno pode marcar Incidente. É a pegadinha que falta.

### Outras provas Fundatec de TI (outros órgãos e cargos, peso menor)

Fora a PGE, **não tenho gabarito**: a resposta é **minha**.

| Prova e Q | O que cobrou (resposta que achei) | Ensina? |
|---|---|---|
| IFC-SC 2023, 21 | **O que é Governança de TI**: distribuição de responsabilidades e direitos sobre as decisões de TI (B) | **NÃO** |
| IFC-SC 2023, 25 | ITIL v2 para v3 (A) | Sim |
| Maçambará 2023, 16 | Tipos de provedor de serviço: internos, compartilhados ou externos (B) | **NÃO** |
| Maçambará 2023, 17 e 18 | EXCETO processos da Operação (A); gerente do projeto (E) | Sim |
| CREMERS 2024, 21 e 22 | Processo do Desenho (D); domínios do COBIT 4.1, EXCETO (A) | Sim |
| CREMERS 2024, 26 | **Definição do grupo de processos de Planejamento** do PMBOK 5 (E) | **NÃO** (só conta processos; não define nenhum grupo) |
| Londrina 2024, 36 e 37 | Validação e Teste na Transição (A); COBIT (E) | Sim |
| Londrina 2024, 39 | **Ciclo de vida previsto** (preditivo) do PMBOK 5, em lacuna (D) | **NÃO** |
| IF-RS 2022, 33 | Termo de abertura (A) | Sim |
| UFCSPA 2025, 36 | PMBOK (E) | Sim |
| Procergs 2025 (GP), 21 e 22 | EAP é do Escopo (C); caminho crítico (B) | Sim |
| Procergs 2025 (GP), 23 | **Gráfico de Gantt** (D) | **NÃO** |
| UFRGS 2025, 58 | PMBOK 7, métrica de vaidade (D) | Não (fora do edital) |
| IPAM Caxias 2026, 41 | Cadeia de valor da ITIL 4 (C) | Sim |
| IPAM Caxias 2026, 42 | PMBOK 7, programas ou projetos (D) | Não (fora do edital) |
| Novo Hamburgo 2026, 39 | Gerenciamento de Incidentes (A) | Sim |

Contagem das objetivas (com a PGE): **22 questões; 14 sim, 1 em parte, 7 não** (2 das 7 são de PMBOK 7).
Fora da contagem: IFC-SC Q22 (depende de figura que não vi), UFCSPA Q35 (não resolvi com segurança) e a discursiva do
CREMERS 2024 (Acesso, Incidente, Requisição e diferença entre Help Desk e Service Desk: a apostila **não cita Help
Desk**).

## Etapa 4: versões

- ITIL v3, COBIT 4.1 e PMBOK 5 batem com o edital e a apostila manda responder por eles. Sem problema nisso.
- Edições novas: o COBIT 7 (19/11/2026) conferi por busca (comunicado da ISACA). PMBOK 8 e ITIL (Version 5) só em
  fonte secundária; o dia exato não foi confirmado.

## Etapa 5: cópia de questão de prova

Comparei sequências de 7 palavras das 98 questões com o texto de 20 provas Fundatec: só coincidiram fórmulas comuns
("estágios do ciclo de vida do serviço", "assinale V, se verdadeiras, ou F"). Nenhuma cópia.

## Etapa 6: edital, o que falta ou está fraco

"Ausente" = busca por termo nos 5 capítulos e leitura deles.

| Pedido do edital | Ausente ou fraco | Gravidade |
|---|---|---|
| Governança de TI: fundamentos | Definição por **direitos decisórios e responsabilidades** (cobrada na IFC-SC Q21) | Alta |
| Governança de TI: **modelos** de governança | Só as cinco decisões de Weill e Ross; faltam os arranjos (monarquia de negócio, monarquia de TI, federal, duopólio, feudalismo, anarquia). Que o edital queira isso é leitura minha | Alta |
| PMBOK 5 | Sem definição dos cinco grupos; sem ciclos de vida (preditivo, iterativo, adaptativo); sem Gantt, rede de atividades, dependências; sem linha de base do escopo e pacote de trabalho; sem ferramentas da qualidade; matricial sem fraca/balanceada/forte. Os 47 processos são só uma lista de nomes | Alta |
| ITIL v3 | Sem tipos de provedor (I, II, III); sem Help Desk x Service Desk | Média |

## Etapa 7: correção, comentários, pegadinhas, resumo, visual

1. **Alta. Comentários do PMBOK não explicam as erradas** (G504 a G511: só a conta ou uma frase; G507, "as demais são
   técnicas reais, mas de outra finalidade"). Também G501 e G032 não explicam uma a uma.
2. **Alta. Sem pegadinha "errado → certo" ligada à banca.** Os "Erro comum: achar que..." são genéricos, muitos sem o
   certo na mesma linha e sem questão real; o capítulo 05 quase não tem.
3. **Média. Afirmação sem prova:** cap. 01 abre com "A banca cobra a diferença entre governar e gerir, as áreas de
   foco e os modelos". Nas provas levantadas, a única questão de conceito de governança (IFC-SC Q21) cobrou outra
   coisa. Cap. 04 ("a banca troca processo de domínio, troca nome de nível... previsível", "formatos mais prováveis")
   sai de 2 questões.
4. **Baixa. Conta errada no cap. 05:** "ENT = 100 ÷ 0,89 ≈ 112,5". 100 ÷ 0,89 dá 112,4; 112,5 vem de 100 ÷ (40/45).
5. **Média. Texto de bastidor para o aluno:** "contagem refeita em 22/12/2026 nos PDFs", "wiki aberto IT Process Maps",
   "dasarpai.github.io", "este capítulo não conferiu", "a amostra gratuita... é pago", "os livros são pagos e não foram
   abertos". Isso é assunto de `FONTES.md`.
6. **Média. Resumo maior que uma tela:** cap. 02 (cerca de 20 linhas); caps. 03 e 04 (13 a 15) no limite.
7. **Baixa. `REVISAO.md` desatualizado:** fala em 92 questões e 26 esquemas; são 98 e 30. Também em `REVISAO.md`
   consta "sem sequência (giro máximo 0,36)", e há o ciclo da Etapa 2.
8. **Níveis** (`apostilas/banco/pge-rs/classificacao.json`): o cap. 01 não tem nenhuma difícil; o 05 tem uma só.
   Não há nenhuma questão de lacuna (formato usado em Londrina Q39 e IPAM Q42) e só uma de V ou F (G032).

**Visual:** renderizei os 30 SVGs em imagem (tela, não PDF) no Edge; todos têm `<title>`, e a medição automática não
achou texto sobreposto nem fora do desenho. Baixa: os ciclos (quatro domínios do COBIT, cinco estágios da ITIL)
aparecem como fila reta, com a Melhoria Contínua como último passo, embora o texto diga que envolve todos.

## Notas por capítulo (0 a 10)

Ed edital, Co correção, Pf profundidade, Vi visual, Cx caixas, Pg pegadinhas, Rs resumo, Qs questões, Cm comentários,
Gb gabarito.

| Cap. | Ed | Co | Pf | Vi | Cx | Pg | Rs | Qs | Cm | Gb | Pronto |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 Governança de TI | 6 | 8 | 7 | 9 | 8 | 4 | 9 | 5 | 7 | 5 | Não |
| 02 ITIL v3 | 8 | 9 | 8 | 9 | 8 | 5 | 6 | 7 | 9 | 4 | Não |
| 03 ISO/IEC 20000 | 9 | 8 | 8 | 9 | 8 | 4 | 7 | 7 | 9 | 4 | Não |
| 04 COBIT 4.1 | 9 | 9 | 9 | 9 | 8 | 4 | 7 | 7 | 9 | 6 | Não |
| 05 PMBOK 5 | 6 | 8 | 5 | 9 | 8 | 3 | 8 | 4 | 5 | 2 | Não |

## Conferido e correto

- 98 gabaritos às cegas; contas de G504, G505, G506, G509 e G511 e do exemplo de valor agregado (menos o item 7.4).
- Gabarito definitivo PGE-RS (Analista de Informática): Q30 D, Q35 A.
- "ITIL em 11 questões de 8 provas" (cap. 02): a busca por termo nos textos das provas dá esse número.
- Regra de 1/3 para a certa mais longa.

## O que não verifiquei

- Não reabri as fontes de `FONTES.md` (há itens "NÃO VERIFICADO" lá): a nota de Correção vem da leitura e das contas.
  Textos de COBIT 4.1, PMBOK 5, ITIL e ISO são pagos ou não foram abertos.
- Gabaritos oficiais das provas que não são da PGE-RS; textos das provas usados como extraídos (commit `6420991`), sem
  conferir a imagem; questões sem as palavras buscadas podem ter escapado.
- Edital e tabela de pesos (não reabri o PDF).
- PDF A4 publicado (cifrado), impressão, simulado no celular e a ordem das alternativas no simulado. Os padrões de
  letra valem para a apostila; os de forma (curta, "porque", palavra absoluta) valem também no simulado.
- Questões só do banco (`banco/pge-rs/questoes.json`) e os itens de XP e Scrum, que são de outra apostila.

## Riscos

- Uma questão numa única prova do cargo: amostra mínima. A próxima pode ter outra banca.
- As demais provas são de outros cargos e órgãos; várias questões são anteriores à troca de edições.

## Ordem sugerida de conserto

1. PMBOK: reescrever alternativas de G501 a G511 (mesmo tamanho, sem "porque"), comentar cada errada.
2. Padrões: quebrar o ciclo G101 a G117, variar o número de assertivas certas (I falsa às vezes), tirar as palavras
   absolutas como marca da errada, separar as questões que se entregam.
3. Conteúdo: definição por direitos decisórios e arranjos de Weill e Ross; grupos, ciclos de vida e ferramentas do
   PMBOK; tipos de provedor; Help Desk x Service Desk.
4. Pegadinhas "errado → certo" a partir das questões reais (começar por informação = requisição x incidente na ISO).
5. Tirar o texto de bastidor e as frases de frequência, encurtar o resumo do 02, atualizar `REVISAO.md`.
