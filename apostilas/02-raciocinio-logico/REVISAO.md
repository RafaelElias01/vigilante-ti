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

## Pendências da revisão de 15/12/2026 (resolvidas em 22/12/2026)

- Dificuldade por capítulo: o banco não tem campo de dificuldade e a apostila 02 não entra em banco de concurso
  (`apostilas/banco/` só tem o PGE-RS, cujo edital não tem Raciocínio Lógico). Item removido: não há o que conferir.
- Pares seguidos com a certa na mesma posição: 14 em 119 pares (com as 10 questões novas); o teste de equilíbrio
  (`apostila.test.mjs`) passa. Item removido.
- SVG renderizados com o Chromium do Playwright e olhados (caps. 04, 05, 06, 07, 09, 10 e 12); o rótulo do cap. 10 foi corrigido.
- R013: ganhou colchetes, ver abaixo.
- `apostila.test.mjs`: rodou (22 de 22).
- "Falta revisão independente" dos esquemas de 15/12: feita no passo 2 abaixo.

## Acréscimo de 15/12/2026 (regra do dono: apostilas visuais)

- Esquemas coloridos nos capítulos 02, 03, 05, 08 e 11, que eram só texto; agora todo capítulo tem esquema.
  Eles só resumem regras e exemplos que já estavam no texto (nenhuma conta nova). Falta revisão independente.
- 16/12/2026: code review dos esquemas. Corrigidos: passo 4 do cap. 11, seta entre as duas saídas do cap. 05, erros marcados como erro (caps. 03 e 05). O passo 3 do método de validade (texto antigo do cap. 05) passou a exigir o teste de todos os casos de conclusão F (aprovado pelo dono em 16/12/2026).

## Revisão Opus 2026-12-22 (passo 2)

Revisor independente (Opus). Sem Python na máquina: tudo refeito em Node.js (scripts fora do repositório).

### O que foi conferido

- **Gabaritos: 110 de 110 certos, 0 divergências**, cada alternativa julgada por programa: valores lógicos e tabelas-verdade
  por enumeração (R002, R005, R010–R020); equivalências e negações comparando todas as linhas (R021–R030); validade de
  cada alternativa testando todas as valorações (R041–R050); quantificadores enumerando os 256 diagramas possíveis de três
  conjuntos com grupos não vazios (R031–R040: a certa é a única "necessária" ou a única negação); sequências, PA, ciclos e
  dia da semana com `Date` (R051–R060; R059 dá segunda-feira em ano comum e bissexto); conjuntos (R061–R070, inclusive as
  regiões do diagrama); porcentagem e regra de três (R071–R080, inclusive as contas das erradas, ex.: 99,20 e 98 na R080);
  contagens por força bruta (R081–R090: anagramas, filas, comissões, varredura de 1.000 a 9.999 dá 2.296 pares);
  probabilidades por enumeração com frações exatas (R091–R100); verdades/mentiras e associações por força bruta
  (R101–R110: solução única em todas).
- **Comentários:** as contas usadas para explicar as erradas foram refeitas (ex.: R015 7 linhas para (p ∧ q) → r; R067 regiões
  3, 7, 5, 3, 15, 12, 9; R070 regiões 17, 14, 12; R090 4.536, 2.268, 2.520, 2.016; R100 0,72, 0,98, 0,02, 0,28). Sem erro.
- **Capítulos 01–11:** todos os exemplos refeitos (tabelas, tautologias, contradição, equivalências do bicondicional, distributivas,
  "recíproca ≡ inversa", dilema, 3 linhas V de p ∧ (q ∨ r), 61 palitos, 650, 96, resto dos ciclos, quinta-feira em 45 dias,
  58/12, 88/12/22/61, 1/4, 4, 400/600/800, 156/104, R$ 192,00, 15 e 10 dias, 51, 0,96, 1,21, R$ 120,00, 175.760.000, 5.040,
  1.100, 56, 120/48/6, 10 e 60, 120 comissões, 48/72, 30/74/112, 13/20, 9/25, 3/10, 2/7, 3/8, 7/8, 11/36, Carla, Marta/Nilo,
  Joana/Lucas/Mara). Sem erro.
- **Regras:** negações (De Morgan, condicional, bicondicional, quantificadores), precedência, quadro de oposição (com grupos não
  vazios, como o cap. 04 avisa) e probabilidade condicional batem com a enumeração. Caixas "atenção" e "resumo" de cada capítulo
  comparadas com o corpo e com as questões: nenhuma frase sem apoio.
- **Padrão de gabarito:** distribuição 22/21/25/29/23 (A–E) em 120; sem trincas; a certa é a mais longa em 5 de 120.
- **Formato:** `conferirCapitulo` sem erro nos 12 capítulos; todo capítulo com SVG colorido e `<title>`.

### O que foi corrigido (antes → depois)

1. **Completude (alto).** O programa de RLM da Câmara (edital de 2022) pede "números inteiros e racionais: operações,
   expressões numéricas, múltiplos e divisores", "frações e operações com frações", "medidas de tempo; sistema decimal de
   medidas; sistema monetário brasileiro" e "orientação espacial", e a apostila não tinha nada disso (só porcentagem e
   calendário). Antes: 11 capítulos. Depois: **cap. 12 "Números, frações, medidas e orientação"** (ordem das operações, sinais e
   potências, critérios de divisibilidade, MMC/MDC, frações e "do restante", escada do metro, área/volume, litro, tempo em
   base 60, dinheiro, pontos cardeais e giros), com 4 esquemas SVG e **10 questões novas (R111–R120)**, todas com conta
   conferida em Node.js (ex.: R113 MMC(6, 8, 10) = 120; R114 MDC(90, 54) = 18 → 8 pedaços; R115 R$ 30.000,00; R117 12h26;
   R119 R$ 33,60). Relações de unidade (1 L = 1 dm³, 1 h = 3.600 s) conferidas no NIST (ver `FONTES.md`).
2. **R013 (baixo, leitura).** Antes: "(p ∧ q) → (r ∨ ~p) ∨ (q ↔ r)". Depois: "(p ∧ q) → [(r ∨ ~p) ∨ (q ↔ r)]". A resposta
   (8 linhas) não muda; os colchetes tiram a dependência da ordem de precedência.
3. **Cap. 10, esquema (baixo, visual).** Antes: rótulo "conta 1 vez" em cima da borda do círculo B (visto na imagem).
   Depois: "A ∩ B" dentro da interseção e a frase "A ∩ B entra 2 vezes na soma: tire 1 vez" embaixo.
4. **Cap. 05, esquema (baixo, impressão).** Antes: emoji "❌" dentro do SVG (pode sair como quadrado na impressão).
   Depois: sem o emoji; o cartão já diz "Erro" e "FALÁCIA" (símbolo junto da cor).
5. **Esquemas só com contorno (baixo, regra "apostilas visuais").** Caps. 04, 06, 07 e 10: círculos e quadrados sem
   preenchimento → fundo claro com borda forte. Cap. 09: a árvore era só texto colorido → caixas com fundo claro e
   resultado em cartão vermelho com texto branco. Nenhum número mudou de lugar (conferido na imagem).
6. **`FONTES.md`:** convenções novas (ordem das operações, −3², pontos cardeais), unidades com fonte e tabela de cobertura
   do programa; "esta apostila não cita fonte externa" ganhou a exceção das unidades.

### Removido

- Nada do conteúdo. Da lista de pendências antiga, os itens resolvidos (acima).

### Continua não verificado

- **Provas da FCC:** não há prova da banca no repositório; a ênfase segue só o programa de 2022, sem ranking do que "mais cai".
  O edital de 2026 ainda não saiu, e o programa pode mudar.
- **"Formação de conceitos" e "discriminação de elementos"** (item 6 do programa) não têm capítulo próprio; o cap. 11 cobre
  relações e o cap. 06 padrões, mas não há questão do tipo "qual figura não pertence ao grupo" (depende de figura, e o simulado
  só mostra texto).
- **Orientação espacial** ficou só em pontos cardeais e giros; não há questões de vista de sólidos, dobradura ou mapa.
- **PDF não renderizado como imagem** (não há pdftoppm nem outro rasterizador na máquina). O PDF gerado pelo teste tem
  66 páginas; conferido por texto (pdftotext) que nenhum título ficou sozinho no fim das páginas 61 a 65 e que o rodapé
  numera todas. Os SVG foram renderizados à parte, no Chromium, e olhados.
- O teste `test/banco.test.mjs` falha só em "banco publicado em dia" (o publicado não foi regerado nesta tarefa).

## Correção da auditoria de 22/12/2026 (23/12/2026)

O que mudou (relatório em `docs/auditorias/auditoria-02.md`; os números de capítulo nele são os antigos):

- **Ordem e tamanho.** Os capítulos seguem a amostra da FCC: números (01), equações e médias (02, novo), razão e porcentagem
  (03), montar números e tabelas (04, novo), problemas de lógica (05), conjuntos, contagem, probabilidade e sequências
  (06 a 09) e, no fim, a lógica formal (10 a 14, com 9 questões cada). Cada capítulo abre com a marca de prioridade e
  "Como a banca cobra", e tem pegadinhas no formato errado → certo, esquemas que resolvem e resumo.
- **O que não era ensinado** passou a ser: equações, sistemas, trabalho em conjunto e médias (cap. 02); criptoaritmética,
  número por pistas e tabela com totais (cap. 04); divisores pela fatoração e divisão com resto (cap. 01); pistas de ordem,
  duas características e mesa circular (cap. 05); formação de conceitos, discriminação de elementos e padrão com figura
  (cap. 09). R126, R129 e R133 foram para o cap. 02; R139, R168 e R169 (escala, Pitágoras e área) foram trocadas.
- **Questões.** 197 (eram 180): 41 novas, 24 retiradas (as de um passo e as mais fracas da lógica formal, e três de área,
  massa e volume que o cap. 03 não ensinava). Todas têm o campo `dificuldade` (49 fáceis, 103 médias, 45 difíceis).
  Comentários reescritos: todos começam pela certa e explicam cada errada pelo engano que leva a ela; o molde "Em X, ..." e o
  "não corresponde" saíram (teste em `apostilas/test/apostila02.test.mjs`).
- **Documentos.** `questoes-fcc-novas.json`, cópia que ninguém lia, foi apagado; `FONTES.md` atualizado.

### Revisão independente às cegas (23/12/2026)

Um revisor (agente que não escreveu o material) resolveu as 197 questões a partir de uma cópia sem gabarito, com Python
(força bruta nas de pistas, contagem, criptoaritmética e senha, conferindo solução única), e só depois comparou:
**0 divergências** (197 de 197). Depois leu os comentários e os 14 capítulos e refez os exemplos: nenhuma conta ou regra
errada. Ajustes feitos a partir da revisão:

- frases de frequência sem contagem ("dois passos ou mais", "quase toda questão", "costuma virar alternativa errada") saíram
  ou passaram a falar só das questões do capítulo;
- comentários: R222 (a lista era dos termos, não das diferenças), R167, R058, R165 e R212 (enganos descritos com mais
  clareza); na R059 a errada "sábado", que não vinha de engano real, virou "quarta-feira" (esquecer o resto);
- R089, R171 e R239: "todas com a mesma função" virou "sem cargos diferentes dentro da comissão";
- R155 e R177: a certa deixou de ser a única alternativa mais longa;
- dois esquemas com rótulo encostado na borda (caps. 01 e 02).

Convenções que o revisor apontou como necessárias para a resposta e que os capítulos ensinam: mesa circular com "à direita"
no sentido anti-horário (R158, R167; cap. 05) e pronome sem referente como sentença aberta (R001; cap. 10).

Não verificado: os SVG novos foram conferidos por script (largura dos textos) e, em parte, renderizados fora do gerador; o PDF
final é gerado pelo GitHub Actions e não foi visto página a página.
