# Revisão independente da Apostila 08 (Engenharia de Software)

Data: 15/12/2026. Dois revisores (Opus) que não escreveram o material, cada um com metade da apostila.

Resultado geral: **0 divergências** nas 120 questões resolvidas às cegas; **17 correções** (9 na primeira
metade, 8 na segunda), nenhuma em gabarito. Depois da revisão, a posição da resposta certa foi sorteada de
novo (2 de cada posição por capítulo, sem repetir em seguida e sem sequência fixa no banco inteiro); o texto
da alternativa certa de cada questão foi conferido por script antes e depois do sorteio.

## Revisão independente R1 — Apostila 08 (Engenharia de Software), capítulos 01 a 06 e questões E001–E060

Data: 15/12/2026. Revisor: R1 (não escreveu o material).

### Como fiz

1. **Às cegas.** Abri só `cego-A.json`, sem gabarito. Resolvi as 60 questões e gravei `rev-R1/minhas-respostas.json` (texto da alternativa escolhida) e `rev-R1/notas-cegas.md` antes de abrir `q-A.json`, `q-B.json` ou `questoes.json`.
   - Contas em `python3 -I`: 30 − 2 − 6 − 8 = 14 (E006); 8 + 4 + 3 = 15 h (E022); média 28 e 140 ÷ 28 = 5 (E026); 13 − 2 = 11 e 13 − 6 = 7 (E027); 0,6 × 400 = 240 (E039).
   - Código Java das questões E047 e E055 compilado e rodado em `rev-R1/code/` (E055 imprime `Novo Pago`).
   - Código dos capítulos 05 (Java, saída `ana@pref.rs 2`) e 06 (Python, saída `Aberto` e `Em análise ['analista atribuído']`) extraído do HTML, compilado e rodado.
2. **Comparação.** Comparei pelo texto da alternativa com `q-A.json` e `q-B.json`.
3. **Leitura.** Li os 60 comentários e os 6 capítulos inteiros. Conferi fontes por amostragem com WebFetch (3 ou mais itens por capítulo). Extraí os 16 SVG para `rev-R1/svg/`, renderizei com `soffice` (perfil `/tmp/lo-R1`) em `rev-R1/png/` e olhei cada imagem.
4. **Correção.** Capítulos editados direto nos HTML (cópia dos originais em `rev-R1/orig/`; scripts das edições em `rev-R1/edits*.py`). Questões em `rev-R1/questoes-corrigidas.json` (as 60, mesmo formato e mesmas posições da certa). `node checar.mjs rev-R1/questoes-corrigidas.json <capítulos 01-06>` → `ok (6 capítulos, 60 questões)`.

### Resultado às cegas

- **0 divergências** entre as minhas 60 respostas e o gabarito dos escritores.
- Não achei questão com duas certas nem errada defensável. Pontos que anotei e que se sustentam:
  - E005: "processos de apoio" existia na 12207:2008; o enunciado fixa 2017, então a única certa é gestão técnica.
  - E016: IBM fala em 5 fases (inclui "testing and feedback"), mas o enunciado fixa as 4 fases de James Martin (1991), e nenhuma alternativa traz a lista de 5.
  - E030: há duas listas de Poppendieck (2003 e 2006), mas a alternativa certa (programação em par) não está em nenhuma; as erradas estão nas duas (handoffs = "motion (hand offs)" em 2003).
  - E032: lei também é origem de requisito não funcional "externo" (Sommerville), mas "externo" não está entre as alternativas.
  - E048: alguns autores chamariam de fluxo alternativo; a única opção cabível é fluxo de exceção.

### Correções feitas

1. **Capítulo 06 — esquema da máquina de estados (notação UML errada na figura).** O pseudoestado inicial dentro do estado composto "Em análise" estava desenhado antes do retângulo do composto no SVG e ficava **escondido** pelo fundo; aparecia só uma seta solta entrando em Triagem. Movi o círculo para depois do retângulo, afastei Triagem e Parecer para a seta não encostar no círculo e subi o rótulo "concluir" para perto da seta. Renderizado e conferido.
   Fonte: https://uml-diagrams.org/state-machine-diagrams.html — "An initial pseudostate is shown as a small solid filled circle."
2. **Capítulo 06 — texto.** "Estado inicial: círculo cheio" → "Início (pseudoestado inicial): círculo cheio". Na UML o inicial é pseudoestado, não estado.
   Fonte: mesma página — "An initial pseudostate is shown as a small solid filled circle."
3. **Questão E060 — comentário com fato impreciso.** Dizia que "losangos e barras são do diagrama de atividades". A máquina de estados também usa losango (pseudoestado de escolha) e barra grossa (fork/join). Reescrevi: estados são retângulos arredondados, transições são setas; losango e barra existem na máquina de estados, mas como escolha e bifurcação/junção, nunca como estado ou transição. A resposta não muda.
   Fonte: https://uml-diagrams.org/state-machine-diagrams.html — "A choice pseudostate is shown as a diamond-shaped symbol." / "The notation for a fork is a short heavy bar."
4. **Capítulo 03 — Lean (versão não dita).** O capítulo dava a lista de 7 desperdícios do livro de 2006 sem dizer a edição; a lista de 2003 é diferente (processos extras, espera, movimento). Acrescentei "livro de 2006" e uma frase com a lista de 2003.
   Fontes: https://www.pearson.com/store/p/implementing-lean-software-development-from-concept-to-cash/P200000009108/9780321437389 (publicado em 7/9/2006); https://www.infoq.com/news/2009/08/seven-wastes-intro — "Relearning/Rework", "Handoffs", "Delays"; https://en.wikipedia.org/wiki/Lean_software_development (apoio) — "Extra Processes", "Waiting", "Motion (hand offs)", livro de 2003.
5. **Questão E030 — comentário.** Acrescentei que a lista citada é a de 2006, qual era a de 2003 e que programação em par não é desperdício em nenhuma das duas. Mesmas fontes do item 4.
6. **Capítulo 03 — esquema do Scrum (contradição com o texto).** O fluxo desenhava Review e Retrospective depois do Incremento, fora da elipse da Sprint, enquanto o texto diz que a Sprint contém todos os eventos. Acrescentei a linha "Review e Retrospective ficam dentro da Sprint" (viewBox 340 → 360) e ajustei o `<title>`. Renderizado e conferido.
   Fonte: https://ScrumGuides.org/docs/scrumguide/v2020/2020-Scrum-Guide-PortugueseBR-3.0.pdf — "incluindo Sprint Planning, Daily Scrums, Sprint Review e Sprint Retrospective, acontece dentro de Sprints."
7. **Capítulo 03 — tamanho do Scrum Team.** "Scrum Team de até 10" e "time de até 10" (tabela 2017 × 2020 e resumo) viraram "normalmente 10 ou menos". O Guia 2020 não fixa teto; "até 10" pode virar pegadinha.
   Fonte: Guia do Scrum 2020 pt-BR (URL acima) — "normalmente 10 ou menos pessoas".
8. **Capítulo 02 — RUP.** "as 9 disciplinas ocorrem em todas [as fases]" → "atravessam as fases, com esforço maior ou menor em cada iteração". A frase anterior contradizia o próprio esquema do capítulo (modelagem de negócio quase nula na construção e na transição).
   Fonte: https://www.inf.ed.ac.uk/teaching/courses/seoc/2007_2008/resources/bestpractices.pdf — "repeats them with various emphasis and intensity at each iteration".
9. **Capítulo 01 — esquema da 12207.** O rótulo "Necessidades das partes" ficava truncado e sem sentido; trocado por "Partes interessadas" (o `<title>` já trazia o nome completo).

Total: **9 correções** (7 nos capítulos 01, 02, 03 e 06; 2 em comentários de questões, E030 e E060). Nenhuma alternativa, enunciado ou gabarito mudou.

### Fontes conferidas nesta revisão (WebFetch, 15/12/2026)

- Cap. 01: https://standards.ieee.org/standard/12207-2017.html (status "Superseded Standard", substituída pela 12207-2026; confirma a frase do capítulo); https://www.cs.ccsu.edu/~stan/classes/CS410/Notes26/01-WhatIsSE.html ("For custom software, evolution costs often exceed development costs."); https://www.computer.org/education/code-of-ethics ("Software engineers shall act consistently with the public interest.").
- Cap. 02: whitepaper RUP (Edimburgo, URL acima; fases, marcos, 6 + 3 disciplinas, 6 boas práticas); https://www.ibm.com/think/topics/rapid-application-development ("formalized ... in his 1991 book"; RAD pouco indicado para software crítico e sistemas grandes); https://apps.dtic.mil/sti/pdfs/ADA382590.pdf ("a risk-driven process model generator").
- Cap. 03: Guia do Scrum 2020 pt-BR (time-boxes, "Apenas o Product Owner tem autoridade para cancelar a Sprint"); https://kanbanguides.org/english/ (v2025.5; 3 práticas; WIP, Throughput, Work Item Age, Cycle Time; o Guia não define lead time); InfoQ e Pearson (Lean).
- Cap. 04: https://www.agilebusiness.org/?p=1907 ("not to exceed 60% Must Have effort"); https://ronjeffries.com/xprog/articles/expcardconversationconfirmation ("The card is a token representing the requirement.", 2001); busca sobre a 29148: há um projeto ISO/IEC/IEEE DIS 29148 (nova edição em elaboração, https://www.iso.org/standard/94091.html, só na lista de resultados da busca); a 29148:2018 segue vigente, como diz o capítulo.
- Cap. 05: https://www.omg.org/spec/UML/About-UML/ (UML 2.5.1, dezembro de 2017, formal/17-12-05; nenhuma versão mais nova listada); https://www.uml-diagrams.org/class-reference.html (losangos, triângulo, visibilidades, itálico); https://www.uml-diagrams.org/use-case-include.html ("required and not optional").
- Cap. 06: https://uml-diagrams.org/sequence-diagrams-reference.html ("Asynchronous Messages have an open arrow head."); https://uml-diagrams.org/state-machine-diagrams.html (inicial, final, escolha, fork/join, sintaxe da transição); https://uml-diagrams.org/activity-diagrams-controls.html ("Merge should not be used to synchronize concurrent flows.").

Fontes novas (não estavam em fontes-A/B): Pearson (data do livro de 2006), Wikipedia "Lean software development" (apoio, lista de 2003), uml-diagrams.org/activity-diagrams-controls (já citada por B) e o resultado de busca da ISO sobre a 29148 em revisão.

### O que segue não conferido

- Corpo da especificação UML 2.5.1 da OMG (o PDF não abre inteiro aqui); a notação foi conferida no uml-diagrams.org.
- Texto integral das normas ISO/IEC/IEEE 12207:2017 e 29148:2018 (pagas); o conteúdo da 12207:2026 não foi conferido.
- Tradução oficial em português dos grupos da 12207 (tradução própria dos escritores).
- Tabela "Papéis na equipe" (cap. 01), tabela "Quando usar cada modelo" (cap. 02) e intensidades do esquema do RUP: sínteses didáticas sem fonte única.
- Nomes completos das 5 atividades do FDD (cap. 03).
- Observação de renderização: no esquema de atividades do cap. 06, o `soffice` não desenha a ponta de seta (marker) da `polyline` que volta de "Corrigir pedido" ao nó de fusão; o SVG tem `marker-end` correto e navegadores desenham. Não alterei.

## Revisão R2 — Apostila 08 (Engenharia de Software), capítulos 07 a 12 e questões E061–E120

Data: 15/12/2026. Revisor independente R2 (não escreveu o material).

### Como fiz

1. **Às cegas.** Abri só `cego-B.json` (60 questões sem gabarito). Resolvi todas e gravei
   `rev-R2/minhas-respostas.json` antes de abrir qualquer gabarito. Anotações por questão em
   `rev-R2/notas-cegas.json`.
   - Java da E061 e da E085 compilado e rodado em `rev-R2/code/Main.java`. Saída: `Oficio geral` e `15 0`.
   - Contas refeitas em `python3 -I`: E101 = 73 PF; E104 = 255 PF; E106 = 14 − 11 + 2 = 5; E107 = média 30, 210 ÷ 30 = 7 sprints; E086 = 2³ = 8.
2. **Comparação.** Abri `q-C.json` e `q-D.json` e comparei pelo texto da alternativa.
   Enunciados e alternativas estão iguais aos do `cego-B.json`.
3. **Leitura.** Li os 60 comentários e os 6 capítulos inteiros.
   - Refiz as contas dos distratores dos comentários (E101: 79/69/77/71; E104: 195/315/210/57; E107: 6/8). Todas batem.
   - Código dos capítulos: extraí os `<pre>`, compilei e rodei (`rev-R2/code/cap*`).
     - Folha: 1100.0 e 1200.0. Carne: 800.0 e 720.0.
     - Inscricao: 17 false, 18 true, 65 true, 66 false, 12.0 e 2.0.
     - taxa.py roda.
     - COCOMO: 2,94 × 10^1,10 = 37,01.
     - Os comandos git do cap. 12 rodaram num repositório de teste: deu "Fast-forward" e a tag criada.
   - SVG: extraí os 16 esquemas, renderizei com soffice (perfil /tmp/lo-R2) e olhei cada PNG.
   - Fontes: conferi por amostragem as de `fontes-C.md` e `fontes-D.md` com WebFetch, pelo menos 3 por capítulo (lista abaixo).
4. **Correções.**
   - Os capítulos foram corrigidos direto nos HTML. As versões anteriores estão em `rev-R2/original/`.
   - As questões corrigidas estão em `rev-R2/questoes-corrigidas.json`.
   - `node checar.mjs rev-R2/questoes-corrigidas.json <caps 07–12>` → `ok (6 capítulos, 60 questões)`.

### Resultado às cegas

**0 divergências em 60 questões.** Em todas, a alternativa que escolhi é a do gabarito.
Não achei questão com duas certas nem errada defensável.

Pontos de atenção, que não exigiram mudança:
- E075: a certa ("O controlador") é curta e sem aposto, e as erradas têm aposto. Não entrega a resposta.
- E090: mock × spy segue Meszaros (Fowler). O enunciado fala em "programado para esperar", o que define o mock.
- E100: "revisão informal" também caberia, mas não está entre as alternativas.

### Correções feitas (8)

1. **Cap. 12, Manutenção. Faltava a manutenção aditiva da ISO/IEC/IEEE 14764:2022.**
   - O capítulo citava a edição 2022, mas dava só os "quatro tipos" e tratava a função nova como divergência entre autores.
   - A edição 2022 define a manutenção aditiva (acrescentar funções ou recursos) e a emergencial.
   - Mudanças:
     - Nova linha "Aditiva (2022)" na tabela.
     - O parágrafo de atenção agora diz que a 2022 chama a função nova de aditiva, que livros a põem na perfectiva ou falam em evolutiva, e cita a emergencial.
     - O resumo agora diz "a 14764:2022 acrescenta a aditiva".
   - Fonte: https://cdn.standards.iteh.ai/samples/80710/9a26fc3a1a464fa286fb85d6c1eeed31/ISO-IEC-IEEE-14764-2022.pdf
     - "modification of a software product performed after delivery to add functionality or features to enhance the usage of the product" (3.1.2)
     - "unscheduled modification performed to temporarily keep a system operational, pending corrective maintenance" (3.1.5)
   - Apoio: https://standards.iteh.ai/catalog/standards/iso/70aa2449-ac83-46d7-84c2-fe73a5a2efcc/iso-iec-ieee-14764-2022
2. **Cap. 12, manutenção preventiva.**
   - O texto dizia "corrigir falhas latentes antes de virarem falhas". É circular e mistura falha com defeito, ao contrário do cap. 09.
   - Agora: "corrigir defeitos latentes antes que causem falhas em produção". A atenção agora diz "preventiva trata defeito latente, antes que cause falha".
   - Fonte: mesmo PDF da 14764:2022, 3.1.10: "to correct latent faults in the software product before they occur in the live system".
3. **E117 (comentário).**
   - "falhas latentes" virou "defeitos latentes antes que causem falhas".
   - Foi acrescentado que a 14764:2022 chama a inclusão de funções de aditiva. O gabarito não muda: adaptativa.
   - Fonte: a mesma do item 1.
4. **Cap. 12 e E116 (comentário), hotfix no GitFlow.**
   - Foi acrescentada a exceção de Driessen: se houver um release aberto, o hotfix é mesclado nele em vez do develop. O gabarito segue: main e develop.
   - Fonte: https://nvie.com/posts/a-successful-git-branching-model/ — "when a release branch currently exists, the hotfix changes need to be merged into that release branch, instead of `develop`".
5. **Cap. 07, tabela classe abstrata × interface.**
   - "pode ter estado comum (não static, não final)" dava a entender que a classe abstrata não pode ter atributos static ou final. Virou "pode ter atributos de instância (estado), além de static e final".
   - Nova linha "Métodos": na classe abstrata, abstratos e concretos; na interface, abstratos e, desde o Java 8, também default e static.
   - Fonte: https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html — "with abstract classes, you can declare fields that are not static and final" / "all methods that you declare or define (as default methods) are public".
6. **Cap. 08, esquema monólito × microsserviços.**
   - As setas do API gateway para Protocolo e Tributos são curtas (cerca de 15 px). A ponta, em escala do traço, ficava maior que a linha e parecia apontar para o gateway.
   - O marcador agora usa `markerUnits="userSpaceOnUse"`, com 9 px. Renderizei de novo e conferi.
7. **Cap. 10, esquema ISO/IEC 25010 2011 × 2023.**
   - A legenda dizia "cinza: igual nas duas versões", mas as caixas que não mudaram são azul e verde claras. Só a linha que as liga é cinza.
   - Agora: "linha cinza: mesmo nome nas duas". Renderizei de novo.
8. **Cap. 10 (revisão técnica), cap. 09 (formas de aceite) e E094/E106 (comentários).** Pequenos acertos:
   - Cap. 10: a revisão técnica era "conduzida por pares técnicos", o que contradizia o cap. 09. Agora é "um moderador", com revisores qualificados.
     - Fonte: https://www.istqb.org/wp-content/uploads/2024/11/ISTQB_CTFL_Syllabus_v4.0.1.pdf — "A technical review is performed by technically qualified reviewers and led by a moderator."
   - Cap. 09: foi acrescentado o aceite regulatório.
     - Fonte: mesmo syllabus — "contractual acceptance testing and regulatory acceptance testing".
   - E094: a frase confusa "quem conduz pelo autor é o walkthrough" virou "a revisão conduzida pelo autor é o walkthrough".
   - E106: o distrator 4 (E − N + 1) agora explica que essa fórmula só vale depois de acrescentar a aresta virtual da saída para a entrada.
     - Fonte: https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication500-235.pdf — "Cyclomatic complexity is defined for each module to be e - n + 2".

Posições das certas não mudaram: 2 de cada por capítulo, nenhuma repetida em seguida, e a certa é a mais longa em até 3 por capítulo. O checar.mjs dá ok.

### Fontes conferidas nesta revisão (WebFetch, 15/12/2026)

- Cap. 07:
  - Oracle, abstract.html (trecho acima).
  - refactoring.guru/smells/feature-envy — "A method accesses the data of another object more than its own data."
  - butunclebob.com PrinciplesOfOod — "A class should have one, and only one, reason to change."
  - Também conferido para a CBO: eli.sdsu.edu CS 696 — "CBO = fan-out of a class". Por isso mantive "quantas outras classes ela usa".
- Cap. 08:
  - Tese de Fielding — "thus is only an optional constraint within REST".
  - microservices.io/patterns/apigateway.html — "the single entry point for all clients" e "additional network hop".
  - 12factor.net/pt_br — títulos dos 12 fatores (Configurações, Processos, Logs...).
- Cap. 09:
  - Syllabus CTFL v4.0.1: tipos de revisão, níveis, formas de aceite e 7 princípios ("Tests wear out.").
  - Fowler, mocksArentStubs — "Spies are stubs that also record some information".
  - Fowler, TestPyramid — "many more low-level UnitTests than high level BroadStackTests".
- Cap. 10:
  - Amostra FDIS ISO/IEC 25010 (iteh) — "Usability and portability have been replaced with interaction capability and flexibility respectively." / "Accessibility has been split into inclusivity and user assistance."
  - ISACA, 6/4/2023 — "three new model domains—Data Management, People Management, and Virtual Work".
  - Softex, comunicado 01/2024 — "Esta nova versão estará publicada em 1º de junho de 2024."
  - mpsbr.softex.br/guias — lista o "Guia Geral MPS de Software:2024".
  - ASQ — "QC is a subset of the QA activities". Isso confirma a frase do capítulo.
- Cap. 11:
  - Roteiro de Métricas SISP 3.0 (gov.br) — "Portaria SGD/MGI nº 3656, de 2026" e a fórmula do SFP.
  - Guia de Contagem de PF do MP, v1.0 (04/2015) — "tamanho indicativo (pf) = 35 x número de ALIs + 15 x número de AIEs" e "toda função transacional (EE, SE, CE) é avaliada como de complexidade média".
  - Manual COCOMO II.2000 — "A = 2.94 B = 0.91".
  - NIST SP 500-235 — "For each module, either limit cyclomatic complexity to 10".
- Cap. 12:
  - Amostra da ISO/IEC/IEEE 14764:2022 (definições 3.1.1 a 3.1.10).
  - Pro Git pt-BR, Rebase — "Não faça rebase de commits que existem fora do seu repositório".
  - nvie.com, GitFlow (exceção do hotfix).

Fontes novas, que não estavam nos arquivos dos escritores:
- Amostra e catálogo da ISO/IEC/IEEE 14764:2022 (iteh).
- Comunicado ISACA sobre os domínios já existentes (Development, Services, Supplier Management, Security, Safety).
- eli.sdsu.edu (CBO).

### O que segue NÃO CONFERIDO

- Nomes dos 7 níveis no próprio Guia Geral MPS de Software:2024.
  - O PDF não abre: o download da Softex tem botão "#", e o host está bloqueado no terminal.
  - Os nomes (G Parcialmente Gerenciado … A Em Otimização) vêm de fontes que citam guias anteriores (Gran, UFMG). O comunicado da Softex não anuncia mudança de níveis.
  - Um TCC da UFC de 2026 chama o nível G de "Inicial", sem fonte primária. Mantive os nomes do material (E098 e cap. 10). Vale conferir quando o PDF abrir.
- "Alinhado ao CMMI 3.0" (cap. 10): o comunicado da Softex fala em manter a compatibilidade com o CMMI. A palavra "alinhado" é paráfrase aceitável.
- Itens que já eram NÃO CONFERIDO nos arquivos dos escritores e que não reabri:
  - texto literal das seções 9.2.1 e 9.2.2 da RFC 9110;
  - tradução BSTQB do CTFL v4.0;
  - data binding no MVVM;
  - Invenção pura e Indireção em fonte primária;
  - lista de processos por nível no MPS-SW:2024;
  - terminologia da ISO/IEC 15939.

## Capítulos 13 a 15 (15/12/2026)

- Criados para cobrir os itens do edital PGE-RS 2021 que faltavam: conceitos de sistemas de informação; requisitos explícitos, implícitos e viabilidade; análise estruturada (DFD, dicionário de dados); análise essencial; fases do XP; Management 3.0; OKR; Business Model Canvas; proposição de valor; Project Model Canvas; ISO/IEC 15504; áreas e categorias do CMMI; qualidade de código; testes de desempenho e estresse; PHPUnit, Mocha e Unit.js; GitLab; pipeline de implantação.
- Questões E121 a E147, 9 por capítulo, com as alternativas embaralhadas (semente 13; certas distribuídas 5/5/6/6/5).
- **Pendente:** revisão cega dos capítulos 13 a 15 antes de publicar.


## Revisão cega das questões novas — 16/12/2026

Escopo: 27 questões dos capítulos 13 a 15 (E121–E147). Um revisor que não escreveu as questões resolveu às cegas, gravou as respostas antes de abrir o gabarito e conferiu na fonte cada divergência e cada questão de confiança baixa.

Resultado: 0 divergências. Nenhum gabarito mudou e nenhuma alternativa mudou de posição.

Correções:
- E123, enunciado: "Pauta = {{Processo}}" virou "Pauta = {Processo}", a notação de repetição do dicionário de dados, como no capítulo 13.


## Revisão 2026-12-22 (passo 2, Sonnet)

Revisor independente (Sonnet) que não escreveu o material. Escopo: 15 capítulos, 147 questões, FONTES.md e REVISAO.md. Fontes baixadas inteiras com curl e conferidas com grep (lista com trechos literais em FONTES.md, seção "Revisão de 22/12/2026"). Código Java dos capítulos 05, 07 e 09 compilado e rodado (JDK 21).

### Conferido e correto (sem mudança)
- Guia do Scrum 2020 (inglês, scrumguides.org): time de "10 or fewer", cancelamento só pelo PO, Daily de 15 min, Planning 8 h, Review 4 h, Retrospective 3 h, Increment "born" na Definição de Pronto, refinamento como atividade (não evento). Capítulo 03, resumo e questões E022 a E025 batem.
- 12207:2017: 2 + 6 + 8 + 14 = 30 processos, GCS e QA em gestão técnica (sumário da prévia oficial). Capítulo 01, E005 e E006 batem.
- Contas refeitas: E022 (15 h), E026 (5 sprints), E027 (11 e 7 dias), E039 (240 h), E101 (73 PF e os quatro distratores 79, 69, 77, 71), E104 (255 e 195, 315, 210, 57), E106 (5), E107 (7), COCOMO 37,01, grafo da taxa (10 − 8 + 2 = 4), exemplo de PF (42), UCP.
- Códigos Java dos capítulos rodados com as saídas do texto; os das questões E061 ("Oficio geral"), E055 ("Novo Pago") e E085 (pontos(70, true) = 15 e pontos(50, false) = 0) também compilados e executados.
- Gabarito: 147 questões lidas uma a uma, nenhuma com duas respostas defensáveis; nenhum gabarito mudou.
- Fórmulas e pesos de APF, UCP, COCOMO II.2000, McCabe, CK, ISO 25010 (subcaracterísticas de 2011 e 2023), CMMI 1.3 (22 áreas, 7 do nível 2, categorias), MPS.BR 2016 (7 níveis G a A), GitFlow, SemVer, REST/RFC 9110 e Twelve-Factor conferidos contra o conhecimento da área e as fontes já listadas; não foram reabertos todos os sites da revisão de 15/12.
- Tamanho da certa por capítulo (script): máximo 3 de 9 ou 10 (cap. 01: 3; cap. 14: 3; cap. 15: de 5 para 3). Posição: nenhuma repetição seguida depois das correções; distribuição global A 28, B 28, C 31, D 31, E 29 (147 questões, zero repetição seguida).
- conferirCapitulo: 15 capítulos sem erro; todos com SVG com título (agora 4 no 08 e no 10, cada capítulo com pelo menos 2). `node --test apostilas/test/apostila.test.mjs`: 22 de 22 (uma primeira execução falhou por EPERM ao gravar o PDF da apostila 01 enquanto outro processo usava a pasta saida; repetida, passou).

### Corrigido (antes → depois)
1. **Cap. 01, ética, confidencialidade.** "guardar o sigilo do cliente e do empregador, mesmo sem contrato assinado" → "das informações confidenciais ... desde que isso seja compatível com o interesse público e com a lei (item 2.05)". "Mesmo sem contrato assinado" não está no código (afirmação sem fonte). Competência e propriedade intelectual passaram a citar os itens 2.01, 2.02 e 2.06; "mau uso do computador" ganhou a ressalva de que é tema de Sommerville, não item literal do código.
2. **Cap. 14, duração das iterações do XP (ponto conhecido).** "ciclos de uma a quatro semanas" → "ciclos curtos (semanas, não meses)", com a variação por fonte (Wells 1 a 3, Jeffries 2, ciclo semanal na 2ª edição) e remissão à apostila 17; título do SVG ajustado. Motivo: o número só vinha de um blog; o capítulo 21 do livro (O'Reilly) devolveu 403. Alinhado com a apostila 17.
3. **Cap. 14, fase Produção.** Saiu "ciclos mais curtos" (sem fonte); ficou "ajustes finais, como os de desempenho, e a entrada em uso".
4. **Cap. 14, OKR.** "É comum tratar OKR ambicioso como bem-sucedido em torno de 0,7" (doutrina) → faixas do Google em OKR ambicioso: 0,7 a 1,0 verde, 0,4 a 0,6 amarelo, 0,0 a 0,3 vermelho (whatmatters.com).
5. **Cap. 14, BMC.** "com Yves Pigneur" → "a partir do seu doutorado, orientado por Yves Pigneur" (Wikipedia).
6. **Cap. 14, PM Canvas.** Saíram "antes de detalhar o plano no PMBOK" e "o canvas é integrado ... cada risco ligado a uma premissa" (a fonte de Goiás não diz isso); entrou o que a fonte diz (iniciação e planejamento, folha A1, post-its, ordem das perguntas). A citação duplicada "criado por José Finocchio em 2013" foi limpa. **SMART**: "relevante" → "realista (alguns autores usam 'relevante')": a fonte traz Realistic.
7. **Cap. 10, MPS.BR nível G.** "Já no nível G há resultados esperados de Engenharia de Requisitos" → no Guia de 2016 o nível G é composto por Gerência de Projetos e Gerência de Requisitos (Engenharia/Desenvolvimento de Requisitos é do nível D). Figura do MPS: legenda "Guia Geral MPS de Software:2024" → "nomes do guia de 2016" (os nomes de 2024 não foram conferidos). **E098**: o enunciado deixou de citar ":2024".
8. **Cap. 10, inspeção.** "Inspeção no estilo de Fagan" com leitor e escriba → "Inspeção formal", com papéis típicos e a observação de que os nomes variam; as fases (planejamento ... acompanhamento) ficam como método de Fagan.
9. **Cap. 13.** "também chamada de análise estruturada moderna" (sem fonte) → "também conhecida como análise por eventos". Regras do DFD: o que a Unesp diz (entidade-entidade e depósito-depósito) ficou separado do que é regra clássica sem trecho literal (entidade-depósito); "DFD não mostra decisão" ficou sustentado por "no decision rules and no loops" (Wikipedia).
10. **E141 e comentário.** Alternativa "Inovação Organizacional e Análise Causal" → "Gestão do Desempenho Organizacional e Análise Causal" (no CMMI-DEV 1.3 a área chama-se OPM; Inovação Organizacional era da 1.2). Gabarito igual (REQM, PP e CM).
11. **Posição da certa.** E122 (B → D) e E130 (A → C): E121 e E122 tinham a mesma letra seguida; E129 e E130 também. Só as alternativas mudaram de lugar; id, ordem e texto da certa ficam.
12. **Tamanho da certa, cap. 15.** E144 e E147 reescritas (alternativas erradas mais longas): a certa era a mais longa em 5 de 9; agora em 3 de 9.
13. **Cap. 15.** "O MPS.BR foi construído compatível com a 15504 e a 12207" (doutrina) → "No Guia Geral de 2016, a definição dos processos do MR-MPS-SW segue os requisitos da ISO/IEC 15504-2" (sustentado no guia).

### Acrescentado por completude (com esquema SVG colorido onde há conteúdo novo)
- **Cap. 10:** estrutura da ISO/IEC 9126 (4 partes; 6 características; 27 subcaracterísticas) com esquema. O edital PGE-RS (E2.3) pede "9126: conceitos, estrutura, modelos". Fonte: Wikipedia (apoio); nomes em português = tradução usual, não conferida na norma.
- **Cap. 08:** camadas lógicas × níveis físicos (cliente-servidor em 3 e N níveis), com esquema; o edital da Câmara pede "arquitetura cliente/servidor, multicamadas". Fonte: Microsoft Learn. Remissão para SOAP e WSDL (apostila 10, cap. 16) e XML-RPC (apostila 14, cap. 6).
- **Cap. 03:** jogo do planejamento e metáfora entre as práticas do XP (as 12 originais, Agile Alliance).

### O que continua NÃO VERIFICADO e por quê
- Corpo da UML 2.5.1 e se há versão mais nova: omg.org devolve 403 ao curl (não contornei); só a busca na web indicou a 2.5.1 como vigente.
- Descrições das seis fases do XP segundo Beck (capítulo 21): O'Reilly devolve 403. Os nomes das fases estão conferidos (apostila 17); o conteúdo de cada fase segue como doutrina.
- Nomes dos 7 níveis no Guia Geral MPS de Software:2024 (PDF não abriu); conferidos só no de 2016. "Alinhado ao CMMI 3.0" segue como paráfrase do comunicado da Softex.
- Textos das normas pagas: 12207 (fora do sumário), 29148, 25010 completa, 14764:2022 além da prévia, 9126 e a nova 12207:2026.
- Tradução BSTQB do CTFL; seções 9.2.1 e 9.2.2 da RFC 9110; data binding no MVVM (itens que já eram NÃO CONFERIDO e não reabri).
- Doutrina sem trecho literal: balanceamento do DFD, entidade-depósito no DFD, tipos de SI (SPT, SIG, SAD, SIE), viabilidade (técnica, econômica, operacional, cronograma, legal), blue-green e canário, nomes em português das subcaracterísticas da 9126.
- Python dos capítulos 06 e 11 e comandos Git do capítulo 12: não executados nesta rodada (rodados em 15/12).
- Não reabri nesta rodada: Roteiro SISP 3.0, Guia do Kanban 2025.5, ISO 14764:2022, SemVer, refactoring.guru, Pro Git, nvie.com (conferidos em 15/12).

### Observações para quem mexe em outros arquivos
- Nenhum id nem ordem de questão mudou, então `banco/*/classificacao.json` continua valendo. Questões novas para o conteúdo acrescentado (9126, camadas × níveis) não foram criadas: exigiriam ids novos (E148 em diante) e classificação no banco.
- O primeiro `npm test` das apostilas pode falhar por EPERM se dois agentes gerarem os PDFs ao mesmo tempo na pasta `apostilas/saida`.

## Pendência de questões atendida (22/12/2026)

Criadas e classificadas em `banco/pge-rs/classificacao.json`: ISO/IEC 9126: E148 a E153. As notas anteriores sobre falta de questões desses temas ficam superadas.

## Correções da auditoria 08 (22/12/2026)

Base: `docs/auditorias/auditoria-08.md`. Portão: `apostilas/test/apostila08.test.mjs`.

- Cap. 03: definição de Scrum, destino do item não concluído e treino de discursiva.
- Cap. 10: SW-CMM, áreas do CMMI por nível, processos do MPS-SW 2016, garantia e controle. Cap. 15: estrutura da 15504 e Unit.js. Cap. 01: 12207 de 1995. Cap. 04: viabilidade. Cap. 07: final e abstract. Cap. 12: troca de sistema.
- Pegadinhas errado e certo nos 15 capítulos; aviso de "fora do edital" no 11.
- Banco: questões reescritas e 19 novas; afirmativas I a IV; relacione, lacunas, V/F, INCORRETA, EXCETO; gabarito sorteado.
- Sem solução aqui: questão com figura (a tela da questão só mostra texto; usamos esquema em texto) e outras provas Fundatec de TI.

## 26/12/2026

- E098 e E141: tamanho das alternativas equilibrado.
