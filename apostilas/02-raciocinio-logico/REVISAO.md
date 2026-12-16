# Revisão independente da Apostila 02 (Raciocínio Lógico)

Data: 15/12/2026. Revisor: agente revisor (Opus), que não escreveu o material.

## Como foi feita

1. **Questões resolvidas às cegas.** Gerei uma cópia das 110 questões sem os campos `correta` e
   `comentario` (fora do repositório), resolvi todas e conferi cada resposta com Python (`python3 -I`):
   tabelas-verdade e equivalências com `itertools.product`, validade de argumentos testando todas as
   valorações, contagens por força bruta (`itertools.permutations`/`combinations` e varredura de 1.000 a
   9.999 na R090), probabilidades e porcentagens com `fractions.Fraction`, dia da semana com `datetime`,
   problemas de verdades/mentiras e de associação por força bruta em todas as hipóteses. Para cada
   questão conferi também que as outras quatro alternativas são falsas de verdade e que o enunciado não
   admite outra leitura razoável. Só depois comparei com o gabarito.
   Resultado: **0 divergências** (110 de 110 iguais).
2. **Comentários.** Li os 110 comentários e refiz cada conta citada (inclusive as contas usadas para
   explicar as alternativas erradas). Procurei citação de posição ou letra de alternativa: nenhuma.
3. **Capítulos.** Li os 11 capítulos inteiros e refiz em Python todos os exemplos resolvidos (valores
   lógicos, tabelas, contagens de linhas, conjuntos, regra de três, porcentagens, fatoriais, combinações,
   probabilidades, problemas de verdades e mentiras). Conferi também a posição dos números nos diagramas
   de Venn em SVG (distância de cada rótulo ao centro de cada círculo) e a coerência de notação e de
   precedência entre os capítulos e o banco.
4. **Validadores.** `validarBanco` + `conferirCapitulo` ("ok", 110 questões) e `/tmp/rl/balanco.py`
   (antes e depois: `True`, sem reembaralhar).

## Erros achados e corrigidos (14)

| Tipo | Nº |
|---|---|
| Conta errada em comentário (R067) | 1 |
| Conclusão que dependia de premissa implícita (R039) | 1 |
| Enunciado com leitura dupla (R107) | 1 |
| Explicação imprecisa de alternativa errada (R090) | 1 |
| Terminologia incoerente com o capítulo (R045; cap. 05) | 2 |
| Afirmação errada no capítulo (cap. 10) | 1 |
| Frase que promete o que não cumpre (caps. 06 e 10) | 2 |
| Frase de frequência sem dado (caps. 04 ×2, 06, 07, 10) | 3 |
| Clareza (cap. 06) e português (cap. 11) | 2 |
| Sequência de gabarito (banco) | 1 |

Gabarito errado: **0**. Erro de conteúdo matemático ou lógico nas regras ensinadas: **0** (o achado do
cap. 10 é uma dica de conferência errada, não uma fórmula errada).

### Banco de questões (`questoes.json`)

1. **R067 (médio, conta errada).** A conferência pelo diagrama somava "3 + 7 + 5 + 3 + 15 + 12 + 8 =
   54", mas "só PowerPoint" é 20 − 5 − 3 − 3 = 9, e a soma escrita dava 53. Ficou "+ 9 = 54" (a resposta
   54 já estava certa).
2. **R039 (médio, premissa implícita).** Premissas "Nenhum servidor em férias participa da reunião" e
   "Alguns técnicos estão em férias": a conclusão "alguns técnicos não participam" só vale se os técnicos
   forem servidores, o que o enunciado não diz. Ficou "Nenhuma pessoa em férias participa da reunião." O
   comentário já falava em "círculo de quem está em férias" e não precisou mudar.
3. **R107 (baixo, leitura dupla).** "Rita trabalha em um andar acima do de Paulo" pode ser lido como
   "imediatamente acima". Por força bruta, as duas leituras dão a mesma solução única (Tiago no 2º), então
   o gabarito não mudava; ainda assim ficou "em um andar mais alto que o de Paulo (não necessariamente
   vizinho)", que é a leitura usada no comentário.
4. **R090 (baixo, explicação).** O comentário dizia que 2.016 = 4 × 9 × 8 × 7 "esquece os números
   terminados em 0". Essa conta também deixa o zero na frente nos terminados em 2, 4, 6 ou 8 (o certo
   para esses é 1.792). Ficou explicado o segundo erro.
5. **R045 (baixo, terminologia).** "Se não chover, o link não será enviado" era chamada de "contrária";
   o cap. 03 e a R021 chamam ~p → ~q de **inversa** (e "contrária" é usada no cap. 04 para "todo" ×
   "nenhum"). Ficou "inversa".
6. **Banco (baixo, sequência do gabarito).** Havia trincas e uma quadra de mesma posição seguida (R001 a
   R004 na mesma posição; R037–R039, R051–R053, R066–R068). O simulado embaralha as alternativas, mas a
   ESPEC pede para não repetir posição em sequência. Troquei a certa de lugar com outra alternativa em
   R002, R003, R038, R052 e R067 (só essas; o texto de todas as alternativas e o texto da certa ficaram
   iguais, conferido por script). Não há mais trincas. `balanco.py` passou antes e depois sem reembaralhar
   (distribuição final 20/19/23/27/21; certa mais longa em 5 de 110).

### Capítulos

7. **Cap. 10 (médio, afirmação errada).** No roteiro, "'pelo menos um' costuma dar valor alto" contradizia
   o próprio exemplo do capítulo (pelo menos um 6 em dois lançamentos = 11/36, cerca de 31%). Ficou:
   "'pelo menos um' nunca dá menos que a chance de uma tentativa só (11/36 é mais que 1/6)".
8. **Cap. 10 (baixo, promessa).** A introdução falava em "quatro palavras-chave" e o roteiro usa cinco
   (inclui "sabendo que"). Ficou "cinco palavras-chave", com "sabendo que"; "Nas provas, quase tudo" virou
   "Quase tudo neste capítulo".
9. **Cap. 06 (baixo, promessa).** "Confira se a questão usa as 26 letras; se usar outro alfabeto, ela
   avisa" garantia algo que nenhuma prova garante. Ficou: use 26 letras (com K, W e Y), salvo se o
   enunciado disser outra coisa; questões antigas às vezes usam o alfabeto de 23 letras, sem K, W e Y.
10. **Cap. 06 (baixo, clareza).** Na tabela, a sequência intercalada dizia "ímpares: 1, 3, 5, 7; pares:
    10, 20, 30, 40" (10, 20, 30, 40 são números pares, mas o que se quer dizer é a posição). Ficou
    "posições ímpares / posições pares". "Regras mais comuns" virou "regras básicas".
11. **Cap. 04 (baixo, frequência sem dado).** "como é comum nas questões de prova" virou "como fazem as
    questões desta apostila"; "Os erros de prova quase sempre vêm de 'inventar' informação" virou "O
    cuidado aqui é não 'inventar' informação".
12. **Cap. 07 (baixo, frequência sem dado).** "o tipo de problema mais comum: a pesquisa..." virou "os
    problemas de pesquisa em que...".
13. **Cap. 05 (baixo, coerência).** "a condicional" / "uma condicional" (3 ocorrências) ao lado de "o
    condicional" nos caps. 01 a 03 e em todo o banco. Uniformizado para "o condicional" (as duas formas
    existem; escolhi a já usada no resto do material).
14. **Cap. 11 (baixo, português).** "Só uma delas fala a verdade" se referia a Ana, Bruno e Carla. Ficou
    "Só um deles".

## Conferido e sem erro

- Todos os 110 gabaritos (resolução às cegas) e a unicidade da alternativa certa em cada questão.
- Sequências (R051 a R056): testei regras alternativas razoáveis; 4, 5, 8, 13, 20 dá 29 tanto por
  diferenças ímpares quanto por n² + 4; nenhuma outra sequência admite segunda regra simples com resposta
  entre as alternativas.
- Quantificadores (R031 a R040): conferidos com a convenção de grupos não vazios; nenhuma resposta muda se
  algum grupo for vazio, exceto as relações de contrárias/subcontrárias que o cap. 04 já avisa.
- "Ou" (R006, R025, R026, R044, R048): o banco usa "ou" = inclusivo e "ou... ou" = exclusivo, como o
  cap. 01; nenhuma questão depende de ler "ou" como exclusivo.
- R059: o resultado (segunda-feira) não depende de o ano ser bissexto (só entram março, abril e maio).
- Todos os outros comentários: contas das alternativas erradas refeitas (ex.: R015, R020, R060, R064,
  R069, R070, R077, R080, R087, R089, R094, R095, R096, R099, R100) e valorações dos contraexemplos
  (R027, R029, R030, R045, R048, R050) conferidas.
- Capítulos: todos os exemplos resolvidos (por exemplo, 175.760.000 placas, C(10, 3) = 120, 4 × C(8, 2) =
  112, 260 dividido em 156 e 104, regra de três composta = 10 dias, 1,2 × 0,8 = 0,96, P = 13/20, 2/7,
  3/8, 11/36, diagrama de três conjuntos com 88 e 12) e as tabelas de cada conectivo.
- Precedência: só o cap. 02 a define (~, ∧, ∨/⊻, →, ↔) e avisa que há livros com outra ordem; nenhum
  capítulo ou questão contradiz isso. Notação ~ ∧ ∨ ⊻ → ↔ e ≡ igual em todos os capítulos e no banco.
- Diagramas SVG (caps. 01, 04, 06, 07, 09, 10): cada número está na região certa do diagrama.
- Formato: cada capítulo com um `<h2>`, tabelas de até 3 colunas, caixas só com listas, resumo no fim
  (o gerador confere e passou); de 931 a 1.249 palavras por capítulo (texto sem tags e sem SVG).

## PENDENTE (não verificado nesta revisão)

- Dificuldade (3 fáceis, 5 médias, 2 difíceis por capítulo): o banco não tem campo de dificuldade, então
  não há como conferir a distribuição.
- Ainda há 16 pares de questões seguidas com a certa na mesma posição (cerca de 22 seriam esperados ao
  acaso); corrigi só as trincas e a quadra.
- Os SVG foram conferidos por coordenadas, não renderizados; no cap. 10 o rótulo "conta 1 vez" começa
  rente à borda do círculo B (cosmético).
- A R013 mistura → e ∨ sem parênteses; como só pergunta o número de linhas, a precedência não importa,
  mas quem seguir um livro com outra ordem não é prejudicado. Não alterei.
- O teste `apostilas/test/apostila.test.mjs` não rodou neste ambiente (falta o pacote
  `@axe-core/playwright`); rodei só os dois validadores pedidos.

## Acréscimo de 15/12/2026 (regra do dono: apostilas visuais)

- Esquemas coloridos nos capítulos 02, 03, 05, 08 e 11, que eram só texto; agora todo capítulo tem esquema.
  Eles só resumem regras e exemplos que já estavam no texto (nenhuma conta nova). Falta revisão independente.
- 16/12/2026: code review dos esquemas. Corrigidos: passo 4 do cap. 11, seta entre as duas saídas do cap. 05, erros marcados como erro (caps. 03 e 05). O passo 3 do método de validade (texto antigo do cap. 05) passou a exigir o teste de todos os casos de conclusão F (aprovado pelo dono em 16/12/2026).
