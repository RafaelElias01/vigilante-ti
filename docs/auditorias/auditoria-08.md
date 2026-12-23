# Auditoria da apostila 08 (Engenharia de Software)

Data: 22/12/2026. Só aponta problemas: nada da apostila foi alterado. Versão auditada: `origin/main`.
Banca de referência: Fundatec, PGE-RS, Edital 01/2021, Analista de Informática.

## Veredito

**Não está pronta. Nenhum dos 15 capítulos atinge 8 em todos os critérios de `docs/padrao-conteudo.md`.**
Os gabaritos estão certos e os comentários dos capítulos 01 a 12 são bons. Os problemas graves:

1. **A discursiva de 2021 (Scrum) não dá para responder inteira** só com a apostila: o item 3 (o que fazer com o que não foi concluído na Sprint) não é ensinado em nenhum lugar.
2. **O gabarito entrega a resposta por padrão:** nunca se repete a letra da questão anterior, e nas questões de afirmativas a I é sempre verdadeira.
3. **O edital pede "CMM, CMMI e MPS.BR" e o CMM não é ensinado.**
4. **Nenhuma caixa "errado → certo" ligada à banca**, nos 15 capítulos.

## Peso na prova do cargo

Conferido na imagem da tabela do edital: objetiva com 50 questões, peso 2 (26 específicas, mínimo 13; 16 de Português; 8 de Direito e Legislação; mínimo geral 30). Discursiva: 1 questão, 60 pontos de Conhecimentos Específicos e 40 de Português, mínimo 60 de 100.

Do assunto desta apostila, na prova de 2021: Q35 e Q45 (item 2, Engenharia de Software), Q39, Q40 e Q41 (item 3, parte coberta pela 08), ou seja, 5 questões = 10 dos 100 pontos da objetiva. Q49 e Q50 (orientação a objetos em Java) entram em parte pelo capítulo 07. **A discursiva foi sobre Scrum** (capítulo 03).
É uma única prova: não dá para montar ranking de temas.

**Por onde começar** (pelo que caiu em 2021 e pelo programa, não por frequência): 03, 12, 10, 04, 02; depois 15, 09, 05, 06, 07, 13; por último 08, 01, 14 e 11.
O capítulo 11 é quase todo fora do edital (7 das 10 questões estão como `FORA` em `banco/pge-rs/classificacao.json`: pontos de função, COCOMO etc.) e a apostila não avisa o aluno disso.

## Etapa 1: questões resolvidas às cegas

- **153 de 153** respostas iguais ao gabarito. Não notei questão sem resposta certa nem com duas certas.
- Ressalva: antes de começar, um trecho do arquivo mostrou a resposta de E001 e parte do comentário de E002.
- Cópia de prova: comparei sequências de 7 palavras das questões e dos capítulos com a prova PGE-RS 2021; **nenhuma coincidência**. Outras provas não foram comparadas.

## Etapa 2: padrões que entregam a resposta

| Padrão | Medida | Gravidade |
|---|---|---|
| A letra certa nunca é igual à da questão anterior do mesmo capítulo | **0 repetições em 137 pares** (ao acaso, com 2 de cada letra, seriam cerca de 15) | Alta |
| Cada capítulo tem 2 de cada letra (exceções: 10, 13, 14, 15, quase iguais) | Nas últimas questões dá para acertar contando letras | Média |
| Afirmativas I a III: **a I é sempre verdadeira** | 12 de 12 (E009, E015, E025, E034, E042, E053, E064, E072, E099, E109, E119, E149) | Alta |
| A resposta é sempre "duas certas e uma errada": "I e II" (6) ou "I e III" (6) | Nunca "só uma", nunca "todas", nunca "II e III". Sobram 2 alternativas de 5 sem ler o conteúdo | Alta |
| "só, apenas, sempre, nunca, todos, dispensa, exige..." marcam a errada | Fora as de afirmativas: 53 de 568 erradas (9%) contra 4 de 142 certas (3%) | Média |
| Certa é a mais longa | 45 de 153 (contando empates); passa no limite de 1/3 | OK |

Quem estuda pelo PDF (ordem fixa) pega os dois primeiros padrões. O simulado embaralha as alternativas, mas o padrão das afirmativas continua.
O checador `apostilas/modelo/equilibrio.mjs` não mede nenhum dos três primeiros. A ausência de repetição também é quase total na apostila 06 (2 em 156).

## Etapa 3: questões reais da prova, ponto a ponto

Gabarito definitivo oficial. As 7 respostas que dei batem, mas estas não foram resolvidas às cegas (li o gabarito na mesma passada).

| Q | O que cobrou | Gabarito | A apostila 08 ensina a resposta? |
|---|---|---|---|
| 35 | Norma para avaliar características de qualidade antes da entrega (9126, 12207, 15504, 20000, 27001) | A (9126) | **Sim** (cap. 10). Risco: o capítulo diz que "a norma de referência é a 25010"; vale dizer que o edital e a Fundatec cobraram a 9126 |
| 45 | Primeira atividade depois do estudo de viabilidade | C (elicitação) | **Em parte.** Dá para deduzir, mas o processo do cap. 04 (texto e esquema) começa na elicitação e não cita o estudo de viabilidade, que só aparece no cap. 13 |
| 39 | Diagrama: integração, entrega e implantação contínuas | C | **Sim** (cap. 12) |
| 40 | `git checkout principal` e `git merge bugfix123` | A | **Sim** (cap. 12) |
| 41 | Unit.js: `test.assert(f32(10)==0 && f32(11)==1)` | E (`v%2`) | **Em parte.** O cap. 15 não mostra `require('unit.js')` nem `test.assert`; o operador `%` não é da 08 |
| 49 | Herdar de classe `final` | B | **Não na 08** (o cap. 07 não ensina `final`; há o conceito em outra apostila) |
| 50 | Instanciar classe `abstract` | C | **Sim** (cap. 07, tabela "Pode ser instanciada? não") |

### Discursiva (Scrum, até 30 linhas)

| Item pedido | Ensinado? |
|---|---|
| 1. Definição de Scrum | **Em parte.** "Framework leve, não um método completo". Falta o centro da definição do Guia: ajuda a gerar valor por soluções adaptativas para problemas complexos |
| 2.1 Os 4 eventos contidos na Sprint | Sim |
| 2.2 Os 3 artefatos | Sim |
| 3. Itens não concluídos ao fim da Sprint: o que fazer e por quê | **Não.** Item que não atende à Definição de Pronto não é liberado nem apresentado como Incremento e **volta ao Product Backlog** para consideração futura (Guia do Scrum 2020, conferido em scrumguides.org em 22/12/2026). Busquei em todas as apostilas e no banco PGE-RS: não achei |

**Gravidade: crítica.** É item obrigatório da discursiva, que é eliminatória e dá 60 dos seus 100 pontos aos conhecimentos específicos. A apostila não tem treino de discursiva.

## Etapa 4: edital e lacunas

| O quê | Situação | Gravidade |
|---|---|---|
| **CMM** (item 2.6: "modelos CMM, CMMI e MPS.BR") | Nenhum capítulo explica o SW-CMM nem os níveis (Initial, Repeatable, Defined, Managed, Optimizing; nomes conferidos em fonte secundária). Aluno pode confundir "Repetível" com o "Gerenciado" do CMMI | Alta |
| Fim da Sprint e definição de Scrum (cap. 03) | Ver discursiva | Crítica |
| ISO/IEC 15504, "estrutura, modelos, emprego e uso" (item 2.3) | Há 2 dimensões e níveis 0 a 5. Faltam partes da norma, atributos de processo, escala de avaliação e usos (melhoria e determinação de capacidade) | Alta |
| ISO/IEC 12207 (item 2.3) | Só a estrutura de 2017 (4 grupos). Falta a divisão antiga em processos primários, de apoio e organizacionais (1995; conferida em fonte secundária), comum em prova. E005 ainda usa "processos de apoio" como alternativa errada dizendo que seriam novidade de 2017 | Média |
| MPS.BR | Só o nível G tem os processos listados | Média |
| CMMI áreas dos níveis 3, 4 e 5 | Só exemplos | Média |
| Implantação (item 2.5) | Há blue-green, canário e rollback; faltam estratégias de troca de sistema (direta, paralela, piloto, faseada) | Média |

## Etapa 5: estilo comparado com a banca

| Na Fundatec (PGE-RS 2021) | Na apostila 08 |
|---|---|
| Assertivas I a IV, "Quais estão corretas?", com "todas" e "nenhuma" possíveis (Q31, Q34) | 12 de 153, todas I a III e com o mesmo desenho de resposta |
| V ou F em sequência (Q48) | Nenhuma |
| INCORRETA / EXCETO (Q23, Q32, Q44) | Nenhuma "INCORRETA" ou "EXCETO"; só 2 com "NÃO" (E030, E136) |
| Interpretar diagrama em figura (Q39) | Nenhuma questão com figura |
| Ler código (Q37, Q41, Q47, Q49, Q50) | Há 5 (E047, E055, E061, E063, E085). Falta Git em sequência de comandos (Q40) e Unit.js (Q41) |
| Enunciado direto | 61 de 153 citam órgão ou tribunal; a banca não citou nenhum nas específicas |

- Muitas erradas se descartam sem estudar (ex.: E001, E008, E074-C, E136-A).
- Capítulos 13 a 15: questões de definição, com alternativas de uma ou duas palavras, e nenhuma difícil nos capítulos 13 e 14 (classificação do banco).

## Etapa 6: correção e visual

1. **Alta. Cap. 15, exemplo "Mocha com Unit.js":** usa `test.number(...)` sem `var test = require('unit.js');`. Rodado assim, dá `test is not defined`. É justamente a linha que aparece na Q41.
2. **Média. Cap. 10:** "O controle é uma parte das atividades de garantia". Na ISO 9000:2015 os dois são partes da **gestão** da qualidade, um não está dentro do outro ([ASQ](https://asq.org/quality-resources/quality-assurance-vs-control), [glossário da ERA](https://www.era.europa.eu/era-railway-terminology-collection/qualitycontrol/term/sms_safety_culture_human_and_organisational_factor); norma não lida na íntegra). Se algum autor de doutrina diz o contrário, falta atribuir.
3. **Média. Frequência sem contagem** (regra dos números): "muito cobrada" (cap. 01), "que mais caem" (02), "mais cobradas" (04), "mais cobrado" (05, 07), "caem em prova" (10, 12), "as mais cobradas" (12, duas vezes), "ainda caem" (13), "que cai" (15). Nenhum arquivo de contagem sustenta.
4. **Média. Nenhuma caixa "errado → certo"** e nenhuma menção à Fundatec nos 15 capítulos. As caixas "atenção" são frases certas, sem o erro que a banca induz.
5. **Média. Comentários de E121 a E147:** erradas despachadas em bloco (ex.: E147, E140).
6. **Baixa. Visual:** cap. 05, casos de uso: a seta «extend» corta o rótulo «include». Cap. 14, fases do XP: "Planejamento" estoura a caixa.
7. **Baixa. Fontes:** a 9126 e a 15504 estão apoiadas em Wikipédia (declarado em `FONTES.md`).

**Visual:** renderizei os 45 SVGs no Edge e olhei todos; todo capítulo tem pelo menos 2. Fora os dois itens acima, sem corte ou sobreposição que atrapalhe.

## Notas por capítulo (0 a 10)

Ed edital, Co correção, Pf profundidade, Vi visual, Cx caixas, Pg pegadinhas, Rs resumo, Qs questões, Cm comentários, Gb gabarito.

| Cap. | Ed | Co | Pf | Vi | Cx | Pg | Rs | Qs | Cm | Gb | Pronto |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 Fundamentos | 7 | 9 | 8 | 9 | 8 | 3 | 8 | 6 | 9 | 4 | Não |
| 02 Modelos | 9 | 9 | 8 | 9 | 8 | 3 | 8 | 6 | 9 | 4 | Não |
| 03 Ágeis | 5 | 9 | 7 | 9 | 8 | 3 | 8 | 5 | 9 | 4 | Não |
| 04 Requisitos | 8 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 4 | Não |
| 05 UML estrutural | 9 | 9 | 8 | 8 | 8 | 3 | 8 | 6 | 9 | 4 | Não |
| 06 UML comportamental | 9 | 9 | 8 | 9 | 8 | 3 | 8 | 6 | 9 | 4 | Não |
| 07 OO e padrões | 8 | 9 | 8 | 9 | 8 | 3 | 8 | 6 | 9 | 4 | Não |
| 08 Arquitetura | 9 | 9 | 8 | 9 | 8 | 3 | 8 | 6 | 9 | 4 | Não |
| 09 Testes | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 5 | Não |
| 10 Qualidade | 5 | 7 | 8 | 9 | 8 | 3 | 8 | 6 | 9 | 4 | Não |
| 11 Métricas | 8 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 4 | Não |
| 12 Config. e DevOps | 9 | 9 | 8 | 9 | 8 | 3 | 8 | 6 | 9 | 4 | Não |
| 13 SI e análise | 7 | 8 | 7 | 9 | 8 | 3 | 6 | 4 | 6 | 5 | Não |
| 14 XP e canvas | 8 | 8 | 7 | 7 | 8 | 3 | 5 | 4 | 6 | 5 | Não |
| 15 Processos e ferramentas | 6 | 7 | 6 | 9 | 8 | 3 | 5 | 4 | 6 | 5 | Não |

## Conferido e correto

- 153 gabaritos às cegas.
- Tabela de provas do edital na imagem da página; programa (item 2, subitens 2.1 a 2.7) no texto do edital do Analista de Informática.
- Gabarito definitivo das Q35, 39, 40, 41, 45, 49 e 50; imagem da página da Q39.
- Scrum (definição e item não concluído) no Guia em scrumguides.org.
- Lidos os 15 capítulos (texto extraído) e renderizados os 45 SVGs.

## O que não verifiquei

- A maior parte das fontes de `FONTES.md` não foi reaberta: a nota de Correção vem da minha leitura e das dúvidas que conferi.
- Normas pagas (9126, 12207, 15504, 14764, 25010, 29148) e manual do IFPUG; Portaria do Roteiro SISP 3.0.
- Comentários das 153 questões: li por amostra e por medida (tamanho e forma), não um a um.
- Outras provas Fundatec de TI (AGERGS, BRDE etc.) para este assunto: o estilo comparado aqui é só o da PGE-RS 2021.
- PDF A4 (publicado cifrado), simulado no celular e a página do banco.
- Questões só do banco (`banco/pge-rs/questoes.json`), fora da busca pontual.
- Se a apostila 11 ou a 17 completam os pontos de Scrum além da busca por termos.

## Riscos

- Amostra de uma prova. A próxima pode ter outra banca, outro peso e outro tema de discursiva.
- A busca de cópia só pega trechos iguais de 7 palavras, não paráfrase.

## Fontes (acesso em 22/12/2026)

| Item | Endereço |
|---|---|
| Prova PGE-RS 2021 | https://arquivos.qconcursos.com/prova/arquivo_prova/86091/fundatec-2021-pge-rs-analista-de-informatica-prova.pdf |
| Gabarito definitivo | https://www.pge.rs.gov.br/upload/arquivos/202202/17085257-626-edital-02-2022-gabaritos-definitivos.pdf |
| Edital 01/2021 | https://dhg1h5j42swfq.cloudfront.net/2021/10/15085228/doe_2021-10-15-paginas-7-47-2.pdf |
| Guia do Scrum | https://scrumguides.org/scrum-guide.html |
| ISO/IEC 12207 (secundária) | https://en.wikipedia.org/wiki/ISO/IEC_12207 |
| SW-CMM (secundária) | https://en.wikipedia.org/wiki/Capability_Maturity_Model |

## Ordem sugerida de conserto

1. Cap. 03: item não concluído, definição de Scrum e um treino de discursiva.
2. Gabarito: permitir repetição de letra; variar as afirmativas (I falsa, "todas", "nenhuma", uma só, I a IV).
3. CMM no cap. 10; estrutura da 15504 no cap. 15; `require` do Unit.js; `final` no cap. 07; viabilidade no processo do cap. 04.
4. Caixas "errado → certo" e formatos da banca (INCORRETA, V/F, figura, comandos).
5. Questões, comentários e resumos dos capítulos 13 a 15.
6. Frases de frequência, QA e QC, dois ajustes de esquema.
