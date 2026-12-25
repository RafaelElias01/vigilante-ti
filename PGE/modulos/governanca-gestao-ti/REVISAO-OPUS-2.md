# 2ª revisão Opus — Apostila 02 Governança e Gestão de TI (15/12/2026)

Método: (1) resolvi as 61 questões sem ver `correta` e li os 9 capítulos marcando cada afirmação duvidosa, antes de abrir `REVISAO-OPUS.md` e `FONTES.md`; (2) comparei; (3) busquei fonte aberta para os 12 itens NÃO CONFIRMADOS da 1ª revisão e para as dúvidas novas; (4) mantive o confirmado, corrigi o contraditório e retirei o que não achei. Fontes, URLs e trechos: `FONTES.md`, seção "Confirmado na 2ª revisão Opus".

## 1. Divergências de gabarito entre as duas passadas

**Nenhuma.** Meu gabarito independente bateu com o `correta` nas 61 questões (conferido por script).

## 2. Ambiguidades encontradas e reescritas

| Questão | Problema | O que mudou |
|---|---|---|
| G016 | A errada "certifica profissionais de TI por meio de exames" podia ser defendida: existem certificações pessoais em ISO/IEC 20000 (auditor, lead auditor) | Alternativa trocada por "Aplica-se somente a grandes empresas privadas que vendem serviços de TI" (falsa: a norma vale para todas as organizações, de qualquer tipo ou porte) |
| G017 | Sem edição: "Parte 2 é código de prática" só vale para 2005; "a norma adota o PDCA" é falso para a edição 2018, que retirou o PDCA | Enunciado fixa "Parte 1 na edição de 2011"; II = "Parte 2 traz orientações para a aplicação do SGS"; III = "a Parte 1 exige o PDCA em todo o SGS". Gabarito mantido (I, II e III) |
| G013 | "dispensa registro e avaliação": o registro da mudança emergencial não está explícito no glossário aberto | Alternativa passou a "dispensa qualquer avaliação" (o ECAB decide sobre mudanças emergenciais) |
| G020 | "são alinhadas entre si" podia ser contestada (não há vínculo formal entre ITIL e ISO 20000) | Assertiva verdadeira reduzida a "Ambas tratam de gestão de serviços de TI" |
| G048 | Correta dizia "objetivo é qualitativo" (não está nas fontes) e a errada sobre remuneração dizia "proposta original" (Grove não foi aberto) | Correta: "O objetivo diz o que se quer alcançar; os resultados-chave são mensuráveis"; errada: "Segundo John Doerr, o OKR deve ser atrelado diretamente à remuneração" (Doerr defende separar) |
| G010 | I e II traziam termos fora do glossário ("novos ou modificados", "manter e aumentar o valor") | Assertivas reescritas com as palavras do glossário ITIL 2011; enunciado fixa "edição 2011". Gabarito mantido |
| G032 | Portfólio com a redação do PMBOK 4 ("outros trabalhos agrupados para facilitar") e comentário com "folga zero" | Portfólio pela definição do PMI (projetos, programas, subportfólios e operações); enunciado "conceitos definidos pelo PMI"; comentário sem "folga zero". Gabarito mantido |
| G006 | Distrator com os princípios da ISO/IEC 38500 sem edição (a de 2024 mudou os princípios) | "ISO/IEC 38500 (edições 2008 e 2015)" |
| G049 | "lead time" sem dizer qual (no Kanban Guide da Kanban University, lead time é genérico) | "lead time do cliente vai do recebimento da solicitação até a entrega" |
| G034 | Definição do PMI atribuída ao PMBOK 5 sem o glossário do PMBOK 5 aberto | "Segundo o PMI" |

Comentários corrigidos sem mudar alternativas: G001, G008, G009, G014, G029, G030, G046, G053, G054 (fatos não confirmados retirados ou trocados pelo texto da fonte).

## 3. Os 12 itens NÃO CONFIRMADOS da 1ª revisão

| # | Item | Resultado | Fonte principal |
|---|---|---|---|
| 1 | 6 princípios da ISO/IEC 38500 (2008/2015) | CONFIRMADO | Sumário oficial 2008 (DIN) e amostra oficial 2015 (VDE) |
| 2 | 5 decisões de TI de Weill e Ross | CONFIRMADO, com o nome exato corrigido para "priorização e investimentos" | Weill e Ross, MIT Sloan Management Review, 2005 |
| 3 | Tipos de Service Desk; papéis do XP | Service Desk CONFIRMADO (Advisera, citando ITIL Service Operation 6.3, e Wikibooks). Papéis do XP: CONTRADITO em parte (fontes divergem sobre testador e gerente) → texto passou a "cliente, programador, coach e rastreador; algumas fontes acrescentam testador e gerente" (c2.com e tutorialspoint) |
| 4 | "Certificação ITIL é de pessoas"; "ISO 20000 vale para qualquer organização" | CONFIRMADOS | Advisera, BMC, Wikipedia; amostra oficial ISO/IEC 20000-1:2018 (seção 1.2, inclusive o texto de 2011) |
| 5 | ISO/IEC 20000 2011 e 2018 | CONFIRMADO, e encontrado um erro: a edição 2018 retirou o PDCA. Capítulo 03 corrigido ("PDCA expresso nas edições 2005 e 2011") e G017 reescrita | Amostra oficial redline 2018 x 2011 (iTeh) |
| 6 | COBIT 5 / 2019 | CONFIRMADO | ISACA Journal 2015 (EDM, PBRM, COBIT 5 de 2012); slides de Van Grembergen (APO, BAI, DSS, MEA); ISACA 2021 (fatores de projeto, objetivos de governança e gestão) |
| 7 | PMBOK 7 | CONFIRMADO; acrescentado que a 8ª edição manteve princípios e domínios e reintroduziu orientação de processos | TechTarget; pmi.org |
| 8 | ITIL 4 | CONFIRMADO (fevereiro de 2019; sistema e cadeia de valor) | Wikipedia; SysAid |
| 9 | Definições literais do PMBOK 5 | CONFIRMADAS pelo Léxico do PMI (projeto, portfólio, termo de abertura, caminho crítico, folga total, estruturas) e, para Validar o escopo, pela errata oficial do PMBOK 5 (página do glossário). REMOVIDOS: "atividade crítica tem folga zero", a lista de restrições (escopo, cronograma...), os subtipos de matriz e "quanto mais forte a matriz", "ciclo preditivo ou adaptativo", "os grupos se repetem dentro de cada fase" | PMI Lexicon v4.0; errata PMBOK 5; MPUG (PMBOK 6, grupos não são fases) |
| 10 | OKR | Em parte CONFIRMADO (Grove/Intel, Doerr/Google 1999, KRs mensuráveis e verificáveis, trimestral, público, separado da remuneração segundo Doerr, nota 0,6–0,7). CONTRADITO/REMOVIDO: "objetivo qualitativo" (as fontes dizem "significant, concrete, action oriented, inspirational"), "3 a 5 KRs" (whatmatters diz 3–5, Google diz cerca de 3: retirado o número), "cerca de 70%" (trocado por 0,6–0,7) | whatmatters.com (Doerr); re:Work (Google) |
| 11 | Princípios Lean de Womack e Jones | CONFIRMADO (e o 7º princípio do Poppendieck é "See the Whole", pelo sumário do livro de 2003) | lean.org; Wikipedia; InformIT |
| 12 | Cycle time | CONFIRMADO | Kanban Guide (kanbanguides.org); Daniel Vacanti (Planview) |

Também resolvidos: governança x gestão (EDM x PBRM) CONFIRMADO (ISO/IEC 38500:2015 e COBIT 5); "o limite de WIP caracteriza o Kanban" CONFIRMADO (Microsoft Learn e notas do livro de Anderson).

## 4. Outras afirmações que a 1ª revisão aceitou sem fonte e que mudaram

- "Kanban significa cartão visual" → "sinal" / "quadro de sinalização" (lean.org).
- "Governança define o quê e por quê; gestão, o como" (cap. 01 e 04) → removido; ficou a definição do COBIT 5 e o guia ITGI/OGC (COBIT como modelo geral de controle; ITIL como orientação detalhada).
- "DevOps não é cargo, ferramenta nem framework" e "erro comum: achar que DevOps é uma equipe nova" → removidos; a AWS diz que às vezes as equipes se fundem. Definição da AWS e da Microsoft.
- Componentes da governança (estruturas, processos, mecanismos de relacionamento) → atribuídos a De Haes e Van Grembergen, com fonte; "objetivos" substituídos pelo objetivo da ISO/IEC 38500.
- Tabela do BMC por posição (direita/esquerda/base) → grupos oferta, clientes, infraestrutura e finanças (Wikipedia); "cria, entrega e captura valor" (Strategyzer).
- Management 3.0: associação de cada visão a uma prática e "gestão é responsabilidade de todos" → retiradas; ficaram as 6 visões, a lista de práticas e a frase de Appelo "everybody is managing something".
- ITIL: objetivo de cada estágio, evento, função e CAB reescritos com o texto do glossário 2011; CSI sem "medição e relatórios".
- XP: "semana de 40 horas" retirada; respeito marcado como valor da 2ª edição.
- ISO/IEC 20000: "deve"/"convém" e "a mais cobrada" retirados; "alinhada à ITIL" trocado por "BS 15000 criada para refletir a ITIL; pode ser implementada com a ITIL".
- Tabela do cap. 01: linhas CMMI e ISO/IEC 27002 retiradas (27002 mudou de título em 2022); ISO/IEC 27001 com o título da norma.

## 5. Questões novas ou removidas

Nenhuma questão nova e nenhuma removida (61 questões; mínimo de 5 por capítulo mantido: 6, 9, 5, 7, 7, 10, 6, 6, 5). Questões com texto alterado: G006, G010, G013, G016, G017, G020, G032, G034, G048, G049; só comentário: G001, G008, G009, G014, G029, G030, G046, G053, G054. Gabaritos inalterados.

## 6. Conferência final

- `node apostilas/gerar-caderno.mjs 02-governanca-gestao-ti`: passou (9 capítulos, 61 questões; A=12 B=13 C=12 D=12 E=12).
- Script próprio (`valida.js`, fora do repositório): JSON válido, 5 alternativas e `correta` 0–4 em todas; todo comentário começa por "Fato:"; nas questões com "Por que as demais estão erradas", cada alternativa errada atual aparece citada por inteiro e a correta não aparece; nas assertivas I–IV e V/F, cada item é comentado e a conclusão bate com a alternativa correta; nenhuma letra de alternativa citada; nenhum "todas/nenhuma das anteriores". Resultado: 0 erros. O script foi testado com uma cópia corrompida e acusou os 3 defeitos plantados.
- Viés: correta é a mais longa (com empate) em 18/61 = 29,5%; letra mais frequente 13/61 = 21,3%.

**NÃO CONFIRMADO no texto publicado: 0.** Tudo o que está na apostila tem fonte aberta listada em `FONTES.md` (1ª ou 2ª revisão).

## 7. Limites honestos

- Não abri o texto do PMBOK 5 (pago): as definições vêm do Léxico do PMI (versão 4.0, 2024) e da errata oficial do PMBOK 5; os nomes e a contagem dos processos vêm da tabela usada na 1ª revisão (dasarpai), não do guia.
- Não abri o livro ITIL Service Operation: os tipos de Service Desk vêm de duas fontes secundárias (uma cita a seção 6.3 do livro).
- Não abri os livros de Doerr nem de Grove: OKR vem do site oficial de Doerr (whatmatters.com) e do guia do Google.
- Bloqueados e não contornados: dspace.mit.edu (WAF), iso.org (403), O'Reilly (403), pmi.org pelo WebFetch (403; a página foi lida por curl), PDFs da Temple University, uio.no, core.ac.uk e itgovernance.co.uk (proxy/404).
- Itens confirmados pela 1ª revisão (Scrum, Manifesto, COBIT 4.1, PMBOK 5 contagens, ISO 20000:2005, CALMS, Três Maneiras, DORA, PMC, Value Proposition Canvas, práticas do Management 3.0) não foram reabertos um a um; reabri o glossário ITIL 2011 e a página de Lean Software Development.
- O gerador grava a saída em `apostilas/saida/`, fora desta pasta, como o próprio comando faz.
- Texto que o aluno lê mudou: pela regra do dono, mostrar o antes/depois e esperar "aprovado" antes de publicar (cópia do `questoes.json` anterior guardada fora do repositório).
