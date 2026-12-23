# Auditoria da apostila 06 (Banco de Dados)

Data: 22/12/2026. Somente leitura: nada da apostila foi alterado. Relatório gravado por etapas.

## Veredito

**Não está pronta. Nenhum dos 15 capítulos alcança 8 em todos os critérios.**

- Correta no geral: as 155 questões batem com o gabarito e os 60 esquemas são bons.
- Falha no que mais importa: **o que a Fundatec perguntou**. Em 5 das 7 questões de banco da prova do cargo há falta ou ponto obscuro, sem nenhuma pegadinha "errado, certo".

**Peso:** Banco de Dados teve 7 das 26 questões de Específicos (14 dos 100 pontos). É o maior assunto da prova do cargo.

**Por onde começar a estudar:** capítulos 06, 08, 07 e 12 (o que caiu), depois 09, 05, 03, 11, 10, 14, 13, 15, 01, 02 e, por último, 04.

## Etapa 1: questões resolvidas às cegas e SQL executado

- **155 de 155** respostas batem com o gabarito. Resolvi sem ver a resposta. Na primeira comparação apareceram 16 diferenças, todas por erro meu ao digitar a sequência de letras; conferi uma a uma contra o raciocínio anotado antes de abrir o gabarito.
- Nenhuma questão com duas certas ou sem certa. Posição da certa equilibrada (31 de cada letra).
- Executado em **PostgreSQL 16.4 (PGlite, instalado só na pasta temporária)**: B009, B024, B030, B048, B054, B055, B057 a B061, B063, B064, B067, B069, B071 a B075, B078, B079, B082, B084, B085, B087 a B090, B092, B099, B103, B105, B107, B124, B129 e B140. Todos os resultados batem com o gabarito. Isso cobre os comandos que a revisão de 22/12 declarou não executados (B057 a B059, B087 a B089, B099, B103, B105, B107, B129, B140).
- Não executado: PL/SQL do Oracle e MySQL (B121 a B128, B130, B135).

## Etapa 2: o peso na prova do cargo e o que já caiu

Fontes: caderno de prova de Analista de Informática (PGE-RS 2021), gabarito definitivo e edital (texto extraído dos PDFs já baixados).

**Banco de Dados é o maior assunto da prova do cargo: 7 das 26 questões de Específicos** (cerca de 27% do bloco). Com peso 2, são **14 dos 100 pontos** da prova objetiva.

| Q | O que cobrou | Gabarito | Capítulo |
|---|---|---|---|
| 25 | ALTER TABLE ... ADD CONSTRAINT ... CHECK | D | 06 |
| 26 | processos sem assunto: LEFT JOIN com IS NULL (distratores com NOT IN, EXISTS) | C | 08 |
| 27 | GROUP BY, ORDER BY 3 DESC, LIMIT 1 | B | 07 |
| 28 | ordem de DROP TABLE com chaves estrangeiras | E | 06 |
| 34 | DDL, DML, DCL, TCL em afirmativas I a IV (TRUNCATE não é DML) | A | 06 e 09 |
| 36 | Elasticsearch é orientado a documentos | B | 12 |
| 38 | CAP: relacionais priorizam consistência e disponibilidade | A | 12 |

No mesmo concurso, o Técnico em Informática teve mais 2: Q29 (lista só de NoSQL) e Q30 (LIKE '%CANETA%' com ORDER BY). Nenhuma das 9 foi anulada no gabarito.

Resolvi as 7 do cargo sem olhar o gabarito e acertei as 7.

## Etapa 3: o que caiu e a apostila não ensina (ou não deixa claro)

### Na prova do cargo

| O que caiu | Situação na apostila | Gravidade |
|---|---|---|
| Q38: relacionais tradicionais priorizam **consistência e disponibilidade** | Não dito em nenhum capítulo nem questão. O cap. 12 ensina que "na partição escolhe-se entre C e A" e que "2 de 3" engana. Quem só estudou isso pode marcar "consistência e tolerância à partição" | crítico |
| Q28: ordem de DROP TABLE (a tabela referenciada por chave estrangeira só cai depois de quem a referencia) | Não ensinado. O cap. 06 fala de dependência só no TRUNCATE. Nenhuma questão | crítico |
| Q27: `ORDER BY 3` (ordenar pela posição da coluna) | Não existe na apostila nem nas questões | alto |
| Q34: TRUNCATE **não** foi aceito como DML | O cap. 06 diz que "a classificação varia" e marca TRUNCATE com asterisco "DDL no MySQL e no Oracle". Falta dizer como a Fundatec decidiu | alto |
| Q36: Elasticsearch é **orientado a documentos** | A apostila diz "motor de busca" com "documentos JSON", mas a tabela de tipos só põe o MongoDB em "documento". A expressão não aparece | alto |
| Q25: `CHECK (ativo IN ('S','N'))` | Dá para resolver (CHECK e ADD CONSTRAINT ensinados), mas não há exemplo de CHECK com IN | baixo |
| Q26: LEFT JOIN com IS NULL | Ensinado (cap. 08) | ok |

Cinco dos sete pontos da prova têm falha, e **nenhuma das 155 questões** treina Q28, Q27, a classificação do TRUNCATE ou a resposta da Q38.

### Pedido pelo edital e raso ou ausente

- **7.5, "características e diferenças" de Cassandra, MongoDB, Redis e Elasticsearch:** cada um tem três ou quatro linhas. Faltam, por exemplo, arquitetura sem nó mestre e CQL (Cassandra), persistência e expiração (Redis), e em que cada um se encaixa no CAP (acrescentar só com fonte).
- **7.4, "PostgreSQL 9":** o cap. 11 usa `CALL`/`CREATE PROCEDURE` e `EXECUTE FUNCTION` sem avisar que procedimentos só existem a partir do PostgreSQL 11 e que a forma antiga do gatilho é `EXECUTE PROCEDURE` (conferido nas notas oficiais da versão 11). A prova de 2021 escreveu "SGBD PostgreSQL 9".
- **7.4, "Oracle 11g":** o básico do Oracle não aparece (VARCHAR2, NUMBER como tipo de coluna, NVL, DUAL, SYSDATE, sequências, ROWNUM). ROWNUM só surge como alternativa errada (B068), sem ter sido ensinado. O cap. 14 cita `UNIFIED_AUDIT_TRAIL` sem avisar que a auditoria unificada veio no 12c.
- **7.4, DQL:** não há funções de texto e data nem `CASE` dentro do SELECT.
- **Álgebra relacional (cap. 04) não é citada no item 7** e não caiu em 2021: estudar por último.

### Amostra recente da mesma banca (outro cargo, peso menor)

Prova Fundatec do BRDE 2025, Analista de Sistemas, subárea Administração de Banco de Dados (30 questões específicas, Q27 a Q56). Li os enunciados e **não conferi o gabarito**. Assuntos cobrados que a apostila não ensina: índice bitmap (Q48), algoritmos de junção como nested loop (Q56), replicação síncrona e assíncrona e alta disponibilidade (Q46, Q47), rollforward, archive log e Flashback (Q35, Q44, Q45), visões V$ de bloqueio (Q54), privilégio CREATE SESSION (Q40), autenticação contra autorização (Q30), tipos VARCHAR2 e CLOB (Q28). É prova de especialista em banco: serve de alerta, não de prioridade.

## Etapa 4: estilo comparado com a banca

| Traço | Cargo 2021 (7 questões) | Apostila (155) |
|---|---|---|
| enunciado com código SQL | 4 (Q25 a Q28, com um script comum a quatro) | 37 com trecho de código ou comando; nenhum script longo compartilhado por várias questões |
| afirmativas I a IV | 1 (Q34) | 0 com IV (16 com I a III) |
| alternativas curtas e secas | Q36 e Q38: de 1 a 6 palavras | média de 57 caracteres; 36 questões trazem "porque" ou "pois" dentro de 3 ou mais alternativas |
| conceito direto | Q36, Q38 | quase sempre com historinha de órgão antes |

Na amostra do BRDE 2025 o padrão é outro: cenário curto, alternativa de poucas palavras, sem I-II-III. A apostila fica no meio e acerta o cenário; erra na falta de script SQL longo e nas alternativas que já se explicam.

Nenhuma caixa "errado, certo" existe nos 15 capítulos, e a palavra "Fundatec" não aparece.

## Etapa 5: correção, visual e outros problemas

- **Frequência afirmada sem contagem** (contraria a regra dos números): "As que mais caem" (03), "Em prova, caem três coisas" (04), "1FN, 2FN e 3FN são as que mais caem" (rodapé de esquema do 05), "A banca gosta de perguntar" e "A visão mais cobrada" (10), caixas "O que mais cai" (13, 14, 15), "os 5 Vs mais cobrados" (15). O cap. 14 aponta portas, hierarquia do Oracle e pg_hba como o que mais cai; nada disso apareceu nas provas de 2021.
- **Sem nenhuma questão difícil** nos capítulos 01, 02 e 12 (classificação do próprio banco). O critério pede os três níveis.
- **Resumo do cap. 05** (e o esquema da escada): "5FN: sem dependência de junção" contradiz o corpo ("toda dependência de junção decorre das chaves candidatas").
- **Sem ordem de estudo nem selo "cai / não cai"**: o aluno não sabe que 06, 07, 08 e 12 concentram o que caiu.
- **Cap. 11:** repetição "Na B+ ... Na B+" no parágrafo da árvore B (redação).
- **Visual:** renderizei e olhei os 60 esquemas; não vi texto cortado nem sobreposto. São o ponto forte.

## Notas por capítulo (0 a 10; pronto só com 8 ou mais em tudo)

Ed = edital; Co = correção; Pf = profundidade; Vi = visual; Cx = caixas; Pg = pegadinhas; Rs = resumo; Qs = questões no formato da banca; Cm = comentários; Gb = gabarito.

| Cap. | Tema | Ed | Co | Pf | Vi | Cx | Pg | Rs | Qs | Cm | Gb | Pronto |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 | conceitos e SGBD | 9 | 9 | 8 | 9 | 8 | 3 | 9 | 6 | 9 | 9 | não |
| 02 | entidade-relacionamento | 9 | 9 | 8 | 9 | 8 | 3 | 9 | 6 | 9 | 9 | não |
| 03 | modelo relacional | 9 | 8 | 8 | 9 | 8 | 3 | 9 | 7 | 9 | 9 | não |
| 04 | álgebra relacional | 7 | 8 | 9 | 9 | 8 | 3 | 9 | 6 | 9 | 9 | não |
| 05 | normalização | 9 | 7 | 9 | 9 | 8 | 3 | 9 | 7 | 9 | 9 | não |
| 06 | DDL e DCL | **6** | 8 | 8 | 9 | 8 | 3 | 9 | **5** | 9 | 9 | não |
| 07 | consultas e agregação | 7 | 9 | 8 | 9 | 8 | 3 | 9 | 6 | 9 | 9 | não |
| 08 | junções e subconsultas | 9 | 9 | 9 | 9 | 8 | 3 | 9 | 7 | 9 | 9 | não |
| 09 | DML e visões | 8 | 9 | 8 | 9 | 8 | 3 | 9 | 7 | 9 | 9 | não |
| 10 | transações | 9 | 8 | 9 | 9 | 8 | 3 | 9 | 7 | 9 | 9 | não |
| 11 | índices, rotinas, gatilhos | 8 | 7 | 8 | 9 | 8 | 3 | 9 | 6 | 9 | 9 | não |
| 12 | NoSQL e data warehouse | **5** | 8 | 6 | 9 | 8 | 3 | 9 | **4** | 9 | 9 | não |
| 13 | PL/SQL | 8 | 8 | 8 | 9 | 8 | 3 | 9 | 7 | 9 | 9 | não |
| 14 | administração e segurança | 7 | 7 | 7 | 9 | 8 | 3 | 9 | 6 | 9 | 9 | não |
| 15 | big data e aprendizado | 9 | 8 | 8 | 9 | 8 | 3 | 9 | 7 | 9 | 9 | não |

## Conferido e correto

- 155 questões às cegas: 155 batem (ver etapa 1), com o SQL executado em PostgreSQL 16.4.
- 7 questões reais do cargo resolvidas às cegas: 7 batem com o gabarito definitivo.
- Gabarito equilibrado; comentários explicam a certa e as erradas (li os 155).
- 60 esquemas renderizados.
- O que caiu e a apostila ensina bem: CHECK com ALTER TABLE, LEFT JOIN com IS NULL, GROUP BY com LIMIT, grupos da SQL, LIKE com %.

## O que não verifiquei

- PL/SQL do Oracle e MySQL: não executados; os fatos deles e a maioria das fontes do `FONTES.md` não foram reabertos (li `FONTES.md` até a linha 678 de 980 e o `REVISAO.md` inteiro).
- Não reexecutei os blocos de código dos capítulos (executei os das questões).
- Introdução do FETCH FIRST no Oracle 12c: só fontes secundárias. Auditoria unificada no 12c: resultado de busca sobre a documentação da Oracle, página não aberta.
- Gabarito da prova do BRDE 2025; a cópia veio de site de terceiros.
- As 12 questões só do banco (XB001 a XB012), o PDF publicado (cifrado), a impressão A4 e o simulado no celular.
- Retificações do edital além do que o projeto registra; edital da prefeitura (ainda não informado, sem peso nem banca para avaliar).

## Riscos

- A análise de "o que cai" usa uma única prova do cargo (7 questões de banco). Pode mudar; o próximo edital pode trocar banca e programa.
- Durante a auditoria o repositório mudou de branch por fora (de `apostila/03-auditoria` para `main`). Não mexi em branch; este arquivo está sem commit.

## Fontes (acesso em 22/12/2026)

| Fonte | Endereço |
|---|---|
| Prova do cargo | https://arquivos.qconcursos.com/prova/arquivo_prova/86091/fundatec-2021-pge-rs-analista-de-informatica-prova.pdf |
| Gabarito definitivo | https://www.pge.rs.gov.br/upload/arquivos/202202/17085257-626-edital-02-2022-gabaritos-definitivos.pdf |
| Edital 01/2021 (cópia do Diário Oficial) | https://dhg1h5j42swfq.cloudfront.net/2021/10/15085228/doe_2021-10-15-paginas-7-47-2.pdf |
| BRDE 2025 (só estilo e assuntos) | https://arquivos.qconcursos.com/prova/arquivo_prova/139273/fundatec-2025-brde-analista-de-sistemas-subarea-administracao-de-banco-de-dados-prova.pdf |
| PostgreSQL 11, notas da versão | https://www.postgresql.org/docs/release/11.0/ |
| Oracle, auditoria unificada | https://docs.oracle.com/database/122/REFRN/UNIFIED_AUDIT_TRAIL.htm |
| Oracle 12c, limite de linhas | https://oracle-base.com/articles/12c/row-limiting-clause-for-top-n-queries-12cr1.php |

## Ordem sugerida de conserto

1. Cap. 12: CAP dos relacionais, Elasticsearch como orientado a documentos, características dos quatro NoSQL; questões sobre isso.
2. Cap. 06 e 07: ordem de DROP com chaves estrangeiras, ORDER BY por posição, TRUNCATE como a Fundatec cobrou.
3. Questões novas com script de várias tabelas (como Q25 a Q28) e com I a IV; alternativas mais curtas.
4. Caixas "errado, certo" nos pontos da prova.
5. Avisos de PostgreSQL 9 e Oracle 11g; básico do Oracle.
6. Tirar as frases de frequência sem contagem, pôr selo e ordem de estudo, questões difíceis em 01, 02 e 12.
