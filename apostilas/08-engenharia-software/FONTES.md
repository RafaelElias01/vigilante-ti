# Fontes da Apostila 08 — Engenharia de Software

Material próprio, escrito com palavras dos autores (Opus). Cada fato técnico foi conferido em fonte aberta
com WebFetch em 15/12/2026: guias oficiais (Guia do Scrum 2020, Manifesto Ágil, SWEBOK v4, syllabus CTFL v4.0
do ISTQB, Roteiro de Métricas do SISP 3.0, Pro Git), páginas de normas (prévias e sumários oficiais da ISO e do
IEEE), material de universidades e documentação pública. Cada item traz a URL e um trecho curto da página.
O que não pôde ser conferido está anotado como "NÃO CONFERIDO". Contas conferidas em Python; código Java
compilado e rodado; comandos Git rodados num repositório de teste.

## Versões de referência

| Assunto | Versão usada |
|---|---|
| Scrum | Guia do Scrum 2020 (diferenças de 2017 avisadas no capítulo 03) |
| UML | 2.5.1 (OMG, 2017) |
| Requisitos | ISO/IEC/IEEE 29148:2018 |
| Ciclo de vida | ISO/IEC/IEEE 12207:2017 (a edição 2026 saiu; provas ainda cobram a de 2017) |
| Testes | ISTQB CTFL v4.0 (arquivo v4.0.1, 2024) |
| Qualidade de produto | ISO/IEC 25010:2011 (8 características) e 2023 (9 características) |
| Maturidade | CMMI v1.3 e V2.0/3.0; MPS-SW:2024 (Softex) |
| Métricas | IFPUG CPM 4.3.1; Roteiro de Métricas do SISP 3.0 (2026) |
| Manutenção | ISO/IEC/IEEE 14764:2022 |

## Fontes do Grupo A — Apostila 08 (capítulos 01, 02 e 03)

Todas as páginas abaixo foram abertas com WebFetch nesta sessão (15/12/2026). Trechos curtos e literais.

### 01-fundamentos-e-ciclo-de-vida

- Definição de engenharia de software (IEEE 610.12-1990) — https://sebokwiki.org/wiki/Software_Engineering_(glossary) — "The application of a systematic, disciplined, quantifiable approach to the development, operation, and maintenance of software"
- Conferência da OTAN de 1968 (Garmisch), termo provocativo e "crise do software" — https://arxiv.org/pdf/1805.02742 — "the term software engineering expressed a need rather than a reality"; "what some were even willing to term the 'software crisis'"
- Software = programas + documentação; genérico × sob encomenda — https://www.cs.ccsu.edu/~stan/classes/CS410/Notes26/01-WhatIsSE.html (notas de aula baseadas em Sommerville, 10ª ed.) — "Computer programs and associated documentation"; "developed for a particular customer or may be developed for a general market"
- Quatro atributos essenciais (manutenibilidade, confiança e proteção, eficiência, aceitabilidade) — mesma página — "evolve to meet the changing needs of customers"; "must be acceptable to the type of users for which it is designed"
- Ciência da computação × engenharia de software × engenharia de sistemas — mesma página — "Computer science focuses on theory and fundamentals"; "part of this more general process"
- Custo da evolução maior que o do desenvolvimento — mesma página — "For custom software, evolution costs often exceed development costs."
- Ética: confidencialidade, competência, propriedade intelectual, mau uso — mesma página — "misrepresent your level of competence"
- Quatro atividades fundamentais; dirigido a planos × ágil — https://www.cs.ccsu.edu/~stan/classes/CS410/Notes26/02-SoftwareProcesses.html — "Validation: checking that it does what the customer wants"; "all of the process activities are planned in advance"
- 12207:2017: quatro grupos e lista de processos (2 + 6 + 8 + 14 = 30) — https://cdn.standards.iteh.ai/samples/63712/0bc6d9107eeb46d88dbc7b628b12cf4b/ISO-IEC-IEEE-12207-2017.pdf (prévia oficial da norma, sumário 6.1 a 6.4) — "Agreement processes"; "Technical Management processes"; "Measurement process"; "Quality Assurance process"
- 12207 não impõe modelo de ciclo de vida — mesma prévia, seção 1.4 — "does not prescribe a specific software life cycle model, development methodology, method, modelling approach, or technique"
- 12207: aquisição, fornecimento, desenvolvimento, operação, manutenção e descarte; 2017 substituiu 2008 e foi substituída por 2026 no IEEE — https://standards.ieee.org/standard/12207-2017.html — "during the supply, development, operation, maintenance and disposal of software products"; status "Superseded Standard" (por 12207-2026)
- Apoio (Wikipedia, não única): edição de 2026 com os mesmos quatro grupos — https://en.wikipedia.org/wiki/ISO/IEC_12207 — "agreement, organizational project-enabling, technical management, and technical processes"
- Guia de aplicação da 12207:2017 — https://www.iso.org/es/contents/data/standard/07/76/77698.html?browse=tc — "This document is a guideline for the application of ISO/IEC/IEEE 12207:2017."
- Código de ética ACM/IEEE: 8 princípios e textos de Público, Cliente e empregador, Gestão, Colegas, Si mesmo — https://www.computer.org/education/code-of-ethics — "Software engineers shall act consistently with the public interest."; "shall be fair to and supportive of their colleagues"
- NÃO CONFERIDO: a tabela "Papéis na equipe" (cliente, analista, arquiteto, desenvolvedor, testador, gerente) é descrição didática geral, sem fonte específica aberta.
- NÃO CONFERIDO: tradução oficial em português dos nomes dos grupos da 12207 (usei tradução própria: acordo, organizacionais de habilitação do projeto, gestão técnica, técnicos). Também não conferi o que mudou na edição 12207:2026.

### 02-modelos-de-processo

- Cascata: só quando requisitos bem entendidos; incremental: vantagens e problemas; protótipo descartável; reúso por integração e configuração — https://www.cs.ccsu.edu/~stan/classes/CS410/Notes26/02-SoftwareProcesses.html — "only appropriate when the requirements are well-understood"; "System structure tends to degrade as new increments are added."; "Prototypes should be discarded after development"; "systematic reuse where systems are integrated from existing components"
- Royce (1970): iteração, "faça duas vezes", envolver o cliente — https://cs.huji.ac.il/~feit/sem/se09/Waterfall.pdf (slides de seminário da Hebrew University que resumem o artigo) — "Do It Twice"; "Involve the Customer"; "Design Steps are Never Just Successive"
- Espiral: Boehm 1988, quatro quadrantes, custo acumulado — https://home.cs.colorado.edu/~kena/classes/6448/f98/lectures/lecture03.pdf — "Determine objectives, alternatives, constraints (OAC)"; "Evaluate alternatives, identify, resolve risks"; "Develop, verify next-level product"; "Plan next phases"; "Cumulative cost"
- Espiral dirigida a riscos; cascata como caso especial; marcos LCO/LCA/IOC — https://apps.dtic.mil/sti/pdfs/ADA382590.pdf (Boehm, SEI, 2000) — "a risk-driven process model generator"; "the waterfall model becomes a risk-driven special case of the spiral model"
- RAD: James Martin, 1991; protótipo pode evoluir; limitações — https://www.ibm.com/think/topics/rapid-application-development — "formalized as a particular method by Martin at IBM in his 1991 book"; "often evolves directly into the final product"
- RAD: quatro fases de Martin (apoio) — https://en.wikipedia.org/wiki/Rapid_application_development — "Requirements planning phase"; "User design phase"; "Construction phase"; "Cutover phase"
- RUP: fases e marcos, 6 + 3 disciplinas (workflows), 6 boas práticas — https://www.inf.ed.ac.uk/teaching/courses/seoc/2007_2008/resources/bestpractices.pdf (whitepaper da Rational) — "Lifecycle Architecture"; "Initial Operational Capability"; "Develop software iteratively"; "Use component-based architectures"
- UP: iterativo e incremental, casos de uso, arquitetura, riscos; objetivo da Elaboração (apoio) — https://en.wikipedia.org/wiki/Unified_Process — "iterative and incremental software development process framework"; "the primary goals of Elaboration are to address known risk factors and to establish and validate the system architecture"
- RUP: Rational, IBM desde 2003; objetivo da Concepção; nove disciplinas (apoio) — https://en.wikipedia.org/wiki/Rational_unified_process — "created by the Rational Software Corporation, a division of IBM since 2003"
- NÃO CONFERIDO: o esquema de intensidade das disciplinas por fase (figura do RUP) é simplificação didática do conhecido "gráfico de baleias"; não abri fonte com os valores exatos. Está marcado no próprio esquema como "esquema simplificado".
- NÃO CONFERIDO: a tabela "Quando usar cada modelo" é síntese própria a partir das fontes acima (não há fonte única com essa tabela).
- Evitei de propósito o prazo "60 a 90 dias" do RAD (aparece em livros, mas não achei fonte aberta que o confirmasse).

### 03-metodos-ageis

- 4 valores do Manifesto e frase final; ano 2001 — https://agilemanifesto.org/iso/ptbr/manifesto.html — "Indivíduos e interações mais que processos e ferramentas"; "mesmo havendo valor nos itens à direita, valorizamos mais os itens à esquerda"; "© 2001, os autores acima"
- 12 princípios — https://agilemanifesto.org/iso/ptbr/principles.html — "Software funcionando é a medida primária de progresso."; "Simplicidade--a arte de maximizar a quantidade de trabalho não realizado--é essencial."
- Scrum 2020 em pt-BR: time, Developers, PO, SM, time-boxes, compromissos, pilares, valores — https://ScrumGuides.org/docs/scrumguide/v2020/2020-Scrum-Guide-PortugueseBR-3.0.pdf — "normalmente 10 ou menos pessoas"; "A Daily Scrum é um evento de 15 minutos para os Developers do Scrum Team."; "Compromisso, Foco, Abertura, Respeito e Coragem"; "A Definição de Pronto é uma descrição formal do estado do Incremento"
- Scrum 2020 em inglês: accountabilities, sem subtimes, cancelamento só pelo PO, Planning por quê/o quê/como, refinamento, empirismo e Lean, PO uma pessoa, Daily sem ajuste por tamanho da Sprint, "lightweight framework", autogerenciável — https://www.scrumguides.org/scrum-guide.html — "Only the Product Owner has the authority to cancel the Sprint."; "The Product Owner is one person, not a committee."; "For shorter Sprints, the event is usually shorter."; "Scrum is founded on empiricism and lean thinking"
- Mudanças 2017 → 2020 — https://scrumguides.org/revisions.html — "removed Daily Scrum questions"; "There is now just one Scrum Team focused on the same objective"; "introduces the concept of a Product Goal"; "emphasizes a self-managing Scrum Team"
- Guia 2017: Time de Desenvolvimento, 3 a 9, auto-organizável, 3 perguntas da Daily — https://scrumguides.org/docs/scrumguide/v2017/2017-Scrum-Guide-US.pdf — "The Scrum Team consists of a Product Owner, the Development Team, and a Scrum Master."; "Having more than nine members requires too much coordination."; "Scrum Teams are self-organizing and cross-functional."
- Velocidade é opcional (fora do Guia) — https://www.scrum.org/resources/scrum-glossary — "an optional, but often used, indication of the amount of Product Backlog turned into an Increment"
- XP: valores (5 na 2ª ed.) e práticas — https://agilealliance.org/glossary/xp/ — "communication, simplicity, feedback, courage, and respect"; práticas originais "Planning Game", "Small Releases", "Pair Programming", "40-hour week", "On-site Customer"
- XP 1ª edição: 4 valores — https://www.oreilly.com/library/view/extreme-programming-explained/0201616416/ch07.html — "communication, simplicity, feedback, and courage"
- XP: par, test-first, integração contínua, refatoração, pequenas entregas — https://www.cs.ccsu.edu/~stan/classes/CS410/Notes26/03-Agile.html — "Pair programming involves programmers working in pairs, developing code together."; "constant code improvement (refactoring)"
- Kanban: definição, 3 práticas, WIP, puxar, métricas (Guia do Kanban v2025.5) — https://kanbanguides.org/english/ — "Kanban is a strategy for optimizing the flow of value through a process."; "The number of work items started but not finished."; "The elapsed time between when a work item started and when a work item finished."
- Métricas de fluxo (apoio) — https://www.scrum.org/resources/professional-scrum-kanban-glossary — "The number of work items finished per unit of time."
- Lead time — https://www.scrumalliance.org/glossary/lead-time — "Lead time measures how long it takes for a request to be fulfilled."
- Divergência lead × cycle time — https://martinfowler.com/bliki/CycleTime.html — "in general, I treat “lead time” as a synonym to “cycle time”"; "there isn't any consistency between how people distinguish between them"
- Lean para software: 7 desperdícios, Poppendieck, origem na manufatura (TPS) — https://www.infoq.com/news/2009/08/seven-wastes-intro — "Partially done work"; "Task Switching"; "The TPS publicized 7 primary wastes of manufacturing."
- FDD: Jeff De Luca; funcionalidade de até duas semanas (apoio) — https://en.wikipedia.org/wiki/Feature-driven_development — "initially devised by Jeff De Luca"; "Features should not take more than two weeks to complete"
- Crystal: família por cores conforme tamanho e criticidade — https://www.oreilly.com/library/view/agile-software-development/0321482751/ch13.html — "each has a different color and hardness, corresponding to the project size and criticality"
- Crystal Clear: 3 a 8 pessoas; Cockburn criador — https://www.oopsla.org.splashcon.hosting.acm.org/2006/submission/tutorials/making_your_methodology_crystal_clear_and_more.html — "colocated teams of 3 to 8 people"
- NÃO CONFERIDO: os nomes das cinco atividades do FDD por extenso (a fonte aberta só deu "Develop overall model", "Design by feature" e "Build by feature"; "lista de funcionalidades" e "planejar por funcionalidade" vêm de memória e ficaram no texto só como descrição curta).

### Contas e código

- Contas conferidas em `python3 -I code-A/contas.py` (E006, E022, exemplo de velocidade, E026, E027).
- Não há código Java/Python nos capítulos 01 a 03.

## Fontes do Grupo B (capítulos 04, 05 e 06; questões E031–E060)

Todas as páginas abaixo foram abertas com WebFetch nesta sessão (15/12/2026). Trechos literais curtos.

### 04 — Engenharia de requisitos

- Requisito funcional × não funcional — https://www.cs.ccsu.edu/~stan/classes/CS410/Notes26/04-Requirements.html (notas de aula baseadas em Sommerville, 10ª ed.) — "Statements of services the system should provide" / "Constraints on the services or functions offered by the system"
- Não funcionais de produto, organizacionais e externos — mesma URL — "Requirements which are a consequence of organizational policies and procedures" / "Requirements which arise from factors which are external to the system and its development process"
- Requisito de domínio — mesma URL — "Constraints on the system derived from the domain of operation." / "If domain requirements are not satisfied, the system may be unworkable."
- Requisito de domínio (apoio) — https://ifs.host.cs.st-andrews.ac.uk/Books/SE9/Web/Requirements/DomainReq.html — "Domain requirements reflect the environment in which the system operates"
- Requisito de usuário × de sistema — https://www.cin.ufpe.br/~if682/20111/slidesAulas/06_Requisitos_6x1.pdf (UFPE) — "Declarações de alto nível escritas em linguagem natural." / "Um documento estruturado estabelecendo descrições detalhadas das funções, serviços e restrições."
- Requisito de usuário × de sistema (apoio) — https://homepages.dcc.ufmg.br/~figueiredo/disciplinas/aulas/req-usuario-sistema_v01.pdf (UFMG) — "São descrições mais detalhadas que os requisitos do usuário."
- Não funcional verificável com medida — UFPE 06_Requisitos — "Uma declaração usando alguma medida que pode ser objetivamente testada."
- Processo iterativo — CCSU — "iterative process, in which the following generic activities are interleaved"
- Atividades e técnicas (entrevista, cenários, etnografia, casos de uso) — https://www.cin.ufpe.br/~if682/20111/slidesAulas/07_Processo_Eng_Requisitos_6x1.pdf (UFPE) — "Um analista despende um tempo considerável observando e analisando como as pessoas realmente trabalham."
- Entrevista fechada e aberta — CCSU — "Closed (based on pre-determined list of questions) and open"
- Técnicas de elicitação (SWEBOK v4, seção 2.2) — https://mycourses.aalto.fi/pluginfile.php/2367766/mod_resource/content/3/swebok-v4.pdf (cópia do SWEBOK v4 hospedada pela Aalto University; o sumário dos tópicos foi conferido também em https://www.computer.org/education/bodies-of-knowledge/software-engineering/topics) — "meetings, possibly including brainstorming" / "joint application development (JAD)" / "questionnaires and market surveys" / "exploratory prototyping, including low-fidelity and high-fidelity user interface prototyping" / "observation, where the software engineer studies the work and the environment where the work is being done"
- Verificações de validação (validade, consistência, completude, realismo, verificabilidade) — UFPE 07 — "Os requisitos podem ser implementados com o orçamento e a tecnologia disponíveis?" / "Os requisitos podem ser verificados?"
- Qualidade: não ambíguo, testável, completo, consistente — SWEBOK v4 — "be unambiguous (interpretable in only one way);" / "be testable (quantified), meaning that compliance or noncompliance can be clearly demonstrated;"
- Singular, viável, verificável, necessário, correto — https://www.incose.org/docs/default-source/working-groups/requirements-wg/guidetowritingrequirements/incose_rwg_gtwr_v4_summary_sheet.pdf — "should state a single capability, characteristic, constraint, or quality factor" / "can be realized within entity constraints"
- ISO/IEC/IEEE 29148: 2ª edição (2018) substitui a de 2011 — https://cdn.standards.iteh.ai/samples/72089/62bb2ea1ef8b4f33a80d984f826267c1/ISO-IEC-IEEE-29148-2018.pdf (amostra oficial) — "This second edition cancels and replaces the first edition (ISO/IEC/IEEE 29148:2011)"
- 29148 trata de processos de requisitos — mesma amostra — "specifies the required processes implemented in the engineering activities that result in requirements"
- 29148:2011 substituiu a IEEE 830-1998 — https://standards.ieee.org/ieee/830/1222 — "Superseded by ISO/IEC/IEEE 29148:2011."
- 29148 traz modelos de documento — SWEBOK v4 — "offer templates for requirements documentation"
- Rastreabilidade (definição, para frente, para trás, pré e pós) — https://www.maxwell.vrac.puc-rio.br/28692/28692_3.PDF (PUC-Rio, citando Gotel e Finkelstein) — "capacidade para descrever e acompanhar a vida dos requisitos" / "Liga os requisitos às suas fontes que estão em outros documentos ou pessoas." / "Liga os requisitos para a concepção e implementação de componentes."
- Rastreabilidade (apoio) — UFPE 07 — "A rastreabilidade tem a ver com relacionamentos entre os requisitos, suas fontes e o projeto do sistema"
- Formato da história de usuário — SWEBOK v4 — "The user story format, "As a <user> I want <capability> so that <benefit>""
- 3 Cs — https://ronjeffries.com/xprog/articles/expcardconversationconfirmation — "The card is a token representing the requirement." / "This component is the acceptance test."
- INVEST (Bill Wake, 2003) — https://agilealliance.org/glossary/invest — "“S” mall (so as to fit within an iteration)" / "“T” estable (in principle, even if there isn’t a test for it yet)"
- MoSCoW e 60% de Must — https://www.agilebusiness.org/?p=1907 (Agile Business Consortium) — "These provide the Minimum Usable SubseT (MUST) of requirements which the project guarantees to deliver." / "typically no more than 60% Must Have effort"
- Conta da questão E039 conferida em python3 -I: 400 × 0,6 = 240.

NÃO CONFERIDO: o texto completo da ISO/IEC/IEEE 29148 (norma paga; só sumário e escopo da amostra abriram). A lista de características de requisito usada no capítulo vem do SWEBOK v4 e do guia do INCOSE, não do texto da norma.

### 05 — UML: casos de uso e diagrama de classes

- UML 2.5.1 é a versão formal vigente (dezembro de 2017) — https://www.omg.org/spec/UML/About-UML/ — a página lista "UML 2.5.1" e o documento "formal/17-12-05".
- 14 diagramas, 7 estruturais e 7 comportamentais — https://www.drawio.com/blog/uml-overview.html — "defines 14 different diagram types, organised into two distinct groups."
- 14 diagramas (apoio) — https://en.wikipedia.org/wiki/Unified_Modeling_Language — "UML 2 defines 14 types or kinds of diagrams"
- Duas grandes categorias — https://www.uml-diagrams.org/uml-25-diagrams.html — "UML specification defines two major kinds of UML diagram: structure diagrams and behavior diagrams."
- 14 diagramas, 7+7 (UNICAMP, sobre UML 2.2) — https://www.dca.fee.unicamp.br/cursos/EA871/references/complementos_ea871/linguagens_modelagem.pdf — "Os 14 diagramas especificados na versão 2.2 são divididos em 2 categorias"
- Ator, fronteira (assunto), associação — https://www.uml-diagrams.org/use-case-reference.html — "Standard UML icon for actor is "stick man" icon" / "Subject is presented by a rectangle with subject name in upper corner." / "An association between an actor and a use case indicates that the actor and the use case communicate with each other."
- Generalização entre atores — mesma URL — "Generalization between actors is rendered as a solid directed line with a large arrowhead."
- Include: notação, direção e obrigatoriedade — https://www.uml-diagrams.org/use-case-include.html — "Include relationship between use cases is shown by a dashed arrow with an open arrowhead" / "from the including (base) use case to the included (common part) use case." / "which is required and not optional."
- Extend: notação, opcional, ponto de extensão, condição em nota — https://uml-diagrams.org/use-case-extend.html — "Extend relationship is shown as a dashed line with an open arrowhead" / "Extending use case typically defines optional behavior" / "are optionally shown in a comment note attached to the corresponding extend relationship."
- Ator, include, extend, generalização, fluxos, pré e pós-condição (UFPE) — https://www.cin.ufpe.br/~if716/arquivos20192/ModelagemFuncional-CasodeUso — "Alguém ou alguma coisa (fora do sistema) que interage com o sistema" / "Use extensão quando quiser descrever uma variação do comportamento normal." / "Fluxo onde tudo dá certo: Caminho Feliz!"
- Pré e pós-condição, fluxos alternativos (UNICAMP) — https://www.dca.fee.unicamp.br/%7Egudwin/ftp/ea976/Requisitos.pdf — "Essa pré-condição dirá como e quando o caso de uso começa."
- Notação do diagrama de classes (agregação, composição, generalização, dependência, visibilidade, abstrata, navegabilidade, interface, instância) — https://www.uml-diagrams.org/class-reference.html — "Shared aggregation is shown as binary association decorated with a hollow diamond" / "Composite aggregation is depicted as binary associations with filled black diamond." / "A Generalization is shown as a line with a hollow triangle as an arrowhead" / "A dependency is generally shown as a dashed arrow between two model elements." / "The name of an abstract class is shown in italics." / "Navigable end is indicated by an open arrowhead on the end of an association." / "An interface may be shown using a rectangle symbol with the keyword «interface» preceding the name." / "Interface participating in the interface realization dependency is shown as a circle or ball"
- Visibilidade + - # ~ — mesma URL — "public (+)", "package (~)", "protected (#)", "private (-)"
- Composição: parte some com o todo; cada parte com um único todo — mesma URL e https://uml-diagrams.org/composition.html — "If Folder is deleted, all contained Files are deleted as well." / "Folder could contain many files, while each File has exactly one Folder parent."
- Realização: tracejada com ponta não preenchida — https://www.ibm.com/docs/SS8PJ7_9.7.0/com.ibm.xtools.modeler.doc/topics/creal.html — "a realization is displayed in the diagram editor as a dashed line with an unfilled arrowhead"
- Diagrama de objetos, instância sublinhada — uml-diagrams class-reference — "Objects are rendered as instance specifications, usually on object diagrams." / "simply underlined colon - :"
- Código Java do capítulo e da questão E047 compilados e rodados (code-B/cap05/Protocolos.java, saída "ana@pref.rs 2"; code-B/questoes/Q047.java).

NÃO CONFERIDO: o corpo da especificação UML 2.5.1 da OMG. O PDF oficial (https://www.omg.org/spec/UML/2.5.1/PDF) abriu só até o sumário pelo WebFetch, e o download direto foi recusado pela rede desta sessão. As notações foram conferidas no uml-diagrams.org (que se baseia na especificação 2.4/2.5), na documentação da IBM e em material da UFPE; o sumário da 2.5.1 confirma as seções (7.7 Dependências, 9.9.7 Generalization, 7.8.24 VisibilityKind, 9.9.1 AggregationKind, 10.5.6 InterfaceRealization).
NÃO CONFERIDO: a convenção de nomear caso de uso com verbo no infinitivo (é recomendação de estilo, não regra da norma).

### 06 — UML: sequência, atividades, estados e outros diagramas

- Mensagens síncrona, assíncrona, retorno, criação; execução; destruição; ref — https://uml-diagrams.org/sequence-diagrams-reference.html — "Synchronous Messages are shown with filled arrow head." / "Asynchronous Messages have an open arrow head." / "Reply message to an operation call is shown as a dashed line with open arrow head." / "Create message is shown as a dashed line with open arrowhead (same as reply)" / "The destruction of instance is depicted by a cross in the form of an X at the bottom of a lifeline." / "The interaction use is shown as a combined fragment with operator ref."
- Síncrona espera, assíncrona não; linha de vida; ocorrência de execução — https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-studio-2012/dd409377(v=vs.110) — "The sender waits for a response to a synchronous message before it continues." / "A vertical line that represents the sequence of events that occur in a participant during an interaction"
- Sequência em material de universidade (PUC Minas, Prof. Lesandro Ponciano) — https://lesandrop.github.io/site/teaching/PS/PS-07-DiagramaDeSequencia.pdf — "Emissor fica bloqueado esperando a resposta" / "O x indica que o objeto foi destruído efetivamente"
- Operadores alt, opt, loop, par, break — https://ibm.com/docs/SSRTLW_9.6.0/com.ibm.xtools.sequence.doc/topics/rinteracoperate.html — "An alternative interaction operator represents the logic equivalent of an if-then-else statement." / "An option interaction operator represents the logic equivalent of an if statement." / "A parallel interaction operation indicates that the interaction fragments run concurrently with each other."
- Diagrama de comunicação (numeração; colaboração na UML 1.x) — https://uml-diagrams.org/communication-diagrams.html — "The integer represents the sequential order of the message." / "called collaboration diagram in UML 1.x"
- Nós de atividade (inicial, final, decisão, fusão, bifurcação, junção) — https://learn.microsoft.com/en-us/previous-versions/visualstudio/visual-studio-2013/dd409360(v=vs.120) — "Divides a single flow into concurrent flows." / "Combines concurrent flows into a single flow."
- Final de fluxo × final de atividade; notação de decisão, fusão, fork e join — https://uml-diagrams.org/activity-diagrams-controls.html — "Flow final node is a control final node that terminates a flow." / "Activity final node is a control final node that stops all flows in an activity." / "The notation for a decision node is a diamond-shaped symbol."
- Partições (raias) — https://uml-diagrams.org/activity-diagrams.html — "Activity partition may be shown using a swimlane notation"
- Máquina de estados: rótulo da transição, inicial, final, composto — https://uml-diagrams.org/state-machine-diagrams.html — "transition ::= [ triggers ] [ guard ] [ '/' behavior-expression ]" / "An initial pseudostate is shown as a small solid filled circle." / "A final state is shown as a circle surrounding a small solid filled circle."
- Gatilho, guarda, efeito, entry/do/exit, subestados — https://www.ibm.com/docs/zh-tw/SS8PJ7_9.6.1/com.ibm.xtools.modeler.doc/topics/cstate.html — "A guard condition is a Boolean condition that must be true for a transition to occur." / "The action compartment displays the do, entry, or exit activities that the state may contain."
- Visão geral de interação — https://uml-diagrams.org/interaction-overview-diagrams.html — "UML interaction overview diagram combines elements of activity and interaction diagrams."
- Tempo — https://uml-diagrams.org/timing-diagrams.html — "Timing diagrams focus on conditions changing within and among lifelines along a linear time axis."
- Componentes — https://uml-diagrams.org/component-diagrams.html — "Component diagram shows components, provided and required interfaces, ports, and relationships between them."
- Implantação — https://uml-diagrams.org/deployment-diagrams.html — "Node is shown as a perspective, 3-dimensional view of a cube." / "Artifacts represent concrete elements in the physical world."
- Pacotes — https://uml-diagrams.org/package-diagrams.html — "A package is rendered as a tabbed folder"
- Código Python do capítulo rodado com python3 -I (code-B/cap06/estado.py; saída "Aberto" e "Em análise ['analista atribuído']"); código Java da questão E055 compilado e rodado (code-B/questoes/Q055.java; saída "Novo Pago").

NÃO CONFERIDO: corpo da especificação UML 2.5.1 da OMG (mesmo motivo do capítulo 05). A notação foi conferida nas fontes acima.

### Divergências encontradas entre fontes

- Número de diagramas: draw.io, Wikipedia e o material da UNICAMP (sobre UML 2.2) falam em 14 diagramas (7 + 7). O uml-diagrams.org lista mais entradas (inclui "manifestation", "network architecture", "information flow" e variações de máquina de estados), avisando que algumas não são definidas formalmente na 2.5. O mesmo PDF da UNICAMP diz que a 2.5.1 teria "21 diagramas". O capítulo usa a contagem de 14, a mais cobrada em prova.
- Nome dos tipos de requisito: o SWEBOK v4 não usa "requisito de usuário/de sistema" nem "de domínio" com esses nomes (fala em regras de negócio e no formato "The system shall"); esses termos vêm de Sommerville (UFPE, UFMG, CCSU, St Andrews).
- Lista de características de bom requisito: SWEBOK v4 (não ambíguo, testável, completo, consistente) e INCOSE (C1–C9: necessário, apropriado, não ambíguo, completo, singular, viável, verificável, correto, conforme) não coincidem item a item; o capítulo usa a interseção mais cobrada.
- Validação "realismo" (Sommerville 9ª/10ª) aparece como "exequibilidade" nos slides da UFPE (8ª edição).

## Fontes do Grupo C — Apostila 08 (capítulos 07, 08 e 09; questões E061–E090)

Todas as páginas abaixo foram abertas com WebFetch nesta sessão (15/12/2026). Trechos literais curtos entre aspas.
Código Java do capítulo e das questões: compilado e rodado em `code-C/` (pasta de trabalho, fora do repositório) (saídas conferidas).

### 07 — Orientação a objetos, SOLID e padrões de projeto

- Encapsulamento — https://docs.oracle.com/javase/tutorial/java/concepts/object.html — "Hiding internal state and requiring all interaction to be performed through an object's methods is known as data encapsulation"
- Sobrecarga (parâmetros diferentes; retorno não conta) — https://docs.oracle.com/javase/tutorial/java/javaOO/methods.html — "The compiler does not consider return type when differentiating methods, so you cannot declare two methods with the same signature"
- Sobrescrita e @Override — https://docs.oracle.com/javase/tutorial/java/IandI/override.html — "An instance method in a subclass with the same signature (name, plus the number and the type of its parameters) and return type"
- Polimorfismo / invocação virtual — https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html — "It does not call the method that is defined by the variable's type."
- Classe abstrata × interface — https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html — "Abstract classes cannot be instantiated, but they can be subclassed." / "you can extend only one class, whether or not it is abstract, whereas you can implement any number of interfaces"
- Campos de interface — mesma página — "With interfaces, all fields are automatically public, static, and final"
- SOLID — http://butunclebob.com/ArticleS.UncleBob.PrinciplesOfOod — "A class should have one, and only one, reason to change." / "Derived classes must be substitutable for their base classes." / "Depend on abstractions, not on concretions."
- GRASP (cinco básicos, definições) — https://web.tecgraf.puc-rio.br/~ismael/Cursos/XJavaPadroes/aulas/2-PadroesGRASP/JavaPadroes_2-PadroesGRASP.pdf — "uma medida de quão fortemente uma classe está conectada a outras classes" / "atribuir a responsabilidade do tratamento de um evento do sistema a uma classe"
- GRASP (lista de nove, Larman 2007) — https://leomurta.github.io/courses/es1/aula12a.pdf — lista "Expert", "Creator", "Controller", "Low Coupling", "High Cohesion", "Polymorphism", "Pure Fabrication", "Indirection", "Don't Talk to Strangers"
- GRASP (apoio) — https://en.wikipedia.org/wiki/GRASP_(object-oriented_design) — lista com "protected variations" no lugar de "Don't Talk to Strangers"
- GRASP Especialista/Criador (apoio) — https://www.inf.ufpr.br/andrey/ci062/TapAula12.pdf — lista "Especialista", "Criador", "Alta Coesão", "Baixo Acoplamento", "Controlador"
- Catálogo e grupos dos padrões — https://refactoring.guru/pt-br/design-patterns/catalog — criacionais: Factory Method, Abstract Factory, Builder, Prototype, Singleton (a página lista 22; não traz Interpreter)
- 23 padrões e Interpreter (apoio, Wikipedia) — https://en.wikipedia.org/wiki/Design_Patterns — "23 classic software design patterns" / "Interpreter implements a specialized language."
- Singleton — https://refactoring.guru/pt-br/design-patterns/singleton — "permite a você garantir que uma classe tenha apenas uma instância"
- Factory Method — https://refactoring.guru/pt-br/design-patterns/factory-method — "fornece uma interface para criar objetos em uma superclasse,"
- Abstract Factory — https://refactoring.guru/pt-br/design-patterns/abstract-factory — "permite que você produza famílias de objetos relacionados"
- Builder — https://refactoring.guru/pt-br/design-patterns/builder — "permite a você construir objetos complexos passo a passo."
- Adapter — https://refactoring.guru/pt-br/design-patterns/adapter — "permite objetos com interfaces incompatíveis colaborarem entre si."
- Facade — https://refactoring.guru/pt-br/design-patterns/facade — "fornece uma interface simplificada para uma biblioteca, um framework, ou"
- Decorator — https://refactoring.guru/pt-br/design-patterns/decorator — "permite que você acople novos comportamentos para objetos"
- Composite — https://refactoring.guru/pt-br/design-patterns/composite — "permite que você componha objetos em estruturas de árvores"
- Proxy — https://refactoring.guru/pt-br/design-patterns/proxy — "permite que você forneça um substituto"
- Observer — https://refactoring.guru/pt-br/design-patterns/observer — "permite que você defina um mecanismo de assinatura"
- Strategy — https://refactoring.guru/pt-br/design-patterns/strategy — "permite que você defina uma família de algoritmos,"
- Template Method — https://refactoring.guru/pt-br/design-patterns/template-method — "define o esqueleto de um algoritmo na superclasse"
- Command — https://refactoring.guru/pt-br/design-patterns/command — "transforma um pedido em um objeto independente"
- State — https://refactoring.guru/pt-br/design-patterns/state — "permite que um objeto altere seu comportamento quando seu estado interno muda"
- Refatoração — https://refactoring.com/ — "to restructure software by applying a series of refactorings without changing its observable behavior."
- Code smell — https://martinfowler.com/bliki/CodeSmell.html — "A code smell is a surface indication that usually corresponds to a deeper problem in the system."
- Lista de smells — https://refactoring.guru/refactoring/smells — Bloaters: Long Method, Large Class...; Couplers: Feature Envy...
- Método longo → Extrair Método — https://refactoring.guru/smells/long-method — "To reduce the length of a method body, use Extract Method."
- Classe de dados — https://refactoring.guru/smells/data-class — "contains only fields and crude methods for accessing them (getters and setters)"
- Inveja de recursos → Mover Método — https://refactoring.guru/smells/feature-envy — "A method accesses the data of another object more than its own data."
- (Conferido, não usado no texto final) Classe grande / Lista longa de parâmetros — https://refactoring.guru/smells/large-class e https://refactoring.guru/smells/long-parameter-list
- Exemplo Quadrado × Retângulo (E063): comportamento conferido rodando `code-C/q063/Area.java` (20 e 16).
- E061: saída "Oficio geral" conferida rodando `code-C/q061/Protocolo.java`.

### 08 — Arquitetura de software

- Definição de arquitetura (ISO/IEC/IEEE 15288:2023, 12207) — https://sebokwiki.org/wiki/Architecture_(glossary) — "fundamental concepts or properties of a system in its environment embodied in its elements, relationships"
- Atributos de qualidade, trade-offs, ATAM (SEI/CMU) — https://apps.dtic.mil/sti/pdfs/AD1088515.pdf — "Availability, Interoperability, Modifiability, Performance, Security, Testability, and Usability" / "while potentially inhibiting others" / "is a method for evaluating software architectures relative to quality attribute goals"
- SWEBOK v4: arquitetura e testes como áreas — https://computer.org/education/bodies-of-knowledge/software-engineering/topics — capítulo 2 "Software Architecture"; capítulo 5 "Software Testing Fundamentals"
- Camadas, cliente-servidor, pipe and filter — https://ics.uci.edu/~fielding/pubs/dissertation/net_arch_styles.htm — "each layer providing services to the layer above it and using services of the layer below it" / "a filter must be completely independent of other filters (zero coupling)"
- Pipes and filters — https://learn.microsoft.com/azure/architecture/patterns/pipes-and-filters — "Pipes carry data between filters, while the filters contain the processing logic."
- Publish-subscribe — https://learn.microsoft.com/en-us/azure/architecture/patterns/publisher-subscriber — "the broker retains messages even if one or more receivers are offline"
- Orientada a eventos — https://martinfowler.com/articles/201701-event-driven.html — "the source system doesn't really care much about the response"
- MVC e Presentation Model/MVVM — https://www.martinfowler.com/eaaDev/uiArchs.html — "The controller's job is to take the user's input and figure out what to do with it." / "It's also known as MVVM"
- MVC: visão e controlador falam via modelo — mesma página — "Controller and view should (mostly) not communicate directly but through the model."
- Microsserviços × monólito; SOA/ESB — https://martinfowler.com/articles/microservices.html — "an approach to developing a single application as a suite of small services" / "a monolithic application built as a single unit" / "SOA means too many different things"
- API gateway — https://microservices.io/patterns/apigateway.html — "Implement an API gateway that is the single entry point for all clients." / "Increased response time due to the additional network hop"
- Contêiner — https://docs.docker.com/get-started/docker-concepts/the-basics/what-is-a-container.md — "simply an isolated process with all of the files it needs to run"
- Restrições REST — https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm — "communication must be stateless in nature" / "hypermedia as the engine of application state" / "is only an optional constraint within REST"
- Métodos seguros — https://developer.mozilla.org/en-US/docs/Glossary/Safe%2FHTTP (aponta para RFC 9110, seção safe.methods) — "All safe methods are also idempotent, but not all idempotent methods are safe."
- Métodos idempotentes — https://developer.mozilla.org/en-US/docs/Glossary/Idempotent (aponta para RFC 9110) — "All [safe] methods are idempotent, as well as PUT and DELETE. The POST and PATCH methods are not guaranteed to be idempotent."
- TRACE seguro e idempotente — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/TRACE — tabela "Safe: Yes / Idempotent: Yes", especificação RFC 9110 #TRACE
- PATCH (RFC 5789) — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods/PATCH — "a PATCH request may not always be idempotent"
- Códigos de status (definidos na RFC 9110) — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status — 403: "Unlike 401, the server knows the client's identity." / 201: "typically after POST or some PUT requests"
- RFC 9110 (sumário) — https://www.rfc-editor.org/rfc/rfc9110.html — sumário com "9.2.1 Safe Methods", "9.2.2 Idempotent Methods" e seções 15.x de status
- The Twelve-Factor App (pt-BR) — https://12factor.net/pt_br/ — "Armazene as configurações no ambiente" / "Execute a aplicação como um ou mais processos que não armazenam estado" / "Trate logs como fluxo de eventos"

### 09 — Testes de software (ISTQB CTFL v4.0, arquivo v4.0.1 de 2024-09-15)

- Syllabus oficial — https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf
  - Verificação × validação — "checking whether the system meets specified requirements" / "checking whether the system meets users' and other stakeholders' needs"
  - Erro, defeito, falha — "Human beings make errors (mistakes), which produce defects (faults, bugs), which in turn may result in failures."
  - Sete princípios — "Testing shows the presence, not the absence of defects." ... "Tests wear out." ... "Absence-of-defects fallacy."
  - Desgaste dos testes — "If the same tests are repeated many times, they become increasingly ineffective in detecting new defects"
  - Agrupamento / Pareto — "A small number of system components usually contain most of the defects discovered"
  - Estático × dinâmico — "In contrast to dynamic testing, in static testing the software under test does not need to be executed."
  - Revisões — "A walkthrough, which is led by the author, can serve many objectives" / "A technical review is performed by technically qualified reviewers and led by a moderator." / "In inspections, the author cannot act as the review leader or scribe."
  - Modelo V — "sequential development models (e.g., waterfall model, V-model)"
  - Níveis — componente (unit), integração de componentes, sistema, integração de sistemas, aceite (seção 2.2.1)
  - Sistema — "System testing focuses on the overall behavior and capabilities of an entire system or product"
  - Formas de aceite — "user acceptance testing (UAT), operational acceptance testing," "contractual acceptance testing and regulatory acceptance testing, alpha testing and beta testing."
  - Confirmação e regressão — "Confirmation testing confirms that an original defect has been successfully fixed." / "Regression testing confirms that no adverse consequences have been caused by a change."
  - TDD/ATDD/BDD — "Tests are written first, then the code is written to satisfy the tests" / "usually using the Given/When/Then format"
  - Partição de equivalência — "Equivalence Partitioning (EP) divides data into partitions"
  - Valor limite 2 e 3 valores — "for each boundary value there are two coverage items" / "for each boundary value there are three coverage items: this boundary value and both its neighbors."
  - Tabela de decisão — "A full decision table has enough columns to cover every combination of conditions."
  - Transição de estados — "A state diagram models the behavior of a system by showing its possible states and valid state transitions."
  - Cobertura de instrução — "Coverage is measured as the number of statements exercised by the test cases divided by the total number of executable statements"
  - Ramo (condicional ou incondicional) — "A branch is a transfer of control between two nodes in the control flow graph." / "Branch coverage subsumes statement coverage."
- Datas do v4.0 — https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Release-Notes_v4.0_CHzRtzh.pdf — "released it on April 21, 2023" / "comes into effect on the launch date May 9th, 2023"
- Ciclo TDD — https://martinfowler.com/bliki/TestDrivenDevelopment.html — "Write a test for the next bit of functionality you want to add." / nome do ciclo "Red - Green - Refactor"
- Pirâmide de testes — https://martinfowler.com/bliki/TestPyramid.html — "you should have many more low-level UnitTests than high level BroadStackTests running through a GUI"
- Dublês de teste — https://martinfowler.com/articles/mocksArentStubs.html — "Stubs provide canned answers to calls made during the test" / "objects pre-programmed with expectations which form a specification of the calls they are expected to receive"
- Gherkin em português — https://cucumber.io/docs/gherkin/languages/ — pt: "Dado", "Quando", "Então"
- Teste de fumaça — https://developer.mozilla.org/en-US/docs/Glossary/Smoke_Test — "A smoke test consists of functional or unit tests of critical software functionality."
- Teste de fumaça (apoio) — https://en.wikipedia.org/wiki/Smoke_testing_(software) — "to reveal simple failures severe enough to, for example, reject a prospective software release."
- Contas: 2^3 = 8 (E086), 100·0,02+10 = 12,0 (exemplo do capítulo) conferidos em `python3 -I`; coberturas de E085 conferidas rodando `code-C/q085/Bonus.java`.

### NÃO CONFERIDO

- NÃO CONFERIDO: texto das seções 9.2.1 e 9.2.2 da própria RFC 9110 (rfc-editor.org, httpwg.org e o PDF só abriram até ~120 mil caracteres; o host rfc-editor.org não é acessível pelo terminal). A classificação de métodos seguros/idempotentes veio das páginas do MDN que apontam para a RFC 9110.
- NÃO CONFERIDO: tradução oficial do BSTQB (pt-BR) do CTFL v4.0 — o PDF em português não foi encontrado; os termos "teste de aceite", "integração de componentes", "os testes se desgastam" e "falácia da ausência de defeitos" são minha tradução do syllabus oficial em inglês.
- NÃO CONFERIDO: redação do CTFL v3.1 ("paradoxo do pesticida", "cobertura de decisão") — citada no capítulo só como nome antigo; a página da BCS redirecionou e não abri outra fonte.
- NÃO CONFERIDO: pirâmide de testes dentro do próprio CTFL v4.0 (seção 5.1.6 ficou fora do trecho que abriu); usei Martin Fowler.
- NÃO CONFERIDO: detalhe de que, no MVVM, a visão se liga ao ViewModel por data binding (Fowler só confirma que Presentation Model também é chamado MVVM).
- NÃO CONFERIDO em fonte primária: descrições de "Invenção pura" e "Indireção" (comentário da E069) — só Wikipedia e a lista da UFF.
- NÃO CONFERIDO: Interpreter como 23º padrão do GoF só em Wikipedia (apoio); o refactoring.guru lista 22.

## Fontes do Grupo D (capítulos 10, 11 e 12) — conferidas com WebFetch em 15/12/2026

Formato: item conferido — URL — trecho curto literal (ou "resumo" quando a ferramenta só devolveu paráfrase).

### 10-qualidade-e-maturidade

- ISO/IEC 25010:2011 tem modelo de produto com 8 características e modelo de qualidade em uso com 5; norma retirada (withdrawn) — https://www.iso.org/standard/35733.html — "A product quality model composed of eight characteristics" / "A quality in use model composed of five characteristics"
- ISO/IEC 25010:2023 (edição 2, nov/2023) com 9 características — https://www.iso.org/standard/78176.html — "The product quality model is composed of nine characteristics (which are further subdivided into subcharacteristics)"
- Mudanças da 2023 (prefácio do texto FDIS, amostra oficial) — https://cdn.standards.iteh.ai/samples/78176/73152c170d304f30841d87f101d7c36b/ISO-IEC-FDIS-25010.pdf — "Usability and portability have been replaced with interaction capability and flexibility respectively." Também: safety adicionada com 5 subcaracterísticas (operational constraint, risk identification, fail safe, hazard warning, safe integration); inclusivity, self-descriptiveness, resistance e scalability adicionadas; user interface aesthetics → user engagement; maturity → faultlessness; accessibility dividida em inclusivity e user assistance; demais partes movidas para ISO/IEC 25002 e ISO/IEC 25019.
- Apoio às mudanças de 2023 — https://quality.arc42.org/articles/iso-25010-update-2023 — "Accessibility has been split into inclusivity and user assistance."
- Nomes em português das 8 características de 2011 e das 6 da ISO/IEC 9126 (UFPR) — https://www.inf.ufpr.br/lmperes/2019_1/ci221/trabalhos/trab3/atividadeA/aula_fatores_qualidade_geral_iso9126_25010.pdf — resumo: 9126 = funcionalidade, confiabilidade, usabilidade, eficiência, manutenibilidade, portabilidade; 25010:2011 acrescenta compatibilidade e segurança e renomeia adequação funcional e eficiência de desempenho; qualidade em uso: efetividade, eficiência, satisfação, uso sem riscos, cobertura de contexto.
- Garantia × controle da qualidade (ASQ) — https://asq.org/quality-resources/quality-assurance-vs-control — "part of quality management focused on providing confidence that quality requirements will be fulfilled" (QA) / "part of quality management focused on fulfilling quality requirements" (QC) / "quality assurance relates to how a process is performed or how a product is made"
- Custo da qualidade (ASQ) — https://www.asq.org/quality-resources/cost-of-quality — "Prevention costs are incurred to prevent or avoid quality problems." / "Internal failure costs are costs associated with defects found before the customer receives the product or service."
- Inspeção: papéis e fases (CIn/UFPE) — https://cin.ufpe.br/~processos/TAES3/Livro/00-LIVRO/10-Qualidade%20de%20Produtos%20de%20Software-v6_CORRIDIDO.pdf — "o moderador tem o papel mais crítico no processo de inspeção"; fases: planejamento, visão geral, preparação, reunião, re-trabalho, acompanhamento.
- Walkthrough conduzido pelo autor — https://en.wikipedia.org/wiki/Software_walkthrough — "A walkthrough is normally organized and directed by the author of the technical document." (apoio)
- CMMI-DEV v1.3 (CMU/SEI-2010-TR-033, nov/2010) — https://apps.dtic.mil/sti/pdfs/ADA532839.pdf — "CMMI-DEV contains 22 process areas." / "The two representations are called "continuous" and "staged."" / "The four capability levels are numbered 0 through 3." / "The five maturity levels are numbered 1 through 5." (capacidade: 0 Incomplete, 1 Performed, 2 Managed, 3 Defined; maturidade: 1 Initial, 2 Managed, 3 Defined, 4 Quantitatively Managed, 5 Optimizing)
- CMMI atual (níveis 0 a 5 de maturidade e 0 a 3 de capacidade por área de prática) — https://cmmiinstitute.com/learning/appraisals/levels — "Ad hoc and unknown." (nível 0) / "Maturity levels represent a staged path."
- CMMI 3.0 (ISACA, 6/4/2023), novos domínios — https://www.isaca.org/about-us/newsroom/press-releases/2023/isaca-updates-cmmi-model-with-three-new-domains-that-help-organizations-improve-quality — "Data Management, People Management, and Virtual Work"
- Histórico de versões do CMMI (2.0 em 2018; fim da separação de representações) — https://en.wikipedia.org/wiki/Capability_Maturity_Model_Integration — "the above representation separation was cancelled" (apoio)
- MPS.BR: guia vigente é o Guia Geral MPS de Software:2024 — https://mpsbr.softex.br/guias/ — lista "Guia Geral MPS de Software:2024"
- MPS-SW:2024 publicado em 1º/6/2024, compatível com CMMI 3.0 — https://softex.br/comunicado-01-2024-novas-versoes-mps-sw2024-mps-sv-2024-e-guia-de-avaliacao-2024-2/ — "Esta nova versão estará publicada em 1º de junho de 2024."
- Nomes dos 7 níveis G a A (Gran, citando o Guia 2016; os nomes vêm desde 2005) — https://blog.grancursosonline.com.br/?p=79278557 — "O MR-MPS-SW define sete níveis de maturidade." ; níveis: G Parcialmente Gerenciado, F Gerenciado, E Parcialmente Definido, D Largamente Definido, C Definido, B Gerenciado Quantitativamente, A Em Otimização.
- Mesmos nomes em material da UFMG — https://homepages.dcc.ufmg.br/~figueiredo/disciplinas/aulas/mps-br_v01.pdf — resumo: lista G Parcialmente Gerenciado ... A Em Otimização.
- Processos do MPS-SW:2024 integrados (Engenharia de Requisitos, Gerência de Projetos, Integração do Produto) — https://sol.sbc.org.br/index.php/wamps/article/download/42268/42035/ — "Engenharia de Requisitos, Gerência de Projetos, Integração do Produto"
- REQ com resultados a partir do nível G (Guia 2024) — https://sol.sbc.org.br/index.php/wamps/article/download/33370/33165 — "(A partir do nível G)"
- ISO/IEC 15504 (SPICE) substituída pela ISO/IEC 33001:2015 — https://www.iso.org/standard/54175.html — resumo: 33001:2015 traz a terminologia da família 330xx e substitui ISO/IEC 15504-1:2004 (retirada).
- NÃO CONFERIDO: descrição de revisão informal e de revisão técnica (quem conduz). O capítulo as descreve de forma genérica, sem atribuir a norma.
- NÃO CONFERIDO: lista oficial de processos por nível no Guia Geral MPS de Software:2024 (o PDF não abriu pela página de download da Softex). Por isso o capítulo não lista processos por nível.
- NÃO CONFERIDO: equivalência nível a nível entre MPS.BR e CMMI (não usada no capítulo).

### 11-metricas-e-estimativas

- Contas do capítulo e das questões conferidas em python3 -I: `code-D/contas.py;` (pasta de trabalho, fora do repositório) função de exemplo em code-D/taxa.py (roda e dá 210 e 420).
- Observação: os exemplos de medida/métrica/indicador do capítulo são didáticos; a terminologia formal da ISO/IEC 15939 (medida base, medida derivada) NÃO CONFERIDO.

- Medição, métrica e indicador (CIn/UFPE, citando Pressman) — https://www.cin.ufpe.br/~processos/TAES3/Livro/00-LIVRO/16-Medicao.pdf — "o ato de obter valores de uma característica ou atributo de uma entidade qualquer" / "uma métrica ou um conjunto de métricas que fornecem profundidade na visão do processo"
- Roteiro de Métricas do SISP versão 3.0 (2026) — https://www.gov.br/governodigital/pt-br/contratacoes-de-tic/legislacao/roteiro-de-metricas-3-0.pdf — "Espera-se que este roteiro instituído pela Portaria SGD/MGI nº 3656, de 2026"
- Roteiro 3.0 adota o IFPUG CPM 4.3.1 — mesma URL — "O Manual de Práticas de Contagem (CPM 4.3.1) tem como objetivo mensurar o tamanho funcional"
- AIE é ALI de outra aplicação — mesma URL — "O AIE é obrigatoriamente um ALI de outra aplicação."
- CE sem cálculo — mesma URL — "A lógica de processamento de uma Consulta Externa (CE) não contém fórmula matemática, nem cálculo, nem cria dados derivados."
- Tabelas de complexidade (Tabelas 3, 4 e 5) e contribuição (Tabela 6: ALI 7/10/15, AIE 5/7/10, EE 3/4/6, CE 3/4/6, SE 4/5/7) — mesma URL — "Arquivo Lógico Interno (ALI) 7 PF 10 PF 15 PF" ; resumo da Tabela 3: 1 RLR: baixa/baixa/média; 2–5 RLR: baixa/média/alta; >5 RLR: média/alta/alta (DER 1–19, 20–50, >50).
- SFP no Roteiro 3.0 — mesma URL — "SFP = (QtdEEs + QtdCEs + QtdSEs) x 4,6 + (QtdALIs + QtdAIEs) x 7"
- Contagens indicativa e estimada (NESMA) — Guia de Contagem de Pontos de Função do MP, v1.0, 2015 — https://bibliotecadigital.pre.economia.gov.br/bitstream/777/235/1/GuiadeContagemdePontosdeFuncao.pdf — "tamanho indicativo (pf) = 35 x número de ALIs + 15 x número de AIEs" / "toda função transacional (EE, SE, CE) é avaliada como de complexidade média;"
- NÃO CONFERIDO: se o Roteiro SISP 3.0 ainda traz as contagens indicativa e estimada (nas partes lidas do PDF as palavras "indicativa" e "NESMA" com essas regras não aparecem; NESMA é citada só como método reconhecido). O capítulo atribui essas contagens ao Guia do MP (2015) e diz que o Roteiro 3.0 oferece o SFP como método rápido.
- Pontos de caso de uso (Karner) — https://en.wikipedia.org/wiki/Use_case_points — "TCF = 0.6 + (TF/100)" / "ECF = 1.4 + (-0.03 x EF)" / "UCP = (UUCW + UAW) x TCF x ECF"; casos de uso 1–3 transações = 5, 4–7 = 10, 8+ = 15; atores 1/2/3.
- 20 horas por UCP (Karner) — https://cin.ufpe.br/~joa/menu_options/school/cursos/engsoft/aulas/UseCasePoints.pdf — "Karner proposed a factor of 20 staff hours per use case point for a project estimate."
- COCOMO II.2000 (Manual v2.1, USC, cópia de curso da Univ. of Waterloo) — https://student.cs.uwaterloo.ca/~cs430/CII_modelman2000.0.pdf — "The values of A, B, C, and D in the COCOMO II.2000 calibration are:" "A = 2.94 B = 0.91" "C = 3.67 D = 0.28"; cinco fatores de escala; "seventeen multiplicative cost drivers for the Post-Architecture model"; "There are seven multiplicative cost drivers for the Early Design model."
- Divergência COCOMO: o manual v1.4 (cs.montana.edu/.../modelman.pdf) usa B = 1.01 + 0.01·ΣW (calibração 1997). O capítulo usa só a calibração II.2000 e diz isso.
- Story points e velocidade — https://www.mountaingoatsoftware.com/agile/agile-estimation-estimating-with-story-points — "story points are not just complexity." / "Use velocity to forecast."
- Planning poker — https://mountaingoatsoftware.com/agile/planning-poker — "Each estimator chooses a card privately." / "Everyone reveals at the same time." (cartas 0, 1, 2, 3, 5, 8, 13, 20, 40, 100)
- Complexidade ciclomática (NIST SP 500-235, McCabe e Watson, 1996) — https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication500-235.pdf — "Cyclomatic complexity is defined for each module to be e - n + 2, where e and n are the number of edges and nodes" / "If all decisions are binary and there are pbinary decision predicates, v(G) = p + 1." / "For each module, either limit cyclomatic complexity to 10"
- Fórmula com P componentes — https://en.wikipedia.org/wiki/Cyclomatic_complexity — "P = the number of connected components." / "For a single program (or subroutine or method), P always equals 1;"
- Métricas CK (UFMG) — https://homepages.dcc.ufmg.br/~figueiredo/disciplinas/aulas/metricas-ck_v03.pdf — "Conta o número de subclasses diretas" (NOC) / "Mede o número de métodos que podem potencialmente ser executados em resposta a uma mensagem" (RFC) / "Conta classes chamadas por uma classe" (CBO)
- GQM (Basili, Caldiera, Rombach) — https://www.cs.umd.edu:443/~mvz/handouts/gqm.pdf — "A goal is defined for an object, for a variety of reasons" / "A set of data is associated with every question in order to answer it in a quantitative way."

### 12-configuracao-devops-e-manutencao

- Atividades da GCS no SWEBOK V4 — https://computer.org/education/bodies-of-knowledge/software-engineering/topics — "Software Configuration Identification" / "Software Configuration Change Control" / "Software Configuration Status Accounting" / "Software Configuration Auditing" / "Software Release Management and Delivery"
- Item de configuração, baseline e CCB (CIn/UFPE) — https://www.cin.ufpe.br/~if682/20111/slidesAulas/GerenciaDeConfiguracao_ESS.pdf — "Uma especificação ou produto que foi formalmente revisado e aceito" / "A um conjunto de pessoas (CCB), deve ser dada a autoridade para decidir se uma mudança será ou não implementada"
- Controle de versão centralizado × distribuído (Pro Git pt-BR) — https://git-scm.com/book/pt-br/v2/Primeiros-Passos-Sobre-Controle-de-Vers%C3%A3o — "A mais óbvia é o ponto único de falha que o servidor centralizado representa." / "Cada clone é realmente um backup completo de todos os dados." / "Esses sistemas (como CVS, Subversion e Perforce) possuem um único servidor"
- Merge fast-forward e de três vias (Pro Git pt-BR) — https://git-scm.com/book/pt-br/v2/Ramifica%C3%A7%C3%A3o-Branching-no-Git-Ramifica%C3%A7%C3%A3o-Branching-e-Mesclagem-Merging-B%C3%A1sicas — "Isso é conhecido como um merge commit (commit de mesclagem), e é especial porque tem mais de um pai."
- Rebase (Pro Git pt-BR) — https://git-scm.com/book/pt-br/v2/Ramifica%C3%A7%C3%A3o-Branching-no-Git-Rebase-Rebasing — "Não faça rebase de commits que existem fora do seu repositório" / "ele se parece com um histórico linear"
- Pull request (Pro Git pt-BR) — https://git-scm.com/book/pt-br/v2/GitHub-Contribuindo-para-um-Projeto — "contribuir com as suas alterações de volta ao repositório original criando o que é chamado de Pull Request"
- git pull = fetch + merge (Pro Git pt-BR, apêndice C) — https://git-scm.com/book/pt-br/v2/Appendix-C:-Comandos-do-Git-Compartilhando-e-Atualizando-Projetos — "O comando git pull é basicamente uma combinação de git fetch e git merge"
- Comandos do capítulo 12 (checkout -b, merge fast-forward, merge de três vias, branch -d, tag, switch -c, rebase, clone, push, pull) rodados em repositório de teste em /tmp/git-D.
- GitFlow (Vincent Driessen) — https://nvie.com/posts/a-successful-git-branching-model/ — "May branch off from: develop" / "Must merge back into: develop and master" (release e hotfix); nota de 2020 sugere fluxo mais simples para entrega contínua.
- Trunk-based — https://trunkbaseddevelopment.com/ — "short-lived feature branches are used for code-review and build checking (CI), but not artifact creation or publication"
- Versionamento semântico 2.0.0 — https://semver.org/lang/pt-BR/ — "versão Maior(MAJOR): quando fizer mudanças incompatíveis na API," / "A versão de Correção DEVE ser redefinida para 0(zero) quando a versão Menor for incrementada." / "1.0.0-alpha < 1.0.0"
- Integração contínua (Fowler) — https://martinfowler.com/articles/continuousIntegration.html — "together with their colleagues changes at least daily" ; "nobody has a higher priority task than fixing the build"
- Entrega × implantação contínua (Fowler) — https://martinfowler.com/bliki/ContinuousDelivery.html — "can be released to production at any time" / "In order to do Continuous Deployment you must be doing Continuous Delivery."
- CALMS — https://www.atlassian.com/devops/frameworks/calms-framework — "Culture, Automation, Lean, Measurement, and Sharing" (a página credita a sigla a Jez Humble)
- Três maneiras (The DevOps Handbook, 2ª ed., trecho oficial) — https://itrevolution.com/wp-content/uploads/2022/06/DOHB2_Excerpt.pdf — "The First Way enables fast left-to-right flow of work from Development to Operations to the customer." / "The Second Way enables the fast and constant flow of feedback from right to left"
- ISO/IEC/IEEE 14764:2022 (ed. 3) substitui a ISO/IEC 14764:2006 — https://iso.org/standard/80710.html — "establishes definitions for the various types of maintenance"
- Quatro tipos de manutenção atribuídos à ISO/IEC 14764 (JMU) — https://users.cs.jmu.edu/bernstdh/web/common/lectures/summary_maintenance.php — "Modifications that keep the product usable in a changed/changing production environment" (adaptativa) / "Modifications that correct faults discovered in the development environment before they give rise to failures/symptoms" (preventiva)
- Apoio: https://en.wikipedia.org/wiki/IEEE_1219 — "modification of software performed after delivery to ensure its continuing usability in a changed or changing environment."
- Divergência: para a JMU a perfectiva atende novos requisitos funcionais; para a Wikipedia ela melhora qualidades como desempenho e experiência de uso. O capítulo diz que a perfectiva cobre melhorias e novas funções e avisa da diferença.
- Leis de Lehman em português (UFMG) — https://homepages.dcc.ufmg.br/~figueiredo/disciplinas/aulas/evolucao-software_v01.pdf — "Sistemas devem ser continuamente adaptados ou eles se tornam progressivamente menos satisfatórios"
- Leis de Lehman (anos e tipo E) — https://en.wikipedia.org/wiki/Lehman%27s_laws_of_software_evolution — "its complexity increases unless explicit work is done to maintain or reduce it."
- Engenharia reversa e reengenharia (Chikofsky e Cross, 1990, Georgia Tech) — https://sites.cc.gatech.edu/reverse/bibliography/terminology.html — "create representations of the system in another form or a higher level of abstraction." / "the examiniation and alteration of a subject system to reconstitute it in a new form."
- Dívida técnica (Fowler, metáfora de Ward Cunningham) — https://martinfowler.com/bliki/TechnicalDebt.html — "The extra effort that it takes to add new features is the interest paid on the debt."
- NÃO CONFERIDO: quem cunhou primeiro o CAMS sem o L (a página da Atlassian credita a sigla CALMS a Jez Humble; outras fontes falam em John Willis e Damon Edwards). O capítulo não atribui autoria.
- NÃO CONFERIDO: divisão da ISO/IEC 14764 em "correção" (corretiva + preventiva) e "melhoria" (adaptativa + perfectiva); não usada no capítulo.

## Capítulos 13 a 15 (completar pelo edital PGE-RS 2021, Fundatec, Analista de Informática)

Consultas em 15/12/2026. "Doutrina" marca o que está no texto como conhecimento comum da área, sem trecho literal aberto nesta sessão.

### Capítulo 13: sistemas de informação, análise estruturada e análise essencial
- Análise essencial — https://www.wikiwand.com/en/articles/Essential_Systems_Analysis — "published in 1984 by Stephen M. McMenamin and John F. Palmer" / "a perfect memory, that is infinitely fast and big, and" / "a perfect processor, that is infinitely potent and fast."
- Modelo ambiental, comportamental e tipos de eventos — TCC FURB 2001, https://furb.br/dsc/arquivos/tccs/monografias/2001-1ricardotomelinvf.pdf — "É composto por três componentes: declaração de objetivos, diagrama de contexto e lista de eventos." / "A declaração dos objetivos é uma declaração breve e concisa do sistema." / lista de eventos "é uma lista narrativa dos 'estímulos' que ocorrem no mundo exterior e que o sistema deve responder." / "O modelo comportamental define o comportamento das partes internas do sistema necessárias para interagir com o ambiente." / eventos por fluxo ("a chegada ao sistema de um fluxo de dados enviado por uma entidade externa"), por tempo ("a informação de ter decorrido um determinado intervalo de tempo") e por controle ("a chegada de um fluxo de controle no sistema"), citando Pompilho, 1994. O texto atribui a análise estruturada a Gane e Yourdon, 1979.
- Elementos do DFD — https://lucid.co/pt/diagrama/fluxo-de-dados/simbolos-e-notacao — "um processo é classificado como qualquer atividade que altera fluxos de dados." / "um armazenamento de dados não gera nenhuma operação, apenas mantém dados para acesso posterior." / "a notação Yourdon-Coad utiliza círculos para representar processos." / "a notação Gane-Sarson utiliza retângulos com cantos arredondados."
- Regras do DFD — Unesp, https://moodle.unesp.br/ava/pluginfile.php/24930/mod_resource/content/1/2-NormasParaElaboracaoDiagramaFluxoDados.pdf — "Elaborar o Diagrama de Contexto (Nível 0)" e proibição de ligar entidade externa com entidade externa e depósito com depósito sem processo entre eles.
- Notação do dicionário — https://gist.github.com/dolsup/ec7a8a6ab4f094fedda29c2b044a0cda — "=": "equals, is composed of"; "+": "and, concatenation, sequence"; "[|]": "mutually exclusive or, alternation, selection"; "{}": "repetition, iteration"; "* *": "comment". Nessa fonte ( ) é agrupamento; o texto segue Yourdon, em que ( ) é opcional (Doutrina), e @ como identificador (Doutrina).
- Doutrina: dado, informação e conhecimento; definição e ciclo de SI; SPT, SIG, SAD e SIE; requisito explícito, implícito e normativo; tipos de viabilidade; balanceamento; DFD não mostra decisão; fluxo entidade-depósito sem processo; miniespecificação; nomeação de eventos.

### Capítulo 14: fases do XP, Management 3.0, OKR e os canvas
- Fases do XP — Kent Beck, Extreme Programming Explained, capítulo 21, https://www.oreilly.com/library/view/extreme-programming-explained/0201616416/ch21.html — nomes das fases (Exploration, Planning, Iterations to First Release, Productionizing, Maintenance, Death) / "Preproduction is an unnatural state for a system and should be gotten out of the way as quickly as possible." As descrições das outras fases são Doutrina (a prévia não as mostrou).
- Management 3.0 — https://www.infoq.com/articles/management-30-experiences — "Management 3.0 identifies six views: Energizing People, Empower Teams, Align Constraints" / "Develop Competence, Grow Structure and Improve Everything." / delegation poker, Kudobox e Kudocard, Moving Motivators. Autor e ano do livro (Appelo, 2010) e os sete níveis do delegation poker: Doutrina.
- OKR — https://www.whatmatters.com/faqs/okr-meaning-definition-example — "a collaborative goal-setting methodology used by teams and individuals" / "An Objective is simply what is to be achieved, no more and no less." / KRs "measurable and verifiable" / "3-5 supporting Key Results" / "are quarterly, not annual" / "created by Andy Grove at Intel" / Google "a percentage scale (0.0 - 1.0)". A meta de 0,7 não está nessa página: Doutrina.
- Business Model Canvas — https://en.wikipedia.org/wiki/Business_Model_Canvas — "initially proposed in 2005 by Alexander Osterwalder" / "customer segments, value propositions, channels, customer relationships, revenue streams," / "key resources, key activities, key partnerships, and cost structure."
- Value Proposition Canvas — https://strategyzer.com/canvas/value-proposition-canvas — "Map what customers are trying to get done, what gets in their way, and what they want to achieve." / "the jobs they are trying to get done, the pains they hit along the way" / "the gains they are after" / "Fit is a claim until customers confirm it." Os nomes "aliviadores de dor" e "criadores de ganho" são a tradução usual (Doutrina).
- Project Model Canvas — Governo de Goiás, https://goias.gov.br/administracao/wp-content/uploads/sites/27/2012/09/IT_PM-CANVAS-276.pdf — "criado por José Finocchio em 2013" / "Por quê? O quê? Quem? Como? Quando e quanto?" e os blocos de cada pergunta.
- Doutrina: diferença entre OKR e KPI; SMART; ordem de preenchimento e integração do PM Canvas.

### Capítulo 15: ISO/IEC 15504, áreas do CMMI, testes de desempenho e ferramentas
- ISO/IEC 15504 — https://en.wikipedia.org/wiki/ISO/IEC_15504 — "Software Process Improvement and Capability dEtermination (SPICE)" / "The reference model defines a process dimension and a capability dimension." / níveis 0 "Incomplete process" a 5 "Optimizing process" / "ISO/IEC 15504 has been superseded by ISO/IEC 33001:2015".
- CMMI — https://en.wikipedia.org/wiki/Process_area — "CMMI for Development v1.3 and CMMI for Acquisition v1.3 identify 22 process areas." / tabela com as quatro categorias / nível 2: CM, MA, PMC, PP, PPQA, REQM, SAM. A distribuição das demais áreas por nível e as práticas genéricas e específicas: Doutrina.
- Testes de desempenho — ISTQB CT-PT Syllabus 2018, https://www.istqb.org/wp-content/uploads/2024/11/ISTQB-CT-PT_Syllabus_v1.0_2018.pdf — carga "the ability of a system to handle increasing levels of anticipated realistic loads" / estresse "the ability of a system or component to handle peak loads" / pico "sudden bursts of peak loads" / resistência "stability of the system over a time frame" / escalabilidade "future efficiency requirements" / capacidade "how many users and/or transactions a given system will support".
- PHPUnit — https://docs.phpunit.de/en/11.5/writing-tests-for-phpunit.html — classe que "inherits from PHPUnit\Framework\TestCase"; exemplo testGreetsWithName com assertSame; atributo Test.
- Mocha — https://mochajs.org/ — "Mocha is a feature-rich JavaScript test framework running on Node.js and in the browser". describe, it, ganchos e liberdade de biblioteca de asserção: Doutrina (a página não trouxe os trechos).
- Unit.js — https://unitjs.com/guide/introduction.html — "Unit.js is an assertion library for Javascript, running on Node.js and the browser." / "works with any test runner and unit testing framework like Mocha, Jasmine" / integra Assert, Must.js, Should.js e Sinon.js / exemplo test.string('hello').
- GitLab CI/CD — https://docs.gitlab.com/ci/ — "The .gitlab-ci.yml file defines the stages, jobs, and scripts that make up your CI/CD pipeline" / "Pipelines are made up of stages and jobs" / "Stages define the order of execution." / "Jobs specify the tasks to be performed in each stage." / "Runners are the agents that run your jobs."
- Doutrina: qualidade de código (revisão, linters, SonarQube, cobertura, código limpo); métricas e ferramentas de desempenho; jobs do mesmo estágio em paralelo; blue-green, canário e rollback; MPS.BR compatível com 15504 e 12207; áreas de prática na V2.0.


## Revisão de 22/12/2026 (passo 2, Sonnet): fontes baixadas inteiras com curl

Todas as páginas abaixo foram baixadas inteiras com curl (data de acesso 22/12/2026) e conferidas por busca no texto bruto (grep), não por resumo. Trechos literais entre aspas.

- Guia do Scrum 2020 (HTML em inglês, "a direct port of the November 2020 version"), https://scrumguides.org/scrum-guide.html — "typically 10 or fewer people"; "Only the Product Owner has the authority to cancel the Sprint."; "The Daily Scrum is a 15-minute event for the Developers of the Scrum Team."; "timeboxed to a maximum of eight hours for a one-month Sprint" (Planning); "maximum of four hours" (Review); "maximum of three hours" (Retrospective); "For shorter Sprints, the event is usually shorter."; "The Product Owner is one person, not a committee."; "The moment a Product Backlog item meets the Definition of Done, an Increment is born."; "Scrum Masters are true leaders who serve". A tradução em português do Guia não foi reaberta nesta rodada.
- ISO/IEC/IEEE 12207:2017, prévia oficial do iteh (sumário): https://cdn.standards.iteh.ai/samples/63712/0bc6d9107eeb46d88dbc7b628b12cf4b/ISO-IEC-IEEE-12207-2017.pdf — 6.3.1 a 6.3.8 (8 processos de gestão técnica, incluindo "Configuration Management" e "Quality Assurance") e 6.4.1 a 6.4.14 (14 técnicos); o sumário não tem cláusula de processos específicos de software, o que bate com 2 + 6 + 8 + 14 = 30.
- Conferência da OTAN de 1968, https://arxiv.org/pdf/1805.02742 — "the title was originally chosen ... as being provocative, describing a requirement rather than a reality".
- Código de ética ACM/IEEE, https://www.computer.org/education/code-of-ethics — "2.05. Keep private any confidential information gained in their professional work, where such confidentiality is consistent with the public interest and consistent with the law"; 2.01 ("competence, being honest and forthright about any limitations of their experience and education"); 2.06 ("to violate intellectual property law"); 2.02 ("Not knowingly use software that is obtained or retained ... illegally or unethically"). "Mau uso do computador" não aparece como item do código (vem das notas de Sommerville, citadas acima na seção do capítulo 01).
- Arquitetura em níveis, Microsoft Learn, https://learn.microsoft.com/en-us/azure/architecture/guide/architecture-styles/n-tier — "Layers separate responsibilities and manage dependencies."; "Tiers are physically separated and run on separate machines."; "A traditional three-tier application has a presentation tier, an optional middle tier, and a database tier."; separar em níveis dá "scalability and resiliency but also adds latency from the extra network communication".
- XP, as 12 práticas originais (inclui "Metaphor", "Planning Game", "Coding Standard"), https://agilealliance.org/glossary/xp/ — "The Planning Game Small Releases Metaphor Simple Design Testing Refactoring Pair Programming Collective Ownership Continuous Integration 40-hour week On-site Customer Coding Standard"; "The five values of XP are communication, simplicity, feedback, courage, and respect".
- Duração das iterações do XP: ver apostila 17 (extremeprogramming.org: "iterations of 1 to 3 weeks in length. One week is the best choice"; Jeffries: duas semanas; ciclo semanal na 2ª edição). O texto "uma a quatro semanas" do capítulo 14 saiu: só aparecia num resumo de blog (Medium) e o capítulo 21 do livro de Beck (O'Reilly) devolveu 403, então o número do livro NÃO FOI CONFERIDO.
- OKR, nota do Google, https://www.whatmatters.com/faqs/how-to-grade-okrs — "in grading Aspirational OKRs, Google considers a range of: 0.7 to 1.0 = green" / "0.4 to 0.6 = yellow" / "0.0 to 0.3 = red". "introduced the philosophy to Google's founders in 1999" (https://www.whatmatters.com/faqs/okr-meaning-definition-example); "the latter are quarterly, not annual"; "3-5 supporting Key Results".
- Delegation poker, https://management30.com/practice/delegation-poker/ — "The seven levels of delegation" (Tell, Sell, Consult, Agree, Advise, Inquire, Delegate). Livro Management 3.0 de 2010: https://management30.com/book/ ("From a book in 2010").
- Business Model Canvas, https://en.wikipedia.org/wiki/Business_Model_Canvas — "initially proposed in 2005 by Alexander Osterwalder, based on his PhD work supervised by Yves Pigneur".
- Project Model Canvas, Governo de Goiás, https://goias.gov.br/administracao/wp-content/uploads/sites/27/2012/09/IT_PM-CANVAS-276.pdf — "criado por José Finocchio em 2013, utilizado para auxiliar as equipes nas fases de Iniciação e Planejamento"; "uma única folha de formato A1 e notas autoadesivas, os post-its"; "Specific (específicos) Measurable (mensuráveis) Attainable (atingíveis) Realistic (realistas) Time Bound (temporizáveis)". O texto não menciona PMBOK nem ordem de preenchimento: as duas afirmações saíram do capítulo.
- DFD, Unesp, https://moodle.unesp.br/ava/pluginfile.php/24930/mod_resource/content/1/2-NormasParaElaboracaoDiagramaFluxoDados.pdf — "Não ligar Entidade Externa diretamente com Entidade Externa nem Depósito de Dados a Depósito de Dados sem que possuam um processo entre eles"; "Elaborar o Diagrama de Contexto (Nível 0)". Wikipedia (DFD), https://en.wikipedia.org/wiki/Data-flow_diagram — "A data-flow diagram has no control flow — there are no decision rules and no loops." A regra entidade-depósito e o balanceamento NÃO têm trecho literal nas fontes abertas (doutrina, mantida e sinalizada).
- CMMI V2.0, https://cmmiinstitute.com/learning/appraisals/levels — "Maturity Level 0: Incomplete" a "Maturity Level 5" e níveis de capacidade "Level 0 to Level 3" nas áreas de prática.
- CMMI-DEV 1.3, Organizational Performance Management (OPM) no lugar de OID, https://en.wikipedia.org/wiki/Process_area (apoio).
- MPS.BR, Guia Geral MPS de Software:2016, https://leomurta.github.io/courses/es2/MPS.BR_Guia_Geral_Software_2016-com-ISBN.pdf — "O nível de maturidade G é composto pelos processos Gerência de Projetos e Gerência de Requisitos"; sumário com os níveis "G Parcialmente Gerenciado", "F Gerenciado", "E Parcialmente Definido", "D Largamente Definido", "B Gerenciado Quantitativamente", "A Em Otimização"; "A definição dos processos segue os requisitos para um modelo de referência de processo apresentados na ISO/IEC 15504-2". Os nomes dos níveis no guia de 2024 NÃO foram reabertos (o PDF de 2024 não abriu); a questão E098 deixou de citar o ano.
- ISO/IEC 9126, https://en.wikipedia.org/wiki/ISO/IEC_9126 (apoio; a norma é paga) — "The standard is divided into four parts: quality model external metrics internal metrics quality in use metrics"; lista de 6 características e subcaracterísticas (6 de conformidade; 27 no total). Nomes em português: tradução usual da NBR ISO/IEC 9126-1, NÃO CONFERIDA no texto da norma.
- Mocha, https://mochajs.org/features/hooks/ ("the hooks before() , after() , beforeEach() , and afterEach()") e https://mochajs.org/features/assertions/ ("Mocha allows you to use any assertion library you wish"). PHPUnit 11.5, https://docs.phpunit.de/en/11.5/writing-tests-for-phpunit.html — "The tests are public methods that are named test*". GitLab, https://docs.gitlab.com/ci/pipelines/ — "Stages run in sequence, while the jobs in a stage run in parallel."
- UML 2.5.1: omg.org devolveu 403 (Cloudflare) a todos os acessos do curl; não contornei. Uma busca na web só achou a 2.5.1 (dezembro de 2017, formal/17-12-05) como versão formal vigente; NÃO CONFERIDO no site da OMG.
- Código Java dos capítulos 05, 07 e 09 compilado e executado nesta revisão (JDK 21): saídas `ana@pref.rs 2`; `1100.0` e `1200.0`; `800.0` e `720.0`; `17 -> false`, `18 -> true`, `65 -> true`, `66 -> false`, `12.0`, `2.0`. Python dos capítulos 06 e 11 e comandos Git do capítulo 12: NÃO executados nesta rodada (rodados em 15/12 pelos revisores anteriores).

## Questões novas e complemento (22/12/2026)

- Cap. 10, características e qualidade em uso da 9126 (e E148 a E153): https://pt.wikipedia.org/wiki/ISO/IEC_9126, que transcreve a NBR ISO/IEC 9126-1 — "quatro características: eficácia, produtividade, segurança e satisfação"; definições das subcaracterísticas. Definições das seis características resumidas também de https://en.wikipedia.org/wiki/ISO/IEC_9126. Fontes secundárias: a norma é paga e não foi aberta.

## Correções da auditoria de 22/12/2026 (fontes abertas nessa data)

- Scrum, definição e item não concluído: https://scrumguides.org/scrum-guide.html — "Scrum is a lightweight framework that helps people, teams and organizations generate value through adaptive solutions for complex problems." / "it cannot be released or even presented at the Sprint Review. Instead, it returns to the Product Backlog for future consideration."
- SW-CMM 1.1, níveis e áreas-chave (cap. 10, E160, E161): CMU/SEI-93-TR-024, https://www.sei.cmu.edu/documents/1092/1993_005_001_16211.pdf (seção 3.3 e apêndice A). Nomes em português são tradução própria.
- MPS-SW 2016, processos por nível (cap. 10): Guia Geral MPS de Software:2016, Tabela 8-1, cópia em https://leomurta.github.io/courses/es2/MPS.BR_Guia_Geral_Software_2016-com-ISBN.pdf. A lista do guia de 2024 continua NÃO CONFERIDA.
- CMMI-DEV 1.3, áreas por nível (cap. 10): https://en.wikipedia.org/wiki/Capability_Maturity_Model_Integration (17 áreas do núcleo, apoio) mais as cinco de Engenharia (nível 3) já listadas no cap. 15. O relatório CMU/SEI-2010-TR-033 não abriu nesta data.
- ISO 9000:2015, itens 3.3.6 e 3.3.7 (cap. 10): https://law.resource.org/pub/us/cfr/ibr/inc/iso/iso.9000.2015.pdf — garantia e controle são "part of quality management".
- ISO/IEC 12207:1995, três classes e processos (cap. 01, E170): sumário da norma em https://www.math.unipd.it/~tullio/IS-1/2007/Approfondimenti/12207.pdf (apoio 6.1 a 6.8, organizacionais 7.1 a 7.4) e https://en.wikipedia.org/wiki/ISO/IEC_12207 (cinco primários).
- ISO/IEC 15504, partes, atributos, escala N/P/L/F e usos (cap. 15, E169): https://en.wikipedia.org/wiki/ISO/IEC_15504 (fonte secundária; a norma é paga). Nomes dos atributos em português: tradução própria.
- Unit.js, require e test.assert (cap. 15, E168): https://github.com/unitjs/unit.js — "const test = require('unit.js');".
- Java, classe e método final (cap. 07, E157): https://docs.oracle.com/javase/tutorial/java/IandI/final.html
- Estratégias de troca de sistema (cap. 12, E163): https://workforce.libretexts.org/Courses/Evergreen_Valley_College/Information_Systems_for_Business_2e/10%3A_Information_Systems_Development/10.04%3A_Implementation_Methodologies (doutrina).
- Questões da Fundatec citadas nos capítulos: `provas-fundatec.json` (só assunto e número).
