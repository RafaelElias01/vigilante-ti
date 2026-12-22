# Auditoria da apostila 02 (Raciocínio Lógico), 22/12/2026

Somente leitura: nada da apostila foi alterado.

## Veredito

**Não está pronta.** Nenhum dos 12 capítulos tem nota 8 ou mais em todos os critérios de `docs/padrao-conteudo.md`.

- **As contas e os gabaritos estão certos** (180 de 180).
- **O problema é a banca.** A apostila não foi montada em cima de prova da FCC (Fundação Carlos Chagas, a banca da Câmara). Nas 39 questões reais da FCC que abri, não há nenhuma de lógica formal (tabela-verdade, negação, equivalência). São problemas com texto: equações, médias, regra de três, montar números. A apostila ensina pouco disso, e parte disso ela nem ensina.

A apostila é só da Câmara de Porto Alegre. O edital PGE-RS 01/2021 (Fundatec) não tem Raciocínio Lógico: a prova de Analista de Informática de 2021 não tem essa matéria. Por isso a comparação é com a FCC.

## Notas (0 a 10)

Ed = itens do edital; Co = correção; Pf = profundidade (exemplos); Vi = esquema; Cx = caixas; Pg = pegadinhas; Rs = resumo; Qs = questões (nível e estilo da banca); Cm = comentários; Gb = gabarito sem padrão.

| Capítulo (nº de questões) | Ed | Co | Pf | Vi | Cx | Pg | Rs | Qs | Cm | Gb |
|---|---|---|---|---|---|---|---|---|---|---|
| 01 Proposições (11) | 8 | 9 | 7 | 7 | 8 | 6 | 9 | 4 | 8 | 10 |
| 02 Tabela-verdade (11) | 8 | 9 | 8 | 7 | 8 | 5 | 9 | 4 | 7 | 10 |
| 03 Equivalências (12) | 8 | 9 | 8 | 7 | 8 | 6 | 9 | 5 | 8 | 10 |
| 04 Quantificadores (11) | 8 | 9 | 8 | 8 | 8 | 6 | 9 | 5 | 8 | 10 |
| 05 Argumentos (11) | 9 | 9 | 8 | 8 | 8 | 5 | 9 | 5 | 8 | 10 |
| 06 Sequências (14) | 7 | 8 | 6 | 7 | 8 | 6 | 8 | 5 | 7 | 10 |
| 07 Conjuntos (12) | 8 | 9 | 7 | 8 | 8 | 6 | 8 | 6 | 8 | 10 |
| 08 Razão e porcentagem (26) | 7 | 9 | 6 | 7 | 8 | 6 | 8 | 6 | 6 | 10 |
| 09 Contagem (13) | 8 | 9 | 7 | 7 | 8 | 5 | 9 | 5 | 8 | 10 |
| 10 Probabilidade (11) | 8 | 9 | 7 | 7 | 8 | 5 | 9 | 5 | 8 | 10 |
| 11 Problemas de lógica (21) | 6 | 9 | 5 | 6 | 8 | 5 | 8 | 6 | 6 | 10 |
| 12 Números e medidas (27) | 6 | 9 | 5 | 7 | 8 | 6 | 8 | 6 | 6 | 10 |

As notas são julgamento do auditor; as contagens abaixo são o que as sustenta.

## Como a FCC cobra (amostra conferida)

39 questões de 8 provas, 2022 a 2025. A classificação por assunto é minha (uma etiqueta por questão).

| Assunto | Questões | Onde (prova: número) | Na apostila |
|---|---|---|---|
| Equações e problemas de 1º grau | 10 | T4:18; T22:20; DET:17; T5:14; T15a:13,15; T20:16,18; T15b:9,10 | **não ensina** |
| Regra de três, razão, porcentagem, média | 8 | T22:18; DET:16,18; T5:11,13; T20:17; T1:11,12 | cap. 08, **sem média** |
| Montar número ou tabela por pistas | 6 | T4:17,20; T22:17,19; DET:19; T15a:12 | **não tem capítulo** |
| Contar possibilidades listando | 3 | T4:16; DET:15; T15a:14 | cap. 09 (mais por fórmula) |
| Múltiplos, divisores, MMC, MDC | 3 | T4:19; T5:15; T1:14 | cap. 12 |
| Frações e expressões | 3 | T15b:11; T1:13,15 | cap. 12 |
| Conjuntos | 3 | DET:20; T5:12; T15a:11 | cap. 07 |
| Associação lógica | 1 | T22:16 | cap. 11 |
| Probabilidade | 1 | T20:20 | cap. 10 |
| Padrão numérico com figura | 1 | T20:19 | cap. 06 (sem esse formato) |
| **Lógica formal** (proposição, tabela, equivalência, negação, argumento) | **0** | — | caps. 01 a 05 |

Siglas das provas: T4, T22, T5 = TRT da 4ª, 22ª e 5ª regiões (2022; a do TRT-5 é de técnico); DET = DETRAN-AP 2022; T15a = TRT-15 2023; T20 = TRT-20 2024; T15b = TRT-15 2025; T1 = TRT-1 2025.

### Formato, lado a lado

| Medida | FCC (amostra) | Apostila |
|---|---|---|
| Tamanho do enunciado (mediana, em caracteres) | 286 (29 das 39 puderam ser medidas por programa) | 160 (180 questões) |
| Enunciados com menos de 90 caracteres | 1 de 29 | 38 de 180 |
| Enunciados com 250 ou mais | 19 de 29 | 23 de 180 |
| Alternativas com número | 35 de 39 | 98 de 180 |
| Lógica formal | 0 de 39 | 56 de 180 (caps. 01 a 05), mais 8 de verdade e mentira no cap. 11: 64 de 180 (36%) |

## Problemas, do mais grave ao menos grave

### Críticos

1. **Ênfase fora da banca** (todo o banco). 64 de 180 questões são de um tipo que não apareceu na amostra. Os itens 1 a 4 do programa (números, frações, proporções, medidas), onde caiu a maior parte das questões da FCC, ocupam só os caps. 08 e 12. Os caps. 01 a 05, de lógica formal, vêm primeiro. O programa de 2022 não escreve "conectivos" nem "tabela-verdade" (o `FONTES.md` já reconhece isso).
   - Ressalva: a amostra é quase toda de tribunais. Não dá para afirmar que a FCC nunca cobra lógica formal. O item 7 do programa (argumentos válidos) justifica manter os caps. 01 a 05, mas menores.
   - O commit `15a4621` fala em "questões no estilo FCC", mas o `REVISAO.md` registra que não há prova da banca no repositório. Nenhum capítulo tem "como a banca cobra" nem questão real com gabarito.
2. **O que mais caiu não é ensinado.** Busca nos 12 capítulos: zero ocorrências de "equação", "incógnita" e "média". Equações são 10 de 39 questões; média aparece em 4 de 39 (DET:16, DET:18, T5:11, T1:12). Montagem de número por pistas (6 de 39) não tem capítulo, e não há nenhuma questão do banco no formato de criptoaritmética (soma com letras) ou de tabela para completar.
3. **Questões que cobram o que o capítulo não ensina** (`questoes.json`):

| Questão | Exige | Nos capítulos |
|---|---|---|
| R168 (cap. 11) | teorema de Pitágoras | não aparece |
| R139 (cap. 08) | escala e área | escala não aparece |
| R169 (cap. 11) | área de retângulo | só a troca de unidades de área (cap. 12) |
| R126 (cap. 12), R129 (cap. 12) | montar equação ou sistema | não aparece |
| R133 (cap. 12) | trabalho em conjunto (somar ritmos) | não aparece |
| R125 (cap. 12) | contar divisores pela fatoração | não aparece |
| R128 (cap. 12) | dividendo = divisor × quociente + resto | não aparece |
| R158 (cap. 11) | mesa circular, "diametralmente oposto" | não aparece |

   R168, R139 e R169 são de geometria, que o programa de 2022 não cita.

### Altos

4. **53 comentários escritos por molde, com português quebrado** (R121 a R125, R127 a R149, R152, R155 a R160, R162 a R176, R178 a R180). O molde é "Em " seguido da alternativa: "Em 12, o colchete vale...", "Em Marcos, se Marcos tivesse alterado...", "Em Lucas ou Marcos, não sendo possível determinar, ...". O aluno não entende que "Em 12" quer dizer "quem marcou 12".
5. **Alternativas erradas sem explicação de verdade.**
   - R133: para "2h40min" o texto repete a conta certa e não diz de onde sai o erro.
   - R015: "4 e 6 não correspondem a contagem correta alguma".
   - R052: "84 e 100 não seguem nenhuma regra".
   - R056: "36, 38 e 41 não correspondem".
   - R071: "60 não corresponde a 20% de 350".
   - R072: "1/3 não corresponde a nenhuma das comparações".
   - R076: "31% e 33% não correspondem".
   - R152: "330 não corresponde à conversão correta".
6. **Distratores sem erro por trás** (os mesmos de cima): são alternativas que ninguém marcaria por um engano típico. A banca monta a errada a partir de um erro de cálculo.
7. **Questões fáceis demais.** Muitas são de um passo só: R011, R061, R071, R081, R082, R083, R091, R093. Na amostra da FCC quase todas pedem dois passos ou mais (julgamento meu). O `questoes.json` não tem campo de dificuldade; só o arquivo `questoes-fcc-novas.json` tem (12 fáceis, 36 médias, 12 difíceis, das 60 novas), e as 120 antigas não têm.
8. **Cap. 11 raso para o que o banco cobra.** Não há exemplo resolvido de pistas de ordem, de duas características ao mesmo tempo nem de mesa circular (cobrados em R155 a R158). O cap. 11 descreve a "lista de ligações" sem resolver um caso.

### Médios

9. **Pegadinhas fora do padrão.** Os caps. 02, 05, 09, 10 e 11 não usam o rótulo "Pegadinha"; as caixas "Atenção" são regras, não "errado → certo", e nenhuma é ligada à banca.
10. **Esquemas que são só lista em caixas.** Cap. 02 (precedência), cap. 03 (negações e roteiro), cap. 08 (direta × inversa, fatores), cap. 11 (os três são passos em caixas, sem a tabela de eliminação desenhada). Faltam esquemas que resolvem: montagem da regra de três composta, árvore com e sem reposição, grade de associação. Os 27 SVG foram renderizados: não vi texto cortado nem erro de conteúdo.
11. **Itens do programa sem cobertura:** "formação de conceitos" e "discriminação de elementos" (item 6), já reconhecidos no `FONTES.md`. Orientação espacial só com pontos cardeais e giros.
12. **Documentação desatualizada.** `FONTES.md`, `REVISAO.md` e o `CLAUDE.md` falam em 110 ou 120 questões; são 180. Não há registro de revisão das R121 a R180 no `REVISAO.md`. O `questoes-fcc-novas.json` repete as 60 e não achei quem o leia (busca em `gerar.mjs`, `modelo/`, `catalogo.mjs`, `banco/`, `config/`): duas cópias podem divergir.

### Baixos

13. Cap. 07: "∈ liga elemento a conjunto; ⊂ liga conjunto a conjunto" é regra prática; um conjunto também pode ser elemento de outro.
14. Cap. 06: "questões antigas às vezes usam o alfabeto de 23 letras" não tem fonte.
15. "Correção": o padrão pede fonte conferida para cada regra; a apostila declara não usar fonte externa. As contas se provam sozinhas, mas as convenções (ordem dos conectivos, "ou" inclusivo) não foram conferidas em livro.

## Conferido e correto

- **Gabaritos: 180 de 180.** Resolvi as questões a partir de uma cópia sem resposta e comparei depois; 0 divergências (R001 e R121 eu já tinha visto com a resposta ao abrir o arquivo). Parte das contagens e probabilidades foi refeita por força bruta em Python.
- Todas com 5 alternativas, sem alternativa repetida.
- Gabarito: A 34, B 33, C 37, D 41, E 35; no máximo 2 seguidas na mesma letra; a certa é a única mais longa em 8 de 180.
- Capítulos 01 a 12 lidos: não achei erro de conta nem de regra (exemplos conferidos na leitura, não por programa).

## O que não verifiquei

- Os cadernos e gabaritos da FCC são cópias do agregador qconcursos e do eticaconcursos, não do site da FCC, e não sei se o gabarito é o definitivo (pós-recurso). A classificação por assunto não dependeu do gabarito, e não resolvi as 39 questões.
- Não há na amostra prova de câmara ou assembleia, nem de RLM de Porto Alegre pela FCC. O edital de 2026 ainda não saiu (situação registrada no repositório).
- Não conferi o programa de Raciocínio Lógico dos editais dos tribunais da amostra: se algum não incluir lógica formal, o "0 de 39" pesa menos.
- PDF e HTML publicados, impressão, celular e simulado não foram abertos.
- Prova de 2022 da Câmara (banca Legalle): não usada.

## Fontes (acesso em 22/12/2026)

Base `Q` = `https://arquivos.qconcursos.com/prova/arquivo_prova/` (para o gabarito, trocar `arquivo_prova` por `arquivo_gabarito` e `-prova.pdf` por `-gabarito.pdf`).

| Prova | Endereço | Questões de RLM |
|---|---|---|
| TRT-4 2022, Analista TI | https://eticaconcursos.com.br/provas/arquivos/prova/fcc-2022-trt-4-regiao-rs-analista-judiciario-especialidade-tecnologia-da-informacao-prova.pdf | 16 a 20 |
| TRT-5 2022, Técnico TI | https://eticaconcursos.com.br/provas/arquivos/prova/fcc-2022-trt-5-regiao-ba-tecnico-judiciario-tecnologia-da-informacao-prova.pdf | 11 a 15 |
| TRT-22 2022, Analista TI | Q`89439/fcc-2022-trt-22-regiao-pi-analista-judiciario-tecnologia-da-informacao-prova.pdf` | 16 a 20 |
| DETRAN-AP 2022, Analista de TI | Q`91632/fcc-2022-detran-ap-analista-de-tecnologia-da-informacao-prova.pdf` | 15 a 20 |
| TRT-15 2023, Analista TI | Q`113683/fcc-2023-trt-15-regiao-sp-analista-judiciario-area-apoio-especializado-especialidade-tecnologia-da-informacao-prova.pdf` | 11 a 15 |
| TRT-20 2024, Analista TI | Q`125726/fcc-2024-trt-20-regiao-se-analista-judiciario-area-apoio-especializado-especialidade-tecnologia-da-informacao-prova.pdf` | 16 a 20 |
| TRT-15 2025, Analista TI | Q`130403/fcc-2025-trt-15-regiao-sp-analista-judiciario-area-apoio-especializado-especialidade-tecnologia-da-informacao-prova.pdf` | 9 a 11 |
| TRT-1 2025, Analista TI | Q`133723/fcc-2025-trt-1-regiao-rj-analista-judiciario-area-apoio-especializado-especialidade-tecnologia-da-informacao-prova.pdf` | 11 a 15 |

- PGE-RS 2021: https://arquivos.qconcursos.com/prova/arquivo_prova/86091/fundatec-2021-pge-rs-analista-de-informatica-prova.pdf (sem Raciocínio Lógico). Gabarito definitivo oficial: https://www.pge.rs.gov.br/upload/arquivos/202202/17085257-626-edital-02-2022-gabaritos-definitivos.pdf (baixados na auditoria da apostila 01).
- Programa da Câmara: `concursos/camara-porto-alegre-2026/editais/2022-analista.txt`, item "Raciocínio Lógico e Matemático" ("1. Números inteiros e racionais (...) 7. Compreensão do processo lógico (...) conclusões determinadas").

## Ordem sugerida de conserto

1. Capítulo novo de problemas com equações (1º grau, sistemas, média) e outro de montar números e tabelas; questões longas no formato da amostra.
2. Ensinar, ou retirar, o que R125, R126, R128, R129, R133, R139, R158, R168 e R169 cobram.
3. Reescrever os 53 comentários do molde e os do item 5.
4. Encurtar o peso dos caps. 01 a 05 e pôr "como a banca cobra" em cada capítulo.
5. Antes disso, ampliar a amostra com provas da FCC de casas legislativas.
