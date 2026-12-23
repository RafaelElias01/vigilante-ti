# Auditoria da apostila 12 (Inglês Técnico)

Data: 23/12/2026. Só aponta problemas: nada da apostila foi alterado. Versão auditada: `origin/main` em `026faa3`
(8 capítulos, 72 questões I001 a I072, 16 esquemas).
Banca de referência: Fundatec, PGE-RS, Edital 01/2021, Analista de Informática.

## Antes de tudo: inglês cai? Quanto pesa?

- **Está no edital:** item 9 de Conhecimentos Específicos, "Compreender e interpretar manuais, tutoriais,
  documentações, telas de sistemas e especificações escritas em língua inglesa".
- **Não tem bloco próprio nem número de questões.** Tabela de provas (item 4.2, conferida na imagem das páginas 18 e 19
  do PDF), Analista de Informática: Conhecimentos Específicos **26** questões (peso 2, mínimo 13), Português 16
  (peso 2, mínimo 8), Direito e Legislação 8 (peso 2, mínimo 4). O inglês disputa as 26 com os itens 1 a 8 do programa.
- **Na prova de 2021: 0 das 26 questões (25 a 50) pediram compreensão de texto em inglês.** O que há de inglês são
  termos e uma mensagem de terminal na Q33 ("command not found"), dentro de uma questão de Linux.
- **Prioridade de estudo: baixa.** Uma prova só não permite dizer que não cairá no próximo edital.

## Veredito

**Não está pronta. Nenhum dos 8 capítulos atinge 8 em todos os critérios de `docs/padrao-conteudo.md`.**
Os 72 gabaritos conferem, mas muitas questões já vêm resolvidas no próprio capítulo, falta leitura de texto longo e os
formatos da Fundatec não são treinados.

**Começar o estudo por:** modais e RFC 2119 (cap. 04), mensagens de tela e linha de comando (cap. 07) e gêneros de
documentação (cap. 08), que são o que o texto do item 9 pede. É leitura do edital, não ranking: não há questão real do
cargo.

## Achados, do mais grave ao menos grave

| Gravidade | Achado | Prova |
|---|---|---|
| Crítica | **A questão já está resolvida no capítulo, com o mesmo texto** | Cap. 01: o "Exemplo resolvido" é o texto de I001 e I002 e dá as duas respostas. Cap. 07: a caixa "Unsaved changes" é a de I055 e I056 ("Cancel volta ao documento sem fechar"); o bloco "Usage: backup" é o de I059 e I060. Cap. 08: o "Release 5.0" é o de I064 a I066 e a referência `search()` é a de I067 a I069, todos explicados antes. Frases iguais também em I027, I031, I040, I041, I046, I049, I053 e I062. São pelo menos 20 das 72 |
| Crítica | **Nenhum texto longo** | O maior enunciado tem 70 palavras. A prova Fundatec com bloco de inglês (BRDE 2025) traz texto de cerca de 450 palavras e 7 questões, e o próprio cap. 01 diz isso |
| Crítica | **Formatos da banca não treinados** | 0 questões de V ou F em ordem, 0 de assertivas I a III, 0 de "qual NÃO é respondida pelo texto", 0 de EXCETO; lacuna só em I025 e I026. O BRDE 2023 e 2025 usam todos esses. O cap. 01 afirma que a apostila treina "questões de compreensão no formato da banca" |
| Alta | **A certa é a opção nua** | I003 ("scanning.") e I009 ("prediction."): as outras quatro vêm com explicação colada (", which means...", "because..."). Acerta-se sem saber inglês |
| Alta | **Frequência sem dado** | "Falsos cognatos mais cobrados" (título do SVG, cap. 01); "a pegadinha preferida" e "a banca troca some por all, may por must, before por after" (cap. 01); "é exatamente isso que a banca faz" e "A banca adora trocar um pelo outro" (cap. 04); "sinônimos que caem em prova" (SVG, cap. 04). Não há contagem no repositório e, nas 14 questões de inglês do BRDE lidas, nada disso se confirma como hábito. Apagar |
| Alta | **Falta o que a Fundatec cobrou** | Artigos a/an/the (BRDE 2023 Q18) e preposições (Q16): não são ensinados. "Yet" como "mas" e "despite" (Q17): não estão na lista de contraste; "yet" só aparece como "ainda" |
| Alta | **"Manuais" e "tutoriais" sem um único exemplo** | O edital pede os dois. O cap. 08 descreve tutorial, README, man page e FAQ em uma linha cada, sem trecho para ler. Não há questão sobre texto de tutorial ou de manual de usuário |
| Média | **Regras sem fonte** | O próprio `FONTES.md` diz que voz passiva, comparativos, irregulares, prefixos, sufixos, phrasal verbs, níveis de log e botões são "gramática escolar", sem fonte aberta. Pelo critério Correção, os caps. 02, 03, 06 e 07 não passam |
| Média | **403 ensinado além da norma, e fonte atribuída errada** | I057 diz que "autenticar de novo não muda a resposta" e `REVISAO.md` credita isso a "MDN; RFC 9110, 15.5.4". O MDN diz isso; a RFC 9110 diz o contrário em parte: "The client MAY repeat the request with new or different credentials" e o 403 pode não ter relação com credenciais. O cap. 07 ("403 = autenticado, mas sem permissão") também vai além da RFC |
| Média | **Regra do pronome que o próprio exemplo desmente** | Cap. 05: "o pronome costuma retomar o substantivo mais próximo" (repetido no resumo). No exemplo, o segundo "it" não retoma o mais próximo (o erro ou o arquivo), e sim o agendador. Também é ambíguo afirmar que "which" retoma a ação inteira em "writes a message to the log, which helps..." (pode ser o log) |
| Média | **Simple present x imperativo em documentação** | I024 e o cap. 03 ensinam que descrever comportamento é no presente ("returns") e que "Return..." é ordem. A PEP 257 (Python) manda descrever a função justamente no imperativo ("Return that", "not as a description"). Falta o aviso |
| Média | **Questões repetidas ou que entregam outra** | I052 e I058 têm a mesma resposta (tempo de espera esgotado). I032 e I064 ("deprecated" ainda funciona). I007 usa "unless" e I008 pergunta o que é. A errada "-v é obrigatória" de I059 é desmentida por I060 |
| Média | **Resposta copiada do texto** | I065, I066 ("Security:" leva a "a security change"), I068 ("an empty list if nothing matches") e I069 ("Required"): acha-se a palavra e marca-se. I064, I067 (marcadas difíceis) já vêm explicadas no capítulo |
| Média | **Comentários não explicam cada errada** | Só a certa em I013, I027, I046, I047, I053, I068 e I072, entre outras. `REVISAO.md` admite |
| Média | **Sem pegadinha "errado → certo" ligada à banca** | As caixas "Atenção" são alertas de gramática, sem questão real |
| Baixa | **Níveis** | Caps. 01, 02, 03, 04 e 06 não têm nenhuma questão difícil (`banco/pge-rs/classificacao.json`) |
| Baixa | **Mensagem da prova ausente** | "command not found" (Q33 da PGE 2021) não está na tabela de mensagens do cap. 07 |
| Baixa | **`REVISAO.md`** | A primeira parte ainda diz "Pendente: revisão às cegas", já feita |

## Questões resolvidas às cegas e padrões

- 72 de 72 iguais ao gabarito (li enunciado e alternativas sem gabarito e sem comentário). Não notei questão sem
  resposta certa nem com duas.
- **Tamanho:** a certa é a mais longa em 9 de 72 (dentro de 1/3 em todos os capítulos). O viés é o inverso: é a mais
  curta, sozinha, em 5 de 9 nos caps. 01 e 07.
- **Palavra absoluta:** "only, all, always, never, forever, automatically, immediately, every, completely, without,
  none, neither, no" aparecem em cerca de 1 em cada 5 erradas (60 de 288) e em 1 em cada 10 certas (7 de 72).
  "because": 25 erradas, 2 certas. Contagem por busca de palavra, sem separar o sentido.
- **Letras:** A 20, B 17, C 12, D 9, E 14. Sem ciclo visível. A mesma letra se repete 8 vezes em 71 passagens (o
  acaso daria umas 14). Cap. 08: A é a certa em 5 de 9, sem C nem D. Cap. 06: sem D. Cap. 01: sem E.
- **Comentários:** nenhum cita posição, letra ou alternativa que não exista.
- **Distrator que não engana:** I005 (quatro frases em que "data" é data), I026 ("writed"), I035 ("musts", "must to").

## Prova real: a apostila ensina a resposta da banca?

Na PGE-RS 2021 não há questão de inglês. Usei o BRDE (outro órgão, cargo de Analista de Sistemas, peso menor).

| Prova e Q | O que cobrou (resposta) | Ensina? |
|---|---|---|
| BRDE 2025, 13 a 16 | Detalhe, V ou F, assertivas, o que o texto não responde (C, A, A, E) | **Em parte**: só a estratégia, sem treino em texto longo |
| BRDE 2025, 17 a 19 | "against all odds", terceira condicional, superlativo (D, B, E) | Sim |
| BRDE 2023, 13 | O que o artigo não responde (C) | **Em parte** |
| BRDE 2023, 14 e 15 | Superlativos; "can" (B, A) | Sim |
| BRDE 2023, 16 | Preposições em lacunas (C) | **NÃO** |
| BRDE 2023, 17 | Substituir "however", EXCETO (E, moreover) | **Em parte** ("yet" e "despite that" faltam) |
| BRDE 2023, 18 | Artigos a, an, the (A) | **NÃO** |
| BRDE 2023, 19 | Sentido do present perfect (E) | **Em parte** |

2025: respostas do gabarito definitivo do BRDE (cargo de Desenvolvimento), que bateram com as minhas. 2023: **sem
gabarito**, as respostas são minhas. Total: **14 questões; 5 sim, 7 em parte, 2 não.**

## Cópia

Comparei sequências de 7 palavras das 72 questões e dos 8 capítulos com os textos de 20 provas Fundatec e com as RFCs
2119 e 9110: nenhuma coincidência. A expressão "against all odds" vem da prova BRDE 2025 (três palavras, expressão
comum: não é cópia de questão). Não comparei com material de cursinho.

## Notas por capítulo (0 a 10)

Ed edital, Co correção, Pf profundidade, Vi visual, Cx caixas, Pg pegadinhas, Rs resumo, Qs questões, Cm comentários,
Gb gabarito.

| Cap. | Ed | Co | Pf | Vi | Cx | Pg | Rs | Qs | Cm | Gb | Pronto |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 Estratégias de leitura | 6 | 7 | 6 | 9 | 8 | 4 | 9 | 3 | 7 | 4 | Não |
| 02 Formação de palavras | 8 | 6 | 8 | 9 | 8 | 4 | 9 | 5 | 7 | 8 | Não |
| 03 Tempos e voz passiva | 8 | 6 | 8 | 9 | 8 | 4 | 9 | 5 | 6 | 8 | Não |
| 04 Modais e especificação | 8 | 8 | 7 | 9 | 8 | 4 | 9 | 5 | 7 | 8 | Não |
| 05 Conectivos e condicionais | 8 | 6 | 7 | 9 | 8 | 4 | 9 | 4 | 7 | 8 | Não |
| 06 Phrasal verbs e vocabulário | 8 | 6 | 8 | 9 | 8 | 3 | 9 | 5 | 6 | 7 | Não |
| 07 Telas e linha de comando | 8 | 6 | 8 | 9 | 8 | 4 | 9 | 3 | 7 | 4 | Não |
| 08 Gêneros de documentação | 5 | 8 | 5 | 9 | 8 | 3 | 9 | 2 | 6 | 4 | Não |

## Conferido e correto

- Item 9 e tabela de provas no edital (imagem das páginas 18 e 19); questões 25 a 50 da prova de 2021 lidas no texto.
- 72 gabaritos às cegas; distribuição das letras e "mais longa em 9 de 72", iguais ao `REVISAO.md`.
- RFC 2119 (MUST, SHOULD, MAY e sinônimos) e RFC 9110 (403 e 404), baixadas de novo.
- 16 esquemas renderizados no Edge (tela): todos com `<title>`, sem texto sobreposto ou cortado que eu visse.

## O que não verifiquei

- Retificações do edital posteriores ao PDF guardado no branch `pge-codigo`: não procurei.
- Longman, man-pages, Keep a Changelog, guia da Microsoft: não reabri.
- Regras de gramática sem fonte: não achei erro na leitura, mas não as conferi em gramática oficial.
- Textos das provas usados como extraídos, sem conferir a imagem.
- PDF publicado (cifrado), impressão, simulado no celular e a ordem das alternativas no simulado.
- As questões de item E9 que existem só no banco (`banco/pge-rs/questoes.json`).

## Riscos

- Nenhuma questão do cargo: toda a ênfase vem do texto do edital e de uma banca em outro órgão.
- O BRDE usou reportagem geral, sem TI; o item 9 da PGE fala em documentação técnica. O estilo pode não se repetir.

## Ordem sugerida de conserto

1. Trocar os textos dos exemplos (ou das questões) para que nenhum capítulo resolva a própria questão.
2. Criar 2 ou 3 textos longos (tutorial e manual) com V ou F, assertivas, "não respondida" e EXCETO.
3. Apagar as frases de frequência; reescrever I003 e I009.
4. Ensinar artigos, preposições, "yet" e "despite"; corrigir a regra do pronome e o 403.
5. Comentar cada errada e pôr fontes de gramática no `FONTES.md`.

Como é matéria sem peso definido e que não caiu em 2021, vale fazer depois das apostilas que caíram.
