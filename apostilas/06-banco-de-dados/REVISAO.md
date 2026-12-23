# Revisão independente da Apostila 06 (Banco de Dados)

Data: 15/12/2026. Três revisores (Opus) que não escreveram o material, cada um com cinco capítulos.

Resultado geral: **0 divergências** nas 150 questões resolvidas às cegas (toda questão com SQL ou saída
foi rodada pelo revisor no PostgreSQL 16; PL/SQL e MySQL conferidos na documentação oficial); **19
correções** (6 na primeira parte, 10 na segunda, 3 na terceira), nenhuma em gabarito. Nenhuma alternativa
mudou de posição; o texto da alternativa certa de cada questão foi conferido por script antes e depois da
revisão. Depois da revisão, a posição da resposta certa foi sorteada de novo (2 de cada posição por
capítulo, sem repetir em seguida e sem giro fixo no banco inteiro); o texto da alternativa certa de cada
questão foi conferido por script antes e depois do sorteio.

## Revisão independente R1 — Apostila 06 (Banco de Dados), capítulos 01 a 05 e questões B001–B050

Data: 15/12/2026

### Como fiz

1. Resolvi as 50 questões às cegas, abrindo só `cego-1.json`. Rodei no PostgreSQL 16 local (schema `rev_r1`, apagado no fim) as questões com SQL ou resultado a calcular: B009, B024, B030, B033, B035, B036, B037, B038 e B048 (`sql/cego.sql`). Gravei `minhas-respostas.json` e `notas-cegas.md` antes de abrir o gabarito.
2. Comparei com `gab-1.json` pelo texto da alternativa e conferi que enunciados, alternativas e capítulos são idênticos aos do cego.
3. Li os 50 comentários e os 5 capítulos inteiros. Rodei todos os blocos `<pre>` com saída afirmada e os exemplos calculados no texto (`sql/caps.sql`): DDL/DML do cap. 1; FK recusada/FK nula, UNIQUE com nulos e `NULLS NOT DISTINCT` do cap. 3; seleção+projeção, produto (12 linhas), junção natural (3 linhas, 4 colunas), equijunção (5 colunas), LEFT JOIN, UNION (4) e UNION ALL (5), divisão com HAVING COUNT do cap. 4; junção das 4 tabelas em 3FN (4 linhas) e decomposição 4FN (6 → 5 linhas, junção volta a 6) do cap. 5. Tudo bateu.
4. Conferi fatos com WebFetch em fonte oficial ou de universidade (lista abaixo), pelo menos 3 por capítulo.
5. Extraí os 20 SVG para `svg/`, renderizei para `png/` com soffice e olhei cada imagem. Conferi a paleta (nenhuma cor fora dela) e font-size (12 a 15).
6. Guardei os originais em `orig/`, corrigi os HTML dos capítulos 02 a 05, gravei `questoes-corrigidas.json` e rodei `checar.mjs` até dar `ok (5 capítulos, 50 questões)`.

### Resultado às cegas

0 divergências em 50. Enunciados e alternativas idênticos entre cego e gabarito. Reavaliei, mesmo sem divergência, as que anotei como delicadas: B018 (leitura do pé de galinha: símbolo perto da entidade = máximo; confere com a fonte), B037 (só "externa completa = 5 tuplas" é certa; E3 tem líder Teo, testado), B046 (chaves {mesario, modulo} e {mesario, instrutor}; 3FN sim, FNBC não), B008 e B019. Nenhuma questão com duas certas ou nenhuma certa. Nenhum gabarito errado.

### Correções feitas

1. **Cap. 04, operações primitivas.** Dizia: "Cinco operações são primitivas: σ, π, ∪, − e ×." Diz agora: "As operações fundamentais são σ, π, ∪, − e ×. Muitos autores (como Silberschatz) contam também a renomeação ρ, somando seis." Motivo: a contagem "cinco" é de um autor só; banca que segue Silberschatz cobra seis. Fonte: slides do livro de Silberschatz (UvA), "Six basic operators … rename: ρ".
2. **Cap. 04, definição geral de junção.** Dizia só: "Junção é um produto cartesiano seguido de uma seleção." Acrescentei: "Na junção natural vem ainda uma projeção, que tira a coluna repetida." Motivo: sem isso a frase contradiz o item da junção natural (coluna comum aparece uma vez). Teste: NATURAL JOIN no PostgreSQL devolveu 4 colunas, e o JOIN … ON, 5.
3. **Cap. 05, 5FN.** Dizia: "trata a dependência de junção. A tabela só se decompõe em partes que, juntadas, voltam exatamente a ela." (isso descreve decomposição sem perda, que vale para todas as formas normais). Diz agora: "(forma normal de projeção-junção): está na 4FN e toda dependência de junção decorre das chaves candidatas. Caso típico: tabela de três colunas que só se decompõe sem perda em três partes, e não em duas." Fonte: Purdue CS448, "Fifth Normal Form (also called project-join normal form)"; definição de Elmasri/Navathe (JD implicada pelas chaves).
4. **Cap. 03, nome do edital.** Acrescentei ao item "Integridade de entidade": "(o edital da PGE-RS chama de integridade de identidade)". Motivo: o Adendo manda usar os nomes do edital (7.3 "Integridade de identidade e referencial"), e o termo não aparecia em nenhum capítulo. Fonte: `edital-item7.txt`.
5. **Cap. 02, SVG do DER (2º esquema).** O `<title>` dizia que nome_dep é chave parcial, mas o desenho não a marcava. Acrescentei sublinhado tracejado em nome_dep e a linha de legenda "sublinhado tracejado: chave parcial"; o `<title>` agora cita o sublinhado tracejado. Renderizado e conferido (`png/c02-2-corrigido.png`). Fonte: notas da Univ. of Winnipeg (ER1.pdf), chave parcial "underlined with dashes".
6. **Questão B033, comentário (só redação).** Dizia: "No SQL, isso exige DISTINCT. Em SQL, a consulta com DISTINCT traz 3 linhas e sem DISTINCT traz 6." (repetição). Diz agora: "No SQL, isso exige DISTINCT: com DISTINCT a consulta traz 3 linhas; sem ele, traz 6." Sem mudança de gabarito nem de alternativas.

Correções em gabarito: 0. Nenhuma alternativa mudou de texto ou posição.

### Fontes conferidas

- PostgreSQL 16, Architectural Fundamentals — https://www.postgresql.org/docs/16/tutorial-arch.html — "The database server program is called postgres." / "they communicate over a TCP/IP network connection."
- PostgreSQL 16, System Catalogs — https://www.postgresql.org/docs/16/catalogs.html — "PostgreSQL's system catalogs are regular tables."
- PostgreSQL 16, Schemas — https://www.postgresql.org/docs/16/ddl-schemas.html — "each database contains a pg_catalog schema, which contains the system tables"
- Oracle Database SQL Language Reference, Types of SQL Statements — https://docs.oracle.com/en/database/oracle/oracle-database/26/sqlrf/Types-of-SQL-Statements.html — DDL: "Grant and revoke privileges and roles"; transaction control: COMMIT, ROLLBACK, SAVEPOINT
- USP/IME (Reverbel), slides BD — https://users.ime.usp.br/~reverbel/BD-00/Slides/s01.pdf — "Independência física: flexibilidade para alterar o esquema interno sem mexer no esquema conceitual"; "Independência lógica: flexibilidade para alterar o esquema conceitual sem mexer nos esquemas externos"
- Chen 1976 (LSU, página do autor) — https://www.csc.lsu.edu/~chen/pdf/erd-5-pages.pdf — "ACM Transactions on Database Systems, Vol. 1, No. 1. March 1976"
- Univ. of Winnipeg, ER1 — https://courses.acs.uwinnipeg.ca/3902-001/ER1.pdf — chave parcial "underlined with dashes"; "Mandatory participation (total participation) is shown with a double-line"
- Practical DB (Runestone) — https://runestone.academy/ns/books/published/practical_db/PART2_DATA_MODELING/04-other-notations/other-notations.html — "originated in a paper by Gordon Everest in 1976"; "The symbol closest to the entity indicates the maximum cardinality."
- Codd 1970 (UPenn) — https://www.engineering.upenn.edu/~zives/03f/cis550/codd.pdf — "The ordering of rows is immaterial." / "All rows are distinct." / "The ordering of columns is significant"
- Computerworld, Codd's 12 rules — https://www.computerworld.com/article/1381158/codd-s-12-rules.html — "Dynamic On-Line Catalog Based on the Relational Model"; "Physical Data Independence"; "Logical Data Independence"; 1985
- PostgreSQL 16, Constraints — https://www.postgresql.org/docs/16/ddl-constraints.html — "two null values are not considered equal"; NO ACTION "is the default behavior"; SET NULL
- PostgreSQL 16, Combining Queries — https://www.postgresql.org/docs/16/queries-union.html — "eliminates duplicate rows … unless UNION ALL is used"; "union compatible … same number of columns"
- MySQL 8.0.31 release notes — https://dev.mysql.com/doc/relnotes/mysql/8.0/en/news-8-0-31.html — "In this release MySQL adds support for the SQL standard INTERSECT and EXCEPT table operators."
- Silberschatz, slides cap. 6 (UvA) — https://ivi.fnwi.uva.nl/fcn/teaching/2012-db-ik/silberslides/ch6.pdf — "Six basic operators"; "r θ s = σθ (r x s)"
- Univ. of Waterloo CS348 — https://student.cs.uwaterloo.ca/~cs348/slides-w25/10-11-db-design-theory.pdf — BCNF: "X is a super key of R"; "Every relation in BCNF is in 3NF but not vice versa."
- Purdue CS448, MVD — https://www.cs.purdue.edu/homes/clifton/cs44800/MVD.pdf — "If a relation is in 4NF it is in BCNF"; 5NF "also called project-join normal form"
- Gordon College CPS352 — https://www.cs.gordon.edu/courses/cps352/2015-spring/lectures/06_Database_Normalization.pdf — "insert, update, and delete anomalies"; 2NF: "fully functionally dependent on each candidate key"

### Cobertura do edital

Subitens que caem nos capítulos 01 a 05 (Edital 01/2021 PGE-RS, item 7):

- **7.1 fundamentos, características, funcionalidades, vantagens** — explicado (cap. 01); questões B006 (vantagem/inconsistência), B004.
- **7.1 componentes do SGBD e ambientes** — explicado (cap. 01, "Componentes e ambiente"); coberto só indiretamente por B004 (catálogo). Nenhuma questão pergunta por utilitários ou módulos (processador de consultas etc.). Cobertura fraca, mas existe.
- **7.1 usuários (AD, DBA, programador etc.)** — explicado; B007.
- **7.1 arquiteturas três esquemas, centralizada e cliente/servidor** — explicado; B001, B002 (ANSI/SPARC), B008 (cliente/servidor; centralizada como distratora).
- **7.1 esquemas, instâncias, estado e independência de dados** — explicado; B003 (esquema × instância), B009 (estado após comandos), B001/B002 (independência).
- **7.2 modelos conceitual, lógico e físico** — explicado (cap. 01); B010.
- **7.2 formas normais** — explicado (cap. 05, 1FN a 5FN e desnormalização); B041–B050.
- **7.3 modelo relacional e DER: conceitos, características, propriedades e restrições** — explicado (caps. 02 e 03); B011–B022, B025–B029.
- **7.3 integridade de identidade e referencial** — explicado (cap. 03; agora com o nome do edital); B023 (entidade/identidade), B024 e B030 (referencial).
- **7.4 DDL, DML, DCL, DTL, DQL** — só visão geral no cap. 01 (o resto é dos caps. 06 a 09); B005 cobra DDL × DML.

### NÃO CONFERIDO

- Nenhum fato de Oracle PL/SQL ou MySQL dependeu das questões B001–B050; não houve o que conferir nessas documentações além do item de DDL do Oracle e do MySQL 8.0.31.
- A classificação dos estados do banco (vazio, inicial, atual, válido) e a lista de componentes/utilitários do SGBD seguem Elmasri/Navathe; não achei nesta sessão página aberta de universidade com o trecho literal (os slides da USP abertos não tratam de instância/estado).
- "Pé de galinha atribuído a Gordon Everest, 1976": conferido só em material didático (Runestone), não no artigo original.

## Revisão independente R2 — Apostila 06 (Banco de Dados), capítulos 06 a 10 e questões B051–B100

Data: 15/12/2026

### Como fiz

1. Abri só `cego-2.json` e resolvi as 50 questões sozinho. Toda questão com SQL ou saída de código foi rodada no PostgreSQL 16 local (schema `rev_r2`, scripts em `rev-R2/sql/cego.sql` e `rev-R2/sql/b058.sql`, com papéis de teste `r2_*` para o GRANT/REVOKE). Gravei `minhas-respostas.json` e `notas-cegas.md` antes de abrir o gabarito.
2. Comparei com `gab-2.json` pelo texto da alternativa. Conferi também que enunciados, alternativas e capítulo são idênticos aos do cego (são, nas 50).
3. Li os 50 comentários e os 5 capítulos inteiros. Rodei no PostgreSQL 16 todo bloco `<pre>` com saída afirmada no texto (scripts `cap06.sql` a `cap09.sql` e `base.sql` com SERVIDOR/SETOR). No capítulo 10, reproduzi com duas sessões psql ao mesmo tempo a linha do tempo READ COMMITTED × REPEATABLE READ (5000 → 5500 e 5000 → 5000) e o deadlock (uma sessão recebeu "deadlock detected", a outra fez COMMIT), além do SAVEPOINT (850) e do COMMIT que vira ROLLBACK depois de erro.
4. Conferi fatos em fonte oficial com WebFetch (lista abaixo): pelo menos 3 por capítulo.
5. Extraí os 19 `<svg>` para `rev-R2/svg/`, renderizei com soffice para `rev-R2/png/` e olhei cada imagem. Conferi também por script a paleta, o `font-size` e o viewBox.
6. Guardei os originais em `rev-R2/orig/`, corrigi os HTML dos capítulos 06 a 10, escrevi `questoes-corrigidas.json` e rodei `checar.mjs` até dar `ok (5 capítulos, 50 questões)`. Apaguei o schema `rev_r2` e os papéis de teste no fim.

### Resultado às cegas

0 divergências em 50. Minhas 50 respostas bateram com o gabarito. Reavaliei com atenção, por estarem perto do limite:
- B058 (REVOKE GRANT OPTION FOR ... CASCADE): no teste, a ACL ficou `r2_ana=r` e Bia perdeu o SELECT. I e III certas.
- B059 (GRANT OPTION a PUBLIC): o PostgreSQL recusa ("grant options can only be granted to roles"), e a documentação também diz isso.
- B098 (REDO/UNDO): o modelo é genérico, de livro-texto. O PostgreSQL não faz UNDO físico (no MVCC, a transação sem COMMIT só fica invisível), mas o enunciado fala de "o SGBD" e a alternativa marcada é a única defensável.
- B083 II (RESTRICT × NO ACTION): confirmado na documentação do PostgreSQL.

### Correções feitas

1. **Cap. 07, BETWEEN.** Dizia: "No exemplo, Ana (6000), Bruno e Diego (3500) entram." Faltava Fábio (4000), que também está na faixa. Agora diz: "No exemplo, entram Ana (6000), Fábio (4000), Bruno e Diego (3500)." Teste: `WHERE salario BETWEEN 3500 AND 6000` devolveu Ana, Bruno, Diego e Fábio.
2. **Cap. 07, grupo dos NULL.** Dizia: "No teste, os NULL de id_setor formaram um grupo próprio (Elisa)", logo depois de uma consulta cujo WHERE tira a Elisa, o que confunde. Agora diz: "Sem o WHERE, os NULL de id_setor formam um grupo próprio (só Elisa), como mostrou o teste." Teste: `GROUP BY id_setor` sem WHERE deu o grupo NULL com 1 linha.
3. **Cap. 07, regra do GROUP BY.** Dizia só: "Coluna do SELECT que não está numa agregação precisa estar no GROUP BY." Acrescentei: "Exceção no PostgreSQL: se o GROUP BY tem a chave primária, as outras colunas da tabela podem aparecer." Teste: `SELECT matricula, nome, count(*) ... GROUP BY matricula` funcionou, e `GROUP BY cargo` com `nome` deu erro.
4. **Cap. 06, ON DELETE SET NULL.** Dizia: "(zera a FK)", que pode ser lido como "põe zero". Agora diz: "(põe NULL na FK do filho)". Fonte: postgresql.org/docs/16/ddl-constraints.html.
5. **Cap. 09, Oracle e a visão materializada.** Dizia: "ON DEMAND (padrão) ou ON COMMIT, e COMPLETE ... ou FAST", sem citar FORCE, que é o método padrão. Agora diz: "... COMPLETE (roda a consulta toda), FAST (só as mudanças) ou FORCE (faz FAST se puder e, senão, COMPLETE; é o padrão)". Fonte: docs.oracle.com, CREATE MATERIALIZED VIEW: "If you do not specify a refresh method (FAST, COMPLETE, or FORCE), then FORCE is the default."
6. **Cap. 09, condições da visão atualizável.** A lista estava incompleta. Agora inclui WITH, OFFSET e função de janela, como na documentação. Fonte: postgresql.org/docs/16/sql-createview.html.
7. **Cap. 06, esquema da cadeia de privilégios.** A seta DBA → Ana não tinha ponta, porque um só `path` com dois trechos só recebe a ponta no fim. Separei em dois `path`, cada um com `marker-end`. Renderizei de novo e conferi (`png/06-4-corr.png`).
8. **Cap. 08, diagramas de Venn.** O verde de preenchimento era `#a8d5b0`, fora da paleta. Troquei por `#e4f4ea`, o verde claro da paleta. Renderizei de novo (`png/08-2-corr.png`). Ficou mais claro, mas ainda dá para distinguir.
9. **Títulos (acessibilidade) dos 5 mapas.** Tinham vírgulas sobrando, vindas da junção dos tspans: "TRUNCATE e DELETE:, só", "AND,, depois OR", "a tabela, com ela mesma", "todas, as linhas", "de READ UNCOMMITTED, a SERIALIZABLE". Corrigi a pontuação. O desenho não mudou.
10. **Questão B079, comentário.** Dizia: "confunde UNION com INTERSECT, que daria 2 e 3", o que é ambíguo. Agora diz: "que daria 2 linhas (os CPFs 2 e 3)".

Nenhuma correção de gabarito. Não mudei nenhuma posição de resposta nem nenhuma alternativa.

### Fontes conferidas

- PostgreSQL 16, GRANT — https://www.postgresql.org/docs/16/sql-grant.html — "granted to all roles, including those that might be created later"; "Grant options cannot be granted to PUBLIC."
- PostgreSQL 16, REVOKE — https://www.postgresql.org/docs/16/sql-revoke.html — "only the grant option for the privilege is revoked, not the privilege itself"; "PostgreSQL assumes RESTRICT by default."
- PostgreSQL 16, TRUNCATE — https://www.postgresql.org/docs/16/sql-truncate.html — "the truncation will be safely rolled back if the surrounding transaction does not commit"; "will not fire any ON DELETE triggers".
- PostgreSQL 16, tipos de caractere — https://www.postgresql.org/docs/16/datatype-character.html — "values of type character will be space-padded; values of type character varying will simply store the shorter string."
- PostgreSQL 16, restrições — https://www.postgresql.org/docs/16/ddl-constraints.html — "satisfied if the check expression evaluates to true or the null value"; "A table can have at most one primary key."; "NO ACTION allows the check to be deferred until later in the transaction, whereas RESTRICT does not."
- MySQL 8.0, TRUNCATE — https://dev.mysql.com/doc/refman/8.0/en/truncate-table.html — "classified as a DDL statement rather than a DML statement"; "cause an implicit commit, and so cannot be rolled back."
- Oracle 19c, tipos de comando — https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/Types-of-SQL-Statements.html — a lista de DDL tem GRANT, REVOKE e TRUNCATE; "implicitly commits the current transaction before and after every DDL statement"; a lista de DML tem SELECT.
- SQL Server, TRUNCATE — https://learn.microsoft.com/en-us/sql/t-sql/statements/truncate-table-transact-sql — "Are referenced by a FOREIGN KEY constraint"; "the counter for that column is reset to the seed value"; "can be rolled back within a transaction."
- MySQL 8.0, CHECK — https://dev.mysql.com/doc/refman/8.0/en/create-table-check-constraints.html — "Prior to MySQL 8.0.16 ... which is parsed and ignored".
- PostgreSQL 16, ORDER BY — https://www.postgresql.org/docs/16/queries-order.html — "NULLS FIRST is the default for DESC order, and NULLS LAST otherwise."
- PostgreSQL 16, agregação — https://www.postgresql.org/docs/16/functions-aggregate.html — "sum of no rows returns null, not zero as one might expect".
- PostgreSQL 16, SELECT — https://www.postgresql.org/docs/16/sql-select.html — "LIMIT and OFFSET are PostgreSQL-specific syntax, also used by MySQL. The SQL:2008 standard has introduced ... FETCH"; "According to the SQL standard, a sub-SELECT in the FROM list must have an alias."; "NATURAL is shorthand for a USING list that mentions all columns ... that have matching names."
- PostgreSQL 16, subconsultas — https://www.postgresql.org/docs/16/functions-subquery.html — "the result of the NOT IN construct will be null, not true"; "the subquery cannot return more than one row"; "NOT IN is equivalent to <> ALL."
- MySQL 8.0, JOIN — https://dev.mysql.com/doc/refman/8.0/en/join.html — a gramática só traz "{LEFT|RIGHT} [OUTER] JOIN" (sem FULL).
- PostgreSQL 16, CREATE VIEW — https://www.postgresql.org/docs/16/sql-createview.html — "must not contain WITH, DISTINCT, GROUP BY, HAVING, LIMIT, or OFFSET clauses at the top level"; "neither LOCAL nor CASCADED is specified, then CASCADED is assumed."
- MySQL 8.0, chaves estrangeiras — https://dev.mysql.com/doc/refman/8.0/en/create-table-foreign-keys.html — "For InnoDB, this is equivalent to RESTRICT"; "both InnoDB and NDB reject table definitions containing ON DELETE SET DEFAULT".
- Oracle 19c, CREATE MATERIALIZED VIEW — https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-MATERIALIZED-VIEW.html — "FORCE is the default"; "ON DEMAND is the default".
- PostgreSQL 16, isolamento — https://www.postgresql.org/docs/16/transaction-iso.html — "Read Committed is the default isolation level in PostgreSQL."; "PostgreSQL's Read Uncommitted mode behaves like Read Committed"; Repeatable Read: "Allowed, but not in PG".
- PostgreSQL 16, bloqueios — https://www.postgresql.org/docs/16/explicit-locking.html — "resolves them by aborting one of the transactions involved"; "difficult to predict and should not be relied upon".
- MySQL 8.0, isolamento do InnoDB — https://dev.mysql.com/doc/refman/8.0/en/innodb-transaction-isolation-levels.html — "The default isolation level for InnoDB is REPEATABLE READ."
- Oracle 19c, concorrência — https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-concurrency-and-consistency.html — "read committed (default) and serializable isolation levels"; "never permits a dirty read"; "rolling back one statement involved in the deadlock".
- PostgreSQL 16, WAL — https://www.postgresql.org/docs/16/wal-intro.html — "changes to data files ... must be written only after those changes have been logged"; "roll-forward recovery, also known as REDO".

### Cobertura do edital

Subitens do item 7 (PGE-RS 2021) que caem nos capítulos 06 a 10:

| Subitem | Explicado em | Questões |
|---|---|---|
| 7.4 DDL | cap. 06 (CREATE/ALTER/DROP/TRUNCATE, tipos) | B052, B053, B056, B057, B060 |
| 7.4 DCL | cap. 06 (GRANT, REVOKE, WITH GRANT OPTION, PUBLIC, papéis) | B051, B058, B059 |
| 7.4 DQL | caps. 07 e 08 (SELECT, filtros, NULL, agregação, junções, subconsultas, conjuntos) | B061–B080 |
| 7.4 DML | cap. 09 (INSERT, UPDATE, DELETE) | B081, B084, B085 |
| 7.4 DTL (= TCL) | cap. 06 (classificação) e cap. 10 (COMMIT, ROLLBACK, SAVEPOINT, autocommit) | B051 (classificação), B092, B099 |
| 7.4 Restrições | caps. 06 e 09 (PK, FK, UNIQUE, NOT NULL, CHECK, DEFAULT) | B054, B055, B059, B060, B085, B090 |
| 7.3 Integridade referencial | caps. 06 e 09 (FK e ações referenciais) | B055, B082, B083, B085 |
| 7.4 Segurança (parte) | cap. 06 (DCL) e cap. 09 (visão como segurança) | B058, B059, B086 |
| 7.5 Transações ACID (parte ACID) | cap. 10 | B091 (o BASE fica com o cap. 12) |
| Transações e concorrência (de apoio a 7.4/7.5) | cap. 10 (isolamento, bloqueios, 2PL, deadlock, MVCC, log) | B093–B098, B100 |

Todos esses subitens estão explicados e cobertos por pelo menos uma questão. PL/SQL, gatilhos, procedimentos, cursores, exceções, instalação e organização física ficam nos capítulos 11, 13 e 14, fora desta revisão.

### NÃO CONFERIDO

- Comportamento real em MySQL, Oracle e SQL Server: não havia esses SGBDs para rodar. As afirmações sobre eles (TRUNCATE com COMMIT implícito, NULL no ORDER BY do MySQL e do SQL Server, TOP, FETCH depois de OFFSET no SQL Server, deadlock com rollback de instrução no Oracle) foram conferidas só na documentação oficial. A ordem dos NULL no MySQL e no SQL Server e o "OFFSET obrigatório antes de FETCH" no SQL Server não foram abertos numa página nesta sessão.
- Diagrama de estados da transação (ativa, parcialmente confirmada, ...), 2PL estrito e aborto em cascata, e a tabela "quem garante cada propriedade ACID": conteúdo clássico de livro-texto (Silberschatz/Elmasri), não conferido em fonte aberta nesta sessão.
- As figuras com "teste" que eu não refiz com os mesmos dados: a visão materializada com 10 → 11 servidores (refiz o mecanismo com outros números e ele confere).
- SQL Server sem BOOLEAN (usa BIT) e "CREATE DATABASE não está no padrão": não conferidos em página nesta sessão.

## Revisão independente R3 — Apostila 06 (Banco de Dados), capítulos 11 a 15 e questões B101–B150

Data: 15/12/2026

### Como fiz

1. Abri só `cego-3.json` e resolvi as 50 questões sem ver gabarito, fontes nem SQL dos escritores. Rodei no PostgreSQL 16 local (schema `rev_r3`, já apagado) as questões com consulta ou código: B101 e B103 (EXPLAIN), B105, B107, B116, B124 (em PL/pgSQL), B129 e B140 (`sql/cego.sql`). Fiz as contas de B137, B145 e B149 à mão. Gravei `minhas-respostas.json` e `notas-cegas.md` antes de abrir `gab-3.json`.
2. Comparei com `gab-3.json` pelo texto da alternativa. Enunciados, alternativas e capítulos são idênticos aos do cego.
3. Li os 50 comentários e os 5 capítulos inteiros. Rodei no PostgreSQL 16 todo bloco `<pre>` com saída afirmada: os EXPLAIN e a auditoria por gatilho do cap. 11 (`sql/cap11.sql`); o STRICT, o REVERSE, o SQLSTATE P0001 e o desfazer do bloco com EXCEPTION do cap. 13 (`sql/cap13.sql`); o block_size, o role só com SELECT e a injeção de SQL do cap. 14 (`sql/cap14.sql`). Conferi em Python as contas do cap. 15 (suporte e confiança da cantina, matriz de confusão).
4. O PL/SQL do Oracle (cap. 13 e B121–B128) não roda aqui. Conferi cada afirmação na documentação oficial da Oracle: estrutura do bloco, pacotes, RAISE_APPLICATION_ERROR, SQLCODE, exceções predefinidas, atributos de cursor e FOR LOOP. Conferi o MySQL (handlers e cursores) na documentação oficial do MySQL.
5. Extraí os 20 SVG para `svg/`, renderizei em `png/` (e numa cópia em largura dupla para ler melhor) e olhei cada imagem. Também conferi por script as cores contra a paleta e os tamanhos de fonte.
6. Guardei os originais em `orig/`, corrigi o cap. 13 e gravei `questoes-corrigidas.json`. `node checar.mjs questoes-corrigidas.json <5 capítulos>` deu `ok (5 capítulos, 50 questões)`.

### Resultado às cegas

0 divergências em 50. As 50 respostas que dei batem com o gabarito pelo texto da alternativa.
Reavaliei, mesmo sem divergência, as questões onde tive dúvida leve: B127 (valores dos atributos logo após o OPEN), B130 (ordem das declarações no MySQL), B133-I (instância ligada a um só banco) e B134 ("cada tabela em arquivo próprio"). As quatro estão certas pela documentação oficial (ver Fontes).
Nenhuma questão tem duas certas ou nenhuma certa.

### Correções feitas

1. **Comentário de B126 (erro de fato).** Dizia: "ISOPEN só é NULL antes de qualquer comando SQL". Diz agora: "SQL%ISOPEN nunca vale NULL, nem antes do primeiro comando; o que vale NULL antes de qualquer comando SQL são SQL%FOUND, SQL%NOTFOUND e SQL%ROWCOUNT". Gabarito e alternativas sem mudança. Fonte: Oracle 19c, PL/SQL Language Reference, Cursors Overview: "SQL%ISOPEN always returns FALSE"; SQL%FOUND e SQL%ROWCOUNT: "NULL if no SELECT or DML statement has run".
2. **Cap. 13, seção 5 (imprecisão).** Dizia: "Antes do primeiro comando SQL, os atributos implícitos valem NULL." Diz agora: "Antes do primeiro comando SQL, SQL%FOUND, SQL%NOTFOUND e SQL%ROWCOUNT valem NULL. SQL%ISOPEN nunca é NULL: é sempre FALSE." O texto antigo contradizia a tabela e a caixa de atenção do próprio capítulo ("SQL%ISOPEN é sempre FALSE"). Mesma fonte da correção 1.
3. **B114, uma alternativa errada (cobertura do edital, não é erro).** Dizia: "Os dados são atualizados em tempo real a cada transação do sistema de arrecadação". Diz agora: "Os dados são atualizados em tempo real a cada transação, como no sistema OLTP de arrecadação". Ajustei também o trecho do comentário: "atualização a cada transação é característica do OLTP, que opera o negócio, enquanto o DW atende o OLAP, que analisa". Motivo: nenhuma questão do bloco cobrava o OLTP pelo nome (o edital 7.6 cita OLTP). A alternativa continua errada, a posição da certa (0) não mudou e ela não ficou mais longa que a certa.

Correções de gabarito: 0.

### Fontes conferidas

- Oracle 19c, Cursors Overview — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/cursors-overview.html — "SQL%ISOPEN always returns FALSE, because an implicit cursor always closes after its associated statement runs"; "%ROWCOUNT: Zero after the explicit cursor is opened but before the first fetch"; "%FOUND: NULL after the explicit cursor is opened but before the first fetch"; "raises the predefined exception CURSOR_ALREADY_OPEN"; "referencing any attribute except %ISOPEN raises the predefined exception INVALID_CURSOR".
- Oracle 11g, SQL (Implicit) Cursor Attribute — https://docs.oracle.com/cd/B28359_01/appdev.111/b28370/sql_cursor.htm — "Always returns FALSE, because the database closes the SQL cursor automatically after executing its associated SQL statement."
- Oracle 19c, Main Features of PL/SQL — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/main-features-pl-sql.html — "Only the executable part is required."; "Blocks can be nested"; "The block is not stored in the database, and for that reason, it is called an anonymous block (even if it has a label)."
- Oracle 19c, What is a Package — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/what-is-package.html — "You can change the body without changing the specification or the references to the public items".
- Oracle 19c, Raising Exceptions Explicitly — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/raising-exceptions-explicitly.html — "The error_code is an integer in the range -20000..-20999 and the message is a character string of at most 2048 bytes."
- Oracle 18c, SQLCODE Function — https://docs.oracle.com/en/database/oracle/oracle-database/18/lnpls/SQLCODE-function.html — "Outside an exception handler, SQLCODE returns 0."; "For a user-defined exception, the numeric code is either +1 (default)".
- Oracle 19c, Predefined Exceptions — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/predefined-exceptions.html — tabela: NO_DATA_FOUND +100, TOO_MANY_ROWS -1422, ZERO_DIVIDE -1476, DUP_VAL_ON_INDEX -1.
- Oracle 18c, FOR LOOP Statement — https://docs.oracle.com/en/database/oracle/oracle-database/18/lnpls/FOR-LOOP-statement.html — "If lower_bound is greater than upper_bound, the statements do not run"; "Statements inside the loop can reference index, but cannot change its value."
- MySQL 8.0, DECLARE ... HANDLER — https://dev.mysql.com/doc/refman/8.0/en/declare-handler.html — "CONTINUE: Execution of the current program continues."; NOT FOUND: "Shorthand for the class of SQLSTATE values that begin with '02'".
- MySQL 8.0, Cursors — https://dev.mysql.com/doc/refman/8.0/en/cursors.html — "Cursor declarations must appear before handler declarations and after variable and condition declarations."
- PostgreSQL 16, Index Types — https://www.postgresql.org/docs/16/indexes-types.html — "such indexes can only handle simple equality comparisons"; "but not col LIKE '%bar'".
- PostgreSQL 16, Multicolumn Indexes — https://www.postgresql.org/docs/16/indexes-multicolumn.html — "the index is most efficient when there are constraints on the leading (leftmost) columns."
- PostgreSQL 16, Trigger Functions (PL/pgSQL) — https://www.postgresql.org/docs/16/plpgsql-trigger.html — NEW "is null in statement-level triggers and for DELETE operations"; BEFORE por linha "can return null to signal the trigger manager to skip the rest of the operation for this row".
- PostgreSQL 16, pg_hba.conf — https://www.postgresql.org/docs/16/auth-pg-hba-conf.html — "There is no 'fall-through' or 'backup'"; "If no record matches, access is denied."
- Brewer, CAP Twelve Years Later (InfoQ) — https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/ — "The theorem first appeared in fall 1998."; "The '2 of 3' formulation was always misleading"; "ACID and BASE represent two design philosophies at opposite ends of the consistency-availability spectrum."
- Elasticsearch, What is Elasticsearch — https://www.elastic.co/guide/en/elasticsearch/reference/8.19/elasticsearch-intro-what-is-es.html — "distributed search and analytics engine, scalable data store, and vector database built on Apache Lucene".
- Elastic, Index basics — https://www.elastic.co/docs/manage-data/data-store/index-basics — "An index is the fundamental unit of storage in Elasticsearch"; réplicas: "Copies of primary shards that provide redundancy and serve read requests."
- MongoDB, Replication — https://www.mongodb.com/docs/manual/replication/ — "a group of mongod processes that maintain the same data set"; "The primary node receives all write operations."
- Oracle 11g Concepts, Logical Storage — https://docs.oracle.com/cd/E25054_01/server.1111/e25789/logical.htm — "Data blocks are the smallest units of storage that Oracle Database can use or allocate."; "A single extent can never span data files."
- Oracle 11g Concepts, Data Dictionary — https://docs.oracle.com/cd/E25054_01/server.1111/e25789/datadict.htm — ALL_: "schema objects to which the user has access through public or explicit grants of privileges and roles, in addition to schema objects that the user owns."
- Oracle 11g Concepts, Glossary — https://docs.oracle.com/cd/E25054_01/server.1111/e25789/glossary.htm — instance: "An instance is associated with one and only one database."; control file: "records the physical structure of a database".
- Apache Hadoop 3.3.6, HDFS Architecture — https://hadoop.apache.org/docs/r3.3.6/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html — "A typical block size used by HDFS is 128 MB."; "HDFS is designed more for batch processing rather than interactive use by users."
- Fayyad, Piatetsky-Shapiro e Smyth (KDD-96) — https://cdn.aaai.org/KDD/1996/KDD96-014.pdf — "Data Mining is a step in the KDD process"; "The KDD process is interactive and iterative".
- scikit-learn, Nearest Neighbors — https://scikit-learn.org/stable/modules/neighbors.html — "Supervised neighbors-based learning comes in two flavors: classification for data with discrete labels, and regression for data with continuous labels."
- Testes próprios no PostgreSQL 16: `sql/cego.sql`, `sql/cap11.sql`, `sql/cap13.sql`, `sql/cap14.sql` (todas as saídas bateram com o texto e com o gabarito).

### Cobertura do edital

Subitens do edital que caem nos capítulos 11 a 15 (o resto do 7.4, como DML, DDL, DCL, DTL, DQL e Restrições, fica em outros capítulos):

| Subitem | Explicado em | Questões |
|---|---|---|
| 7.4 Gatilhos | cap. 11 | B105, B106, B107 |
| 7.4 Procedimentos | cap. 11 (e pacotes no 13) | B108, B125 |
| 7.4 PL/SQL | cap. 13 | B121, B122, B124, B125 |
| 7.4 Cursores | cap. 13 | B126, B127, B130 |
| 7.4 Tratamento de exceções | cap. 13 | B123, B128, B129, B130 |
| 7.4 Instalação | cap. 14 | B131 |
| 7.4 Administração | cap. 14 | B137, B138 |
| 7.4 Organização física e lógica | cap. 14 | B132, B133, B134, B135 |
| 7.4 Segurança | cap. 14 | B133 (III), B136, B139, B140 |
| 7.5 NoSQL: conceitos e fundamentos | cap. 12 | B111, B119 |
| 7.5 Teorema CAP | cap. 12 | B112 |
| 7.5 ACID e BASE | cap. 12 | B113 |
| 7.5 Cassandra, MongoDB, Redis, Elasticsearch | cap. 12 | B111 (Cassandra, MongoDB, Redis), B118 (Elasticsearch), B119 (MongoDB) |
| 7.6 Big Data | cap. 15 | B141, B142, B143 |
| 7.6 Data Warehouse | cap. 12 | B114, B115, B116, B120 |
| 7.6 Data Mining | cap. 15 | B144, B145 |
| 7.6 OLTP | cap. 12 (tabela OLTP × OLAP) | B114 (alternativa ajustada na correção 3); antes só aparecia de forma indireta |
| 7.6 OLAP | cap. 12 | B116, B117 |
| 7.6 Aprendizagem de máquina: tipos de aprendizado | cap. 15 | B146 |
| 7.6 Tipos de algoritmos | cap. 15 | B147 |
| 7.6 Tipos de variáveis | cap. 15 | B148 |

Todos os subitens estão explicados e cobrados. O único ponto fraco era o OLTP, que só aparecia num distrator sem o nome; agora B114 cita o OLTP. Ainda assim, nenhuma questão do bloco tem o OLTP como resposta certa.

### NÃO CONFERIDO

- PL/SQL do Oracle **não foi executado** (o Oracle não roda aqui). Tudo do cap. 13 e de B121–B128 foi conferido só na documentação oficial da Oracle. O MySQL (B130, B135, tabela do cap. 13) também foi conferido só na documentação, sem execução.
- B124 foi rodado em PL/pgSQL, não em PL/SQL. A sintaxe usada (FOR, IF/ELSIF, MOD) é igual nas duas linguagens, mas não houve execução no Oracle.
- Não abri, nesta sessão, fontes oficiais para algumas afirmações de rodapé: portas padrão (1521, 3306, 5432), InnoDB × MyISAM (tabela do cap. 14), RMAN incremental "diferencial" × "cumulativo", pg_dump sem bloqueio, NIST SP 1500-1 (definição de Big Data e Vs), CRISP-DM em 6 fases e Spark. Pelo que sei, estão corretas, mas não conferi o trecho literal.
- O artigo de Fayyad et al. lista 9 passos no texto. As 5 etapas do capítulo (seleção, pré-processamento, transformação, mineração, interpretação/avaliação) são o resumo da figura do próprio artigo. Não conferi a figura em si, só o texto.
- Ajuste de aparência, não é erro: no SVG dos quatro tipos de NoSQL (cap. 12), as legendas de baixo ("partição pela chave; muitas colunas" e "nós e relações; caminhos rápidos") ficam a cerca de 6 px da borda da caixa. Estão dentro da caixa e não mexi.

## Revisão 2026-12-22 (passo 2, Sonnet)

Revisor: Sonnet (não escreveu o material). Escopo: 15 capítulos, 150 questões, FONTES.md e REVISAO.md. Editais: PGE-RS 01/2021 (item 7) e Câmara de Porto Alegre 2026 (itens "Banco de dados", "SQL DDL e DML", "Segurança de banco de dados", "Data Warehouse e OLAP", conforme `concursos/camara-porto-alegre-2026/EDITAL-2022.md`).

### Como conferi

1. Li os 15 capítulos inteiros (texto, tabelas, caixas, títulos e texto dos 59 esquemas SVG) e as 150 questões com comentário.
2. PostgreSQL e sqlite3 **não existem** nesta máquina (o Oracle XE instalado não está rodando e não foi ligado). Por isso o SQL não foi rodado no PostgreSQL. Reproduzi em `node:sqlite` (SQLite 3.50, Node 24) as tabelas e consultas dos capítulos 7 e 8 e das questões B009, B024, B030, B036, B037, B048, B054, B061, B063, B064, B067, B071 a B075, B078, B079, B081, B082, B085: todos os resultados bateram com o gabarito e com o texto. Contas de B035, B038 a B040, B042, B044 a B047, B049, B092, B124, B137, B145 e B149 refeitas à mão. **Não executado** em PostgreSQL: B057, B058, B059, B087 a B089, B099, B103, B105, B107, B129 e B140, que dependem de comportamento próprio dele (TRUNCATE em transação, GRANT, WITH CHECK OPTION, visão materializada, gatilhos, EXPLAIN, bloco com EXCEPTION). Para essas, vale a conferência de 15/12 e a documentação citada.
3. Fatos: baixei o texto e busquei o termo (curl + grep) nas páginas oficiais; ver "Conferências de 22/12/2026" no fim de FONTES.md (trecho literal e URL de cada uma).
4. Passei `conferirCapitulo` (de `apostilas/gerar.mjs`) nos 15 capítulos: nenhum erro. Todos têm de 3 a 5 esquemas SVG, todos com `<title>`.
5. Estatística das questões (script): posições da certa 30/30/30/30/30 (A a E); nenhuma posição repetida em seguida; nenhuma questão com número de alternativas diferente de 5; ids B001 a B150 únicos. Certa estritamente mais longa, por capítulo: 01 = 2, 02 = 2, 03 = 2, 04 = 1, 05 = 3, 06 = 0, 07 = 3, 08 = 3, 09 = 1, 10 = 2, 11 = 2, 12 = 2, 13 = 2, 14 = 0, 15 = 2. O teto é 3 por capítulo (cada capítulo tem 10 questões, não 9): ninguém passou, nada foi reescrito.

### Corrigido (antes → depois)

1. **Cap. 3, valor NULL.** "uma coluna UNIQUE aceita várias linhas com NULL (no PostgreSQL, isso muda com NULLS NOT DISTINCT)" → "no PostgreSQL uma coluna UNIQUE aceita várias linhas com NULL (isso muda com NULLS NOT DISTINCT). No SQL Server a coluna UNIQUE aceita um único NULL; confira o SGBD do enunciado." Motivo: generalização falsa; a página da Microsoft diz "only one null value is allowed per column".
2. **Cap. 1 e cap. 2, títulos dos esquemas.** Vírgulas duplas no `<title>`: "níveis externo,, conceitual", "inicial,, válido" (cap. 1) e "binário,, ternário" (cap. 2) → vírgula única. Mesmo defeito que a revisão R2 tinha corrigido nos capítulos 6 a 10.
3. **Cap. 6, SQL Server.** "O SQL Server não tem BOOLEAN: para verdadeiro/falso usa BIT" → "No SQL Server, o verdadeiro/falso é guardado em BIT (1, 0 ou NULL)." A página da Microsoft diz que BIT "can be used to store Boolean values", mas não diz que não existe BOOLEAN; não confirmado, saiu.
4. **Cap. 8, caixa de resumo.** "Filtro com IS NULL no lado de fora de um LEFT JOIN acha quem não tem par." (ambíguo) → "LEFT JOIN com WHERE IS NULL numa coluna da tabela da direita acha quem não tem par." (alinhado com o corpo, que usa `s.matricula IS NULL`).
5. **Cap. 10, UNDO.** Acrescentado: "É o modelo de livro-texto; cada SGBD implementa o seu jeito." Motivo: o texto dava UNDO/REDO como mecanismo universal, e o PostgreSQL não desfaz páginas (a R2 já tinha anotado isso só no relatório).
6. **Cap. 11, árvore B.** "Na árvore B original, valores aparecem também nos nós internos." (pendente, sem fonte) → "Na B+, os nós internos só guiam a busca. Na árvore B no sentido estrito, as chaves também ficam nos nós internos." (Wikipédia, B-tree: "In the narrow sense, a B-tree stores keys in its internal nodes"; B+: "the internal nodes do not store any pointers to records").
7. **Cap. 11, procedimento × função.** "pode, no PostgreSQL, se o CALL não estiver num bloco BEGIN" → "...se o CALL não estiver dentro de um bloco de transação (BEGIN ... COMMIT)" (o "bloco BEGIN" podia ser lido como o BEGIN do PL/pgSQL).
8. **Cap. 12, cartão do Redis (SVG 3).** "muito rápido" (sem fonte, anotado como pendente) → "valores: strings, listas, hashes" (redis.io, tipos de dados). O `<title>` do esquema também foi limpo do trecho.
9. **Cap. 12, conteúdo novo.** Tabela "Onde o cubo fica guardado: ROLAP, MOLAP e HOLAP" (3 colunas), porque o edital da Câmara cita "Data Warehouse e OLAP" e o capítulo só tinha as operações. Fonte terciária (Wikipédia); ver FONTES.md. Não há questão sobre isso: ver "Sugestões".
10. **Questão B030, comentário.** As explicações das alternativas "1" e "0" estavam trocadas ("0 seria o caso de CASCADE apagando 20 e 30 e não contando o 40"; com CASCADE a contagem seria 1, porque o 40 já era NULL). Agora: "1 seria o resultado com ON DELETE CASCADE (20 e 30 apagados, sobra só o 40) ou se a exclusão não afetasse ninguém; ... 0 não ocorre em nenhum caso, porque o servidor 40 já tinha cod_setor nulo antes do DELETE." Gabarito e alternativas intactos.

Total: 10 correções (6 de texto de capítulo, 2 de esquema, 1 de comentário de questão, 1 de conteúdo novo). Nenhuma em gabarito; nenhum id nem ordem de questão mudou.

### Pendências resolvidas com fonte

Estavam como "não conferido" e agora têm URL, data e trecho em FONTES.md: pé de galinha/Everest, estados do banco, utilitários e dicionário de dados, estados da transação, 2PL estrito, quem garante cada ACID, SQL Server (UNIQUE com NULL, BIT, NULL no ORDER BY, FETCH dentro de OFFSET), CREATE DATABASE fora do padrão, NULL no ORDER BY do MySQL, prefixo à esquerda no MySQL, portas 1521/3306/5432, listen_addresses, InnoDB × MyISAM, RMAN diferencial × cumulativo, pg_dump sem bloqueio, CREATE no schema public (PostgreSQL 15), segmentos de 1 GB, PostgreSQL sem pacotes, NIST SP 1500-1, Spark, CRISP-DM em 6 fases.

### Conferido e correto (sem alteração)

- Gabarito das 150 questões: resolvi todas; 0 divergências. Duas certas ou nenhuma: nenhuma.
- Dados dos capítulos 7 a 9 (somas, contagens de junção, NOT IN com NULL, divisão, conjuntos): reproduzidos e iguais ao texto.
- Contas do cap. 15 (suporte e confiança da cantina: 7, 6 e 5 cupons; 50%, 71,4%, 83,3%; matriz de confusão 85%, 60%, 75%): refeitas.
- Capítulos 13 e 14 contra a documentação Oracle 19c e PostgreSQL 16 que já estava citada: SQL%ISOPEN, faixa de RAISE_APPLICATION_ERROR, SQLCODE, pacotes.
- Caixas "atenção" e resumos comparados com o corpo e com os comentários das questões: nenhuma frase absoluta contradita, além do item 4 acima.

### Não verificado e por quê

- SQL no PostgreSQL 16, no MySQL e no Oracle: não há esses SGBDs rodando aqui (ver acima). PL/SQL e MySQL só pela documentação.
- Esquemas SVG: não renderizei imagens (não há conversor nesta sessão). Conferi só o texto e os `<title>`; um cálculo de contraste do texto sobre o preenchimento deu no mínimo 4,2:1 (laranja #b5562b sobre #fdecd9) e 4,5:1 (verde #2e7d32 sobre #e4f4ea), sem nada abaixo de 4. Aparência final (cortes, sobreposição) fica sem olhar.
- Fontes terciárias: Everest 1976 (Wikipédia, sem o artigo original), ROLAP/MOLAP/HOLAP (Wikipédia), 2PL estrito (Wikipédia), estados da transação e da base (slides de curso, nomes vindos de busca), "recuperação garante A e D" (slides de curso, resultado de busca). A definição de HOLAP varia entre fornecedores, e o capítulo diz isso.
- InnoDB como motor padrão "desde o 5.5": o manual 8.0 diz "5.5 and higher" no glossário (via busca); o 5.5.5 vem de relato de bug.
- Índice invertido do Elasticsearch (ordem das notas): não rodado num Elasticsearch real; a conclusão de que o doc 1 tem a maior nota decorre da soma dos termos no BM25 com tamanhos iguais.
- A comparação "o Oracle põe GRANT/REVOKE na DDL" e demais itens do Oracle ficaram como na R1/R2.
- Fim de linha: os arquivos têm CRLF na árvore de trabalho e LF no índice do git; mantive CRLF nos HTML, em FONTES.md e REVISAO.md. `questoes.json` também.

### Cobertura do edital

- PGE-RS item 7: todos os subitens da tabela do topo de FONTES.md continuam explicados e com pelo menos uma questão. Subitens com uma só questão como base: 7.4 DQL/DTL (cap. 6, B051), componentes e utilitários do SGBD (sem questão própria: já anotado na R1).
- Câmara de Porto Alegre 2026: "arquitetura" (cap. 1, B008), "procedures, funções, triggers" (cap. 11, B105 a B108), "views" (cap. 9, B086 a B089), "integridade referencial" (caps. 3, 6, 9: B023, B024, B030, B055, B082, B083), "SQL DDL e DML" (caps. 6 a 9), "Segurança de banco de dados" (cap. 14 e DCL do cap. 6: B058, B059, B136, B139, B140), "Data Warehouse e OLAP" (cap. 12: B114 a B117, B120). O edital da Câmara é da banca FCC; **não há prova da FCC no banco**, então a profundidade pedida por ela é suposição pelo programa, sem ranking de frequência.
- Mapeamento objeto-relacional, também do edital da Câmara, é da apostila 17.

### Sugestões (não feitas: mexeriam em ids/classificação do banco)

- Criar uma questão sobre ROLAP/MOLAP/HOLAP no fim do arquivo (B151) e classificá-la em `apostilas/banco/` nos concursos que pedem OLAP. Hoje o tema novo do cap. 12 não tem questão.

## Pendência de questões atendida (22/12/2026)

Criadas e classificadas em `banco/pge-rs/classificacao.json`: ROLAP/MOLAP/HOLAP: B151 a B155. As notas anteriores sobre falta de questões desses temas ficam superadas.

## Correções da auditoria 06 (22/12/2026)

- Entrou o que caiu e faltava: CAP dos relacionais (C e A), ordem de DROP com chave estrangeira, ORDER BY por posição, TRUNCATE como a banca decidiu, Elasticsearch orientado a documentos, CHECK com IN.
- Edital: diferenças dos quatro NoSQL, básico do Oracle 11g, CASE e funções, avisos de PostgreSQL 9 e auditoria unificada.
- Selo "caiu / não caiu" e ordem de estudo em todos os capítulos; caixa "errado → certo" em todos; frases de frequência sem contagem removidas; 5FN e redação da árvore B+ corrigidas.
- Questões: 34 tiveram as alternativas encurtadas (mesma ordem e mesma certa); entraram B156 a B188 (script comum, afirmativas I a IV, conceito direto).
- Testes: `apostilas/test/banco-de-dados.test.mjs`.
- Falta revisão independente: B156 a B188 foram escritas e conferidas pelo mesmo autor (SQL do PostgreSQL executado).

## Revisão do PR 83

- Sete questões que seguiam de perto a prova de 2021 foram reescritas com cenário, alternativas e ângulo próprios (B156, B157, B161, B165, B168, B169 e, nas afirmativas, B158).
- Afirmativas: variam quais e quantas são verdadeiras. Posição da certa de B156 em diante reembaralhada. Alternativas de B022, B057, B064 e B085 igualadas.
- Cap. 6: o nome do CONSTRAINT é opcional.
