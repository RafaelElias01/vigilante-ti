# Revisão da apostila 17

Rascunho de 22/12/2026, sem revisão independente ainda; autor: Opus.

## Revisão Opus independente de 2026-12-22

Revisor independente (Opus), que não escreveu o material. Só acrescentei esta seção; nada do conteúdo foi alterado. Fontes lidas nesta data com WebFetch (que entrega resumo/trechos da página, não a página inteira). Gravidade: alta = pode fazer o aluno errar ou o teste do projeto falhar; média = imprecisão que uma banca pode explorar; baixa = ajuste de redação ou de fonte.

### Problemas encontrados

**1. ALTA — `questoes.json`: gabarito em ciclo de 5 (falha a trava do projeto).**
- Onde: sequência das letras certas X001–X024 = `ABCDE CAEBD ACEBD ACEBD AECB`. De X008 a X021 o gabarito repete `E B D A C` a cada 5 questões.
- Medida (refeita com a mesma conta de `apostilas/test/apostila.test.mjs`, linhas 113–118): com passo 5, 10 de 19 pares iguais (0,53; o limite é < 0,5); o "giro" entre questões seguidas é +2 em 13 de 23 (0,57; o limite é < 0,4). Trios repetidos: `EBD` 3 vezes, `BDA` 3, `DAC`, `ACE`, `CEB` 2 cada.
- Cenário de falha: quando a apostila entrar na lista do teste ao ser publicada, `node --test apostilas/test/*.test.mjs` falha com "gabarito se repete a cada 5 questões" e "gabarito em sequência"; e o aluno que perceber o ciclo acerta sem saber.
- Correção proposta: embaralhar a ordem das alternativas de umas 5 questões entre X013 e X021 (ex.: X014, X016, X018, X020) mantendo 4–5 certas por letra, e rodar de novo a conta acima. Os comentários citam as alternativas pelo texto, não pela letra, então não precisam mudar.

**2. MÉDIA — cap. 1, tabela "XP e Scrum", linha "Papéis": contradiz a apostila 08.**
- Trecho atual: "Papéis | Product Owner, Scrum Master, Developers" na coluna "Scrum (Guia 2020)"; o exemplo diz "O ciclo e os papéis vêm do Scrum".
- Fonte: o Guia 2020 fala em accountabilities: "the Developers, the Product Owner, and the Scrum Master" (https://scrumguides.org/scrum-guide.html). A apostila 08, cap. 3, linhas 77 e 139, ensina "Guia 2020: ... responsabilidades, não papéis".
- Correção: trocar o rótulo por "Responsabilidades (o Guia 2020 não usa 'papéis')" e, no exemplo, "o ciclo e as responsabilidades vêm do Scrum".

**3. MÉDIA — cap. 1 (tabela XP x Scrum, "Ciclo") e comentário de X008: duração da iteração do XP estreita demais.**
- Trecho atual: tabela "iterações curtas (semana ou duas)"; X008: "o XP usa iterações curtas, de uma ou duas semanas".
- Fonte: Jeffries descreve "two-week 'iterations'" (https://ronjeffries.com/xprog/what-is-extreme-programming/); a 2ª edição tem Weekly Cycle (Wake, https://xp123.com/?p=197); a apostila 08, cap. 14, linha 53, traz "ciclos de uma a quatro semanas" do livro de Beck. O próprio parágrafo do cap. 1 (linha 104) reconhece a faixa de 1 a 4.
- Cenário: banca afirma "no XP as iterações duram de 1 a 4 semanas" (certo pelo livro) e o aluno marca errado por ter gravado "uma ou duas".
- Correção: tabela "iterações curtas (em geral 1 ou 2 semanas; o livro de Beck admite 1 a 4)"; no X008, "o XP usa iterações curtas, em geral de uma a duas semanas".

**4. MÉDIA — cap. 2, exemplo dos 50 processos e pseudo-código do N+1: `includes` apresentado como junção.**
- Trecho atual: "Resolve-se buscando o relator junto, com junção (join fetch na JPA ou includes no Rails)"; no pseudo-código, a solução "em SQL, algo como: SELECT l.*, a.* FROM livro l LEFT JOIN autor a ...", logo depois de dizer que o guia do Rails usa `includes` e dá 2 consultas.
- Fonte: Rails Guides, Active Record Query Interface: com `includes` o exemplo executa "just 2 queries": `SELECT books.* FROM books LIMIT 10` e `SELECT authors.* FROM authors WHERE authors.id IN (1,...,10)`; só `eager_load` usa "LEFT OUTER JOIN" (https://guides.rubyonrails.org/active_record_querying.html).
- Cenário: questão "o includes do Rails sempre gera um LEFT OUTER JOIN" e o aluno marca certo.
- Correção: no exemplo, "buscando o relator junto: join fetch na JPA (uma consulta com junção) ou includes no Rails (em geral uma 2ª consulta com IN)"; no pseudo-código, mostrar as duas formas: "1 consulta com JOIN (join fetch, eager_load) ou 2 consultas, a 2ª com WHERE id IN (...) (includes/preload)".

**5. BAIXA — cap. 1, tabela "A 2ª edição mudou os nomes": a ressalva diz menos do que a fonte já listada diz.**
- Trecho atual: "só a da refatoração é dita pela fonte; as outras são leitura desta apostila" (e o item igual em FONTES.md, PENDENTE).
- Fonte: Bill Wake (já em FONTES.md) faz a correspondência: Energized Work é "a reinterpretation of '40-hour week' and 'sustainable pace'"; Collective Ownership "Now called Shared Code"; Planning Game vira Quarterly Cycle e Weekly Cycle; On-site Customer fica em Sit Together, Whole Team e Real Customer Involvement (https://xp123.com/?p=197, seção que compara com a 1ª edição; o WebFetch entregou essa parte resumida, não literal).
- Correção: cabeçalho "Correspondência na 2ª edição, segundo Bill Wake (XP123, 2005) e a Agile Alliance"; acrescentar "sentar juntos" na linha do cliente presente; "Histórias" na linha do jogo do planejamento é leitura da apostila (Wake fala só nos ciclos): marcar isso ou tirar. Atualizar o PENDENTE do FONTES.md.

**6. BAIXA — cap. 2, herança: falta o "opcional" da JPA e o "TABLE_PER_CLASS sem superclasse" de X016.**
- Fonte: Jakarta Persistence 3.1, seção 2.13: "Support for the table per concrete class inheritance mapping strategy is optional in this release" (https://jakarta.ee/specifications/persistence/3.1/jakarta-persistence-spec-3.1). Hibernate: TABLE_PER_CLASS "Not very popular" e associações para a superclasse não têm restrição de chave estrangeira (https://docs.hibernate.org/orm/6.6/introduction/html_single/Hibernate_Introduction.html).
- Correção: no "Contra" da tabela por classe concreta, acrescentar "suporte opcional na especificação JPA; associação para a superclasse fica sem FK". No comentário de X016, trocar a justificativa "Repete atributos herdados (não normalizada)" (discutível: repetir colunas em tabelas diferentes não fere forma normal) por "não permite FK para a superclasse e é a menos indicada pelo Hibernate quando importam restrições". O gabarito (JOINED) continua certo.

**7. BAIXA — cap. 2, "O Rails usa tabela única (STI)": absoluto demais.**
- Fonte: Rails Guides, Association Basics: além de STI, "Delegated types solves the Single Table Inheritance (STI) problem of table bloat via `delegated_type`" (https://guides.rubyonrails.org/association_basics.html).
- Correção: "Para herança, o Rails traz pronta a tabela única (STI) ... ; como alternativa, oferece delegated types (delegated_type)".

**8. BAIXA — cap. 2, tabela do descompasso, linha "Associações", coluna do banco.**
- Trecho atual: "chave estrangeira, que se consulta nos dois sentidos com junção". A página do Hibernate diz só "relational databases represent associations via foreign keys" (https://hibernate.org/orm/what-is-an-orm/). O complemento é verdadeiro (conhecimento geral), mas não é da fonte citada no parágrafo ("A documentação do Hibernate aponta cinco diferenças"). Sugestão: marcar como observação da apostila ou cortar. Na linha "Navegação", corrigir a concordância: "é preciso fazer poucas consultas SQL".

**9. BAIXA — cap. 2, lado dono na JPA: falta a regra que liga ao 1-N.**
- Fonte: JPA 3.1, seção 2.10: "The many side of one-to-many / many-to-one bidirectional relationships must be the owning side". Sugestão: acrescentar essa frase depois do mappedBy; amarra com "FK no lado N" e é ponto clássico de prova.

**10. BAIXA — FONTES.md: duas afirmações sobre o que foi lido não batem com a fonte.**
- "Jakarta Persistence ... nomes das três estratégias": nos primeiros 200 mil caracteres a especificação descreve as estratégias por extenso (single table per class hierarchy, joined subclass, table per concrete entity class), sem os nomes SINGLE_TABLE/JOINED/TABLE_PER_CLASS e sem dizer qual é o padrão. Os nomes e o padrão vêm da documentação do Hibernate (que confirma: "We don't need to explicitly specify @Inheritance(strategy=SINGLE_TABLE), since that's the default").
- Correção: ajustar a linha da JPA em FONTES.md.

**11. BAIXA — cap. 1, tabela das 12 práticas: única linha sem o nome em inglês.** "Semana de 40 horas, depois ritmo sustentável" → acrescentar "(*40-hour week*; depois *Sustainable Pace*)", como nas outras linhas (a Agile Alliance usa "40-hour week").

### Contradições e repetições com outras apostilas
- Contradição real: item 2 (papéis x responsabilidades, apostila 08 cap. 3) e item 3 (duração da iteração, apostila 08 cap. 14).
- Repetições esperadas e coerentes: XP resumido na apostila 08 cap. 3 (valores, "respeito entrou na 2ª edição"); TDD vermelho-verde-refatorar na apostila 08 cap. 9; ORM classe→tabela, FK no lado do `belongs_to` e N+1 com `includes` na prévia 14 cap. 3. Nada se contradiz nesses pontos.
- Apostila 06: não trata ORM nem Hibernate; as remissões aos caps. 3 e 10 conferem com os nomes dos arquivos.

### Conferido e correto (com a fonte)
- XP: definição "the most specific of the agile frameworks regarding appropriate engineering practices", C3 em meados dos anos 1990, Beck e Jeffries, 5 valores, "what is the simplest thing that will work?", coragem "effective action in the face of fear", as 12 práticas originais (nomes e ordem), refatoração "incorporated into the practice of Incremental Design", 4 papéis com tracker opcional e coach muitas vezes externo (Agile Alliance).
- Jeffries: release planning (cliente apresenta, programadores estimam), iterações de duas semanas, testes de aceitação automatizados definidos pelo cliente, "simple but always adequate design", par "at the same machine", refatoração com foco em duplicação, build várias vezes por dia, "any pair of programmers can improve any code at any time", padrão de codificação, metáfora como sistema comum de nomes, ritmo sustentável.
- Wake: respeito novo, 14 princípios (o capítulo cita 8, todos da lista), as 13 práticas primárias, as corolárias Real Customer Involvement e Shared Code, ciclo semanal, trimestral por temas, folga, build de dez minutos.
- Par: piloto no teclado, navegador observando, "Switch keyboard and roles regularly", pausas, estilos, reuniões, integração de novatos (Böckeler e Siessegger).
- Scrum 2020: "purposefully incomplete", "Various processes, techniques and methods can be employed", 5 valores, Sprint "one month or less", PO ordena o backlog e é o único que cancela a Sprint (confirma o comentário de X010).
- Valores em comum XP/Scrum = coragem e respeito: conferido pelas duas listas.
- ORM: definição do descompasso e as 5 diferenças com os nomes e conteúdos certos (Hibernate). Fowler: Active Record, Data Mapper ("needn't know even that there's a database present"), Table/Row Data Gateway, Unit of Work (e "lots of very small database calls"), Identity Map, Identity Field, Foreign Key Mapping, Association Table Mapping, as 3 heranças, Lazy Load e suas 4 formas ("four main varieties"). OrmHate: "hard", mudanças dos dois lados, "avoid 80% of that is worthwhile", 80–90% e a parte final que exige quem entenda de banco, as duas alternativas.
- Hibernate 6.6: SINGLE_TABLE padrão; JOINED "best option when we care a lot about constraints and normalization"; @ManyToOne EAGER ("very unfortunate misfeature"), @OneToMany/@ManyToMany LAZY; "All associations should be set fetch=LAZY"; LazyInitializationException; contexto como cache de 1º nível, "must not be shared between multiple threads or between concurrent transactions"; dirty checking; os 3 momentos do flush; N+1; batch fetching "might mitigate ... won't solve"; "truly correct solution is to fetch associations using joins"; join fetch e EntityGraph; Hibernate inspirou e implementa a JPA.
- JPA 3.1: "Every entity must have a primary key"; lado dono "determines the updates to the relationship in the database"; inverso com mappedBy.
- Rails: Book→books, PK inteira `id`, FK `singularized_table_name_id`, Active Record do Rails implementa o padrão de Fowler; FK na tabela de quem declara belongs_to; has_many :through x HABTM; STI com coluna `type`, Car em `vehicles`, subclasses sem tabela; N+1 = 1 + 10 = 11 consultas, com includes 2; preload uma consulta por associação; eager_load com LEFT OUTER JOIN.
- Aspas: as 4 frases entre aspas do texto ("qual é a coisa mais simples que vai funcionar?", "ação eficaz diante do medo", "propositalmente incompleto", e "infeliz" no X020) correspondem ao que as fontes dizem. Nenhuma atribui à fonte algo que ela não diz.

### NÃO verificado (PENDENTE)
- Detalhe da descrição do Cliente ("o que construir, critérios de aceitação, ordem de entrega"): a Agile Alliance confirma "all of the business decisions"; a lista detalhada não veio no trecho lido.
- Padrão de fetch de @OneToOne e o padrão de herança no texto da própria especificação JPA (só pelo Hibernate).
- "Não dá para pôr NOT NULL em coluna de subclasse na tabela única", UNIQUE na FK do 1-1, UNION na tabela por classe concreta, "flush não é commit": conhecimento geral sem releitura (o FONTES.md já declara).
- Ano das edições do livro de Beck e os papéis da 1ª edição (o FONTES.md já declara).

### Questões: gabaritos refeitos
- Resolvi as 24 por conta própria antes de comparar: acertei as 24; todos os gabaritos estão certos.
- Alternativas erradas: todas inequivocamente erradas. Ressalvas de redação: X004 (b) "o navegador é sempre o mais experiente" — o artigo de Böckeler e Siessegger, no estilo strong-style, diz que o navegador "is usually the person much more experienced"; a alternativa continua errada pelo "nunca devem ser trocados", mas o comentário "não há regra de que o navegador seja o mais experiente" pode citar essa exceção. X016 (c): ver item 6.
- Certa mais longa (estritamente): 8 de 24 (X003, X005, X010, X011, X015, X022, X023, X024), 33%; 1 empate no maior tamanho (X004). Abaixo do limite de 45% do teste do projeto, mas acima do ideal (cerca de 20%): vale encurtar a certa em 2 ou 3 delas.
- Distribuição: A 5, B 5, C 5, D 4, E 5 (boa). Problema de sequência: item 1.

### Resumo
- Afirmações técnicas conferidas na fonte: todas as listadas em "Conferido e correto" e nos 11 itens (não fiz contagem afirmação por afirmação; as fontes conferidas foram 16 páginas: Agile Alliance, Jeffries, Wake, Böckeler/Siessegger, Guia do Scrum, Hibernate "what is ORM", Hibernate 6.6 Introduction (3 partes), Jakarta Persistence 3.1 (2 partes), catálogo de Fowler + Lazy Load, Data Mapper e Unit of Work, OrmHate, e 3 Rails Guides).
- Com problema: 11 itens acima (1 alto, 3 médios, 7 baixos); nenhum erro de conteúdo grave no texto, e os problemas médios são de precisão e de coerência com a apostila 08. O resto do conferido está correto.
- PENDENTES: 4 grupos (lista acima).
- Gabaritos refeitos: 24 de 24, todos acertados e iguais ao campo `correta`.

### Correção aplicada em 22/12/2026 (achado 1, alto)
As alternativas de X008 a X021 foram reordenadas (a certa trocou de lugar com outra alternativa; texto e comentários não mudaram, pois citam o texto e não a letra). Novo gabarito: A B C D E C A E B C E D A C A D B D B B C E C B. Conferido com a mesma conta de `apostilas/test/apostila.test.mjs`: repetição por passo no máximo 0,25 (limite 0,5) e "giro" no máximo 0,30 (limite 0,4). Os demais achados (2 a 4 e os baixos) continuam como propostas, sem alteração no texto.

### Correções de texto aplicadas em 22/12/2026 (após o /code-review do PR 45)
Aplicadas: `includes` do Rails deixa de ser apresentado como junção (achado 4); "papéis" do Scrum passa a "responsabilidades" no Guia 2020 (achado 2); iteração do XP "em geral 1 ou 2 semanas, Beck admite 1 a 4" (achado 3); justificativa de X016 trocada (não diz mais "não normalizada"); suporte a TABLE_PER_CLASS opcional na JPA 3.1; Rails também oferece delegated types; concordância na tabela do descompasso. Ainda como proposta, sem aplicar: atribuição da tabela 1ª x 2ª edição a Wake, linha "40 horas" sem nome em inglês, texto de FONTES.md sobre os nomes das estratégias da JPA, e a certa estritamente mais longa em 8 de 24 questões.

## Revisão Opus 2026-12-22 (apostila 17, passo 2)

Revisor independente (Opus), revisão completa como prova. Método: todas as fontes baixadas inteiras com `curl` (texto bruto, não resumo do WebFetch) e conferidas por grep: Agile Alliance (glossário XP), Ron Jeffries, Bill Wake (XP123, 2005), extremeprogramming.org (Don Wells: iterative, overtime, pair, collective, metaphor, customer, standards), Böckeler e Siessegger, Guia do Scrum 2020, Hibernate "What is ORM", Hibernate ORM 6.6 Introduction (inteira, 318 mil caracteres), **Jakarta Persistence 3.1 inteira** (1,1 milhão de caracteres), Fowler (catálogo PoEAA, Active Record, Data Mapper, Unit of Work, Lazy Load, Identity Map, OrmHate) e Rails Guides v8.1.4 (basics, associations, querying). Detalhe de cada trecho em `FONTES.md`.

### Pendências da revisão anterior: resolvidas
- **Tabela 1ª x 2ª edição**: Wake tem a correspondência literal (seção "First Edition Practices"). A tabela foi refeita com as 12 práticas, atribuída a Wake. Antes → depois: "Jogo do planejamento → Histórias, ciclo semanal e ciclo trimestral" (leitura da apostila) → "ciclo trimestral e ciclo semanal" (Wake não cita Histórias); "40 horas → Trabalho energizado" → "trabalho energizado e, em parte, folga"; "Cliente presente → Equipe inteira; envolvimento real" → "sentar juntos, equipe inteira e envolvimento real do cliente"; entraram releases curtos, metáfora (quase some), testes, par/integração contínua e padrão de codificação.
- **Linha "40 horas"**: agora "(40-hour week), depois ritmo sustentável (Sustainable Pace)"; a pegadinha ganhou "revê-se o escopo ou o prazo" (extremeprogramming.org, overtime).
- **FONTES.md sobre a JPA**: a revisão anterior escreveu que a especificação não traz os nomes SINGLE_TABLE/JOINED/TABLE_PER_CLASS nem o padrão. **Estava errado** (leu só os primeiros 200 mil caracteres): a seção 11.1.24 traz `enum InheritanceType { SINGLE_TABLE, JOINED, TABLE_PER_CLASS }` e "If the Inheritance annotation is not specified ... the SINGLE_TABLE mapping strategy is used". FONTES.md reescrito; o capítulo agora cita a especificação como fonte do padrão.
- **Certa mais longa**: era 8 de 24 (33%); agora 4 de 28 (14%). Alternativas erradas alongadas em X005, X010, X022, X024 e X023; certa de X023 encurtada; comentários atualizados com o texto novo.

### Corrigido (antes → depois)
1. Cap. 1, iteração (parágrafo, tabela XP x Scrum, comentário de X008): "o livro de Beck admite de 1 a 4" (não conferido no livro) → Jeffries 2 semanas; Wells 1 a 3, uma semana é a melhor; 2ª edição semanal; o "1 a 4" da apostila 08 aparece como "não conferido aqui".
2. Cap. 1, papéis: "O XP define poucos papéis" → "quase não define papéis" (a Agile Alliance: "does not really establish specific roles"); cliente ganhou "quanto gastar" e "todas as decisões de negócio"; tracker "muitas vezes um dos desenvolvedores", métricas com horas extras. Pendência antiga da lista do cliente: resolvida (Agile Alliance lista as quatro decisões).
3. Cap. 1: 1ª edição com 4 valores; princípios "14, na lista de Wake"; primárias x corolárias (Wake) e exemplos de corolárias; item novo na caixa de atenção.
4. Cap. 2, descompasso: "chave estrangeira, que se consulta nos dois sentidos com junção" (não é da fonte) → "chave estrangeira"; objetos ganham "nem sempre o código mostra a multiplicidade"; navegação com "controlar a latência" (Hibernate).
5. Cap. 2, pseudo-código do N+1: só mostrava JOIN depois de dizer que `includes` dá 2 consultas → mostra as duas formas (JOIN; 2 consultas com IN). Texto do `includes`: "não é, por si só, uma junção" → escolhe entre preload e LEFT OUTER JOIN conforme a consulta (vira junção com `where` na tabela associada ou `references`), como diz o guia.
6. Cap. 2, herança: tabela única "não dá NOT NULL" agora com a fonte (JPA 2.13 exige colunas de subclasse anuláveis; Hibernate); tabela por classe concreta: acrescentado "aceita NOT NULL", "sem FK para a superclasse", "não portável"; JOINED: junções também nas consultas da hierarquia e lentidão em hierarquia profunda (JPA).
7. Cap. 2, carga: faltava `@OneToOne` (EAGER pela especificação; era pendente) e o fato de LAZY ser só dica ao provedor. X020 passou a citar a especificação no enunciado e o @OneToOne no comentário.
8. Cap. 2, 1-1 com UNIQUE: "(prática comum)" → fonte Hibernate. Lado dono: acrescentadas as três regras da JPA 2.10 (achado 9 da revisão anterior).
9. Cap. 2, OrmHate: misturava "80% do código" com "o restante pede quem entenda de banco" → separa os 80–90% dos problemas de mapeamento (parte final exige especialista) dos 80% de código repetitivo.
10. X004: comentário "não há regra de que o navegador seja o mais experiente" → ressalva do strong-style (Böckeler e Siessegger).
11. X016: justificativa da errada TABLE_PER_CLASS "não privilegia restrições por subclasse" (falso: ela aceita NOT NULL, diz o Hibernate) → "aceita NOT NULL, mas não é normalizada, exige UNION e fica sem FK para a superclasse". Gabarito (JOINED) continua único: só ela é normalizada.

### Acrescentado (completude frente ao programa "mapeamento objeto-relacional")
- Linha "Embedded Value / @Embeddable" no mapeamento básico (granularidade).
- Seção nova "JPA na prática": anotações (@Entity, @Table, @Id, @GeneratedValue com AUTO/IDENTITY/SEQUENCE/TABLE/UUID, @Column, @Transient, @Embeddable), os quatro estados da entidade com esquema SVG novo (renderizado e conferido em imagem), persist/remove/merge/detach, cascade, JPQL e HQL. Tudo da especificação JPA 3.1 e do Hibernate 6.6.
- Questões novas: X025 (Wake: propriedade coletiva → código compartilhado), X026 (merge de entidade desanexada), X027 (lado dono no 1-N), X028 (JPQL). Total 28 (13 no cap. 1, 15 no cap. 2).

### Questões: conferência
- As 24 antigas resolvidas de novo: gabaritos certos; nenhuma com duas defensáveis; nenhuma "todas as anteriores". Gabarito final: ABCDECAEBCEDDACADBDBBCECBAEA (A 6, B 6, C 6, D 5, E 5).
- Scrum não repetido (está na 08); Scrum aparece só na comparação.

### Testes
- `node --test test/previas.test.mjs`: 5 de 5 passaram.
- `node --test --test-name-pattern="17-xp-orm" apostilas/test/apostila.test.mjs`: 1 de 1 passou (posição e tamanho).
- `conferirCapitulo` (de `apostilas/gerar.mjs`) e `validarBanco`: sem erros; os dois capítulos têm SVG com `<title>` (cap. 2 agora tem dois).

### Continua NÃO verificado (e por quê)
- "Uma a quatro semanas" do livro de Beck e os anos das edições: páginas do livro na O'Reilly exigem login; busca achou só fontes secundárias, que divergem. Fica marcado como não conferido.
- Papéis da 1ª edição de Beck: mesmo motivo; o texto não os usa.
- "Flush não é commit": dedução (Hibernate + transação da apostila 06), sem frase literal na fonte.
- Contradição a avisar fora desta pasta: a apostila 08, cap. 14, afirma "ciclos de uma a quatro semanas" (doutrina lá); não editei a 08.

## Pendente: revisão dos capítulos de aprofundamento (22/12/2026)

Os capítulos 03 e 04 e questões X029 a X048 foram escritos por Claude Sonnet 5.6 e passaram só pelas conferências automáticas (formato, equilíbrio do gabarito e test/previas.test.mjs). Falta revisão independente de fatos.

## Auditoria de 24/12/2026 (Claude Sonnet)

- Questões: as 48 resolvidas às cegas, 48 iguais ao gabarito.
- Corrigido, cap. 3: "a gestão fixa duas e a equipe determina a terceira" vinha depois de quatro variáveis; agora diz que só três se negociam (escopo, recursos, tempo), como em Don Wells.
- Corrigido, cap. 2: a linha Row Data Gateway estava sem exemplo.
- Conferido nas páginas (WebFetch): planninggame, iterationplanning, releaseoften, velocity, spike, unittests (Don Wells); orphanRemoval (Jakarta Persistence 3.1); update em massa sem @Version (Vlad Mihalcea, fonte secundária).
- Sem conferir nesta rodada: userstories e functionaltests de Don Wells (site sem resposta); seção 4.10 e a de versão da especificação (a leitura da página corta antes).
- Em aberto: X040, X041, X046, X047 e X048 repetem o ponto de X026, X023, X028, X027 e X018; só 4 questões fáceis em 48 e poucas no estilo de assertivas; os capítulos não têm quadro "errado → certo".

## Estilo da banca, 24/12/2026 (Claude)

- Questões novas: X049 a X060 (em cada capítulo, 2 fáceis e 1 de afirmativas I, II e III). O banco passa de 48 para 60.
- Trocadas (repetiam X026, X023, X028, X027 e X018): X040 (cascade ALL), X041 (estratégia padrão de @GeneratedValue), X046 (remove em desanexada), X047 (bloqueio pessimista), X048 (cache de segundo nível). Isso fecha o item em aberto da auditoria desta data.
- Quadro "Pegadinhas: errado → certo" nos quatro capítulos, no lugar da lista simples que havia antes do resumo, sem afirmar frequência da banca.
- Fonte nova anotada em FONTES.md (cache de segundo nível).
- Testes: `node --test test/previas.test.mjs apostilas/test/estilo.test.mjs apostilas/test/textos-base.test.mjs`: 8 de 8. Equilíbrio (`apostilas/modelo/equilibrio.mjs`) sem problemas; a certa é a mais longa em 2/16, 2/18, 4/13 e 2/13 por capítulo.
- Não rodado: `apostilas/test/apostila.test.mjs` e `gerar.mjs` (faltam dependências); a aparência dos quadros não foi conferida em imagem.
- Sem revisão independente das 17 questões novas ou trocadas.
