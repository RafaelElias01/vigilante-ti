# Fontes da apostila 17 (XP e mapeamento objeto-relacional)

Rascunho escrito em 22/12/2026 por Claude Opus. Todas as páginas abaixo foram lidas nesta data (22/12/2026) com WebFetch, que entrega um resumo da página feito por outro modelo: conferidos os trechos pertinentes, não as páginas inteiras. Citações entre aspas no texto são traduções desses trechos.

## Capítulo 1: XP
- Agile Alliance, glossário "Extreme Programming (XP)": https://www.agilealliance.org/glossary/xp/ (definição, 5 valores, simplicidade e coragem, 12 práticas originais, práticas da 2ª edição, refatoração incorporada ao design incremental, papéis cliente/desenvolvedor/tracker/coach, projeto C3, Kent Beck e Ron Jeffries).
- Ron Jeffries, "What is Extreme Programming?": https://ronjeffries.com/xprog/what-is-extreme-programming/ (equipe inteira, jogo do planejamento com release planning e iteration planning, iterações de duas semanas, releases curtos, testes do cliente, design simples, par, TDD, refatoração com foco em duplicação, integração contínua, propriedade coletiva, padrão de codificação, metáfora, ritmo sustentável).
- Bill Wake, "Overview of Extreme Programming Explained, 2/e" (XP123, 01/02/2005): https://xp123.com/?p=197 (Respeito como valor novo, princípios, práticas primárias e corolárias, ciclo semanal, trimestral, folga, build de dez minutos).
- Birgitta Böckeler e Nina Siessegger, "On Pair Programming" (martinfowler.com, 15/01/2020): https://martinfowler.com/articles/on-pair-programming.html (piloto e navegador, troca regular, ganhos e dificuldades).
- Guia do Scrum 2020: https://scrumguides.org/scrum-guide.html ("propositalmente incompleto", outros métodos podem ser usados, Sprint de um mês ou menos).

## Capítulo 2: ORM
- Hibernate, "What is Object/Relational Mapping?": https://hibernate.org/orm/what-is-an-orm/ (descompasso de impedância e as cinco diferenças).
- Hibernate ORM 6.6, Introduction: https://docs.hibernate.org/orm/6.6/introduction/html_single/Hibernate_Introduction.html (lido em três partes, offsets 0, 100000 e 200000: relação com JPA; três estratégias de herança e SINGLE_TABLE como padrão; @ManyToOne EAGER e coleções LAZY por padrão; recomendação de associações lazy; proxies e LazyInitializationException; dirty checking e flush; contexto de persistência como cache de primeiro nível; N+1; join fetch; batch fetching atenua mas não resolve; subselect; EntityGraph).
- Jakarta Persistence 3.1 (especificação): https://jakarta.ee/specifications/persistence/3.1/jakarta-persistence-spec-3.1 (só os primeiros 100 mil caracteres: toda entidade precisa de chave primária; lado dono e mappedBy; nomes das três estratégias).
- Martin Fowler, catálogo de padrões (PoEAA): https://martinfowler.com/eaaCatalog/ e as páginas activeRecord.html, dataMapper.html, unitOfWork.html, lazyLoad.html, identityMap.html (definições de Active Record, Data Mapper, Unit of Work, Lazy Load e suas 4 formas, Identity Map, Identity Field, Foreign Key Mapping, Association Table Mapping, Table/Row Data Gateway, as três heranças).
- Martin Fowler, "OrmHate" (08/05/2012): https://martinfowler.com/bliki/OrmHate.html (mapeamento difícil, os 80%, alternativas).
- Rails Guides: https://guides.rubyonrails.org/active_record_basics.html (ORM, convenções de nome, id, chave estrangeira, CRUD), https://guides.rubyonrails.org/association_basics.html (seis associações, onde fica a FK, has_many :through x has_and_belongs_to_many, STI com coluna type), https://guides.rubyonrails.org/active_record_querying.html (N+1: 11 consultas contra 2; includes, preload, eager_load, strict_loading).

## PENDENTE (não conferido na fonte; não afirmado como fato no texto, ou dito como prática comum)
- Ano das edições do livro de Beck: a busca indicou 1999 e 2004/2005, mas não li fonte primária; por isso o texto não dá anos.
- Lista dos papéis da 1ª edição de Beck (programador, cliente, testador, tracker, coach, consultor, chefe): não conferida; o texto usa só os 4 da Agile Alliance.
- Tabela de correspondência 1ª x 2ª edição: só "refatoração incorporada ao design incremental" vem da fonte; o resto está marcado no texto como leitura da apostila.
- Valor padrão do fetch de @OneToOne: não conferido; o texto não o afirma.
- Conhecimento geral sem releitura: UNIQUE na FK para 1-1; NULLs e impossibilidade de NOT NULL em coluna de subclasse na tabela única; UNION na tabela por classe concreta; flush não é commit (pode haver rollback).
- As páginas da API Jakarta (InheritanceType, ManyToOne etc.) deram 404; os padrões da JPA foram confirmados só pela documentação do Hibernate.
