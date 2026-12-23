# Fontes da Apostila 06 — Banco de Dados

Material próprio, escrito com palavras dos autores (Opus). Nenhum texto, questão ou imagem foi copiado de
cursinhos ou de outras apostilas; cursinhos serviram só de referência de organização (mapa do capítulo,
caixas de "o que mais cai", exemplos resolvidos, resumo). Cada fato técnico foi conferido em fonte aberta com
WebFetch em 15/12/2026: documentação oficial (PostgreSQL, MySQL, Oracle, Microsoft, Elastic, Apache Hadoop e
Spark, scikit-learn), artigos originais (Codd 1970, Chen 1976, Fayyad et al. 1996), NIST e material de
universidades. Cada item traz a URL e um trecho curto da página. O que não pôde ser conferido está anotado
como "NÃO CONFERIDO". Todo SQL dos capítulos e das questões com saída foi rodado no PostgreSQL 16 (e parte
também no SQLite 3.45); PL/SQL do Oracle e comandos do MySQL foram conferidos só na documentação oficial,
porque esses SGBDs não rodam no ambiente de trabalho. As contas do cap. 15 foram feitas em Python. Os
scripts de conferência ficaram no ambiente de trabalho, fora do repositório.

## Edital de referência

PGE-RS, Edital 01/2021 (Fundatec), Analista de Informática, Anexo II, item 7 (Bancos de Dados). Usado
enquanto o edital novo não sai. Cada subitem está explicado em pelo menos um capítulo e cobrado em pelo
menos uma questão:

| Subitem do edital | Onde está | Questões (exemplos) |
|---|---|---|
| 7.1 Fundamentos, componentes, ambientes, usuários (AD, DBA, programador), arquiteturas (três esquemas, centralizada, cliente/servidor), esquemas, instâncias, estado, independência | cap. 01 | B001–B010 |
| 7.2 Modelos conceitual, lógico e físico; formas normais | caps. 01, 02, 03, 05, 14 | B001, B006, B011–B020, B041–B050, B133 |
| 7.3 Modelo relacional e DER; restrições; integridade de entidade e referencial | caps. 02 e 03 | B011–B030 |
| 7.4 Oracle 11g, MySQL 5, PostgreSQL 9+; SQL DML, DDL, DCL, DTL (= TCL), DQL | caps. 06 a 10 | B051–B100 |
| 7.4 PL/SQL, restrições, gatilhos, procedimentos, cursores, tratamento de exceções | caps. 11 e 13 | B101–B110, B121–B130 |
| 7.4 Instalação, administração, organização física e lógica, segurança | cap. 14 | B131–B140 |
| 7.5 NoSQL, CAP, ACID × BASE, Cassandra, MongoDB, Redis, Elasticsearch | caps. 10 e 12 | B092, B111–B113, B118, B119 |
| 7.6 Big Data, Data Warehouse, Data Mining, OLTP, OLAP | caps. 12 e 15 | B114–B117, B141–B145 |
| 7.6 Aprendizado de máquina: tipos de aprendizado, de algoritmos e de variáveis | cap. 15 | B146–B150 |

## Versões de referência

| Assunto | Versão usada |
|---|---|
| PostgreSQL | 16 (rodado); o edital pede 9 ou superior |
| MySQL | documentação 8.0 e 5.7; o edital pede 5 (o motor padrão virou InnoDB no 5.5) |
| Oracle | documentação 11g R2 quando a página abriu; senão 18c, 19c ou 23ai |
| SQL | padrão ISO/IEC 9075, com as diferenças de cada SGBD avisadas no texto |


## Fontes do grupo A (capítulos 01, 02 e 03; questões B001 a B030)

### 01-conceitos-e-sgbd

- Dado — UNESP (Ferneda, BD Aspectos Básicos) — https://www.marilia.unesp.br/Home/Instituicao/Docentes/EdbertoFerneda/BD%20-%20Aspectos%20Basicos.pdf — "representação de fatos, conceitos ou instruções de maneiras formalizadas"
- Informação — mesma fonte — "significado que pessoas associam aos dados através de convenções usadas em sua interpretação"
- Banco de dados — mesma fonte (citando C. J. Date) — "Um banco de dados é uma coleção de dados operacionais armazenados"
- Banco de dados — IME-USP (Reverbel, slides s01) — https://users.ime.usp.br/~reverbel/BD-00/Slides/s01.pdf — "Coleção (potencialmente muito grande) de dados integrados"
- SGBD e suas funções — UNESP — "O SGBD permite a definição, construção e manipulação do banco de dados para diversas aplicações"
- SGBD — Unicamp (Santanchè, bd01-fundamentos-v06) — https://ic.unicamp.br/~santanch/classic/teaching/db/2015-2/slides/bd01-fundamentos-v06.pdf — "Projetado para a definição, construção e manipulação de bancos de dados"
- Vantagens do SGBD — mesma fonte Unicamp — "Independência de dados" / "Segurança e integridade de dados" / "Acesso concorrente" / "Recuperação contra crashes"
- Problemas dos arquivos isolados — mesma fonte Unicamp — "Redundância não controlada" / "Inconsistência"
- Redundância gera inconsistência — UNESP — "A inconsistência é conseqüência natural da redundância."
- Vantagens — IME-USP s01 — "Integridade e segurança dos dados" / "Acessos concorrentes" / "Recuperação em caso de quedas do sistema"
- Três esquemas ANSI/SPARC — IME-USP s01 — "A arquitetura ANSI/SPARC prevê múltiplas visões de dados, um esquema conceitual (lógico) e um esquema interno (físico)."
- Independência lógica — IME-USP s01 — "flexibilidade para alterar o esquema conceitual sem mexer nos esquemas externos"
- Independência física — IME-USP s01 — "flexibilidade para alterar o esquema interno sem mexer no esquema conceitual"
- Esquema — IME-USP s01 — "Um esquema é uma descrição de uma determinada coleção de dados"
- Esquema × instância — Unicamp (bd01b-arquiteturas-v03) — https://ic.unicamp.br/~santanch/classic/teaching/db/2019-2/slides/bd01b-arquiteturas-v03.pdf — "Instâncias – dados da tabela seguindo um esquema (estado do banco)"
- Esquema — mesma fonte Unicamp — "Esquema – descrição da tabela"
- Dicionário no BD (e não na aplicação) — mesma fonte Unicamp — "Presente: Dicionário de Dados no BD"
- Catálogo = dicionário = metadados — UNESP — dicionário "conhecido também como catálogo do sistema"; conteúdo: "dados sobre dados" (metadados)
- Catálogo no PostgreSQL — PostgreSQL 16, cap. 53 — https://www.postgresql.org/docs/16/catalogs.html — "The system catalogs are the place where a relational database management system stores schema metadata"
- Catálogo é tabela comum — mesma página — "PostgreSQL's system catalogs are regular tables."
- DDL — UNESP — "possibilita a definição ou descrição dos objetos do BD"
- DML — UNESP — "Linguagem de manipulação de dados, que suporta manipulação (acesso e alteração)"
- DDL/DML no Oracle — Oracle 23 SQL Reference — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Types-of-SQL-Statements.html — "Create, alter, and drop schema objects" / "Grant and revoke privileges and roles" (listados como DDL)
- DML no Oracle — mesma página — "Data manipulation language (DML) statements access and manipulate data in existing schema objects."
- SELECT como DML limitada — mesma página — SELECT "is a limited form of DML statement in that it can only access data in the database"
- DDL no PostgreSQL — https://www.postgresql.org/docs/16/ddl.html — "This chapter covers how one creates the database structures that will hold one's data."
- DML no PostgreSQL — https://www.postgresql.org/docs/16/dml.html — "This chapter covers how to insert, update, and delete table data."
- Papéis — IME-USP s01 — "Administrador do banco de dados (DBA)" / "Administrador de dados" / "Projetistas do banco de dados" / "Usuários ocasionais"
- DBA — UNESP — "a pessoa (ou grupo de pessoas) responsável pelo controle do sistema"
- DBA × AD — IFBA (dl428) — https://ads.ifba.edu.br/dl428 — "o DBA é o responsável pelo funcionamento adequado do sistema de banco de dados implementado na empresa"
- AD — mesma fonte IFBA — "o DA é o conhecedor das informações representadas no banco" / "Definir padrões de nomes para conceitos e variáveis"
- Projeto físico com o DBA — mesma fonte IFBA — "Realizar o projeto físico do banco de dados"
- Modelo hierárquico — UNESP — "representa o BD um conjunto de árvores"
- Modelo hierárquico (IMS da IBM) — IBM Docs IMS 13 — https://www.ibm.com/docs/en/SSEPH2_13.1.0/com.ibm.ims13.doc.apg/ims_comparehierandreldbs.htm — "segments relate to relational tables" / "In a relational database, you must explicitly join two tables."
- Modelo em rede — UNESP — "Os registros no BD são organizados como coleções de gráficos arbitrários."
- Modelo relacional — UNESP — "O Modelo Relacional representa o BD como uma coleção de relações."
- Objeto-relacional — PostgreSQL 16 — https://www.postgresql.org/docs/16/intro-whatis.html — "PostgreSQL is an object-relational database management system (ORDBMS)"
- NoSQL — MongoDB — https://www.mongodb.com/resources/basics/databases/nosql-explained — "NoSQL databases (AKA "not only SQL") store data differently than relational tables."
- Tipos NoSQL — mesma página — "The main types are document, key-value, wide-column, and graph."
- Etapas do projeto — UFPR (Carmem, projeto-aula1) — https://www.inf.ufpr.br/carmem/ci218/slides/projeto-aula1.pdf — "Esquema Conceitual" "(Diagramas E-R)"; "Esquema Lógico" "(Modelo Relacional)"; "Esquema Físico" "(Modelo de Implementação"
- Visões e níveis no projeto — Unicamp bd01b — modelo conceitual "Oculta detalhes de armazenamento físico"; modelo físico "Descreve a estrutura de armazenamento físico"

### 02-modelo-entidade-relacionamento

- Chen 1976 — artigo original, ACM TODS vol. 1, n. 1, mar. 1976 — https://www.comp.nus.edu.sg/~lingtw/papers/tods76.chen.pdf — "A data model, called the entity-relationship model, is proposed."
- Entidade (Chen) — mesma fonte — "An entity is a "thing" which can be distinctly identified."
- Relacionamento (Chen) — mesma fonte — "A relationship is an association among entities."
- Retângulo e losango (Chen) — mesma fonte — "Each entity set is represented by a rectangular box" / "each relationship set is represented by a diamond-shaped box."
- 1:n e m:n (Chen) — mesma fonte — "The relationship set DEPARTMENT-EMPLOYEE is a 1:n mapping"
- Entidade fraca (Chen) — mesma fonte — "If relationships are used for identifying the entities, we shall call it a weak entity relation"
- Criado por Chen em 1976 — IME-USP (Kelly, modelo_entidade_relacionamento) — https://users.ime.usp.br/~kellyrb/CBD5951/modelo_entidade_relacionamento.pdf — "Criado por Peter Chen em 1976"
- Entidade — mesma fonte — "“algo” do mundo real, com uma existência independente"
- Entidade fraca — mesma fonte — "tipo de entidade que não possui um atributo-chave"
- Chave parcial — mesma fonte — "um conjunto de atributos que identifica univocamente as entidades fracas"
- Relacionamento identificador e participação total — mesma fonte — "Um tipo de entidade fraca sempre tem uma restrição de participação total em relação ao seu relacionamento identificador."
- Atributo simples — mesma fonte — "Atributos simples (ou atômicos) – os atributos que não são divisíveis."
- Atributo composto — mesma fonte — "Atributos compostos – podem ser divididos em partes menores."
- Atributo multivalorado — mesma fonte — "atributo para o qual diferentes entidades podem ter diferentes quantidades de valores"
- Atributo derivado — mesma fonte — "é derivado a partir de outro(s) atributo(s) ou entidade(s) relacionado(s)"
- Atributo-chave — mesma fonte — "é um atributo para o qual o valor é distinto para toda entidade"
- Grau — mesma fonte — "É o número de tipos de entidades que participam do tipo de relacionamento." / "grau 3 = relacionamento ternário"
- Autorrelacionamento e papéis — mesma fonte — "relacionamento recursivo ou auto-relacionamento" / "Indica o papel que cada tipo de entidade desempenha"
- Cardinalidade = máximo — mesma fonte — "Especifica o número máximo de instâncias do relacionamento em que uma entidade pode participar."
- Participação = mínimo — mesma fonte — "Determina o número mínimo de instâncias de relacionamento em que uma entidade deve participar."
- Participação total = dependência de existência — mesma fonte — "Esse tipo de participação também é conhecido como dependência de existência."
- Atributo de relacionamento — mesma fonte — "Tipos de relacionamento podem ter atributos, de forma similar aos tipos de entidade."
- Disjunta e sobreposta (símbolo d / o) — mesma fonte — "Z é disjunta (símbolo d no círculo)" / "sobreposta (símbolo o no círculo)"
- Especialização / generalização — UFU (Elaine, Aula4BD) — https://www.facom.ufu.br/~elaine/disc/BD/Aula4BD-Modelo-Entidade-Relacionamento2.pdf — "Identificar subconjuntos de um conjunto de entidades (a superclasse)" / "Identificar características comuns de uma coleção de conjuntos de entidades"
- Disjunção — mesma fonte UFU — "Uma entidade pode ser membro de no máximo uma das subclasses"
- Completude total/parcial — mesma fonte UFU — "Toda entidade na superclasse precisa ser um membro de pelo menos uma subclasse" / "Permite que uma entidade não pertença a qualquer uma das subclasses"
- Agregação — mesma fonte UFU — "Indica que um conjunto de relacionamentos participa de outro conjunto de relacionamentos"
- Notação: retângulo duplo — IFBA (dl2733) — https://ads.ifba.edu.br/dl2733 — "um Tipo Entidade Fraca é representado por meio de retângulo com contorno em linha dupla"
- Notação: losango duplo — mesma fonte — "denotado por um losângulo com contorno em linha dupla"
- Notação: elipse dupla — mesma fonte — "Atributo Multivalorado é representado por uma elipse com contorno em linha dupla"
- Notação: elipse tracejada — mesma fonte — "Atributo Derivado é representado por uma elipse com contorno em linha tracejada"
- Notação: sublinhado — mesma fonte — "Atributo Chave é representado por um sublinhado em seu nome"
- Notação: linha dupla — mesma fonte — "um relacionamento com participação total é indicado por meio de uma linha dupla"
- Pé de galinha, origem — Redgate (blog) — https://www.red-gate.com/blog/crow-s-foot-notation/ — "dates back to an article by Gordon Everest (1976, Fifth Computing Conference, IEEE)"
- Pé de galinha, leitura — Runestone (Practical DB) — https://runestone.academy/ns/books/published/practical_db/PART2_DATA_MODELING/04-other-notations/other-notations.html — "The symbol closest to the entity indicates the maximum cardinality."
- Pé de galinha, entidades — mesma fonte — "entities are represented with simple rectangles"
- (min,max) nos diagramas — UFPR (projeto-aula2) — https://www.inf.ufpr.br/carmem/ci218/slides/projeto-aula2.pdf — diagramas com "(0,n)", "(1,1)" e "(0,1)"

### 03-modelo-relacional-e-chaves

- Codd 1970 — artigo original, CACM vol. 13, n. 6 — https://web.eecs.umich.edu/~michjc/eecs584/Papers/codd_1970.pdf — "Volume 13 / Number 6 / June, 1970"
- Relação (Codd) — mesma fonte — "R is a relation on these n sets if it is a set of ntuples each of which has its first element from S1"
- Propriedades (Codd) — mesma fonte — "The ordering of rows is immaterial." / "All rows are distinct."
- Ordem de colunas (Codd, na representação em tabela) — mesma fonte — "The ordering of columns is significant"
- Grau (Codd) — mesma fonte — "Relations of degree 1 are often called unary, degree 2 binary, degree 3 ternary"
- Chave primária (Codd) — mesma fonte — "has values which uniquely identify each element (n-tuple) of that relation."
- Chave estrangeira (Codd) — mesma fonte — "its elements are values of the primary key of some relation S."
- Independência de dados (Codd) — mesma fonte — "the problems treated here are those of data independence"
- Grau e cardinalidade — IME-USP (Reverbel, s02) — https://www.ime.usp.br/~reverbel/BD-00/Slides/s02.pdf — "Grau: número de colunas." / "Cardinalidade: número de tuplas (linhas)."
- Esquema e instância de relação — mesma fonte — "Instância de uma relação: o conteúdo da tabela."
- Chave candidata = chave — mesma fonte — "O termo chave candidata é usado em vez de chave."
- Chave primária escolhida — mesma fonte — "Se houver mais de uma chave para uma relação, uma delas é escolhida para ser a chave primária"
- Integridade referencial — mesma fonte — "Integridade referencial significa que toda tupla referenciada por uma chave estrangeira precisa existir."
- Superchave — Unicamp (bd03-relacional-v04) — https://ic.unicamp.br/~santanch/classic/teaching/db/2016-1/slides/bd03-relacional-v04.pdf — "não existem duas tuplas em uma relação com a mesma superchave"
- Chave = superchave mínima — mesma fonte — "Se qualquer atributo for removido deixa de ser superchave"
- Propriedades — mesma fonte — "Relação = conjunto não ordenado de tuplas" / "Não existem tuplas duplicadas" / "Valores de atributos são atômicos e monovalorados"
- NULL — mesma fonte — "Nulo indica valor: desconhecido, não disponível, indefinido (não se aplica à tupla)"
- Integridade de entidade — mesma fonte — "Valor da chave primária não pode ser nulo"
- Domínio e integridades — UFPE (if685, modelorelacional) — https://www.cin.ufpe.br/~if685/modelorelacional.pdf — "O Domínio representa o conjunto de valores atômicos admissíveis de um componente de uma relação."
- Integridade de domínio — mesma fonte — "diz respeito ao controle sintático e semântico de um dado"
- Integridade de entidade — mesma fonte — "diz respeito aos valores de chave primária que devem ser únicos e não nulos"
- NULL no PostgreSQL — glossário PG 16 — https://www.postgresql.org/docs/16/glossary.html — "It represents the absence of a definite value."
- Tupla, atributo, tabela — mesmo glossário — "A collection of attributes in a fixed order." / "An element with a certain name and data type found within a tuple."
- Chave primária — mesmo glossário — "there can be only one primary key per table"
- Chave estrangeira — mesmo glossário — "requires the value(s) in those columns to identify zero or one row in another (or, infrequently, the same) table"
- PK = UNIQUE + NOT NULL — PG 16, 5.4 — https://www.postgresql.org/docs/16/ddl-constraints.html — "This requires that the values be both unique and not null."
- PK composta — mesma página — "Primary keys can span more than one column"
- FK mantém integridade referencial — mesma página — "We say this maintains the referential integrity between two related tables."
- UNIQUE aceita vários nulos — mesma página — "By default, two null values are not considered equal in this comparison."
- CHECK — mesma página — "It allows you to specify that the value in a certain column must satisfy a Boolean (truth-value) expression."
- Ações da FK — mesma página — "RESTRICT prevents deletion of a referenced row." / "CASCADE specifies that when a referenced row is deleted, row(s) referencing it should be automatically deleted as well."
- NO ACTION é o padrão — PG 16, 5.4 (mesma página) — "this is the default behavior if you do not specify anything"
- SET NULL — mesma página — "These cause the referencing column(s) in the referencing row(s) to be set to nulls or their default values"
- UNIQUE e NULLS NOT DISTINCT — mesma página — "This behavior can be changed by adding the clause NULLS NOT DISTINCT"
- FK aponta para PK ou UNIQUE — mesma página — "A foreign key must reference columns that either are a primary key or form a unique constraint"
- FK para a mesma tabela — mesma página — "this is called a self-referential foreign key"
- Chave substituta — Microsoft Learn (Synapse) — https://learn.microsoft.com/azure/synapse-analytics/sql-data-warehouse/sql-data-warehouse-tables-identity — "A surrogate key on a table is a column with a unique identifier for each row. The key isn't generated from the table data."
- Mapeamento entidade fraca — UFU (Aula7BD) — https://www.facom.ufu.br/~elaine/disc/BD/Aula7BD-ER-Relacional.pdf — "Chave primária de R: chave primária de E e chave parcial de F"
- Mapeamento 1:N — mesma fonte UFU — "Incluir como chave estrangeira em S, a chave primária da tabela T que representa o lado 1"
- Mapeamento 1:N, N:M, multivalorado — UFPE (rdnf, ER2Relacional) — https://www.cin.ufpe.br/~rdnf/abd/01_revisao_projeto_bd/04_ModeloRelacional_aula2_ER2Relacional.pdf — "Em relacionamentos 1:N, sempre a melhor tradução é a de Adição de Colunas" / "Tabela Própria (onde a Chave Primária é composta)"
- Multivalorado — mesma fonte UFPE — "Transformar o atributo multivalorado em uma nova tabela fraca, incluindo na sua CP, a CP da tabela origem"
- 1:1 com fusão — mesma fonte UFPE — "Só é possível para relacionamentos 1:1"
- 1:1, FK no lado total — UFPR projeto-aula2 — "Se o relacionamento for total em uma das entidades, é melhor incluir a chave estrangeira no “lado total”."
- 12 regras de Codd — Computerworld — https://www.computerworld.com/article/1381158/codd-s-12-rules.html — "In 1985, Dr. Codd published a list of 12 rules."
- 12 regras numeradas de 0 a 12 — Wikipedia (só apoio) — https://en.wikipedia.org/wiki/Codd%27s_12_rules — "numbered zero to twelve"; regra 1 "The information rule"; regra 2 "The guaranteed access rule"

- Autorrelacionamento — IME-USP (Kelly) — "Um mesmo tipo de entidade pode participar mais de uma vez em um mesmo tipo de relacionamento" / "os nomes dos papéis são fundamentais para definir o sentido de cada participação"
- Agregação (outra definição) — IME-USP (Kelly) — "O relacionamento entre os objetos primitivos e seu objeto agregado é chamado de É-UMA-PARTE-DE."
- Ternário no mapeamento — UFPE (rdnf) — "Para relacionamento com cardinalidade/grau maior que 2, não são definidas regras específicas."
- Especialização no mapeamento — UFPE (rdnf) — "Uso de uma única tabela para toda hierarquia" / "Uso de uma tabela para cada entidade"

### Onde as fontes discordam

- DCL × DDL: Oracle lista GRANT/REVOKE como DDL ("Grant and revoke privileges and roles"); a maioria do material de concurso separa em DCL. O capítulo diz que depende do autor e usa a divisão DDL/DML/DCL/DTL.
- SELECT é DML? Oracle diz que sim ("a limited form of DML statement"); a documentação do PostgreSQL trata consulta num capítulo à parte (Queries), e o capítulo 6 (DML) fala só de insert, update e delete. Há bancas que chamam SELECT de DQL.
- Ordem das colunas: Codd 1970 diz "The ordering of columns is significant" na representação em tabela; Unicamp e o material de concurso dizem que a ordem dos atributos não importa quando cada coluna tem nome. O capítulo explica as duas visões.
- Nome da chave não escolhida: UFPE (if685) chama de "chaves candidatas" as que sobram depois de escolher a primária; IME-USP diz que candidata = qualquer chave (inclusive a primária). O capítulo usa "alternativa" para as que sobram e "candidata" para todas.
- NULL: Unicamp diz "desconhecido, não disponível, indefinido"; o glossário do PostgreSQL fala em "absence of a definite value". Não se contradizem, mas o texto adota "ausência de valor (desconhecido ou não se aplica)".
- 12 regras de Codd: a Computerworld diz que Codd publicou em 1985 a lista de 12 regras e numera de 1 a 12; a Wikipedia diz que são 13 (de 0 a 12) e que a ideia vem de 1970/1974. O capítulo fala de 1985 e da regra 0 "de fundação" só como observação.
- Origem do pé de galinha: a única fonte aberta conferida é um blog de fornecedor (Redgate) citando Everest 1976; não achei o artigo original aberto.
- Grau do autorrelacionamento: o material do IME-USP define grau como número de tipos de entidade, mas não diz se o recursivo é unário ou binário; há autores que dizem unário e outros binário. O capítulo não fixa o número e manda seguir o enunciado.
- Agregação: UFU define como relacionamento que participa de outro relacionamento; o IME-USP (Kelly) usa "agregação" também no sentido de abstração "É-UMA-PARTE-DE". O capítulo usa o sentido da UFU, que é o do MER estendido.
- Mapeamento 1:1: UFPE prefere "fusão de tabelas" quando os dois lados são obrigatórios; UFPR prefere FK no "lado total". O capítulo mostra a regra mais cobrada (FK no lado de participação total) e cita a fusão.

### NÃO CONFERIDO

- NÃO CONFERIDO: o nome "ANSI/SPARC" com data (1975/1978) e o termo "nível externo/conceitual/interno" em documento do próprio ANSI. O texto não cita ano.
- NÃO CONFERIDO: elipse como símbolo de atributo no DER (as fontes textuais conferidas não dizem "elipse" para atributo simples; a IFBA fala de elipse dupla e tracejada). O capítulo usa elipse por coerência com essas.
- NÃO CONFERIDO: o artigo original de Gordon Everest (1976) — só a citação indireta da Redgate.
- NÃO CONFERIDO: a posição do (min,max) no DER (junto da própria entidade ou do lado oposto) varia entre autores; não achei fonte aberta que descreva as duas convenções. O capítulo só avisa para conferir a legenda.
- NÃO CONFERIDO: classificação de usuários em "paramétricos" (retirada do texto por falta de fonte).
- NÃO CONFERIDO: siglas DCL, DTL e DQL em fonte oficial (Oracle fala em "transaction control statements"; DCL/DQL aparecem só como divisão de material de prova). O capítulo diz que a divisão varia.
- NÃO CONFERIDO: modelo em rede ligado ao CODASYL (nenhuma fonte aberta oficial aberta nesta sessão); o capítulo cita só "registros ligados em grafo", conforme a UNESP.

## Fontes do grupo B (capítulos 04, 05 e 06; questões B031 a B060)

Observação: os trechos abaixo foram lidos com WebFetch nesta sessão. Em PDFs de slides, a ferramenta
extrai o texto; símbolos gregos às vezes se perdem na extração (dito onde aconteceu).

### 04-algebra-relacional

- Seleção filtra linhas por condição — https://users.ime.usp.br/~reverbel/BD-00/Slides/s03.pdf (Reverbel, IME-USP) — "Seleciona linhas que satisfazem a condição."
- Projeção elimina repetições na álgebra; SQL só se pedir — https://users.ime.usp.br/~reverbel/BD-00/Slides/s03.pdf — "O operador Π deve eliminar repetições!" / "Sistemas reais só eliminam repetições se o usuário pedir."
- Projeção extrai colunas — https://www.facom.ufu.br/~elaine/disc/BD/Aula8BD-AlgebraRelacional.pdf (Elaine Faria, UFU) — "Permite extrair colunas de uma relação"
- Renomeação ρ — https://www.facom.ufu.br/~elaine/disc/BD/Aula8BD-AlgebraRelacional.pdf — "Usado para renomear explicitamente os campos de uma instância de relação"
- Compatibilidade de união — https://www.facom.ufu.br/~elaine/disc/BD/Aula8BD-AlgebraRelacional.pdf — "Elas têm o mesmo número de campos" / "Os campos correspondentes, considerados na ordem da esquerda para a direita têm o mesmo domínio"
- Compatibilidade de união (USP) — https://users.ime.usp.br/~reverbel/BD-00/Slides/s03.pdf — "Mesmo número de colunas." / "Colunas 'correspondentes' com o mesmo tipo."
- Diferença — https://users.ime.usp.br/~reverbel/BD-00/Slides/s03.pdf — "Tuplas na primeira relação mas não na segunda."
- Interseção — https://coens.dv.utfpr.edu.br/will/wp-content/uploads/2022/03/Apostila_Algebra_Relacional.pdf (Newton C. Will) — "é uma relação que inclui todas as tuplas que estão tanto em R quanto em S."
- Operações primitivas × derivadas — mesma apostila (UTFPR) — tabela 6.1 classifica π e σ como "Primitiva - Unária"; ×, ∪ e − como "Primitiva - Binária"; ∩, junção e ÷ como "Derivada - Binária".
- Produto cartesiano: cada linha com cada linha — https://users.ime.usp.br/~reverbel/BD-00/Slides/s03.pdf — "Cada linha de P1 é emparelhada com cada linha de R1."
- Produto cartesiano: N × M linhas e todas as colunas de T1 seguidas das de T2 — https://www.postgresql.org/docs/16/queries-table-expressions.html — "If the tables have N and M rows respectively, the joined table will have N * M rows."
- Produto cartesiano: número de tuplas — apostila UTFPR — "assim há n1 ∗ n2 tuplas em R."
- Grau e cardinalidade (definições) — https://www.ic.unicamp.br/~geovane/mo410-091/Ch03-RM-Resumo.pdf (Unicamp) — "o número de atributos é o seu grau" / "o número de tuplas que uma dada instância possui denomina-se cardinalidade da relação"
- Grau do produto = soma dos graus: as fontes abertas lidas só mostram por exemplo (CEFET-RJ: esquemas de 2 e 3 atributos geram 5); a doc do PostgreSQL confirma "all columns in T1 followed by all columns in T2". Conferido também rodando o SQL (sql-B/04-questoes.sql: 4 + 3 = 7 colunas).
- Junção theta — https://users.ime.usp.br/~reverbel/BD-00/Slides/s03.pdf — "Algumas vezes chamado de junção teta (theta-join)." (definida como seleção sobre o produto: "R S = σ (R×S)", símbolo de junção perdido na extração)
- Equijunção — https://users.ime.usp.br/~reverbel/BD-00/Slides/s03.pdf — "Caso especial de junção condicional, no qual a condição só contém igualdades de atributos."
- Junção natural — https://users.ime.usp.br/~reverbel/BD-00/Slides/s03.pdf — "Equijunção sobre todos os atributos comuns às duas relações."
- Junção natural sem atributo comum vira produto — https://www.postgresql.org/docs/16/queries-table-expressions.html — "If there are no common column names, NATURAL JOIN behaves like JOIN ... ON TRUE, producing a cross-product join."
- Junções externas — https://www.postgresql.org/docs/16/queries-table-expressions.html — "a joined row is added with null values in columns of T2. Thus, the joined table always has at least one row for each row in T1."
- Junções externas (apostila) — apostila UTFPR — "preenche a tupla com valores nulos para todos os outros atributos da relação à direita" / "A JUNÇÃO EXTERNA TOTAL faz ambas as operações"
- INNER e OUTER opcionais — https://www.postgresql.org/docs/16/queries-table-expressions.html — "The words INNER and OUTER are optional in all forms."
- Divisão: "para todos" — apostila UTFPR — "é usada nas consultas nas quais se emprega a frase “para todos”."
- Divisão: definição e ausência de operador no SGBD — https://www.facom.ufu.br/~elaine/disc/BD/Aula8BD-AlgebraRelacional.pdf — "SGBDs não implementam a divisão como um operador distinto"
- UNION / INTERSECT / EXCEPT e duplicatas — https://www.postgresql.org/docs/16/queries-union.html — "it eliminates duplicate rows from its result, in the same way as DISTINCT, unless UNION ALL is used."
- EXCEPT = diferença; compatibilidade — https://www.postgresql.org/docs/16/queries-union.html — "(This is sometimes called the difference between two queries.)" / "the two queries must be 'union compatible'"
- DISTINCT e ALL — https://www.postgresql.org/docs/16/queries-select-lists.html — "the key word ALL can be used to specify the default behavior of retaining all rows."
- MySQL: INTERSECT e EXCEPT só a partir de 8.0.31; Oracle usa MINUS — https://dev.mysql.com/doc/refman/8.0/en/set-operations.html — "MySQL 8.0 adds support for INTERSECT and EXCEPT (MySQL 8.0.31 and later)."
- Oracle: EXCEPT é sinônimo de MINUS — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/The-UNION-ALL-INTERSECT-MINUS-Operators.html — "The EXCEPT operator is a synonym for MINUS and has the exact same semantics."
- Codd 1970: relação de grau n, linhas distintas, projeção e junção natural — https://web.eecs.umich.edu/~michjc/eecs584/Papers/codd_1970.pdf — "R is said to have degree n" / "All rows are distinct."

### 05-normalizacao

- Anomalias de inserção, atualização e exclusão — https://www.facom.ufu.br/~elaine/disc/BD/Aula12BD-Normalizacao.pdf (UFU) — "Se uma cópia dos dados redundantes é atualizada, é gerada uma inconsistência."
- Anomalia de exclusão — mesma fonte — "Pode não ser possível excluir certas informações sem perder também algumas informações não relacionadas."
- Anomalia de inserção — mesma fonte — "Pode não ser possível armazenar certas informações, a não ser que outras informações não relacionadas sejam armazenadas."
- Dependência funcional — mesma fonte — "um valor de X determina um único valor de Y em qualquer momento."
- Dependência transitiva — mesma fonte — "Z não for nem a chave candidata nem um subconjunto de qualquer chave de R."
- 1FN — mesma fonte — "se todo campo contém apenas valores atômicos e monovalorados."
- 1FN (Unicamp) — https://ic.unicamp.br/~santanch/classic/teaching/db/2019-2/slides/bd07-normalizacao-v04.pdf — "Uma relação não pode conter atributo multivalorado nem composto"
- 2FN — Unicamp (Santanchè, citando Heuser) — "Não contém dependências parciais" / "coluna que depende de parte da chave primária"
- 2FN (UFU) — "cada atributo não primário de R não for parcialmente dependente de nenhuma chave de R."
- 3FN — Unicamp — "Não contém dependências transitivas"
- 3FN formal — UFU — "para cada dependência funcional X → A, X é uma superchave de R ou A é um atributo primário de R."
- FNBC — Unicamp — "Uma relação R está na BCNF se para toda dependência funcional não trivial X → A, então X é superchave de R"
- FNBC/3FN e decomposição sem perdas — https://users.ime.usp.br/~reverbel/BD-00/Slides/s07.pdf (IME-USP) — "Uma decomposição é sem perdas se for sempre possível reconstruir a instância da tabela original."
- Microsoft (formas normais em linguagem prática) — https://learn.microsoft.com/en-us/office/troubleshoot/access/database-normalization-description — "Eliminate repeating groups in individual tables." / "Eliminate fields that don't depend on the key."
- Dependência multivalorada, 4FN e 5FN — https://www.dcc.fc.up.pt/~ricroc/aulas/0506/bd/apontamentos/parteVIII.pdf (Ricardo Rocha, Univ. do Porto) — "para cada dependência multi-valor não-trivial X ↠ Y em F+, X é uma superchave." / "Dependência de junção (JD) é uma restrição entre tuplos."
- Desnormalização — https://ibm.com/docs/en/SSEPEK_13.0.0/admin/src/tpc/db2z_denormalization.html — "Denormalization is the intentional duplication of columns in multiple tables, and it increases data redundancy."
- Desnormalização: custo nas atualizações — mesma fonte — "updates apply to multiple tables rather than to one table."
- Codd 1970: forma normal e domínios não simples — https://web.eecs.umich.edu/~michjc/eecs584/Papers/codd_1970.pdf — "a normal form for data base relations"
- Exemplo de decomposição do pedido conferido rodando SQL (sql-B/05-normalizacao.sql): junção das 4 tabelas devolve exatamente as 4 linhas originais.

#### Onde as fontes discordam (05)
- A página da Microsoft diz "Fourth normal form, also called Boyce-Codd Normal Form (BCNF)". As fontes universitárias (UFU, Unicamp, Porto) tratam FNBC e 4FN como formas diferentes (4FN trata dependência multivalorada). A apostila segue as universidades.
- FNBC: Unicamp e UFU usam "X é superchave"; a forma de prova mais comum ("todo determinante é chave candidata") é a versão simplificada. A apostila diz as duas.

### 06-sql-ddl-e-dcl

- Classificação: Oracle põe GRANT, REVOKE e TRUNCATE em DDL e SELECT em DML — https://docs.oracle.com/en/database/oracle/oracle-database/23/sqlrf/Types-of-SQL-Statements.html — "The database implicitly commits the current transaction before and after every DDL statement."
- Classificação: IMD/UFRN separa DQL (SELECT) e DTL — https://hmateriais.imd.ufrn.br/materialV2/assets/download/banco-de-dados-v1/08-introducao-a-linguagem-sql-e-sistemas-gerenciadores-de-banco-de-dados-BANCO-DE-DADOS-IMD.pdf — "Linguagem de Consulta de Dados" (SELECT) / "Linguagem de Controle de Dados" (GRANT, REVOKE)
- Classificação: slides Unicamp põem SELECT em DML — https://www.ic.unicamp.br/~cmbm/MC536/sql-aulafagner-2018.pdf — "Linguagem de Manipulação de Dados (DML)" com INSERT, UPDATE, DELETE, SELECT; "Linguagem de Transação de Dados(DTL)".
- CHAR × VARCHAR — https://www.postgresql.org/docs/16/datatype-character.html — "values of type character will be space-padded; values of type character varying will simply store the shorter string."
- CHAR sem tamanho = CHAR(1) — mesma página — "If character (or char) lacks a specifier, it is equivalent to character(1)."
- Texto maior que n dá erro — mesma página — "An attempt to store a longer string into a column of these types will result in an error"
- NUMERIC(p,s) — https://www.postgresql.org/docs/16/datatype-numeric.html — "So the number 23.5141 has a precision of 6 and a scale of 4."
- DECIMAL = NUMERIC — mesma página — "The types decimal and numeric are equivalent. Both types are part of the SQL standard."
- INTEGER — mesma página — "integer | 4 bytes | typical choice for integer | -2147483648 to +2147483647"
- NUMERIC para dinheiro — mesma página — "It is especially recommended for storing monetary amounts and other quantities where exactness is required."
- DATE e TIMESTAMP — https://www.postgresql.org/docs/16/datatype-datetime.html — "date (no time of day)" / "both date and time (no time zone)"
- BOOLEAN — https://www.postgresql.org/docs/16/datatype-boolean.html — "a third state, "unknown", which is represented by the SQL null value."
- SQL Server usa BIT — https://learn.microsoft.com/en-us/sql/t-sql/data-types/bit-transact-sql — "An integer data type that can take a value of 1, 0, or NULL."
- Restrições — https://www.postgresql.org/docs/16/ddl-constraints.html — "a check constraint is satisfied if the check expression evaluates to true or the null value." / "A table can have at most one primary key."
- UNIQUE e NULL — mesma página — "By default, two null values are not considered equal in this comparison."
- FK e integridade referencial — mesma página — "We say this maintains the referential integrity between two related tables."
- ON DELETE padrão — mesma página — "NO ACTION means that if any referencing rows still exist when the constraint is checked, an error is raised; this is the default behavior"
- DEFAULT — https://www.postgresql.org/docs/16/sql-createtable.html — "If there is no default for a column, then the default is null."
- Restrição de coluna × de tabela — mesma página — "A table constraint definition is not tied to a particular column, and it can encompass more than one column."
- PK e UNIQUE criam índice — mesma página — "Adding a PRIMARY KEY constraint will automatically create a unique btree index"
- MySQL ignorava CHECK antes de 8.0.16 — https://dev.mysql.com/doc/refman/8.0/en/create-table-check-constraints.html — "Prior to MySQL 8.0.16, CREATE TABLE permits only the following limited version of table CHECK constraint syntax, which is parsed and ignored"
- ALTER TABLE — https://www.postgresql.org/docs/16/sql-altertable.html — "This form adds a new column to the table, using the same syntax as CREATE TABLE." / "This form drops a column from a table."
- ALTER TABLE ADD CONSTRAINT verifica linhas existentes — mesma página — "Normally, this form will cause a scan of the table to verify that all existing rows in the table satisfy the new constraint."
- DROP TABLE — https://www.postgresql.org/docs/16/sql-droptable.html — "To empty a table of rows without destroying the table, use DELETE or TRUNCATE."
- TRUNCATE no PostgreSQL — https://www.postgresql.org/docs/16/sql-truncate.html — "TRUNCATE is transaction-safe with respect to the data in the tables: the truncation will be safely rolled back if the surrounding transaction does not commit." / "TRUNCATE will not fire any ON DELETE triggers"
- TRUNCATE no MySQL — https://dev.mysql.com/doc/refman/8.0/en/truncate-table.html — "it is classified as a DDL statement rather than a DML statement." / "Truncate operations cause an implicit commit, and so cannot be rolled back."
- TRUNCATE no SQL Server — https://learn.microsoft.com/en-us/sql/t-sql/statements/truncate-table-transact-sql — "A TRUNCATE TABLE operation can be rolled back within a transaction." / "Are referenced by a FOREIGN KEY constraint."
- TRUNCATE no Oracle: é DDL e DDL faz commit implícito — página Oracle "Types of SQL Statements" acima.
- CREATE SCHEMA — https://www.postgresql.org/docs/16/sql-createschema.html — "A schema is essentially a namespace"
- CREATE DATABASE fora do padrão — https://www.postgresql.org/docs/16/sql-createdatabase.html — "There is no CREATE DATABASE statement in the SQL standard."
- GRANT WITH GRANT OPTION e PUBLIC — https://www.postgresql.org/docs/16/sql-grant.html — "If WITH GRANT OPTION is specified, the recipient of the privilege can in turn grant it to others." / "Grant options cannot be granted to PUBLIC."
- PUBLIC inclui papéis futuros — mesma página — "the privileges are to be granted to all roles, including those that might be created later."
- Papéis (roles) — mesma página — "GRANT admins TO joe;" e "membership in a role cannot be granted to PUBLIC."
- REVOKE CASCADE, GRANT OPTION FOR, RESTRICT padrão — https://www.postgresql.org/docs/16/sql-revoke.html — "If GRANT OPTION FOR is specified, only the grant option for the privilege is revoked, not the privilege itself." / "PostgreSQL assumes RESTRICT by default."
- Todos os comandos e resultados do capítulo e das questões rodados em sql-B/06-ddl-dcl.sql e sql-B/06-grant-revoke.sql (PostgreSQL 16.15).

#### Acréscimos (sessão de conclusão das questões B031–B060, 15/12/2026)
- TRUNCATE e sequências no PostgreSQL — https://www.postgresql.org/docs/16/sql-truncate.html — "Automatically restart sequences owned by columns of the truncated table(s)." / CONTINUE IDENTITY: "Do not change the values of sequences. This is the default."
- TRUNCATE zera AUTO_INCREMENT no MySQL — https://dev.mysql.com/doc/refman/8.0/en/truncate-table.html — "Any AUTO_INCREMENT value is reset to its start value."
- TRUNCATE zera IDENTITY no SQL Server — https://learn.microsoft.com/en-us/sql/t-sql/statements/truncate-table-transact-sql — "If the table contains an identity column, the counter for that column is reset to the seed value defined for the column."
- COLUMN opcional no ALTER TABLE (PostgreSQL) — https://www.postgresql.org/docs/16/sql-altertable.html — "The key word COLUMN is noise and can be omitted."
- ADD CONSTRAINT e NOT VALID (B060) — mesma página — "But if the NOT VALID option is used, this potentially-lengthy scan is skipped."
- Várias UNIQUE, uma PK (B059) — https://www.postgresql.org/docs/16/ddl-constraints.html — "There can be any number of unique and not-null constraints"
- REVOKE CASCADE e privilégios dependentes (B058) — https://www.postgresql.org/docs/16/sql-revoke.html — "those dependent privileges are also revoked if CASCADE is specified; if it is not, the revoke action will fail."
- Questões 05 e 06: SQL em sql-B/05-questoes.sql e sql-B/06-questoes.sql.

#### Onde as fontes discordam (06)
- Subconjuntos da SQL: Oracle chama GRANT/REVOKE e TRUNCATE de DDL e SELECT de DML; IMD/UFRN separa DQL (SELECT) e DCL (GRANT/REVOKE) e chama a parte de transação de DTL; slides da Unicamp põem SELECT em DML. A apostila diz que a classificação varia.
- TRUNCATE: MySQL e Oracle fazem commit implícito (não volta com ROLLBACK); PostgreSQL e SQL Server desfazem com ROLLBACK dentro de transação.
- UNIQUE com vários NULL: PostgreSQL aceita por padrão (NULLS DISTINCT). NÃO CONFERIDO nesta sessão o comportamento do SQL Server (por isso a apostila não afirma nada sobre ele).

### NÃO CONFERIDO
- Fórmula explícita "grau do produto = soma dos graus" em texto de fonte aberta: só por exemplo (CEFET-RJ) e pela doc do PostgreSQL (colunas de T1 seguidas das de T2); confirmado rodando SQL.
- Junções externas como operação da álgebra (símbolos ⟕ ⟖ ⟗): os PDFs lidos não trazem os símbolos legíveis na extração; definição conferida na apostila UTFPR e na doc do PostgreSQL.
- Ano em que o Oracle passou a aceitar EXCEPT (a página atual só diz que é sinônimo de MINUS).
- 5FN: só a definição formal (Univ. do Porto); nenhum exemplo conferido em fonte.
- O PostgreSQL 16 local ficou fora do ar durante parte da sessão de conclusão (não foi reiniciado por mim) e depois voltou. Todos os arquivos sql-B/*.sql (capítulos e questões B031–B060) foram então rodados nele; saídas em sql-B/*.out, todas batendo com os capítulos e os gabaritos.

## Fontes do grupo C (capítulos 07, 08 e 09; questões B061 a B090)

Obs.: várias respostas do WebFetch vieram marcadas como "stored copy" (cache do próprio WebFetch, de dias anteriores); não usei cópia de terceiros nem arquivo da web.
Todas as consultas com resultado foram rodadas no PostgreSQL 16.15 local (schema g_c, apagado no fim): `sql-C/*.sql`.

### 07-sql-consultas-e-agregacao

- BETWEEN inclui as pontas — https://www.postgresql.org/docs/16/functions-comparison.html — "Notice that BETWEEN treats the endpoint values as included in the range."
- = NULL não funciona — https://www.postgresql.org/docs/16/functions-comparison.html — "Do not write expression = NULL because NULL is not "equal to" NULL."
- Comparação com NULL dá NULL — mesma página — "Ordinary comparison operators yield null (signifying "unknown"), not true or false, when either input is null."
- MySQL também: não testar NULL com = — https://dev.mysql.com/doc/refman/8.0/en/working-with-null.html — "You cannot use arithmetic comparison operators such as =, <, or <> to test for NULL."
- Tabela verdade de AND/OR/NOT com NULL — https://www.postgresql.org/docs/16/functions-logical.html — linhas "TRUE NULL NULL TRUE", "FALSE NULL FALSE NULL" e "NULL NULL" (NOT NULL = NULL).
- Precedência NOT > AND > OR (e BETWEEN/IN/LIKE acima das comparações) — https://www.postgresql.org/docs/16/sql-syntax-lexical.html — Tabela 4.2: "NOT right logical negation", "AND left logical conjunction", "OR left logical disjunction".
- LIKE com % e _ — https://www.postgresql.org/docs/16/functions-matching.html — "An underscore (_) in pattern stands for (matches) any single character; a percent sign (%) matches any sequence of zero or more characters."
- LIKE cobre o texto inteiro — mesma página — "LIKE pattern matching always covers the entire string."
- DISTINCT e ALL padrão — https://www.postgresql.org/docs/16/sql-select.html — "SELECT ALL specifies the opposite: all rows are kept; that is the default."
- NULL no ORDER BY (PostgreSQL) — https://www.postgresql.org/docs/16/sql-select.html — "the default behavior is NULLS LAST when ASC is specified or implied, and NULLS FIRST when DESC is specified"
- NULL no ORDER BY (MySQL) — https://dev.mysql.com/doc/refman/8.0/en/working-with-null.html — "NULL values are presented first if you do ORDER BY ... ASC and last if you do ORDER BY ... DESC."
- NULL no ORDER BY (SQL Server) — https://learn.microsoft.com/en-us/sql/t-sql/queries/select-order-by-clause-transact-sql — "ASC is the default sort order. NULL values are treated as the lowest possible values."
- Sem ORDER BY, ordem não garantida — https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/SELECT.html — "Without an order_by_clause, no guarantee exists that the same query executed more than once will retrieve rows in the same order."
- count(*) e count(coluna) — https://www.postgresql.org/docs/16/functions-aggregate.html — "Computes the number of input rows in which the input value is not null."
- avg ignora NULL — mesma página — "Computes the average (arithmetic mean) of all the non-null input values."
- SUM sem linhas dá NULL — mesma página — "In particular, sum of no rows returns null, not zero as one might expect"
- Agregações ignoram NULL (MySQL) — https://dev.mysql.com/doc/refman/8.0/en/aggregate-functions.html — "Unless otherwise stated, aggregate functions ignore NULL values."
- COUNT(*) conta linhas com NULL (MySQL) — mesma página — "returns a count of the number of rows retrieved, whether or not they contain NULL values."
- COUNT(DISTINCT) — mesma página — "Returns a count of the number of rows with different non-NULL expr values."
- Coluna fora do GROUP BY só em agregação — https://www.postgresql.org/docs/16/queries-table-expressions.html — "columns that are not listed in GROUP BY cannot be referenced except in aggregate expressions."
- HAVING × WHERE — https://www.postgresql.org/docs/16/sql-select.html — "WHERE filters individual rows before the application of GROUP BY, while HAVING filters group rows created by GROUP BY."
- Ordem de processamento (FROM, WHERE, GROUP BY/HAVING, SELECT, ORDER BY, LIMIT) — https://www.postgresql.org/docs/16/sql-select.html — "If the LIMIT (or FETCH FIRST) or OFFSET clause is specified, the SELECT statement only returns a subset of the result rows."
- Ordem lógica e apelido — https://learn.microsoft.com/en-us/sql/t-sql/queries/select-transact-sql — "any column aliases or derived columns defined in that clause can't be referenced by preceding clauses."
- LIMIT (PostgreSQL/MySQL) × FETCH FIRST (padrão) — https://www.postgresql.org/docs/16/sql-select.html — "The clauses LIMIT and OFFSET are PostgreSQL-specific syntax, also used by MySQL. The SQL:2008 standard has introduced the clauses OFFSET ... FETCH"
- LIMIT no MySQL — https://dev.mysql.com/doc/refman/8.0/en/limit-optimization.html — "If you need only a specified number of rows from a result set, use a LIMIT clause in the query"
- TOP no SQL Server — https://learn.microsoft.com/en-us/sql/t-sql/queries/top-transact-sql — "Limits the rows returned in a query result set to a specified number of rows or percentage of rows in SQL Server."
- TOP com ORDER BY — mesma página — "In a SELECT statement, always use an ORDER BY clause with the TOP clause."
- OFFSET/FETCH no SQL Server dentro do ORDER BY — https://learn.microsoft.com/en-us/sql/t-sql/queries/select-order-by-clause-transact-sql — "FETCH: Specifies the number of rows to return after the OFFSET clause has been processed."
- Testes rodados: sql-C/cap07.sql, sql-C/extra.sql (agregação no WHERE: "aggregate functions are not allowed in WHERE"), sql-C/questoes07.sql.

### 08-sql-juncoes-e-subconsultas

- INNER — https://www.postgresql.org/docs/16/queries-table-expressions.html — "For each row R1 of T1, the joined table has a row for each row in T2 that satisfies the join condition with R1."
- LEFT — mesma página — "Thus, the joined table always has at least one row for each row in T1."
- RIGHT — mesma página — "This is the converse of a left join: the result table will always have a row for each row in T2."
- FULL — mesma página — "for each row of T2 that does not satisfy the join condition with any row in T1, a joined row with null values in the columns of T1 is added."
- CROSS JOIN = N*M e = vírgula — mesma página — "If the tables have N and M rows respectively, the joined table will have N * M rows." / "It is also equivalent to FROM T1 , T2"
- USING suprime colunas repetidas — mesma página — "the output of JOIN USING suppresses redundant columns"
- NATURAL — mesma página — "NATURAL is a shorthand form of USING: it forms a USING list consisting of all column names that appear in both input tables."
- NATURAL arriscado — mesma página — "NATURAL is considerably more risky since any schema changes to either relation that cause a new matching column name"
- Tabela derivada entre parênteses e com apelido — mesma página — "According to the SQL standard, a table alias name must be supplied for a subquery."
- Autojunção — https://www.postgresql.org/docs/16/tutorial-join.html — "We can also join a table against itself. This is called a self join."
- Junção antiga no WHERE — mesma página — "This syntax pre-dates the JOIN/ON syntax, which was introduced in SQL-92."
- MySQL sem FULL OUTER JOIN — https://dev.mysql.com/doc/refman/8.0/en/join.html — a gramática joined_table só lista "{[INNER | CROSS] JOIN | STRAIGHT_JOIN}", "{LEFT|RIGHT} [OUTER] JOIN" e "NATURAL [INNER | {LEFT|RIGHT} [OUTER]] JOIN" (não há FULL).
- Subconsulta escalar — https://www.postgresql.org/docs/16/sql-expressions.html — "It is an error to use a query that returns more than one row or more than one column as a scalar subquery."
- Escalar sem linhas = NULL — mesma página — "the subquery returns no rows, there is no error; the scalar result is taken to be null."
- Correlacionada — mesma página — "The subquery can refer to variables from the surrounding query, which will act as constants during any one evaluation of the subquery."
- EXISTS — https://www.postgresql.org/docs/16/functions-subquery.html — "If it returns at least one row, the result of EXISTS is "true"; if the subquery returns no rows, the result of EXISTS is "false"."
- EXISTS para cedo — mesma página — "The subquery will generally only be executed long enough to determine whether at least one row is returned"
- Lista do SELECT no EXISTS não importa — mesma página — "the output list of the subquery is normally unimportant."
- NOT IN com NULL — mesma página — "if there are no equal right-hand values and at least one right-hand row yields null, the result of the NOT IN construct will be null, not true."
- IN = ANY; NOT IN = <> ALL — mesma página — "IN is equivalent to = ANY." / "NOT IN is equivalent to <> ALL."
- ALL — mesma página — "The result of ALL is "true" if all rows yield true (including the case where the subquery returns no rows)."
- UNION/ALL — https://www.postgresql.org/docs/16/sql-select.html — "The result of UNION does not contain any duplicate rows unless the ALL option is specified."
- INTERSECT — mesma página — "A row is in the intersection of two result sets if it appears in both result sets."
- EXCEPT — mesma página — "The EXCEPT operator computes the set of rows that are in the result of the left SELECT statement but not in the result of the right one."
- MINUS no Oracle — https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/The-UNION-ALL-INTERSECT-MINUS-Operators.html — "MINUS operator, which returns only unique rows returned by the first query but not by the second"
- Apoio (universidade): UFPE — https://www.cin.ufpe.br/~rdnf/abd/02_revisao_sql_pl/02_SQL_aula2.pdf — "UNION (∪) - Faz a união, eliminando linhas repetidas." e "mais as linhas da tabela da esquerda (Left Outer Join)"
- Apoio (universidade): UFPR — https://www.inf.ufpr.br/eduardo/ensino/ci218/slides/aula09_ci218.pdf — "LEFT OUTER JOIN junta quando tabelas R e S tem o mesmo valor E quando somente R tem valor"
- Testes rodados: sql-C/cap08.sql (FULL OUTER JOIN real: 7 linhas; NATURAL JOIN: 0 linhas), sql-C/questoes08.sql, sql-C/questoes08b.sql.

### 09-sql-dml-e-visoes

- INSERT: lista em qualquer ordem; sem lista, ordem declarada — https://www.postgresql.org/docs/16/sql-insert.html — "The target column names can be listed in any order. If no list of column names is given at all, the default is all the columns"
- Coluna omitida recebe DEFAULT ou NULL — mesma página — "Each column not present in the explicit or implicit column list will be filled with a default value, either its declared default value or null"
- INSERT ... SELECT — mesma página — "A query (SELECT statement) that supplies the rows to be inserted."
- UPDATE só nas colunas do SET — https://www.postgresql.org/docs/16/sql-update.html — "columns not explicitly modified retain their previous values."
- UPDATE sem WHERE — https://www.postgresql.org/docs/16/dml-update.html — "If it is omitted, it means that all rows in the table are updated."
- DELETE sem WHERE — https://www.postgresql.org/docs/16/sql-delete.html — "If the WHERE clause is absent, the effect is to delete all rows in the table. The result is a valid, but empty table."
- TRUNCATE mais rápido — mesma página — "TRUNCATE provides a faster mechanism to remove all rows from a table."
- RESTRICT × NO ACTION (PostgreSQL) — https://www.postgresql.org/docs/16/ddl-constraints.html — "NO ACTION allows the check to be deferred until later in the transaction, whereas RESTRICT does not."
- NO ACTION é o padrão — mesma página — "this is the default behavior if you do not specify anything."
- CASCADE, SET NULL, SET DEFAULT — mesma página — "CASCADE specifies that when a referenced row is deleted, row(s) referencing it should be automatically deleted as well."
- ON UPDATE CASCADE — mesma página — "CASCADE means that the updated values of the referenced column(s) should be copied into the referencing row(s)."
- CHECK aceita NULL — mesma página — "a check constraint is satisfied if the check expression evaluates to true or the null value."
- MySQL: NO ACTION = RESTRICT no InnoDB — https://dev.mysql.com/doc/refman/8.0/en/create-table-foreign-keys.html — "For InnoDB, this is equivalent to RESTRICT; the delete or update operation for the parent table is immediately rejected"
- MySQL: SET DEFAULT recusado — mesma página — "both InnoDB and NDB reject table definitions containing ON DELETE SET DEFAULT or ON UPDATE SET DEFAULT clauses."
- SET NULL exige coluna anulável — mesma página — "make sure that you have not declared the columns in the child table as NOT NULL."
- Visão não materializada — https://www.postgresql.org/docs/16/sql-createview.html — "The view is not physically materialized. Instead, the query is run every time the view is referenced in a query."
- Visão atualizável (condições) — mesma página — "The view definition must not contain WITH, DISTINCT, GROUP BY, HAVING, LIMIT, or OFFSET clauses at the top level."
- Agregação impede atualização — mesma página — "The view's select list must not contain any aggregates, window functions or set-returning functions."
- WITH CHECK OPTION — mesma página — "INSERT and UPDATE commands on the view will be checked to ensure that new rows satisfy the view-defining condition"
- CASCADED padrão — mesma página — "If the CHECK OPTION is specified, and neither LOCAL nor CASCADED is specified, then CASCADED is assumed."
- Visão: segurança e simplificação — https://learn.microsoft.com/en-us/sql/t-sql/statements/create-view-transact-sql — "As a security mechanism by allowing users to access data through the view, without granting the users permissions to directly access the underlying base tables."
- Visão atualizável no SQL Server — mesma página — "Any modifications, including UPDATE, INSERT, and DELETE statements, must reference columns from only one base table."
- Apoio (universidade): UFPE — https://www.cin.ufpe.br/~rdnf/abd/02_revisao_sql_pl/02_SQL_aula2.pdf — "São tabelas virtuais que não ocupam espaço físico"
- Visão materializada no PostgreSQL — https://www.postgresql.org/docs/16/sql-creatematerializedview.html — "may be refreshed later using REFRESH MATERIALIZED VIEW."
- Visão materializada no Oracle — https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/CREATE-MATERIALIZED-VIEW.html — "A materialized view is a database object that contains the results of a query."
- Oracle: ON DEMAND padrão — mesma página — "If you omit all three of these clauses, then ON DEMAND is the default."
- Oracle: COMPLETE e FAST — mesma página — "Specify FAST to indicate the fast refresh method, which performs the refresh according to the changes that have occurred to the master tables."
- Testes rodados: sql-C/cap09.sql, sql-C/cap09-fluxo.sql, sql-C/questoes09.sql.

### Onde as fontes discordam

- Posição do NULL no ORDER BY: PostgreSQL põe NULL no fim com ASC e no início com DESC; MySQL e SQL Server põem no início com ASC (o SQL Server trata NULL como o menor valor). O capítulo mostra a tabela por SGBD.
- NO ACTION: no PostgreSQL pode ser adiada (diferente de RESTRICT); no MySQL/InnoDB é igual a RESTRICT e checada na hora. SET DEFAULT existe no PostgreSQL e é recusado pelo InnoDB/NDB.
- Slide da UFPE diz "OBS: Os campos do GROUP BY devem aparecer no SELECT!"; a documentação do PostgreSQL diz o contrário na direção da regra: colunas fora do GROUP BY só podem aparecer em agregação, e as do GROUP BY "can be referenced" (podem, não precisam). Segui o PostgreSQL.
- Slide da UFPE diz "A Remoção de uma visão é em cascata"; não conferi isso na documentação e não usei no capítulo.
- Página da Microsoft sobre a ordem lógica do SELECT se contradiz: o texto diz que SELECT é o passo 8, mas a lista (com QUALIFY, só do Fabric) põe SELECT no passo 9. Usei a ordem FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT, que bate com a do PostgreSQL.

### NÃO CONFERIDO

- NÃO CONFERIDO: posição padrão do NULL no ORDER BY e sintaxe FETCH FIRST no Oracle (a página SELECT do Oracle 19c veio cortada nesse trecho). O capítulo não afirma nada sobre o Oracle nesses dois pontos.
- NÃO CONFERIDO: se o Oracle 21c/23ai aceita EXCEPT além de MINUS (a página do 19c só traz MINUS). O capítulo diz apenas "MINUS no Oracle".
- NÃO CONFERIDO em documentação (só observado no teste do PostgreSQL 16): NULL formar um grupo próprio no GROUP BY e dois NULL contarem como iguais no UNION/EXCEPT.
- NÃO CONFERIDO: regra de remoção de visão em cascata (citada só no slide da UFPE).

## Fontes do grupo D (capítulos 10, 11 e 12; questões B091 a B120)

Obs.: várias respostas do WebFetch vieram marcadas como "stored copy" (cache do próprio WebFetch, de dias anteriores); não usei cópia de terceiros nem arquivo da web.
Consultas com resultado rodadas no PostgreSQL 16 local (schema g_d, apagado no fim): `sql-D/*.sql` e `.out`.

### 10-transacoes-e-concorrencia

- Transação é tudo ou nada — https://www.postgresql.org/docs/16/tutorial-transactions.html — "it bundles multiple steps into a single, all-or-nothing operation."
- Autocommit no PostgreSQL (BEGIN/COMMIT implícitos) — mesma página — "If you do not issue a BEGIN command, then each individual statement has an implicit BEGIN and (if successful) COMMIT wrapped around it."
- Autocommit é o padrão no MySQL — https://dev.mysql.com/doc/refman/8.0/en/innodb-autocommit-commit-rollback.html — "By default, connection to the MySQL server begins with autocommit mode enabled, which automatically commits every SQL statement"
- ROLLBACK TO SAVEPOINT desfaz só o que veio depois da marca — https://www.postgresql.org/docs/16/tutorial-transactions.html — "changes earlier than the savepoint are kept."
- A marca continua definida e a transação segue (o exemplo continua com UPDATE e COMMIT) — mesma página — "After rolling back to a savepoint, it continues to be defined, so you can roll back to it several times."
- ROLLBACK sem transação aberta não faz nada (B099) — https://www.postgresql.org/docs/16/sql-rollback.html — "Issuing ROLLBACK outside of a transaction block emits a warning and otherwise has no effect."
- Consistência é responsabilidade do usuário/programador — https://www.andrew.cmu.edu/course/15-415-f10/applications/ln/12TransIntro.pdf — "Transaction consistency: User's responsibility"
- Atomicidade pelo log (desfazer) — mesma página — "DBMS logs all actions so that it can undo the actions of aborted transactions."
- Isolamento pelo controle de concorrência — mesma página — "System automatically inserts lock/unlock requests and schedules actions of different Xacts"
- Atomicidade e durabilidade pelo gerente de log; material que dá consistência também ao controle de concorrência — https://users.ime.usp.br/~reverbel/BD-00/Slides/s08.pdf — "Garantem a Atomicidade e a Durabilidade." / "Garante a Consistência e a Isolação, dada a atomicidade das transações."
- Estados da transação — https://eic.cefet-rj.br/portal/wp-content/uploads/2024/11/7-Transacoes.pdf — "O estado inicial; a transação permanece nesse estado enquanto está executando" (ativa); "Depois que a instrução final foi executada" (parcialmente confirmada); "Depois da descoberta de que a execução normal não pode mais prosseguir" (falha)
- Estado abortada — mesma página — "Depois que a transação foi revertida e o banco de dados foi restaurado ao seu estado anterior ao início da transação"
- Estados também no slide da CMU — https://www.andrew.cmu.edu/course/15-415-f10/applications/ln/12TransIntro.pdf — rótulos do diagrama: "active, partially committed, committed, failed, aborted"
- Atualização perdida — mesma página — "'Lost-update' problem"
- Leitura suja — https://www.postgresql.org/docs/16/transaction-iso.html — "A transaction reads data written by a concurrent uncommitted transaction."
- Leitura não repetível — mesma página — "A transaction re-reads data it has previously read and finds that data has been modified by another transaction (that committed since the initial read)."
- Leitura fantasma — mesma página — "finds that the set of rows satisfying the condition has changed due to another recently-committed transaction."
- Tabela dos níveis (padrão SQL) — mesma página — "Read committed | Not possible | Possible | Possible" e "Repeatable read | Not possible | Not possible | Allowed, but not in PG"
- Padrão do PostgreSQL — mesma página — "Read Committed is the default isolation level in PostgreSQL."
- READ UNCOMMITTED do PostgreSQL age como READ COMMITTED — mesma página — "PostgreSQL's Read Uncommitted mode behaves like Read Committed."
- REPEATABLE READ do PostgreSQL não deixa fantasma — mesma página — "PostgreSQL's Repeatable Read implementation does not allow phantom reads."
- Padrão do MySQL InnoDB — https://dev.mysql.com/doc/refman/8.0/en/innodb-transaction-isolation-levels.html — "The default isolation level for InnoDB is REPEATABLE READ."
- Padrão do SQL Server (READ COMMITTED) — https://learn.microsoft.com/en-us/sql/t-sql/statements/set-transaction-isolation-level-transact-sql — "This option is the SQL Server default."
- SQL Server tem SNAPSHOT — mesma página — sintaxe: "READ UNCOMMITTED | READ COMMITTED | REPEATABLE READ | SNAPSHOT | SERIALIZABLE"
- READ UNCOMMITTED permite leitura suja (SQL Server) — mesma página — "it's possible to read uncommitted modifications, which are called dirty reads."
- REPEATABLE READ ainda permite fantasma (SQL Server) — mesma página — "If the current transaction then retries the statement, it retrieves the new rows, which results in phantom reads."
- Padrão do Oracle e níveis oferecidos — https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-concurrency-and-consistency.html — "Oracle Database offers the read committed (default) and serializable isolation levels." e lista "Read-Only Isolation Level"
- Oracle nunca faz leitura suja — mesma página — "Oracle Database never permits a dirty read"
- Bloqueio S e X — https://users.ime.usp.br/~reverbel/BD-00/Slides/s08.pdf — "S (shared, ou compartilhado) sobre o objeto." / "Antes de escrever num objeto, a transação precisa obter um bloqueio X (exclusivo)"
- Compatibilidade (S com S sim; X com nada) — https://ic.unicamp.br/~santanch/classic/teaching/db/2013-2/slides/bd11-concorrencia-v04.pdf — matriz de compatibilidade; sobre o exclusivo: "somente uma transação pode solicitá-lo"
- Fases do 2PL — mesma página — "Fase de crescimento: Transação pode obter bloqueios, mas não pode liberar" / "Fase de encolhimento: Transação pode liberar bloqueios, mas não pode obter"
- 2PL garante serializabilidade — https://www.andrew.cmu.edu/course/15-415-f10/applications/ln/12TransIntro.pdf — "THEOREM: if all transactions obey 2PL -> all schedules are serializable"
- 2PL não evita deadlock — mesma página — 2PL "may lead to deadlocks"
- 2PL básico e aborto em cascata; 2PL estrito — mesma página — "On 'dirty reads': cascading aborts" / "strict 2PL (a.k.a. 2PLC): keep locks until 'commit'"
- 2PL estrito segura os bloqueios de escrita até o fim — https://ic.unicamp.br/~santanch/classic/teaching/db/2013-2/slides/bd11-concorrencia-v04.pdf — "Não libera wlocks até o commit ou abort"
- Deadlock como ciclo de espera e grafo de espera — mesma página — "Ciclo de transações esperando mutuamente pela liberação de locks." / "Atualiza e verifica grafo de espera"
- Escolha de vítima — mesma página — "Algoritmo de seleção da vítima"; e https://cin.ufpe.br/~if693/concorrencia.pdf — "Quebra de deadlock consiste na escolha de uma das transações para forçá-la a um rollback"
- PostgreSQL detecta e aborta uma transação (B096) — https://www.postgresql.org/docs/16/explicit-locking.html — "PostgreSQL automatically detects deadlock situations and resolves them by aborting one of the transactions involved, allowing the other(s) to complete."
- Não dá para prever qual é abortada — mesma página — "Exactly which transaction will be aborted is difficult to predict and should not be relied upon."
- Prevenção: mesma ordem de bloqueio — mesma página — "acquire locks on multiple objects in a consistent order."
- Oracle desfaz um comando, e a transação decide — https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-concurrency-and-consistency.html — "resolves them by rolling back one statement involved in the deadlock" / "Usually, the signaled transaction should be rolled back explicitly, but it can retry the rolled-back statement after waiting."
- MVCC: cada comando vê uma foto; leitura não bloqueia escrita — https://www.postgresql.org/docs/16/mvcc-intro.html — "each SQL statement sees a snapshot of data (a database version)" / "reading never blocks writing and writing never blocks reading."
- Oracle também usa versões — https://docs.oracle.com/en/database/oracle/oracle-database/19/cncpt/data-concurrency-and-consistency.html — "Readers and writers of data do not block one another."
- InnoDB também é multiversão — https://dev.mysql.com/doc/refman/8.0/en/innodb-multi-versioning.html — "InnoDB is a multi-version storage engine."
- Regra do WAL — https://www.postgresql.org/docs/16/wal-intro.html — "changes to data files (where tables and indexes reside) must be written only after those changes have been logged"
- REDO pelo log — mesma página — "any changes that have not been applied to the data pages can be redone from the WAL records. (This is roll-forward recovery, also known as REDO.)"
- Checkpoint e início da recuperação — https://www.postgresql.org/docs/16/wal-configuration.html — "guaranteed that the heap and index data files have been updated with all information written before that checkpoint." / "looks at the latest checkpoint record to determine the point in the WAL (known as the redo record)"
- UNDO das não confirmadas — https://www.andrew.cmu.edu/course/15-415-f10/applications/ln/12TransIntro.pdf — "undo the actions of aborted transactions" (e "all committed updates and only those updates are reflected in the database")
- Comando com erro aborta a transação e o COMMIT vira ROLLBACK — conferido no PostgreSQL 16 local (`sql-D/10-erro-atomicidade.out`: violação de CHECK, depois o COMMIT respondeu "ROLLBACK" e o saldo voltou). Sem trecho de documentação (ver NÃO CONFERIDO).
- Exemplos rodados: savepoint = 850 (B092), autocommit (B099), duas sessões READ COMMITTED × REPEATABLE READ (B093), deadlock com T1 vítima e T2 COMMIT (B096) — `sql-D/10-*.out`.

### 11-indices-procedimentos-e-gatilhos

- Sem índice, varredura linha por linha — https://www.postgresql.org/docs/16/indexes-intro.html — "the system would have to scan the entire test1 table, row by row, to find all matching entries."
- Custo do índice na escrita — mesma página — "After an index is created, the system has to keep it synchronized with the table. This adds overhead to data manipulation operations."
- Muitos índices pioram INSERT/UPDATE/DELETE (B109) — https://learn.microsoft.com/en-us/sql/relational-databases/sql-server-index-design-guide — "A large number of indexes on a table affect the performance of INSERT, UPDATE, DELETE, and MERGE statements"
- Baixa seletividade (B109 III falsa) — mesma página — "Creating an index on a column with many rows but few distinct values might not improve query performance"
- CREATE INDEX cria B-tree por padrão — https://www.postgresql.org/docs/16/indexes-types.html — "By default, the CREATE INDEX command creates B-tree indexes, which fit the most common situations."
- B-tree serve para igualdade e faixa — mesma página — "B-trees can handle equality and range queries on data that can be sorted into some ordering."
- LIKE ancorado no início usa B-tree; '%bar' não — mesma página — "anchored to the beginning of the string — for example, col LIKE 'foo%' or col ~ '^foo', but not col LIKE '%bar'."
- Fora da localidade C precisa de classe especial — mesma página — "if your database does not use the C locale you will need to create the index with a special operator class"
- text_pattern_ops para LIKE — https://www.postgresql.org/docs/16/indexes-opclass.html — "suitable for use by queries involving pattern matching expressions (LIKE or POSIX regular expressions) when the database does not use the standard “C” locale."
- text_pattern_ops não serve para <, <=, >, >= (motivou a correção da B103) — mesma página — "Such queries cannot use the xxx _pattern_ops operator classes. (Ordinary equality comparisons can use these operator classes, however.)"
- Hash só igualdade (B101) — https://www.postgresql.org/docs/16/indexes-types.html — "Hash indexes store a 32-bit hash code derived from the value of the indexed column. Hence, such indexes can only handle simple equality comparisons."
- Árvore B+ balanceada — https://www.facom.ufu.br/~rpimentel/files/facom32402-2025-2/facom32402.09.arvores.b.pdf — "Todos os caminhos da raiz até a folha têm a mesma altura"
- Folhas ligadas em ordem — mesma página — "Pn aponta para o próximo nó folha, seguindo a ordem das chaves de busca."
- B+: dados só nas folhas, diferente da árvore B — https://braganholo.github.io/material/ed/12-ArvoreBMais.pdf — "Armazena dados somente nas folhas – os nós internos servem apenas de ponteiros." / "(diferente do que acontece nas árvores B)"
- B-tree do PostgreSQL com níveis ligados e folhas apontando para linhas — https://www.postgresql.org/docs/16/btree-implementation.html — "each level of the tree can be used as a doubly-linked list of pages." / "Each leaf page contains tuples that point to table rows."
- Agrupado: linhas na ordem da chave, um por tabela (B104) — https://learn.microsoft.com/en-us/sql/relational-databases/indexes/clustered-and-nonclustered-indexes-described — "You can have only one clustered index per table, because the data rows themselves can be stored in only one order."
- Não agrupado: estrutura separada com ponteiro — mesma página — "Nonclustered indexes have a structure separate from the data rows."
- SQL Server: PRIMARY KEY cria agrupado se não houver um — mesma página — "If you configure a PRIMARY KEY, the Database Engine automatically creates a clustered index, unless a clustered index already exists."
- InnoDB: agrupado é em geral a PK — https://dev.mysql.com/doc/refman/8.0/en/innodb-index-types.html — "Typically, the clustered index is synonymous with the primary key."
- InnoDB: secundário guarda a PK — mesma página — "each record in a secondary index contains the primary key columns for the row"
- PostgreSQL: PK e UNIQUE criam índice único — https://www.postgresql.org/docs/16/indexes-unique.html — "PostgreSQL automatically creates a unique index when a unique constraint or primary key is defined for a table."
- CLUSTER é operação única — https://www.postgresql.org/docs/16/sql-cluster.html — "Clustering is a one-time operation: when the table is subsequently updated, the changes are not clustered."
- Índice primário (livros) = de agrupamento; secundário = outra ordem — https://eic.cefet-rj.br/portal/wp-content/uploads/2024/11/3-Indexacao.pdf — "Chave de busca especifica a ordem sequencial do arquivo" / "Também chamado índice de agrupamento"
- Prefixo mais à esquerda no MySQL (B102) — https://dev.mysql.com/doc/refman/8.0/en/multiple-column-indexes.html — "MySQL cannot use the index to perform lookups if the columns do not form a leftmost prefix of the index."
- Prefixo à esquerda no PostgreSQL — https://www.postgresql.org/docs/16/indexes-multicolumn.html — "the index is most efficient when there are constraints on the leading (leftmost) columns."
- Índice de expressão para função na coluna — https://www.postgresql.org/docs/16/indexes-expressional.html — "This query can use an index if one has been defined on the result of the lower(col1) function"
- EXPLAIN mostra o plano — https://www.postgresql.org/docs/16/sql-explain.html — "This command displays the execution plan that the PostgreSQL planner generates for the supplied statement."
- EXPLAIN ANALYZE executa de verdade (B110) — mesma página — "The ANALYZE option causes the statement to be actually executed, not only planned." e "other side effects of the statement will happen as usual."
- Procedimento × função: chamada (B108) — https://www.postgresql.org/docs/16/xproc.html — "While a function is called as part of a query or DML command, a procedure is called in isolation using the CALL command."
- Procedimento sem valor de retorno, com parâmetros de saída — mesma página — "Procedures do not return a function value; hence CREATE PROCEDURE lacks a RETURNS clause. However, procedures can instead return data to their callers via output parameters."
- COMMIT dentro de procedimento, não de função — mesma página — "so long as the invoking CALL command is not part of an explicit transaction block. A function cannot do that."
- "Rotinas" — mesma página — "Collectively, functions and procedures are also known as routines."
- Função pode devolver tabela — https://www.postgresql.org/docs/16/sql-createfunction.html — "RETURNS TABLE also implies RETURNS SETOF."
- Eventos de gatilho, incluindo TRUNCATE — https://www.postgresql.org/docs/16/sql-createtrigger.html — "One of INSERT, UPDATE, DELETE, or TRUNCATE; this specifies the event that will fire the trigger."
- BEFORE / AFTER — mesma página — "The trigger can be specified to fire before the operation is attempted on a row ... or after the operation has completed"
- FOR EACH ROW × FOR EACH STATEMENT, mesmo com zero linhas (B105) — mesma página — "an operation that modifies zero rows will still result in the execution of any applicable FOR EACH STATEMENT triggers"
- FOR EACH STATEMENT é o padrão — mesma página — "If neither is specified, FOR EACH STATEMENT is the default."
- NEW e OLD (B106) — https://www.postgresql.org/docs/16/plpgsql-trigger.html — "NEW record: new database row for INSERT/UPDATE operations in row-level triggers. This variable is null ... for DELETE operations."
- OLD — mesma página — "OLD record: old database row for UPDATE/DELETE operations in row-level triggers. This variable is null ... for INSERT operations."
- TG_OP — mesma página — "TG_OP text: operation for which the trigger was fired: INSERT, UPDATE, DELETE, or TRUNCATE."
- BEFORE por linha devolvendo NULL pula a linha (B107) — mesma página — "Row-level triggers fired BEFORE can return null to signal the trigger manager to skip the rest of the operation for this row"
- Cursor lê aos poucos; OPEN, FETCH, CLOSE — https://www.postgresql.org/docs/16/plpgsql-cursors.html — "set up a cursor that encapsulates the query, and then read the query result a few rows at a time."
- Exemplos rodados: EXPLAIN (Index Scan / Seq Scan / índice de expressão), B103 (dois índices), auditoria, B105 = 6, B107 = 2 linhas e 240 — `sql-D/11-*.out`.

### 12-nosql-e-data-warehouse

- Quatro tipos de NoSQL — https://www.mongodb.com/resources/basics/databases/nosql-explained — "four major types of NoSQL databases have emerged: document databases, key-value databases, wide-column stores, and graph databases."
- Esquema flexível — https://www.mongodb.com/docs/manual/data-modeling/ — "Documents within a single collection are not required to have the same set of fields or data types."
- Escala vertical × horizontal (B119 III) — https://www.mongodb.com/docs/manual/sharding/ — "Vertical Scaling increases the capacity of a single server" / "Horizontal Scaling involves dividing the system dataset and load over multiple servers"
- Sharding (B119 I) — mesma página — "Sharding is a method for distributing data across multiple machines."
- Chave de shard — mesma página — "MongoDB uses the shard key to distribute the collection's documents across shards."
- Replica set (B119 II) — https://www.mongodb.com/docs/manual/replication/ — "a group of mongod processes that maintain the same data set. Replica sets provide redundancy and high availability"
- Primário recebe escritas — mesma página — "The primary node receives all write operations."
- Redis chave-valor e exemplo SET/GET — https://redis.io/docs/latest/develop/data-types/strings/ — "SET bike:1 Deimos" / "GET bike:1" e "Since Redis keys are strings, ... we are mapping a string to another string."
- DynamoDB chave-valor e documento — https://docs.aws.amazon.com/amazondynamodb/latest/developerguide/Introduction.html — "DynamoDB supports both key-value and document data models."
- MongoDB guarda documentos BSON com pares campo-valor — https://www.mongodb.com/docs/manual/core/document/ — "MongoDB stores data records as BSON documents." / "BSON is a binary representation of JSON documents"
- Cassandra: colunas largas particionadas — https://cassandra.apache.org/doc/latest/cassandra/architecture/overview.html — "It implements a partitioned wide-column storage model with eventually consistent semantics."
- Cassandra: mesma partição, mesmas réplicas — https://cassandra.apache.org/doc/latest/cassandra/developing/cql/ddl.html — "all the rows belonging to the same partition are guaranteed to be stored on the same set of replica nodes."
- Cassandra: colunas de agrupamento ordenam dentro da partição — mesma página — "The clustering columns of a table define the clustering order for the partition of that table."
- HBase usa famílias de colunas — https://hbase.apache.org/book.html — "Columns in HBase are comprised of a column family prefix"
- Neo4j: nós, relações, propriedades — https://neo4j.com/docs/getting-started/graph-database/ — "A Neo4j graph database stores data as nodes, relationships, and properties instead of in tables or documents."
- Enunciado do CAP — https://www.infoq.com/articles/cap-twelve-years-later-how-the-rules-have-changed/ — "any networked shared-data system can have at most two of three desirable properties"
- C do CAP = cópia única e atualizada (B112) — mesma página — "consistency (C) equivalent to having a single up-to-date copy of the data"
- "2 de 3" engana; partições raras; escolha na partição — mesma página — "The "2 of 3" formulation was always misleading" / "designers still need to choose between consistency and availability when partitions are present"
- Data do CAP — mesma página — "The theorem first appeared in fall 1998." e "the keynote address at the 2000 Symposium on Principles of Distributed Computing" (ver Correções)
- BASE (B113) — mesma página — "Basically Available, Soft state, Eventually consistent."
- ACID e BASE como extremos — mesma página — "ACID and BASE represent two design philosophies at opposite ends of the consistency-availability spectrum."
- OLTP × OLAP — https://docs.oracle.com/en/database/oracle/oracle-database/19/dwhsg/introduction-data-warehouse-concepts.html — "A typical data warehouse query scans thousands or millions of rows." / "A typical OLTP operation accesses only a handful of records."
- OLAP leitura pesada e histórico — https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/online-analytical-processing — "OLAP databases are optimized for heavy-read and low-write tasks." / "OLAP databases often preserve historical data"
- Inmon: as quatro características — https://docs.oracle.com/en/database/oracle/oracle-database/19/dwhsg/introduction-data-warehouse-concepts.html — "refer to the characteristics of a data warehouse as set forth by William Inmon"
- Integrado — mesma página — "Data warehouses must put data from disparate sources into a consistent format."
- Não volátil (B114) — mesma página — "Nonvolatile means that, once entered into the data warehouse, data should not change."
- Variante no tempo — mesma página — "A data warehouse's focus on change over time is what is meant by the term time variant."
- Data mart — mesma página — "A data mart serves the same role as a data warehouse, but it is intentionally limited in scope."
- ETL × ELT (B118) — https://learn.microsoft.com/en-us/azure/architecture/data-guide/relational-data/etl — "Extract, load, transform (ELT) differs from ETL solely in where the transformation takes place." / "In the ELT pipeline, the transformation occurs in the target data store."
- ETL transforma num motor à parte antes de carregar — mesma página — "During the transformation phase, data is modified according to business rules using a specialized engine."
- Data lake — https://learn.microsoft.com/en-us/azure/architecture/data-guide/scenarios/data-lake — "A data lake is a storage repository that holds large volumes of data in its native, raw format." / "This approach is known as schema-on-read."
- Fato com medidas e FKs (B120) — http://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/fact-table-structure — "A fact table contains the numeric measures produced by an operational measurement event" / "a fact table always contains foreign keys for each of its associated dimensions."
- Dimensão: PK única, larga, desnormalizada, textual — http://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/dimension-table-structure — "Every dimension table has a single primary key column." / "usually wide, ﬂat denormalized tables with many low-cardinality text attributes."
- Grão uniforme (B120) — http://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/grain/ — "The grain establishes exactly what a single fact table row represents." / "different grains must not be mixed in the same fact table"
- Estrela — http://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/star-schema-olap-cube/ — "Star schemas characteristically consist of fact tables linked to associated dimension tables"
- Floco de neve (B115) — http://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/snowflake-dimension — "When a hierarchical relationship in a dimension table is normalized, low-cardinality attributes appear as secondary tables"
- Roll-up — https://cci.drexel.edu/faculty/song/courses/info 607/tutorial_OLAP/operations.htm — "Takes the current aggregation level of fact values and does a further aggregation on one or more of the dimensions."
- Drill-down — mesma página — "viewing data in a more specialized level"; e https://cin.ufpe.br/~ejvm/OLAP/200725803.pdf — "ocorre quando o usuário aumenta o nível de detalhe da informação, diminuindo a granularidade"
- Slice (B117) — https://cci.drexel.edu/faculty/song/courses/info 607/tutorial_OLAP/operations.htm — "Performs a selection on one dimension of the given cube, resulting in a sub-cube."
- Dice — mesma página — "Define a sub-cube by performing a selection of one or more dimensions." (o capítulo diz "várias dimensões"; outras fontes usam "duas ou mais"; sem conflito com o exemplo)
- Pivot — mesma página — "Rotates the data axis to view the data from different perspectives."
- Exemplo rodado: roll-up Pelotas 200/240, Rio Grande 130/150 (B116) — `sql-D/12-estrela.out`.

### Correções

- **B103 (q-D.json)** — o enunciado dizia que a coluna nome tinha um só índice B-tree criado com `text_pattern_ops` e perguntava qual consulta NÃO usa o índice. Mas a documentação do PostgreSQL diz que `text_pattern_ops` não atende `<`, `<=`, `>`, `>=` (https://www.postgresql.org/docs/16/indexes-opclass.html — "Such queries cannot use the xxx _pattern_ops operator classes."). Conferi no PostgreSQL 16 (`sql-D/11-questao-B103.sql/.out`): com só esse índice, `>=` e `BETWEEN` também deram Seq Scan, ou seja, três alternativas estavam certas. Corrigido: o enunciado agora diz que há dois índices B-tree (classe padrão e `text_pattern_ops`) e pergunta qual consulta não usa nenhum deles; com os dois, igualdade, `LIKE 'Ana%'`, `>=` e `BETWEEN` usam índice e só `LIKE '%Souza'` faz Seq Scan. Comentário ajustado. Gabarito e alternativas mantidos.
- **Capítulo 12, CAP** — "Apresentado por Eric Brewer em 2000" era impreciso: o próprio Brewer diz que o teorema surgiu em 1998, saiu em 1999 e ficou conhecido na palestra do PODC 2000. Texto trocado para "Formulado por Eric Brewer (a ideia surgiu em 1998 e ficou famosa na palestra dele no simpósio PODC de 2000)". Ajuste de precisão; nenhuma questão dependia da data.

### Onde as fontes discordam

- Quem garante a consistência: CMU diz "User's responsibility"; os slides do IME-USP (Reverbel) creditam consistência e isolamento ao gerente de bloqueios. O capítulo já avisa isso e a B091 pergunta só pelo isolamento, que as duas fontes dão ao controle de concorrência.
- Dice: "uma ou mais dimensões" (Drexel) × "várias dimensões" (capítulo). Nenhuma questão depende disso.

### NÃO CONFERIDO

- "No PostgreSQL, quando um comando falha dentro da transação, o COMMIT vira ROLLBACK": confirmado só no teste local (`sql-D/10-erro-atomicidade.out`, o COMMIT respondeu ROLLBACK); a página sql-commit.html não traz frase sobre isso e não achei o trecho na documentação nesta sessão.
- "Na árvore B original, valores aparecem também nos nós internos": as fontes abertas acima só dizem que a B+ é "diferente do que acontece nas árvores B"; não achei frase literal sobre a árvore B guardar dados nos nós internos.

## Fontes do grupo E (capítulos 13 e 14; questões B121 a B140)

Observação: o Oracle não roda neste ambiente. Todo fato de PL/SQL e de Oracle abaixo foi conferido na
documentação oficial da Oracle (11g Release 2 quando a página abriu; senão 18c/19c/26ai, versões
"superiores" aceitas pelo edital). Os equivalentes em PL/pgSQL foram rodados no PostgreSQL 16
(arquivos em sql-E/, saídas .out ao lado). Algumas páginas vieram como "stored copy" da ferramenta.

### 13-plsql-cursores-e-excecoes

- Estrutura do bloco; só a parte executável é obrigatória — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/main-features-pl-sql.html — "These keywords divide the block into a declarative part, an executable part, and an exception-handling part. Only the executable part is required."
- Bloco anônimo não fica guardado — mesma página — "The block is not stored in the database, and for that reason, it is called an anonymous block"
- Blocos aninhados — mesma página — "Blocks can be nested: Because a block is an executable statement, it can appear in another block"
- Subprograma = bloco com nome — mesma página — "A PL/SQL subprogram is a named PL/SQL block that can be invoked repeatedly."
- %TYPE — mesma página — "The %TYPE attribute lets you declare a data item of the same data type as a previously declared variable or column"
- %TYPE acompanha mudanças — mesma página — "If the declaration of the referenced item changes, then the declaration of the referencing item changes accordingly."
- %ROWTYPE — mesma página — "For every column of the full or partial row, the record has a field with the same name and data type."
- Pacote agrupa itens — mesma página — "A package is a schema object that groups logically related PL/SQL types, variables, constants, subprograms, cursors, and exceptions."
- Procedimento × função — mesma página — "PL/SQL has two types of subprograms, procedures and functions. A function returns a result."
- DBMS_OUTPUT e SET SERVEROUTPUT ON — mesma página — "you must first issue the SQL*Plus command SET SERVEROUTPUT ON."
- CONSTANT exige valor inicial — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/declarations.html — "In a constant declaration, the initial value is required."
- Variável começa NULL — mesma página — "the default initial value for a scalar variable is NULL."
- := ou DEFAULT — mesma página — "use either the assignment operator (:=) or the keyword DEFAULT, followed by an expression."
- SELECT INTO sem linha — https://docs.oracle.com/en/database/oracle/oracle-database/18/lnpls/SELECT-INTO-statement.html — "If the SELECT INTO statement returns no rows, PL/SQL raises the predefined exception NO_DATA_FOUND."
- SELECT INTO com mais de uma linha (TOO_MANY_ROWS / ORA-01422) — https://docs.oracle.com/en/error-help/db/ora-01422 — "In PL/SQL, a SELECT INTO statement returned more than one row."
- COUNT(*) INTO nunca dá NO_DATA_FOUND — https://docs.oracle.com/cd/B28359_01/appdev.111/b28370/sql_cursor.htm (11g) — "A SELECT INTO statement that invokes a SQL aggregate function never raises NO_DATA_FOUND"
- Atributos do cursor implícito: %ISOPEN sempre FALSE — mesma página 11g — "Always returns FALSE, because the database closes the SQL cursor automatically after executing its associated SQL statement."
- %ROWCOUNT implícito — mesma página — "Returns the number of rows affected by an INSERT, UPDATE, or DELETE statement, or returned by a SELECT INTO statement."
- %FOUND implícito — mesma página — "Returns TRUE if an INSERT, UPDATE, or DELETE statement affected one or more rows"
- Atributos implícitos NULL antes do primeiro comando — mesma página — "Before the database opens the SQL cursor automatically, the implicit cursor attributes return NULL."
- IF / ELSIF — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/conditional-selection-statements.html — formas listadas: "IF THEN", "IF THEN ELSE", "IF THEN ELSIF"
- CASE sem ELSE → CASE_NOT_FOUND — mesma página — "runs else_statements if they exist and raises the predefined exception CASE_NOT_FOUND otherwise."
- Tipos de laço e EXIT/CONTINUE — https://docs.oracle.com/en/database/oracle/oracle-database/23/lnpls/loop-statements.html — "The statements that exit the current iteration of a loop are: CONTINUE, CONTINUE WHEN"
- WHILE testa antes de cada volta — mesma página — "control returns to the top of the loop, where condition is evaluated again."
- Índice do FOR: local e não alterável — https://docs.oracle.com/en/database/oracle/oracle-database/18/lnpls/FOR-LOOP-statement.html — "Statements inside the loop can reference index, but cannot change its value."
- FOR com limite inferior maior — mesma página — "If lower_bound is greater than upper_bound, the statements do not run"
- REVERSE no PL/SQL começa no limite superior — mesma página — "Otherwise, upper_bound is assigned to index, the statements run"
- REVERSE inverte a ordem dos limites no PL/pgSQL — https://www.postgresql.org/docs/16/plpgsql-porting.html — "PL/SQL counts down from the second number to the first, while PL/pgSQL counts down from the first number to the second"
- PostgreSQL não tem pacotes — mesma página — "Instead of packages, use schemas to organize your functions into groups."
- Função exige RETURN no cabeçalho; procedimento não — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/subprogram-parts.html — "A function heading must include a RETURN clause ... (A procedure heading cannot have a RETURN clause.)"
- Todo caminho da função chega a RETURN — mesma página — "every execution path must lead to a RETURN statement."
- Modos IN, OUT, IN OUT — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/subprogram-parameters.html — IN: "Passes a value to the subprogram."; IN OUT: "Passes an initial value to the subprogram and returns an updated value"
- Especificação pública; corpo quando há cursores/subprogramas — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/what-is-package.html — "A package always has a specification, which declares the public items that can be referenced from outside the package."
- Corpo e itens privados — mesma página — "The body can also declare and define private items that cannot be referenced from outside the package"
- Mudar o corpo sem mudar a spec — mesma página — "You can change the body without changing the specification or the references to the public items"
- Pacote sem corpo — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/package-specification.html — "do not declare cursors or subprograms, the packages trans_data and aa_pkg do not need bodies."
- Cursor (definição; implícito × explícito) — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/cursors-overview.html — "A cursor that is constructed and managed by PL/SQL is an implicit cursor. A cursor that you construct and manage is an explicit cursor."
- OPEN, FETCH, CLOSE — mesma página — "Open the explicit cursor (with the OPEN statement), fetch rows from the result set (with the FETCH statement), and close"
- %ROWCOUNT e %FOUND logo após OPEN — mesma página — %ROWCOUNT: "Zero after the explicit cursor is opened but before the first fetch"; %FOUND: "NULL after the explicit cursor is opened but before the first fetch"
- INVALID_CURSOR — mesma página — "If an explicit cursor is not open, referencing any attribute except %ISOPEN raises the predefined exception INVALID_CURSOR."
- CURSOR_ALREADY_OPEN — mesma página — "Otherwise, PL/SQL raises the predefined exception CURSOR_ALREADY_OPEN."
- Cursor FOR loop abre, busca e fecha — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/cursor-FOR-LOOP-statement.html — "When there are no more rows to fetch, the cursor FOR LOOP statement closes the cursor."
- Registro do cursor FOR é local — mesma página — "record is local to the cursor FOR LOOP statement."
- Códigos das exceções predefinidas — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/predefined-exceptions.html — tabela: NO_DATA_FOUND "+100", TOO_MANY_ROWS "-1422", ZERO_DIVIDE "-1476", DUP_VAL_ON_INDEX "-1"
- ORA-01403 e descrições — https://docs.oracle.com/database/timesten-18.1/TTPLS/exceptions.htm (doc Oracle TimesTen) — "NO_DATA_FOUND | ORA-01403 | +100 | Single row SELECT returned no rows"; DUP_VAL_ON_INDEX: "insert duplicate values in a column that is constrained by a unique index"
- Erro no BEGIN pula para EXCEPTION — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/overview-exception-handling.html — "the executable part stops and control transfers to the exception-handling part."
- Propagação — mesma página — "the exception reproduces itself in successive enclosing blocks until a block has a handler for it"
- Sem tratador: erro ao chamador — mesma página — "PL/SQL returns an unhandled exception error to the invoker or host environment"
- Exceção do usuário só com RAISE — mesma página — "You must raise user-defined exceptions explicitly."
- WHEN x OR y — mesma página (sintaxe geral) — "WHEN ex_name_2 OR ex_name_3 THEN statements_2"
- WHEN OTHERS único e último — https://docs.oracle.com/en/database/oracle/oracle-database/26/lnpls/exception-handler.html — "It can appear only once, as the last exception handler in the exception handling part of the block."
- RAISE_APPLICATION_ERROR: faixa e tamanho — https://docs.oracle.com/en/database/oracle/oracle-database/19/lnpls/raising-exceptions-explicitly.html — "The error_code is an integer in the range -20000..-20999 and the message is a character string of at most 2048 bytes."
- RAISE sem nome relança — mesma página — "Inside an exception handler, if you omit the exception name, the RAISE statement reraises the current exception."
- PRAGMA EXCEPTION_INIT — mesma página (Example 11-13) — "PRAGMA EXCEPTION_INIT (past_due, -20000);  -- assign error code to exception"
- SQLCODE: valores — https://docs.oracle.com/en/database/oracle/oracle-database/18/lnpls/SQLCODE-function.html — "(Outside an exception handler, SQLCODE returns 0.)" / "This number is negative except for the error "no data found", whose numeric code is +100." / "For a user-defined exception, the numeric code is either +1 (default) or the error code associated with the exception by the EXCEPTION_INIT pragma."
- SQLCODE fora de SQL — mesma página — "A SQL statement cannot invoke SQLCODE."
- SQLERRM — https://docs.oracle.com/database/122/LNPLS/SQLERRM-function.htm (12.2) — "The SQLERRM function returns the error message associated with an error code." / "A SQL statement cannot invoke SQLERRM."
- PL/pgSQL: RAISE EXCEPTION e P0001 — https://www.postgresql.org/docs/16/plpgsql-errors-and-messages.html — "the default is to use raise_exception (P0001)"
- PL/pgSQL: EXCEPTION desfaz o bloco — https://www.postgresql.org/docs/16/plpgsql-control-structures.html — "all changes to persistent database state within the block are rolled back."
- PL/pgSQL: OTHERS — mesma página — "OTHERS matches every error type except QUERY_CANCELED and ASSERT_FAILURE."
- PL/pgSQL: SQLSTATE e SQLERRM — mesma página — "the special variable SQLSTATE contains the error code"
- PL/pgSQL: SELECT INTO sem STRICT — https://www.postgresql.org/docs/16/plpgsql-statements.html — "target will be set to the first row returned by the command, or to nulls if the command returned no rows."
- PL/pgSQL: STRICT — mesma página — "either NO_DATA_FOUND (no rows) or TOO_MANY_ROWS (more than one row)."
- PL/pgSQL: FOUND — mesma página — "UPDATE, INSERT, DELETE, and MERGE statements set FOUND true if at least one row is affected"
- PL/pgSQL: GET DIAGNOSTICS ROW_COUNT — mesma página — "GET DIAGNOSTICS integer_var = ROW_COUNT;"
- PL/pgSQL: cursores e FOR sobre cursor — https://www.postgresql.org/docs/16/plpgsql-cursors.html — "The FOR statement automatically opens the cursor, and it closes the cursor again when the loop exits."
- MySQL: DECLARE HANDLER, CONTINUE × EXIT, NOT FOUND, SQLEXCEPTION — https://dev.mysql.com/doc/refman/8.0/en/declare-handler.html — CONTINUE: "Execution of the current program continues."; EXIT: "Execution terminates for the BEGIN ... END compound statement in which the handler is declared."; NOT FOUND: "relevant within the context of cursors"
- MySQL: cursores (só leitura, não rolável) e ordem das declarações — https://dev.mysql.com/doc/refman/8.0/en/cursors.html — "Cursor declarations must appear before handler declarations and after variable and condition declarations." / "Read only: Not updatable" / "Nonscrollable"
- MySQL: SIGNAL e 45000 — https://dev.mysql.com/doc/refman/8.0/en/signal.html — "To signal a generic SQLSTATE value, use '45000', which means “unhandled user-defined exception.”"
- MySQL: BEGIN ... END só em programas armazenados — https://dev.mysql.com/doc/refman/8.0/en/begin-end.html — "compound statements, which can appear within stored programs (stored procedures and functions, triggers, and events)."
- MySQL: ROW_COUNT() — https://dev.mysql.com/doc/refman/8.0/en/information-functions.html — "DML statements other than SELECT: The number of affected rows."
- Rodados no PostgreSQL 16 (sql-E/13-plpgsql.sql, 13-exemplo-strict.sql, 13-questao-B129.sql): sem STRICT → NULL e FOUND=f; STRICT → P0002/P0003; COUNT(*) sem linha → 0; laço da B124 → 28; REVERSE 3..1 → 321 e REVERSE 1..3 → nada; cursor explícito e cursor FOR; abrir cursor 2x → 42P03; 22012, 23505, P0001; B129 → 3 linhas (1, 4, 9).

### 14-administracao-organizacao-e-seguranca

- Porta do Oracle — https://docs.oracle.com/en/database/oracle/oracle-database/19/ladbi/oracle-database-component-port-numbers-and-protocols.html — "Oracle Net Services Listener ... 1521"
- Porta do MySQL — https://dev.mysql.com/doc/mysql-port-reference/en/mysql-port-reference-tables.html — "3306/TCP | MySQL clients to the MySQL server (classic MySQL protocol)"
- Porta do PostgreSQL — https://www.postgresql.org/docs/16/runtime-config-connection.html — "The TCP port the server listens on; 5432 by default."
- listen_addresses padrão — mesma página — "The default value is localhost, which allows only local TCP/IP "loopback" connections to be made."
- SQL*Plus — https://docs.oracle.com/en/database/oracle/oracle-database/21/sqpug/SQL-Plus-quick-start.html — "SQL*Plus is an interactive and batch query tool that is installed with every Oracle Database installation."
- mysql — https://dev.mysql.com/doc/refman/8.0/en/mysql.html — "mysql is a simple SQL shell with input line editing capabilities."
- psql e \l, \dn, \du — https://www.postgresql.org/docs/16/app-psql.html — "psql is a terminal-based front-end to PostgreSQL." / \dn: "Lists schemas (namespaces)."
- Cluster, initdb, bancos iniciais — https://www.postgresql.org/docs/16/creating-cluster.html — "A database cluster is a collection of databases that is managed by a single instance of a running database server." / "two more databases created within each cluster during initialization, named template1 and template0"
- Hierarquia do PostgreSQL e uma conexão por database — https://www.postgresql.org/docs/16/manage-ag-overview.html — "So the full hierarchy is: cluster, database, schema, table" / "It is not possible to access more than one database per connection."
- Roles, databases e tablespaces no nível do cluster — mesma página — "role, database, and tablespace names, are defined at the cluster level"
- PGDATA, base, global, pg_wal, pg_tblspc — https://www.postgresql.org/docs/16/storage-file-layout.html — "pg_wal | Subdirectory containing WAL (Write Ahead Log) files"
- Arquivo por tabela e segmentos de 1 GB — mesma página — "Each table and index is stored in a separate file." / "When a table or index exceeds 1 GB, it is divided into gigabyte-sized segments."
- Página de 8 kB — https://www.postgresql.org/docs/16/storage-page-layout.html — "a fixed size (usually 8 kB, although a different page size can be selected when compiling the server)"
- Tablespace do PostgreSQL — https://www.postgresql.org/docs/16/manage-ag-tablespaces.html — "define locations in the file system where the files representing database objects can be stored." / "cannot be attached to a different database cluster or backed up individually."
- pg_default e pg_global — mesma página — "The pg_global tablespace is used for shared system catalogs."
- WAL — https://www.postgresql.org/docs/16/wal-intro.html — "changes to data files ... must be written only after those changes have been logged"
- public, search_path, pg_catalog, schema por usuário, PostgreSQL 15 — https://www.postgresql.org/docs/16/ddl-schemas.html — "Every new database contains such a schema." / "CREATE SCHEMA alice AUTHORIZATION alice" / "In PostgreSQL 15 and later, the default configuration supports this usage pattern."
- information_schema padrão × catálogos — https://www.postgresql.org/docs/16/information-schema.html — "The information schema is defined in the SQL standard and can therefore be expected to be portable and remain stable"
- information_schema do MySQL somente leitura — https://dev.mysql.com/doc/refman/8.0/en/information-schema-introduction.html — "you can only read the contents of tables, not perform INSERT, UPDATE, or DELETE operations on them."
- Oracle: unidades lógicas (11g R2) — https://docs.oracle.com/cd/E25054_01/server.1111/e25789/logical.htm — "The logical units of database space allocation are data blocks, extents, segments, and tablespaces."
- Bloco, extensão, segmento, tablespace — mesma página — "Data blocks are the smallest units of storage" / "An extent is a set of logically contiguous data blocks" / "A segment is a set of extents allocated for a specific database object, such as a table."
- Extensão em um só datafile; segmento em um só tablespace — mesma página — "An extent is always contained in one data file." / "Each segment belongs to one and only one tablespace."
- SYSTEM, SYSAUX, UNDO, TEMP — mesma página — "The SYSAUX tablespace is an auxiliary tablespace to the SYSTEM tablespace." / "An undo tablespace is a locally managed tablespace reserved for system-managed undo data." / "No permanent schema objects can reside in a temporary tablespace."
- Tablespace em datafiles; control file; redo log — https://docs.oracle.com/cd/E25054_01/server.1111/e25789/physical.htm — "Each tablespace consists of one or more data files" / "An online redo log consists of two or more online redo log files."
- Instância, control file, redo, role (glossário 11g R2) — https://docs.oracle.com/cd/E25054_01/server.1111/e25789/glossary.htm — instance: "The combination of the SGA and background processes. An instance is associated with one and only one database." / control file: "A binary file that records the physical structure of a database"
- Schema = usuário; schema × tablespace — https://docs.oracle.com/cd/E25054_01/server.1111/e25789/tablecls.htm — "Each user owns a single schema, which has the same name as the user." / "There is no relationship between schemas and tablespaces"
- Dicionário Oracle: USER_/ALL_/DBA_, SYS, SYSTEM, V$ — https://docs.oracle.com/cd/E25054_01/server.1111/e25789/datadict.htm — "DBA_ views are intended only for administrators." / "All data dictionary tables and views for a database are stored in the SYSTEM tablespace."
- MySQL: CREATE SCHEMA = CREATE DATABASE; database = diretório — https://dev.mysql.com/doc/refman/8.0/en/create-database.html — "CREATE SCHEMA is a synonym for CREATE DATABASE."
- InnoDB × MyISAM; motor por tabela — https://dev.mysql.com/doc/refman/8.0/en/storage-engines.html — "InnoDB is a transaction-safe (ACID compliant) storage engine" / "Table-level locking limits the performance" / "You can specify the storage engine for any table."
- FK checada só por InnoDB e NDB — https://dev.mysql.com/doc/refman/8.0/en/create-table-foreign-keys.html — "In MySQL, InnoDB and NDB tables support checking of foreign key constraints."
- InnoDB padrão desde o 5.5 — https://dev.mysql.com/worklog/task/?id=5349 — "As of MySQL 5.5, the default storage engine should change from MyISAM to InnoDB."
- Arquivo .ibd — https://dev.mysql.com/doc/refman/8.0/en/innodb-file-per-table-tablespaces.html — "A file-per-table tablespace is created in an .ibd data file in a schema directory under the MySQL data directory."
- Backup físico × lógico; RMAN preferido; Data Pump — https://docs.oracle.com/cd/E28271_01/backup.1111/e10642/rcmintro.htm — "Physical backups are copies of the physical files" / "Logical backups contain logical data such as tables and stored procedures." / "RMAN is the preferred solution for database backup and recovery."
- RMAN: diferencial, cumulativo, nível 0, full — https://docs.oracle.com/cd/E28271_01/backup.1111/e10642/glossary.htm — "backs up all blocks that have changed since the most recent backup at level 1 or level 0" / cumulative: "since the most recent backup at level 0" / full: "The word "full" does not refer to how much of the database is backed up"
- Diferencial (definição usual) — https://learn.microsoft.com/en-us/sql/relational-databases/backup-restore/differential-backups-sql-server — "A differential backup captures only the data that has changed since that full backup." / "restore only the most recent differential backup"
- pg_dump — https://www.postgresql.org/docs/16/app-pgdump.html — "pg_dump does not block other users accessing the database (readers or writers)." / "pg_dump only dumps a single database."
- mysqldump — https://dev.mysql.com/doc/refman/8.0/en/mysqldump.html — "The mysqldump client utility performs logical backups, producing a set of SQL statements"
- VACUUM / VACUUM FULL / autovacuum — https://www.postgresql.org/docs/16/routine-vacuuming.html — "VACUUM FULL requires an ACCESS EXCLUSIVE lock on the table" / "To recover or reuse disk space occupied by updated or deleted rows."
- ANALYZE — https://www.postgresql.org/docs/16/sql-analyze.html — "ANALYZE collects statistics about the contents of tables in the database, and stores the results in the pg_statistic system catalog."
- Privilégio de sistema × objeto; role; menor privilégio; ADMIN OPTION — https://docs.oracle.com/cd/E29505_01/network.1111/e16543/authorization.htm — "A system privilege is the right to perform a particular action or to perform an action on any schema objects of a particular type." / "An object privilege grants permission to perform a particular action on a specific schema object." / "the privileges to create tablespaces and to delete the rows of any table in a database are system privileges"
- CREATE USER = CREATE ROLE com LOGIN — https://www.postgresql.org/docs/16/sql-createuser.html — "when the command is spelled CREATE USER, LOGIN is assumed by default"
- pg_hba.conf — https://www.postgresql.org/docs/16/auth-pg-hba-conf.html — "There is no "fall-through" or "backup": if one record is chosen and the authentication fails, subsequent records are not considered." / trust: "without the need for a password" / reload: "pg_ctl reload"
- Auditoria Oracle — https://docs.oracle.com/en/database/oracle/oracle-database/19/dbseg/introduction-to-auditing.html — "Auditing is the monitoring and recording of database activity" / "UNIFIED_AUDIT_TRAIL data dictionary view"
- TDE — https://docs.oracle.com/en/database/oracle/oracle-database/19/asoag/introduction-to-transparent-data-encryption.html — "Transparent Data Encryption (TDE) enables you to encrypt sensitive data that you store in tables and tablespaces."
- Criptografia no PostgreSQL — https://www.postgresql.org/docs/16/encryption-options.html — "The pgcrypto module allows certain fields to be stored encrypted." / "Storage encryption can be performed at the file system level or the block level."
- SSL no PostgreSQL — https://www.postgresql.org/docs/16/ssl-tcp.html — "PostgreSQL has native support for using SSL connections to encrypt client/server communications"
- SQL injection e parâmetros — https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html — "Define the SQL structure separately from its data values and bind those values through the database API." / "DO NOT ASSIGN DBA OR ADMIN TYPE ACCESS TO YOUR APPLICATION ACCOUNTS."
- Rodados no PostgreSQL 16 (sql-E/14-admin.sql, 14-exemplo-catalogo.sql, 14-questao-B140.sql): SHOW block_size → 8192; pg_default e pg_global; bancos postgres/template0/template1; arquivo da tabela em base/; role só com SELECT lê 3 linhas e INSERT dá "permission denied"; ANALYZE; injeção concatenada → 4 linhas, parametrizada → 0. (A porta local é 5433 por configuração deste ambiente; a padrão é 5432 pela documentação.)

### Onde as fontes discordam ou exigem cuidado

- Nomes de backup: no uso geral (e na Microsoft), "diferencial" = desde o último completo. No RMAN, "incremental diferencial" = desde o último nível 1 ou 0 (o "incremental" geral) e "incremental cumulativo" = desde o último nível 0 (o "diferencial" geral). "Full" no RMAN = não incremental. O capítulo explica as duas nomenclaturas; a questão B137 diz qual definição usa.
- SELECT INTO sem linha: Oracle sempre gera NO_DATA_FOUND; PL/pgSQL só com INTO STRICT (sem STRICT deixa NULL); MySQL gera a condição NOT FOUND.
- FOR ... REVERSE: ordem dos limites é oposta entre PL/SQL (REVERSE 1..3 → 3,2,1) e PL/pgSQL (REVERSE 3..1 → 3,2,1); PL/pgSQL testado.
- Motor padrão do MySQL: MyISAM até antes do 5.5, InnoDB a partir do 5.5 (o edital cita "MySQL 5", faixa em que o padrão mudou).
- Criptografia em repouso: o Oracle tem TDE; a documentação do PostgreSQL 16 não traz TDE nativo e aponta criptografia de disco/sistema de arquivos e pgcrypto.

### NÃO CONFERIDO

- NÃO CONFERIDO: a página de LOOP do Oracle 11g (b28370/loop_statement.htm) não abriu (robots); os fatos de laço foram conferidos nas versões 18c/23ai.
- Nenhum código PL/SQL do Oracle foi executado (não há Oracle aqui); as saídas mostradas são só do PostgreSQL 16.

## Fontes do grupo F (capítulo 15; questões B141 a B150)

Obs.: várias respostas do WebFetch vieram marcadas como "stored copy" (cache do próprio WebFetch); não usei cópia de terceiros nem arquivo da web.
Contas (cesta de compras, matriz de confusão, MapReduce, questões B145 e B149) conferidas em `python3 -I`: `sql-F/15-contas.py` e `.out`. Gerador das questões: `sql-F/qF.py` (saída em `qF.out`). Não há consulta SQL neste capítulo.

### 15-big-data-mineracao-e-aprendizado-de-maquina

#### Big Data
- Definição (arquitetura escalável) — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1500-1r2.pdf — "Big Data consists of extensive datasets primarily in the characteristics of volume, velocity, variety, and/or variability" / "that require a scalable architecture for efficient storage, manipulation, and analysis."
- NIST: só 4 Vs mudam a arquitetura — mesma página — "While many other Vs have been attributed to Big Data, only the above four characteristics drive the shift to new scalable architectures"
- Volume — mesma página — "Volume refers to the size of the dataset."
- Velocidade — mesma página — "Velocity refers to the rate of data flow."
- Variedade — mesma página — "Variety refers to data from multiple repositories, domains, or types."
- Veracidade — mesma página — "Veracity refers to the accuracy of the data."
- Valor — mesma página — "Value refers to the inherent wealth, economic and social, embedded in any dataset."
- Veracidade (material de universidade) — https://www.inf.ufpr.br/eduardo/ensino/bigdata/aula1.pdf (UFPR, Eduardo Cunha de Almeida) — "o dado em dúvida …" com "Qualidade pobre"
- Estruturado — NIST SP 1500-1r2 — "Structured data is data that has a predefined data model or is organized in a predefined way."
- Não estruturado — mesma página — "Unstructured data is data that does not have a predefined data model or is not organized in a predefined way."
- Semiestruturado (XML) — mesma página — "Semi-structured data refers to datasets in formats such as XML (eXtensible Markup Language)"
- JSON como exemplo de semiestruturado — https://www.inf.ufpr.br/eduardo/ensino/bigdata/aula1.pdf — slide "Dados estruturados vs Não estruturados" com rótulo de semiestruturado ilustrado por JSON (sem definição textual)
- MapReduce no NIST — NIST SP 1500-1r2 — "MapReduce is the technique to allow queries to run across distributed data nodes."

#### Hadoop e Spark
- HDFS mestre/escravo — https://hadoop.apache.org/docs/r3.3.6/hadoop-project-dist/hadoop-hdfs/HdfsDesign.html — "HDFS has a master/slave architecture."
- NameNode com metadados — https://hadoop.apache.org/docs/r3.3.6/hadoop-project-dist/hadoop-hdfs/HdfsUserGuide.html — "A HDFS cluster primarily consists of a NameNode that manages the file system metadata"
- Arquivo dividido em blocos nos DataNodes — https://hadoop.apache.org/docs/r1.2.1/hdfs_design.html — "a file is split into one or more blocks and these blocks are stored in a set of DataNodes."
- Bloco típico de 128 MB (atual) — HdfsDesign r3.3.6 — "A typical block size used by HDFS is 128 MB."
- Bloco típico de 64 MB (versão 1.x) — hdfs_design r1.2.1 — "A typical block size used by HDFS is 64 MB."
- Réplicas, caso comum de 3 — HdfsDesign r3.3.6 — "when the replication factor is three" (a página trata 3 como caso comum; o fator é configurável por arquivo)
- Lote, não interativo — HdfsDesign r3.3.6 — "HDFS is designed more for batch processing rather than interactive use by users."
- Gravar uma vez, ler muitas — hdfs_design r1.2.1 — "write-once-read-many access model for files."
- Levar o processamento ao dado — hdfs_design r1.2.1 — título de seção "Moving Computation is Cheaper than Moving Data"
- MapReduce: definição — https://hadoop.apache.org/docs/r3.2.0/hadoop-mapreduce-client/hadoop-mapreduce-client-core/MapReduceTutorial.html — "Hadoop MapReduce is a software framework for easily writing applications which process vast amounts of data"
- Divide a entrada — mesma página — "splits the input data-set into independent chunks"
- Ordena a saída do map e passa ao reduce — mesma página — "The framework sorts the outputs of the maps, which are then input to the reduce tasks."
- Pares chave-valor — mesma página — "operates exclusively on <key, value> pairs"
- Spark — https://spark.apache.org — "Unified engine for large-scale data analytics" e "Unify the processing of your data in batches and real-time streaming, using your preferred language: Python, SQL, Scala, Java or R."
- Data lake ligado a Hadoop (só uma frase de ligação; definição já no cap. 12) — https://www.inf.ufpr.br/eduardo/ensino/bigdata/aula1.pdf — "Data lake (Hadoop)"

#### KDD, CRISP-DM e tarefas
- Definição de KDD — https://cdn.aaai.org/KDD/1996/KDD96-014.pdf (Fayyad, Piatetsky-Shapiro, Smyth, KDD-96) — "the nontrivial process of identifying valid, novel, potentially useful, and ultimately understandable patterns in data."
- Mineração é uma etapa — mesma página — "data mining refers to a particular step in this process."
- Mineração = aplicar algoritmos — mesma página — "Data mining is the application of specific algorithms for extracting patterns from data."
- As 5 etapas da figura — https://www.mat.ucsb.edu/~g.legrady/academic/courses/17w259/KDD.pdf (AI Magazine 17(3), 1996) — rótulos da Figura 1: "Selection", "Preprocessing", "Transformation", "Data Mining", "Interpretation / Evaluation"
- Interativo e iterativo — mesma página — "The KDD process is interactive and iterative, involving numerous steps with many decisions made by the user."
- Classificação — mesma página — "Classification is learning a function that maps (classifies) a data item into one of several predefined classes."
- Regressão — mesma página — "Regression is learning a function that maps a data item to a real-valued prediction variable."
- Agrupamento é tarefa descritiva — mesma página — "Clustering is a common descriptive task where one seeks to identify a finite set of categories or clusters."
- Detecção de desvios entre os métodos — KDD96-014.pdf — lista de métodos inclui "Change and Deviation Detection"
- KDD em material brasileiro — https://www.inf.ufpr.br/aurora/disciplinas/datamining/datamining.pdf (UFPR, Aurora Pozo) — "Mineração de Dados é um passo no processo de KDD que consiste na aplicação de análise de dados"
- CRISP-DM: fases — https://public.dhe.ibm.com/software/analytics/spss/documentation/modeler/17.0FP1/en/ModelerCRISPDM.pdf — "Business Understanding", "Data Understanding", "Data Preparation", "Modeling", "Evaluation", "Deployment"
- CRISP-DM não rígido — mesma página — "The sequence of the phases is not strict." / "CRISP-DM is cyclical"
- Detecção de anomalias (outliers) — https://scikit-learn.org/stable/modules/outlier_detection.html — "or should be considered as different (it is an *outlier*)"

#### Regras de associação
- Suporte (contagem de transações com X e Y) — https://www.facom.ufu.br/~albertini/2sem2018/md/aulas/01regras.pdf (UFU) — "sup(X → Y ) = |t(XY )| = sup(X ∪ Y ) = sup(XY )"
- Confiança — mesma página — "conf (X → Y ) = sup(XY ) / sup(X )"
- Exemplo de cesta de compras — mesma página — "Uma cadeia de supermercados vende 100000 itens diferentes"
- Suporte como proporção — https://www.est.ufmg.br/~marcosop/est171-ML/slides/aula13.pdf (UFMG, Rafael Izbicki) — "Tal probabilidade é chamada de suporte do conjunto de itens S"
- Confiança como P(B|A) — mesma página — "Confiança: Uma estimativa de P(B|A) (entre os usuários que compraram A, quantos compraram B?)"

#### Aprendizado de máquina
- Supervisionado — https://scikit-learn.org/1.3/tutorial/basic/tutorial.html — "in which the data comes with additional attributes that we want to predict"
- Classificação — mesma página — "samples belong to two or more classes and we want to learn from already labeled data how to predict the class of unlabeled data."
- Regressão — mesma página — "if the desired output consists of one or more continuous variables, then the task is called *regression*."
- Não supervisionado — mesma página — "in which the training data consists of a set of input vectors x without any corresponding target values."
- Treino × teste — mesma página — "we call the other set the **testing set**, on which we test the learned properties."
- Semissupervisionado — https://scikit-learn.org/stable/modules/semi_supervised.html — "Semi-supervised learning is a situation in which in your training data some of the samples are not labeled."
- Supervisionado/não supervisionado (glossário) — https://scikit-learn.org/stable/glossary.html — "Learning where the expected prediction (label or ground truth) is not available for each sample when fitting the model, as in clusterers and outlier detectors."
- Por reforço — https://www.dca.fee.unicamp.br/~vonzuben/courses/ia353_1s20/topico8_P8_IA353_1s2020.pdf (Unicamp, Von Zuben) — "O aprendizado por reforço envolve a aquisição de conhecimento a partir da reação aos efeitos (punição e recompensa)" / "da atuação sequencial de um agente num ambiente."
- Supervisionado por exemplos entrada-saída — mesma página — "O aprendizado supervisionado envolve aquisição de conhecimento a partir de exemplos de entrada-saída."
- Feature = variável independente — https://scikit-learn.org/stable/glossary.html — "Elsewhere features are known as attributes, predictors, regressors, or independent variables."
- Alvo = variável dependente — mesma página — "Also known as *dependent variable*, *outcome variable*, *response variable*, *ground truth* or *label*."

#### Algoritmos
- Regressão linear (mínimos quadrados) — https://scikit-learn.org/stable/modules/linear_model.html — "fitted to minimize the residual sum of squares between the observed targets in the dataset"
- Regressão logística classifica — mesma página — "Despite its name, it is implemented as a linear model for classification rather than regression"
- Árvore de decisão — https://scikit-learn.org/stable/modules/tree.html — "Decision Trees (DTs) are a non-parametric supervised learning method used for classification and regression."
- k-NN: classificação e regressão — https://scikit-learn.org/stable/modules/neighbors.html — "Supervised neighbors-based learning comes in two flavors: classification for data with discrete labels, and regression for data with continuous labels."
- k-NN: voto da maioria — mesma página — "Classification is computed from a simple majority vote of the nearest neighbors of each point"
- Naive Bayes — https://scikit-learn.org/stable/modules/naive_bayes.html — "a set of supervised learning algorithms based on applying Bayes’ theorem with the “naive” assumption of conditional independence"
- SVM — https://scikit-learn.org/stable/modules/svm.html — "a set of supervised learning methods used for classification, regression and outliers detection."
- Rede neural MLP — https://scikit-learn.org/stable/modules/neural_networks_supervised.html — "Multi-layer Perceptron (MLP) is a supervised learning algorithm" / "it can learn a non-linear function approximator for either classification or regression."
- k-means: k definido antes — https://scikit-learn.org/stable/modules/clustering.html — "This algorithm requires the number of clusters to be specified."
- k-means: passos — mesma página — "The first step assigns each sample to its nearest centroid. The second step creates new centroids by taking the mean value"
- Agrupamento sem rótulo — mesma página — "Clustering of unlabeled data can be performed with the module sklearn.cluster."

#### Tipos de variáveis
- Nominal — https://users.ime.usp.br/~chang/home/mae116/MAE121Introdu%C3%A7%C3%A3o%20a%20Prob.%20e%20a%20Est.%20I/aulas/mae121-aula%201-2017.pdf (IME-USP) — "Variável qualitativa nominal, para a qual não existe nenhuma ordenação nas possíveis realizações"
- Ordinal — mesma página — "Variável qualitativa ordinal, para a qual existe uma ordem nos seus resultados" (exemplos: "grau de instrução, classe social")
- Discreta — mesma página — "que resultam, frequentemente, de uma contagem, como número de filhos (0, 1, 2, ...)"
- Contínua — mesma página — "que resultam de uma mensuração, como por exemplo peso, altura, salário, idade"

#### Avaliação
- Underfitting — https://scikit-learn.org/stable/auto_examples/model_selection/plot_underfitting_overfitting.html — "a linear function (polynomial with degree 1) is not sufficient to fit the training samples. This is called **underfitting**."
- Overfitting — mesma página — "for higher degrees the model will **overfit** the training data, i.e. it learns the noise of the training data."
- Overfitting em árvore e como evitar — https://scikit-learn.org/stable/modules/tree.html — "Mechanisms such as pruning, setting the minimum number of samples required at a leaf node or setting the maximum depth of the tree are necessary"
- Acurácia — https://scikit-learn.org/stable/modules/model_evaluation.html — "computes the [accuracy], either the fraction (default) or the count (normalize=False) of correct predictions."
- Matriz de confusão — mesma página — "entry \(i, j\) in a confusion matrix is the number of observations actually in group \(i\), but predicted to be in group \(j\)."
- Precisão — https://scikit-learn.org/stable/modules/generated/sklearn.metrics.precision_recall_fscore_support.html — "The precision is the ratio `tp / (tp + fp)`"
- Revocação — mesma página — "The recall is the ratio `tp / (tp + fn)`" / "intuitively the ability of the classifier to find all the positive samples."

#### Pontos em que as fontes discordam
- Quantos Vs: o NIST (SP 1500-1r2) põe como centrais volume, velocidade, variedade e **variabilidade**, e trata veracidade e valor como preocupações da análise; o material da UFPR e as bancas usam veracidade e valor. O capítulo ensina os 5 Vs de prova e avisa a versão do NIST na caixa de atenção.
- Etapas do KDD: a figura do artigo da AI Magazine (1996) tem 5 etapas; o artigo do KDD-96 dos mesmos autores lista 9 passos; o slide da UFPR lista 7. O capítulo usa as 5 da figura, que é a forma cobrada.
- Tamanho de bloco do HDFS: 64 MB na documentação 1.x, 128 MB na 3.x. O capítulo cita os dois.
- Réplicas do HDFS: a documentação trata 3 como o caso comum, mas o fator é configurável por arquivo ("em geral 3" no texto).

#### NÃO CONFERIDO
- NÃO CONFERIDO: ano de criação e membros do consórcio CRISP-DM (o capítulo não cita).
- NÃO CONFERIDO: associação como tarefa "descritiva" (não abri fonte literal; por isso o capítulo diz só que o agrupamento descreve, como em Fayyad).
- NÃO CONFERIDO: a definição de lift aparece só no script de contas (UFU e UFMG trazem a fórmula), não no texto do capítulo.

## Fontes do grupo G (mapas dos capítulos 01 a 12, arquiteturas e estados no cap. 01, DTL no cap. 06, Elasticsearch no cap. 12)

Todas as páginas abaixo foram abertas com WebFetch nesta sessão (15/12/2026).
Os mapas dos capítulos só resumem o que cada capítulo já ensina (fontes nos arquivos dos grupos A a D).

### Cap. 01 — arquiteturas, ambiente e estado do banco

- Centralizada — https://www.cs.purdue.edu/homes/bb/cs448_Fall2017/lpdf/Chapter02.pdf (slides de Elmasri/Navathe, Purdue) — "Combines everything into single system including- DBMS software, hardware, application programs"
- Centralizada, processamento no centro — mesma página — "all processing is done at centralized site."
- Duas camadas, cliente usa API — mesma página — "Applications running on clients utilize an Application Program Interface (API) to access server databases"
- Duas camadas, ODBC/JDBC — mesma página — "Client and server must install appropriate client module and server module software for ODBC or JDBC."
- Duas camadas, papel do servidor — mesma página — "Provides database query and transaction services to the clients"
- Três camadas, camada do meio — mesma página — "Intermediate Layer called Application Server or Web Server"
- Três camadas, regras de negócio — mesma página — "Stores the web connectivity software and the business logic part of the application"
- Três camadas, segurança — https://www.cs.purdue.edu/homes/bb/cs448_Spring2014/lecture-files/pdf/ch02-Database%20System%20Concepts%20and%20Architecture.pdf — "Clients cannot directly access database server"
- Cliente/servidor (Unicamp) — https://ic.unicamp.br/~santanch/classic/teaching/db/2019-2/slides/bd01b-arquiteturas-v03.pdf — "SGBD (servidor) processa consulta e retorna dados para cliente"
- PostgreSQL é cliente/servidor — https://www.postgresql.org/docs/16/tutorial-arch.html — "In database jargon, PostgreSQL uses a client/server model."
- Processo servidor postgres — mesma página — "The database server program is called `postgres`."
- Cliente e servidor em máquinas diferentes, TCP/IP — mesma página — "In that case they communicate over a TCP/IP network connection."
- Clientes possíveis (texto, gráfico, servidor web) — mesma página — "a client could be a text-oriented tool, a graphical application, a web server that accesses the database"
- Estado = conteúdo num momento — https://www.cs.purdue.edu/homes/bb/cs448_Fall2017/lpdf/Chapter02.pdf — "Refers to the content of a database at a moment in time."
- Estado inicial — mesma página — "Refers to the database state when it is initially loaded into the system."
- Estado válido — mesma página — "A state that satisfies the structure and constraints of the database."
- Estado muda a cada atualização (estado atual) — mesma página — "The database state changes every time the database is updated."
- Estado vazio — https://elshaikh.unimap.edu.my/v02/subject/notes/note_7_54.pdf (notas de aula, UniMAP) — "At this point, the corresponding database state is the empty state with no data."
- Estado = snapshot ("fotografia") — mesma página — "The data in the database at a particular moment in time is called a database state or snapshot."
- SGBD cuida de manter estado válido — mesma página — "The DBMS is partly responsible for ensuring that every state of the database is a valid state"
- Instância válida e rejeição de inválidas (USP) — https://users.ime.usp.br/~reverbel/BD-00/Slides/s02.pdf — "SGBDs devem rejeitar instâncias inválidas."
- Esquema × instância (UFSC) — https://www.inf.ufsc.br/~alexandre.goncalves.silva/courses/15s1/ine5223/slides/aula0602.pdf — "O projeto geral do banco de dados é chamado ESQUEMA do banco de dados (não mudam com frequência)"
- Componentes internos (UFSC) — mesma página — "Gerenciador de arquivos", "Gerenciador do banco de dados", "Processador de consultas"
- Utilitário de carga — https://elshaikh.unimap.edu.my/v02/subject/notes/note_7_54.pdf — "A loading utility is used to load existing data files—such as text files or sequential files—into the database."
- Utilitário de backup — mesma página — "A backup utility creates a backup copy of the database, usually by dumping the entire database onto tape"
- Reorganização — mesma página — "This utility can be used to reorganize a set of database files into different file organizations"
- Monitoração de desempenho — mesma página — "Such a utility monitors database usage and provides statistics to the DBA."
- Ferramentas CASE — mesma página — "are used in the design phase of database systems."
- Dicionário de dados mais amplo que o catálogo — mesma página — "A data dictionary utility is similar to the DBMS catalog, but it includes a wider variety of information"
- Software de comunicação — mesma página — "whose function is to allow users at locations remote from the database system site to access the database"
- Ambientes de desenvolvimento — https://www.cs.purdue.edu/homes/bb/cs448_Spring2014/lecture-files/pdf/ch02-Database%20System%20Concepts%20and%20Architecture.pdf — "Application Development Environments and CASE (computer-aided software engineering) tools"
- pg_dump é backup — https://www.postgresql.org/docs/16/app-pgdump.html — "pg_dump is a utility for backing up a PostgreSQL database."
- COPY carrega dados de arquivo — https://www.postgresql.org/docs/16/sql-copy.html — "COPY moves data between PostgreSQL tables and standard file-system files."

### Cap. 01 e 06 — DTL = TCL, DQL = SELECT

- Comandos de controle de transação (Oracle) — https://docs.oracle.com/en/database/oracle/oracle-database/19/tdddg/transaction-control-statements.html — "The basic transaction control statements are SAVEPOINT, COMMIT, and ROLLBACK"
- DTL é controle de transações (IMD/UFRN) — https://hmateriais.imd.ufrn.br/materialV2/assets/download/banco-de-dados-v1/08-introducao-a-linguagem-sql-e-sistemas-gerenciadores-de-banco-de-dados-BANCO-DE-DADOS-IMD.pdf — "DTL – Linguagem de Transação de Dados, usada para o controle de transações no banco de dados."
- DQL é o SELECT (IMD/UFRN) — mesma página — "DQL – Linguagem de Consulta de Dados, permite ao usuário especificar uma consulta (query)" / "Exemplo: SELECT."
- DTL nos slides da Unicamp — https://www.ic.unicamp.br/~cmbm/MC536/sql-aulafagner-2018.pdf — "Linguagem de Transação de Dados(DTL)" / "Gerenciar aspectos de transações"
- Observação: nenhuma fonte usa literalmente a frase "DTL = TCL". A igualdade vem de as duas siglas nomearem o grupo de controle de transações (IMD chama de DTL; Oracle chama de transaction control statements, origem da sigla TCL).

### Cap. 12 — Elasticsearch e família dos quatro do edital

- Motor de busca e análise distribuído, sobre Lucene — https://www.elastic.co/guide/en/elasticsearch/reference/8.19/elasticsearch-intro-what-is-es.html — "Elasticsearch is a distributed search and analytics engine, scalable data store, and vector database built on Apache Lucene."
- Uso com logs — mesma página — "Collect, store, and analyze logs, metrics, and traces from applications, systems, and services."
- Documentos JSON — https://www.elastic.co/docs/manage-data/data-store/index-basics — "Elasticsearch serializes data as JSON documents."
- Índice é a unidade de armazenamento — mesma página — "An index is the fundamental unit of storage in Elasticsearch, and the level at which you interact with your data."
- Shards espalhados pelos nós — mesma página — "Behind the scenes, Elasticsearch divides each index into shards and distributes them across the nodes in your cluster."
- Documento em um só shard primário — mesma página — "Every document belongs to exactly one primary shard."
- Réplicas — mesma página — "Copies of primary shards that provide redundancy and serve read requests."
- Índice invertido — https://www.elastic.co/docs/solutions/search/full-text/how-full-text-works — "An inverted index is a data structure that maps each token to the documents that contain it."
- Relevância BM25 — mesma página — "BM25 calculates relevance scores based on term frequency, document frequency, and document length."
- _score maior = mais relevante — mesma página — "The higher the `_score`, the more relevant the document."
- Pilha ELK — https://elastic.co/what-is/elk-stack — "It's comprised of Elasticsearch, Kibana, Beats, and Logstash (also known as the ELK Stack) and more."
- Elasticsearch baseado em JSON (família busca/documento) — mesma página — "Elasticsearch is a distributed, JSON-based search and analytics engine."
- Logstash — https://www.elastic.co/guide/en/starting-with-the-elasticsearch-platform-and-its-solutions/current/stack-components.html — "Logstash is a data collection engine with real-time pipelining capabilities."
- Kibana — mesma página — "Kibana provides the user interface for all Elastic solutions and Serverless projects."
- Redis chave-valor em memória — https://redis.io/tutorials/what-is-redis/ — "Redis is an open-source, in-memory data structure store that can be used as a database, cache, message broker, and streaming engine."
- Redis é da classe chave-valor — mesma página — "It belongs to the class of NoSQL databases known as key/value stores"
- Redis e cache — mesma página — "Caching: Store frequently accessed data in memory to reduce database load and speed up response times."
- Cassandra, família de colunas — https://cassandra.apache.org/doc/latest/cassandra/architecture/overview.html — "It implements a partitioned wide-column storage model with eventually consistent semantics."
- Cassandra, chave de partição divide entre nós — https://cassandra.apache.org/doc/4.0/cassandra/data_modeling/intro.html — "A partition key is used to partition data among the nodes."
- MongoDB documento BSON: já conferido pelo grupo D (fontes-D.md, mongodb.com/docs/manual/core/document/); não reaberto aqui.

### Exemplo do índice invertido (cap. 12)

- Os três logs ("login falhou", "login lento", "backup falhou") são inventados para o exemplo. O índice invertido e a ordem do resultado seguem as definições acima (busca por qualquer termo traz os três; o doc com os dois termos tem nota maior). Não foi rodado num Elasticsearch real.

### NÃO CONFERIDO

- Nenhuma fonte com a frase literal "DTL é o mesmo que TCL" (ver observação acima).
- "Muito rápido" no cartão do Redis é leitura da fonte ("optimized for speed" aparece na mesma página, mas só numa comparação com o MongoDB).
- A ordem exata das notas no exemplo do índice invertido não foi medida num Elasticsearch de verdade.

## Conferências de 22/12/2026 (passo 2, Sonnet)

Itens que estavam "NÃO CONFERIDO" e agora têm fonte (todas abertas em 22/12/2026; trecho literal):

- Pé de galinha atribuído a Gordon Everest (1976) — https://en.wikipedia.org/wiki/Entity%E2%80%93relationship_model — "Crow's foot notation, the beginning of which dates back to an article by Gordon Everest (1976)". Fonte terciária (Wikipédia); o artigo original não foi aberto.
- Estados do banco (vazio, inicial, atual, válido) — slides de Elmasri/Navathe, Purdue CS448 cap. 2 — https://www.cs.purdue.edu/homes/bb/cs448_Fall2017/lpdf/Chapter02.pdf — "Initial Database State: Refers to the database state when it is initially loaded into the system."; "Valid State". O termo "estado vazio" apareceu só em resultado de busca, não em trecho aberto por inteiro.
- Utilitários do SGBD (carga, backup, reorganização, monitoração) e dicionário de dados mais amplo que o catálogo — mesma fonte — "Loading data stored in files into a database"; "Backing up the database periodically"; "Reorganizing database file structures"; "Performance monitoring utilities"; "Data dictionary / repository: ... design decisions, ... usage standards"; "CASE (computer-aided software engineering) tools".
- Estados da transação (ativa, parcialmente confirmada, confirmada, falha, abortada) — Silberschatz, slides cap. 17 (Purdue CS448) — https://www.cs.purdue.edu/homes/clifton/cs44800/Transactions.pdf — Atomicity/Consistency/Isolation/Durability e "Concurrency control schemes — mechanisms to achieve isolation"; "Cascading rollback — a single transaction failure leads to a series of transaction rollbacks". Os nomes dos cinco estados vieram de resultado de busca (Purdue e Gordon CPS221), não de trecho aberto por inteiro.
- 2PL estrito (segura os bloqueios exclusivos até o fim) e ausência de aborto em cascata — https://en.wikipedia.org/wiki/Two-phase_locking — "release its write (exclusive) locks only after the transaction has ended (i.e., either committed or aborted)".
- Recuperação garante atomicidade e durabilidade; controle de concorrência garante isolamento — resultado de busca (slides da Univ. de Washington CSE 544 e UiO IN3020); trecho não aberto por inteiro.
- UNIQUE no SQL Server aceita um só NULL por coluna — https://learn.microsoft.com/en-us/sql/relational-databases/tables/unique-constraints-and-check-constraints — "only one null value is allowed per column". (Corrigido o cap. 3, que dizia que UNIQUE aceita vários NULL sem citar o SGBD.)
- SQL Server: BIT guarda verdadeiro/falso — https://learn.microsoft.com/en-us/sql/t-sql/data-types/bit-transact-sql — "An integer data type that can take a value of 1, 0, or NULL"; "The bit data type can be used to store Boolean values". A frase "o SQL Server não tem BOOLEAN" saiu do cap. 6 (a página não a diz).
- CREATE DATABASE fora do padrão SQL — https://www.postgresql.org/docs/16/sql-createdatabase.html — "There is no CREATE DATABASE statement in the SQL standard."
- NULL no ORDER BY do SQL Server — https://learn.microsoft.com/en-us/sql/t-sql/queries/select-order-by-clause-transact-sql — "NULL values are treated as the lowest possible values"; FETCH vem dentro da cláusula OFFSET na sintaxe do SQL Server (mesma página). NULL no ORDER BY do MySQL — https://dev.mysql.com/doc/refman/8.0/en/working-with-null.html — "NULL values are presented first if you do ORDER BY ... ASC and last if you do ORDER BY ... DESC." (a página só abriu por WebFetch; o acesso direto por curl foi recusado).
- Prefixo mais à esquerda no MySQL — https://dev.mysql.com/doc/refman/8.0/en/multiple-column-indexes.html — "MySQL cannot use the index to perform lookups if the columns do not form a leftmost prefix of the index." A página não menciona skip scan.
- Árvore B (sentido estrito) × B+ — https://en.wikipedia.org/wiki/B-tree — "In the narrow sense, a B-tree stores keys in its internal nodes"; "In the B+ tree, the internal nodes do not store any pointers to records". O cap. 11 foi reescrito para essa frase; a antiga ("valores aparecem também nos nós internos") saiu.
- Portas — PostgreSQL: https://www.postgresql.org/docs/16/runtime-config-connection.html — "The TCP port the server listens on; 5432 by default." e listen_addresses "The default value is localhost". Oracle: https://docs.oracle.com/en/database/oracle/oracle-database/19/netag/configuring-and-administering-oracle-net-listener.html — "(PORT=1521)". MySQL: https://dev.mysql.com/doc/refman/8.0/en/connecting.html — "using the default port number (3306)".
- InnoDB × MyISAM — https://dev.mysql.com/doc/refman/8.0/en/myisam-storage-engine.html — MyISAM: "Locking granularity | Table", "Transactions | No", "Foreign key support | No"; https://dev.mysql.com/doc/refman/8.0/en/innodb-introduction.html — InnoDB: "Locking granularity | Row", "Transactions | Yes", "Foreign key support | Yes". "Padrão desde o 5.5": o glossário do MySQL 8.0 diz "5.5 and higher" (via busca; o número 5.5.5 só aparece em relato de bug, não no manual).
- RMAN incremental diferencial × cumulativo — https://docs.oracle.com/en/database/oracle/oracle-database/19/bradv/rman-backup-concepts.html — "A differential incremental backup, which backs up all blocks changed after the most recent incremental backup at level 1 or 0"; "A cumulative incremental backup, which backs up all blocks changed after the most recent incremental backup at level 0"; "Incremental backups are differential by default."
- pg_dump sem bloquear — https://www.postgresql.org/docs/16/app-pgdump.html — "pg_dump does not block other users accessing the database (readers or writers)."
- Schema public sem CREATE para todos a partir do 15 — https://www.postgresql.org/docs/16/release-15.html — "Remove PUBLIC creation permission on the public schema".
- Tabela > 1 GB em segmentos de 1 GB — https://www.postgresql.org/docs/16/storage-file-layout.html — "When a table or index exceeds 1 GB, it is divided into gigabyte-sized segments."
- PostgreSQL não tem pacotes — https://www.postgresql.org/docs/16/plpgsql-porting.html — "Instead of packages, use schemas to organize your functions into groups."
- NIST SP 1500-1 v1 (2015) — PDF https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.1500-1.pdf — "Big Data consists of extensive datasets primarily in the characteristics of volume, variety, velocity, and/or variability that require a scalable architecture for efficient storage, manipulation, and analysis."
- Spark — https://spark.apache.org/ — "Unified engine for large-scale data analytics"; "Unify the processing of your data in batches and real-time streaming, using your preferred language: Python, SQL, Scala, Java or R."
- CRISP-DM em 6 fases — https://en.wikipedia.org/wiki/Cross-industry_standard_process_for_data_mining — "Business Understanding Data Understanding Data Preparation Modeling Evaluation Deployment"; "The sequence of the phases is not strict".
- Redis: tipos de valor (strings, listas, hashes) — https://redis.io/docs/latest/develop/data-types/ . O cartão do Redis no cap. 12 dizia "muito rápido" (sem fonte); trocado por "valores: strings, listas, hashes".
- ROLAP, MOLAP e HOLAP (novo no cap. 12, por causa do tema "Data Warehouse e OLAP" do edital da Câmara de Porto Alegre) — https://en.wikipedia.org/wiki/Online_analytical_processing — ROLAP: "works directly with relational databases and does not require pre-computation"; MOLAP: "stores this data in an optimized multi-dimensional array storage, rather than in a relational database. Some MOLAP tools require the pre-computation and storage of derived data"; HOLAP: "no clear agreement across the industry as to what constitutes 'Hybrid OLAP', except that a database will divide data between relational and specialized storage". Fonte terciária (Wikipédia); não achei página oficial de fornecedor aberta por inteiro.

Ainda NÃO CONFERIDO depois desta rodada: ver a seção "Revisão 2026-12-22" em REVISAO.md.

## Questões novas e complemento (22/12/2026)

- Cap. 12, ROLAP/MOLAP/HOLAP (e B151 a B155): Microsoft, Analysis Services, "Partition storage modes and processing" — https://learn.microsoft.com/en-us/analysis-services/multidimensional-models-olap-logical-cube-objects/partitions-partition-storage-modes-and-processing — "The MOLAP storage mode causes the aggregations of the partition and a copy of its source data to be stored in a multidimensional structure"; "ROLAP does not cause a copy of the source data to be stored"; "Query response is generally slower with ROLAP storage"; "ROLAP enables users to view data in real time and can save storage space"; "HOLAP does not cause a copy of the source data to be stored". Descreve o produto da Microsoft; a classificação geral continua apoiada na Wikipédia (acima).

## Correções da auditoria 06 (22/12/2026)

Páginas baixadas inteiras com `curl` e buscadas por termo (acesso em 22/12/2026), salvo onde dito.

### O que a prova do cargo cobrou (`prova-pge-rs-2021.json`)

Caderno (cópia em agregador) e gabarito definitivo (site da PGE-RS), questões 25 a 28, 34, 36 e 38, gabarito D, C, B, E, A, B, A. O texto das questões não entra no repositório.

### CAP e NoSQL (cap. 12)

- Brewer, palestra PODC, 19/07/2000 — https://people.eecs.berkeley.edu/~brewer/cs262b-2004/PODC-keynote.pdf — "Forfeit Partitions ... Examples: Single-site databases, Cluster databases" (C e A); "Forfeit Availability ... Distributed databases, Distributed locking, Majority protocols". A frase "relacionais tradicionais priorizam C e A" é a resposta oficial da questão 38; o slide de Brewer é o apoio técnico (fala em banco de um só local, não usa a palavra "relacional").
- Elastic, 8.7 — https://www.elastic.co/guide/en/elasticsearch/reference/8.7/documents-indices.html — "Elasticsearch is a distributed document store". A página avisa que não é mais atualizada.
- Cassandra, garantias — https://cassandra.apache.org/doc/latest/cassandra/architecture/guarantees.html — "Cassandra chooses Availability and Partition Tolerance".
- Cassandra, arquitetura — https://cassandra.apache.org/doc/latest/cassandra/architecture/dynamo.html — "Multi-master replication using versioned data and tunable consistency", "consistent hashing"; CQL em .../architecture/overview.html.
- MongoDB — https://www.mongodb.com/docs/manual/replication/ ("The primary node receives all write operations"), .../core/transactions/ ("an operation on a single document is atomic", "multi-document ACID transactions"), .../introduction/ (failover automático, sharding).
- Redis — https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/ (RDB, AOF), https://redis.io/docs/latest/commands/expire/ ("the key will automatically be deleted"), .../management/replication/ ("asynchronous replication" por padrão), https://redis.io/docs/latest/develop/data-types/.
- A posição de MongoDB, Redis e Elasticsearch no CAP não é afirmada: não há fonte oficial conferida.

### DROP, ORDER BY, funções e versões (caps. 06, 07, 11)

- PostgreSQL 16, DROP TABLE — https://www.postgresql.org/docs/16/sql-droptable.html — CASCADE, no caso de chave estrangeira, remove só a restrição.
- PostgreSQL 16, ORDER BY — https://www.postgresql.org/docs/16/queries-order.html — "label or number of an output column".
- MySQL 8.0 (via WebFetch) — drop-table.html ("RESTRICT and CASCADE keywords do nothing"), create-table-foreign-keys.html ("A referenced table can only be dropped after foreign_key_checks is disabled"), select.html ("Use of column positions is deprecated").
- PostgreSQL 11, notas — https://www.postgresql.org/docs/release/11.0/ (procedimentos SQL); 9.6, CREATE TRIGGER — `EXECUTE PROCEDURE`.
- PostgreSQL 16, funções de texto, data e condicionais — functions-string.html, functions-datetime.html, functions-conditional.html.
- Executado no PostgreSQL 16.4 (PGlite): CHECK com IN, ordens de DROP, DROP CASCADE, ORDER BY por posição, CASE, funções de texto e data, `EXECUTE PROCEDURE`, e as alternativas SQL das questões B156 a B188.

### Oracle (caps. 06, 07, 11, 14) — só documentação, nada executado

- 11gR2 SQL Reference — tipos (sql_elements001.htm: VARCHAR2, NUMBER, DATE com hora, CLOB), DUAL (queries009.htm), SYSDATE (functions191.htm), CREATE SEQUENCE (statements_6015.htm), ROWNUM (pseudocolumns009.htm), CREATE SESSION (statements_9013.htm).
- 19c, NVL — https://docs.oracle.com/en/database/oracle/oracle-database/19/sqlrf/NVL.html.
- 11gR2: índices bitmap (e40540/indexiot.htm), nested loops (e41573/optimops.htm), modos do Data Guard (e41134/protection.htm), Flashback Database (e10642/flashdb.htm), ARCHIVELOG (e25494/archredo.htm), rollforward (e40540/startup.htm), V$LOCK (e40402/dynviews_2027.htm), autenticação e autorização (e36292).
- Auditoria unificada no 12c — CREATE AUDIT POLICY (19c) e guia de segurança 12.1; a página "New Features" do 12.1 não foi aberta.
- BRDE 2025 (Fundatec, DBA): só os assuntos dos enunciados; gabarito não conferido.
