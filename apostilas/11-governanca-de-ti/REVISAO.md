# Revisão — Apostila 11 Governança de TI

Origem: capítulos 01 a 05 do módulo do branch `pge-codigo` (lá apostila 02), que teve duas revisões do Opus (`REVISAO-OPUS.md` e `REVISAO-OPUS-2.md` naquele branch). A tabela abaixo é a do módulo inteiro; aqui só entram os cinco primeiros capítulos.

Gerada em 15/12/2026. Escopo: item 1 (1.1 a 1.4) do programa de Conhecimentos Específicos, edital 2021. Estilo: Fundatec.
`node apostilas/gerar-caderno.mjs 02-governanca-gestao-ti` passa: 9 capítulos, 61 questões, gabarito A=12 B=13 C=12 D=12 E=12.
Resposta e comentário ficam logo abaixo de cada questão (gerador).

## Capítulos e questões
| Capítulo | Questões |
|---|---|
| 01 Governança de TI | 6 |
| 02 ITIL v3 | 9 |
| 03 ISO/IEC 20000 | 5 |
| 04 COBIT 4.1 | 7 |
| 05 PMBOK 5 | 7 |
| 06 Manifesto Ágil, XP e Scrum | 10 |
| 07 Kanban, Lean e OKR | 6 |
| 08 Canvas, proposição de valor e Management 3.0 | 6 |
| 09 DevOps | 5 |

## Por formato
conceito direto 22; situação-problema 11; EXCETO 8; associação de pares 8; assertivas I a IV 5; V/F com ordem dos parênteses 2 (G032, G049, convertidas na revisão Opus); INCORRETO 5.
Revisão Opus de conteúdo e estilo: ver REVISAO-OPUS.md (15/12/2026).

## Situação dos pendentes (atualizada em 22/12/2026)
O texto antigo desta seção (15/12/2026) dizia que os fatos foram escritos de memória e que não houve code review. Hoje: os fatos foram conferidos nas fontes listadas em FONTES.md (2ª revisão Opus de 15/12/2026 e revisão de 22/12/2026, abaixo); a revisão de 22/12/2026 é o code review do conteúdo. As afirmações sobre Scrum, XP, Kanban, Lean, OKR, canvas, Management 3.0 e DevOps citadas lá pertencem a outra apostila, não a esta. O que continua não verificado está no fim da seção "Revisão 2026-12-22".
- Viés de tamanho (2026-12-15): antes, correta era a alternativa mais longa (incluindo empates) em 36/61 (59%); alternativas ajustadas em 18 questões.
- Depois do ajuste: 18/61 (30%), todas de associação, assertivas ou alternativas curtas e de mesmo tamanho.

## Complemento de 16/12/2026 (apostila 11)

- 5 capítulos e 92 questões: 81 vindas do módulo (G001 em diante, ids mantidos) e 11 novas (G501 a G511).
- Questões por capítulo: 01 Governança 9, 02 ITIL v3 26, 03 ISO/IEC 20000 19, 04 COBIT 4.1 23, 05 PMBOK 5 15.
- 26 esquemas coloridos (3, 8, 4, 5 e 6 por capítulo), todos renderizados e conferidos a olho.
- PMBOK 5 ganhou quatro seções: fórmulas do valor agregado, exemplo resolvido, cronograma (três pontos, caminho crítico, compressão e paralelismo) e riscos, qualidade e comunicações.
- A certa é a alternativa mais longa em 9 das 92 questões. Gabarito sem sequência (giro máximo 0,36).
- Pendente: revisão às cegas das 11 questões novas e das seções novas de PMBOK.


## Revisão cega das questões novas — 16/12/2026

Escopo: 18 questões (G501–G511 e as do capítulo 05); contas de valor agregado, PERT e canais refeitas. Um revisor que não escreveu as questões resolveu às cegas, gravou as respostas antes de abrir o gabarito e conferiu na fonte cada divergência e cada questão de confiança baixa.

Resultado: 0 divergências. Nenhum gabarito mudou e nenhuma alternativa mudou de posição.

Correções:
- G032, comentário: "quem tem folga total" virou "atividades com folga total positiva".

## Revisão 2026-12-22 (passo 2, Sonnet)

Escopo: 5 capítulos, 92 questões, FONTES.md e REVISAO.md; editais PGE/RS 01/2021 (E1.1 a E1.2, Fundatec) e Câmara de Porto Alegre 2026 (FCC: "PMBOK" e "COBIT e ITIL", sem versão). Hoje: 22/12/2026.

### O que conferi (e passou)
- ITIL v3: baixei o glossário oficial 2011 (Crown Copyright) e conferi com busca de termo: opções de recuperação (gradual/cold, intermediária/warm, rápida e imediata/hot; ">3 dias", "1 a 3 dias", "até 24 horas"), disponibilidade (confiabilidade, manutenibilidade, serviceability, desempenho, segurança), RTO, RPO, CMS/CMDB/SKMS, pipeline "não publicado aos clientes", mudança padrão (sem RFC; exemplo senha), requisição de serviço, escalonamento funcional e hierárquico, incidente grave, KPI e CSF, SMART. Os sete verbos do processo de melhoria (identificar, definir, coletar, processar, analisar, apresentar, implementar) estão na definição do glossário.
- ISO/IEC 20000-1:2005: amostra oficial (iteh) conferida: definições 2.1 a 2.11 usadas nos capítulos e nas questões (disponibilidade, linha de base, IC, CMDB, documento x registro, incidente, problema, liberação, RFC).
- COBIT 4.1: ITGI Student Book 2007 (lido): 34 processos, 4 domínios, 2 áreas de resultado e 3 direcionadores, KGI/KPI → medidas de resultado/indicadores de desempenho, CSF → direcionadores de valor e de risco, IT BSC com quatro perspectivas, ITGI fundado em 1998. Histórico do COBIT (1996, 1998, 2000, 2005, 2007): ISACA e Wikipedia.
- PMBOK 5: 47 processos, 10 áreas e contagem por grupo (2, 24, 8, 11, 2) e por área refeitos com script contra a tabela do dasarpai.github.io (os totais batem); contas de valor agregado, PERT e canais refeitas.
- Provas: contagem "ITIL em 11 questões de 8 provas" refeita nos PDFs (commit 6420991, pasta material/estilo-fundatec): 8 provas com ITIL, 14 menções; CREMERS 2024 Q22 (domínios do COBIT 4.1, EXCETO, com "Capacitar e Otimizar") e Londrina 2024 Q37 (COBIT sem versão) conferidas; PGE 2021 Q35 (ISO/IEC 20.000 entre as alternativas) conferida.
- Questões: 92 lidas uma a uma; gabaritos coerentes com o texto das fontes acima; sem alternativa defensável a mais encontrada. Contagem por script de "a certa é a mais longa" (inclui empates): cap. 01 3/9, cap. 02 2/26, cap. 03 5/19, cap. 04 8/23 → 7/23 depois da correção, cap. 05 3/15.
- conferirCapitulo (gerar.mjs) nos 5 capítulos: sem erros; todos os SVG têm título. `node --test apostilas/test/apostila.test.mjs`: 22 testes, 22 passam.

### O que corrigi (antes → depois)
1. Cap. 04, história: "COBIT ... criado em 1998" (contradizia a tabela, que põe o COBIT 1 em 1996) → ITGI fundado em 1998 e primeira edição do COBIT em 1996.
2. Cap. 04, COBIT 4.0: "domínio M virou ME; PO de 11 para 10; AI de 6 para 7" (sem fonte aberta) → removido; fica "início da série 4".
3. Cap. 04: "o apêndice do COBIT 4.1 reduziu os objetivos de controle de 215 para 210" (sem fonte) → removido.
4. Cap. 04, maturidade: o texto afirmava que "o texto oficial do COBIT 4.1" nega o modelo de limiar e que o Student Book repete um erro. O Student Book (lido) diz o contrário: só se sobe de nível quando todas as condições do nível atual são cumpridas. O texto do COBIT 4.1 não foi achado → afirmação removida e substituída pelo que o Student Book diz, com aviso de que o 4.1 não foi conferido.
5. Cap. 04, G316 e tabela "COBIT, ITIL, ISO e PMBOK": "o COBIT 4.1 recomenda / cita PMBOK, PRINCE2 e CMM" (só a ITIL e a ISO 27002 tinham fonte, no guia ITGI/OGC) → "o ITGI publicou mapeamentos do COBIT com ITIL, ISO 17799, PMBOK, PRINCE2 e CMM for Software" (comunicado da ISACA de 11/01/2008). "CMM para entrega de soluções" virou "CMM for Software, desenvolvimento de software".
6. Cap. 04, versões: COBIT 7 (ISACA, 19/11/2026) acrescentado à tabela, à caixa e ao resumo.
7. Cap. 05, riscos: estratégia de ameaça "prevenir" → "evitar" (nome do PMBOK 5, avoid), no texto, no esquema e em G508 (alternativa D e comentário).
8. Cap. 05, versões: PMBOK 6 (2017), 7 (2021), 8 (nov/2025) e quais provas da base citam cada uma; antes só havia uma frase.
9. G504, alternativa D: "VC = −5 e VPR = −5, obtidas subtraindo o custo real do valor planejado" (80 − 75 dá +5, não −5) → "+5 e +5".
10. G313: alternativa E reescrita ("DS13 – Gerenciar as operações de processamento") para a certa deixar de ser a mais longa (cap. 04 passou de 8/23 para 7/23).
11. Cap. 02, intro: a contagem "11 questões de 8 provas" não dizia que uma é da ITIL 4 → acrescentado (IPAM Caxias 2026, Q41).

### O que acrescentei (todos com esquema colorido)
- Cap. 01: esquema das versões de COBIT, ITIL e PMBOK; caixa com a regra "responda pela versão do enunciado; sem versão, pela do edital".
- Cap. 02: história v1/v2/v3 (enunciado da IFC-SC 2023, Q25, que não tinha cobertura); seção 10 sobre ITIL 4 (SVS, 7 princípios, 4 dimensões, 34 práticas, cadeia de valor com 6 atividades) e ITIL (Version 5), com esquema. Motivo: IPAM Caxias 2026 Q41 cobrou a cadeia de valor da ITIL 4.
- Cap. 05: lista dos 47 processos por grupo (a revisão anterior listava isso como "não coberto") e matriz 10 áreas × 5 grupos.

### Continua NÃO verificado (e por quê)
- Texto integral do COBIT 4.1, do PMBOK 5 e dos livros ITIL v3 e ITIL 4 (pagos ou não localizados). Do COBIT 4.1 vale só o Student Book. Itens que só têm fonte secundária: tradução em português dos 47 processos (não achei a tradução oficial do PMI), "ITIL 4: 7 princípios, 34 práticas e 6 atividades" (Atlassian e Freshworks), PMBOK 8 (Wikipedia e o texto do PMI de 15/12/2026; pmi.org devolveu 403 hoje).
- ITIL (Version 5): data exata de lançamento (artigo da PeopleCert é de 27/02/2026; a Global Knowledge cita janeiro de 2026) e número de atividades do novo ciclo de vida.
- COBIT 7: só o comunicado da ISACA; o conteúdo do guia é pago.
- ISO/IEC 20000: história no BCS (2ª edição de 1998 com 13 processos, 16 adotantes, migração até 15/06/2007) não reaberta; texto das cláusulas 6 a 10 é pago; iso.org bloqueia acesso; situação da edição 2018 em 2026 não conferida (busca não achou revisão).
- Gabarito de IFC-SC 2023 Q25 e de IPAM Caxias 2026 Q41 e Q42: a pasta de provas não traz o gabarito oficial; só o enunciado foi usado.
- Contratação de TI no governo (SISP, IN SGD/ME 94/2022, decretos do RS) e Lei 14.133: não fazem parte dos itens E1.1 a E1.4 do edital PGE/RS nem aparecem nos tópicos "PMBOK" e "COBIT e ITIL" da Câmara; ficaram fora e não foram conferidos. LGPD e ISO 27001 ficam nas apostilas 03 e 05.
- Não mudei id nem ordem de questão; não criei questões novas (classificacao.json em apostilas/banco/ não foi mexido). Sugestão: ITIL 4 (cadeia de valor), PMBOK 7 e COBIT 2019 merecem 3 a 5 questões novas classificadas em banco/pge-rs e banco/camara.

## Pendência de questões atendida (22/12/2026)

Criadas e classificadas em `banco/pge-rs/classificacao.json`: ITIL 4: G118 a G123 (PMBOK 7 e COBIT 2019 seguem sem questões novas). As notas anteriores sobre falta de questões desses temas ficam superadas.

## Correções da auditoria de 23/12/2026

Hoje: 114 questões (cap. 01: 13; 02: 36; 03: 19; 04: 23; 05: 23) e 39 esquemas. As contagens de seções anteriores (92, 98, 26 e 30) e o "sem sequência (giro máximo 0,36)" ficaram superados.

- Alternativas reescritas sem justificativa colada nem palavra absoluta; letras sorteadas; afirmativas com 1 a 4 verdadeiras; relacione e V/F sem maioria por posição; comentário explica cada errada.
- Conteúdo novo: governança por direitos de decisão, arranjos de Weill e Ross, tipos de provedor, Help Desk x Service Desk, informação (ITIL v3) x incidente (ISO 20000), ISO 9126, grupos, ciclos de vida, escopo, rede, Gantt, ferramentas da qualidade e matriz do PMBOK 5.
- Pegadinhas errado → certo nos 5 capítulos; texto de bastidor e frases de frequência retirados; ciclos do COBIT e da ITIL desenhados como ciclo.
- Testes: `apostilas/test/apostila11.test.mjs`.
- Não feito: revisão às cegas por outro revisor das questões reescritas; gabaritos oficiais das provas fora da PGE-RS não conferidos.
