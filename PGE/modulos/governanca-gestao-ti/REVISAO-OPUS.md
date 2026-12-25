# Revisão Opus — Apostila 02 Governança e Gestão de TI (15/12/2026)

Escopo: 9 capítulos, 61 questões, FONTES.md, comparação com a prova real Fundatec 2021 (PGE/RS, Analista de Informática).
Método: resolvi cada questão sem olhar o gabarito e depois comparei; conferi que cada comentário de "por que as demais estão erradas" corresponde, pelo texto, à alternativa atual (script: 0 divergências); conferi os fatos em fonte aberta (lista em FONTES.md).
Depois das edições, `node apostilas/gerar-caderno.mjs 02-governanca-gestao-ti` passou (9 capítulos, 61 questões, A=12 B=13 C=12 D=12 E=12). O gerador grava em `apostilas/saida/02-governanca-gestao-ti.html`, fora desta pasta, como previsto pelo próprio comando.

## (a) CORRIGIDO

| Onde | Antes | Depois | Fonte |
|---|---|---|---|
| Cap. 03, tabela de grupos (2005), Resolução | "Incidente e requisição de serviço, problema" | "Gerenciamento de incidente, gerenciamento de problema" | ISO/IEC 20000-1:2005, sumário: 8.2 Incident management, 8.3 Problem management (amostra iTeh) |
| Cap. 04, metas e métricas | "indicadores de resultado (KGI) e de desempenho (KPI)" | "medidas de resultado (outcome measures, chamadas de KGI antes do 4.1) e indicadores de desempenho (performance indicators, antes KPI)" | ITGI Student Book 2nd ed.: "In COBIT 4.1 ... the terms KGI and KPI have been replaced with two types of metrics" |
| Cap. 07, desperdícios do Lean no software | "...funcionalidades extras, retrabalho, trocas de tarefa, esperas, defeitos" ("retrabalho" não é desperdício da lista) | "trabalho parcialmente pronto, processos extras, funcionalidades extras, troca de tarefas, espera, movimentação (passagens de trabalho entre pessoas) e defeitos" (Poppendieck, 2003) | Wikipedia, Lean software development (tabela dos Poppendieck) |
| Cap. 08, Project Model Canvas | Riscos em "Como"; "Quando e quanto: linha do tempo e custos" | "Como: premissas, grupos de entregas e restrições"; "Quando e quanto: riscos, linha do tempo e custos" | Governo de Goiás, guia do PM Canvas (Finocchio): Riscos listado em "Quando e Quanto?" |
| Cap. 09, DORA | quatro métricas, sem ressalva | acrescentado: "São as quatro clássicas; hoje o DORA acrescenta uma quinta, a taxa de retrabalho de implantação" | dora.dev (5 métricas) |
| Cap. 01, caixa de atenção | sem aviso de versão da ISO/IEC 38500 | aviso: 6 princípios = edições 2008/2015; 3ª edição (2024) reorganizou os princípios (ISO 37000) e acrescentou "engajar as partes interessadas" | Amostra da ISO/IEC 38500:2024 (sumário e prefácio) |
| G037, comentário | "a Sprint só é cancelada quando o Sprint Goal se torna obsoleto" (o Guia diz "could be") | "só o Product Owner tem autoridade para cancelar a Sprint, o que pode ocorrer se o Sprint Goal se tornar obsoleto" | Guia do Scrum 2020 |
| G049 (estilo) | assertivas I a IV "Quais estão corretas?" | V/F com "A ordem correta de preenchimento dos parênteses, de cima para baixo, é:"; mesmo fato, mesma letra (D) | Modelo: prova 2021, questão 48 |
| G032 (estilo) | assertivas I a IV | V/F, mesmo fato, mesma letra (E) | Modelo: prova 2021, questão 48; fatos PMBOK 5 |

Gabaritos: nenhum gabarito estava errado. Nas 61 questões encontrei exatamente uma correta; nenhuma alternativa errada ficou correta por acidente (inclusive nas 18 ajustadas; G027 confere processo a processo com o COBIT 4.1: PO1/2/3/8/9/10, AI1/2/3/6/7, DS1/2/3/4/5/10/13, PO5/PO7/DS9/DS12/PO6; G037 confere com o Guia 2020). Associações e assertivas fecham. Observação: o glossário ITIL 2011 usa "reset de senha" como exemplo tanto de requisição de serviço quanto de mudança padrão; G009 continua certa (requisição), e as mudanças oferecidas como distratores são "emergencial" e "normal".

## (b) CONFIRMADO em fonte (resumo; URLs completas em FONTES.md)

1. Guia do Scrum 2020 (todos os números e regras usados no cap. 06 e em G036–G042): scrumguides.org.
2. Manifesto: 4 valores, 12 princípios, 17 signatários, 2001: agilemanifesto.org.
3. COBIT 4.1: 4 domínios, 34 processos com nomes, 7 critérios, 4 recursos, maturidade 0–5, 5 áreas de foco, BSC, RACI, mudança KGI/KPI: ITGI Student Book (PDF lido).
4. ITIL 2011: definições (incidente, problema, erro conhecido, OLA, UC, requisição, mudança padrão/emergencial, CAB/ECAB, RFC, Service Desk, função, serviço, utilidade/garantia) e processos por estágio: glossário oficial 2011 (PDF lido).
5. ISO/IEC 20000-1:2005: partes, BS 15000, PDCA, cinco grupos de processos: amostra oficial (PDF lido).
6. PMBOK 5: 47 processos, contagens por área e por grupo, processos citados nas questões; PMBOK 4 (42/9) e 6 (49, renomeações).
7. XP (valores e práticas), Kanban (práticas, princípios, WIP, lead time, vazão), Lean (7 princípios e 7 desperdícios), OKR (re:Work), BMC (9 blocos), Value Proposition Canvas, Project Model Canvas, Management 3.0 (6 visões e práticas), CALMS, Três Maneiras, DORA, entrega x implantação contínua, ISO/IEC 38500:2024.

Total: 24 linhas de fonte confirmadas em FONTES.md.

## (c) NÃO CONFIRMADO (não editado)

1. Nomes dos 6 princípios da ISO/IEC 38500 (2008/2015): só em resultados de busca (páginas ISO e O'Reilly deram 403). Usados no cap. 01 e em G005/G006. Muito provável que estejam certos.
2. Weill e Ross, 5 decisões de TI (cap. 01): só em busca.
3. Tipos de Service Desk (local, centralizado, virtual) — G012 e cap. 02; papéis do XP (cap. 06).
4. "Certificação ITIL é de pessoas" (cap. 02/03, G016, G019): não abri fonte; é o entendimento corrente.
5. ISO/IEC 20000 edições 2011 e 2018 (caixa de versão do cap. 03) e "vale para órgão público" (G017, assertiva falsa sobre restrição a empresas privadas).
6. COBIT 5 e COBIT 2019 (caixa de versão do cap. 04; distrator EDM em G022).
7. Definições literais do PMBOK 5 (projeto, portfólio, termo de abertura, caminho crítico, restrições, estruturas matriciais) e PMBOK 7.
8. OKR: "objetivo qualitativo", "3 a 5 KRs" (re:Work diz cerca de 3) e "não atrelado à remuneração" (re:Work diz só que não é avaliação de desempenho) — G048 alternativa sobre remuneração fica apoiada só indiretamente.
9. Lean: 5 princípios de Womack e Jones; nome do 7º princípio do Poppendieck ("ver o todo" no texto; a Wikipedia traz "optimize the whole").
10. Cycle time (definição) e a frase "o limite de WIP é o que caracteriza o Kanban".
11. Governança x gestão (EDM x PBRM), linguagem do COBIT 5.
12. ITIL 4 (2019) na caixa de versão do cap. 02.

## (d) Lacunas de cobertura do item 1 do edital

O item 1 pede: 1.1 governança (fundamentos, objetivos, componentes, melhores práticas, modelos); 1.2 ITIL v3, ISO/IEC 20000, COBIT 4.1, PMBOK 5; 1.3 XP e Scrum (características, manifesto, valores, princípios, práticas, ciclos, papéis, técnicas, processo e atividades, etapas, reuniões, gerenciamento ágil de projetos com Scrum e XP, artefatos incluindo documentação); 1.4 Scrum, Kanban, Lean, OKR, BMC, PMC, proposição de valor, Management 3.0, DevOps.

Não coberto ou só de passagem:
- Scrum/XP "técnicas": histórias de usuário (formato, INVEST), estimativas (planning poker, pontos), velocidade, gráficos burndown/burnup, refinamento do Product Backlog, Definition of Ready (não é do Guia; avisar), Scrum of Scrums.
- XP: jogo do planejamento em detalhe (planejamento de release e de iteração), spikes, papel do cliente presente; "documentação" no ágil (o que se documenta).
- ITIL v3: processos de Desenho/Transição em detalhe (ex.: Coordenação do Desenho, Planejamento e Suporte da Transição, SACM, Gerenciamento do Conhecimento/SKMS), matriz de prioridade (impacto x urgência), escalonamento funcional x hierárquico.
- COBIT 4.1: lista nominal dos 34 processos (só resumo), objetivos de controle de aplicação (AC1–AC6), relação com Val IT/Risk IT.
- PMBOK 5: lista dos 47 processos por área e grupo (só contagens), fórmulas de valor agregado (VP/VA/CR, IDC/IDP), tipos de contrato, análise de riscos (respostas a ameaças/oportunidades).
- ISO/IEC 20000: processos da edição 2011 (que a banca pode usar, já que o edital não fixa a edição).
- DevOps: pipeline (estágios), estratégias de implantação (blue-green, canário), observabilidade x monitoramento; CI/CD já coberto (e foi cobrado: questão 39 da prova).

## Estilo Fundatec (extraído da prova 2021, questões 25 a 50 e discursiva)

Padrão observado, com a questão que o sustenta:
- Enunciado curto e direto, muitas vezes situação-problema de 1 a 3 linhas seguida de pergunta: Q30 (funcionário liga para o Service Desk pedindo informação sobre software novo; "No contexto da ITIL V3, é correto afirmar que o processo mais adequado ... é o Processo de:"), Q33, Q40, Q45.
- Alternativas curtíssimas (1 a 5 palavras) nas questões de conceito: Q30, Q35, Q36, Q38, Q42, Q43, Q45, Q46. Alternativas longas aparecem em legislação (Q22, Q23), não nas específicas.
- Distratores do mesmo campo, alguns inventados: Q30 traz "Gerenciamento de Ouvidoria" (não existe na ITIL) e "Gerenciamento de Aplicativo" (é função, não processo); Q42 traz "PShDLLs" e "Power Commands"; Q32 lista "Irretratabilidade" e "Não repúdio" (sinônimos) junto com o intruso "Disponibilidade".
- "EXCETO" no fim do enunciado: Q32 ("é correto afirmar que ... oferece os seguintes serviços apresentados, EXCETO:").
- "é INCORRETO afirmar que:": Q44.
- Assertivas I a IV com "Quais estão corretas?" e alternativas "Apenas II / Apenas I, II e III / ... / I, II, III e IV": Q34; variante com "Todas estão incorretas / Todas estão corretas / Apenas ... estão corretas": Q31.
- V/F com "A ordem correta de preenchimento dos parênteses, de cima para baixo, é:": Q48.
- Descrição em tópicos e "dizem respeito ao:": Q46 (RDP); descrição e "refere-se ao que se conhece como:": Q42.
- Figura com lacunas A, B, C preenchidas "adequada e respectivamente": Q39 (CI, entrega contínua, implantação contínua).
- Número/sigla decorada aparece pouco e quase sempre ligada a uso prático (Q46: porta 3389/TCP; Q35: número de norma como nome). A prova cobra mais aplicação e conceito do que contagem.
- Associação de colunas "Coluna 1/Coluna 2": NÃO aparece nesta prova. As 8 questões de associação da apostila (G005, G011, G018, G023, G031, G039, G050, G055) não são sustentadas por esta prova; mantidas porque o formato é comum em outras provas da banca, mas isso não foi conferido aqui.

Comparação da apostila com o padrão:
- Formatos presentes na prova e na apostila: situação-problema (11), "EXCETO" (8), "INCORRETO" (5), assertivas I a IV (5), V/F (2, após o ajuste), conceito direto (22).
- Ajustadas nesta revisão: G049 e G032 (assertivas → V/F, que faltava na apostila e está na Q48). Gabarito e fatos mantidos.
- G007, G008, G009 seguem de perto o modelo da Q30 (situação no Service Desk + "processo mais adequado").
- Continuam fora do estilo (não reescritas, por não haver erro de fato e para não reescrever por gosto):
  - G021, G028 e G041: cobram contagem decorada (34 processos, 47 processos, 4 horas). A prova 2021 cobra pouco número; vale manter poucas assim.
  - G027: alternativas de 120 a 140 caracteres; nas específicas a banca usa alternativas curtas.
  - As 8 associações (ver acima).
  - Nenhuma questão usa distrator inventado (como "Gerenciamento de Ouvidoria"); sugestão para o próximo lote, não aplicada.
- Viés: posição da correta equilibrada (A=12 B=13 C=12 D=12 E=12; nenhuma sequência de 3 iguais). A correta é a mais longa em 18/61 e a mais curta em 18/61: sem padrão de tamanho.

Temas do item 1 cobrados na prova 2021 (prioridade):
1. Scrum (Guia 2020) na discursiva: definição, os 4 eventos contidos na Sprint, os 3 artefatos e o que fazer com itens do Sprint Backlog não concluídos. Coberto no cap. 06 e em G037–G042.
2. ITIL v3, Operação de Serviço: Q30, Cumprimento de Requisição (distratores Problema, Incidente, "Ouvidoria", Aplicativo). Coberto no cap. 02 e em G007–G009.
3. DevOps/CI-CD: Q39, integração contínua, entrega contínua e implantação contínua em sequência. Coberto no cap. 09 e em G059 (a ordem CI → entrega → implantação poderia ganhar uma questão própria).
4. ISO/IEC 20000 só como distrator (Q35, cuja resposta é ISO/IEC 9126, do item 2). Nenhuma questão de COBIT, PMBOK, Kanban, Lean, OKR, canvas ou Management 3.0 na prova de 2021.

## (e) Veredito

Pode seguir para a próxima apostila: SIM. Nenhum gabarito errado; os fatos centrais cobrados pela banca (Scrum 2020, ITIL Operação de Serviço, CI/CD, COBIT 4.1, PMBOK 5, ISO/IEC 20000) foram confirmados em fonte; os 4 erros de fato encontrados (ISO 20000 2005, KGI/KPI no 4.1, desperdícios Lean, blocos do PMC) foram corrigidos na fonte. O que ficou não confirmado (lista c) é periférico e está marcado em FONTES.md. Antes de publicar, ainda falta o code review do dono e mostrar as mudanças de texto ao usuário (regra de texto que o aluno lê).
