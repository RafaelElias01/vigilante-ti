# Revisão — Apostila 12 Inglês Técnico

Gerada em 16/12/2026. Escopo: item 9 do programa de Conhecimentos Específicos, edital PGE-RS 2021 (Fundatec).

## Capítulos e questões

| Capítulo | Questões | Esquemas |
|---|---|---|
| 01 Estratégias de leitura | 9 | 2 |
| 02 Formação de palavras e grupos nominais | 9 | 2 |
| 03 Tempos verbais e voz passiva | 9 | 2 |
| 04 Modais e linguagem de especificação (RFC 2119) | 9 | 2 |
| 05 Conectivos, referência e condicionais | 9 | 2 |
| 06 Phrasal verbs e vocabulário de TI | 9 | 2 |
| 07 Telas, mensagens de erro e linha de comando | 9 | 2 |
| 08 Gêneros de documentação | 9 | 2 |

- 72 questões (I001 a I072), enunciados e alternativas em inglês, como nas provas da Fundatec com bloco de inglês; algumas de tradução, com enunciado em português. Comentários em português.
- Gabarito embaralhado (semente 12): A 20, B 17, C 12, D 9, E 14. Maior repetição a cada passo 0,31; giro máximo 0,30. A certa é a mais longa em 9 de 72.
- 16 esquemas coloridos, renderizados e conferidos a olho.
- Revisão às cegas: feita em 16/12/2026 (abaixo).


## Revisão cega das questões novas — 16/12/2026

Escopo: 72 questões (I001–I072). Um revisor que não escreveu as questões resolveu às cegas, gravou as respostas antes de abrir o gabarito e conferiu na fonte cada divergência e cada questão de confiança baixa.

Resultado: 0 divergências. Nenhum gabarito mudou e nenhuma alternativa mudou de posição.

Correções:
- I057, comentário: o 403 Forbidden quer dizer que o servidor entendeu o pedido e se recusa a atendê-lo, e autenticar de novo não muda a resposta (MDN; RFC 9110, 15.5.4).


## Revisão 2026-12-22 (passo 2, Sonnet)

Conferido: os 8 capítulos e as 72 questões, linha por linha; textos de leitura e perguntas (cada uma tem uma só resposta defensável pelo texto); RFC 2119, RFC 8174, RFC 9110, man-pages(7) e man(7), Keep a Changelog, Longman (vocabulário), guia de estilo da Microsoft (back up/backup etc.), prova BRDE 2025 (Fundatec) baixada e lida. Trechos literais em FONTES.md. conferirCapitulo sem erro nos 8 capítulos, todos com 2 esquemas SVG com título. Gabaritos: sem divergência; 72 questões, nenhum id nem posição mudou. A certa é a alternativa estritamente mais longa em no máximo 3 de 9 por capítulo (cap. 5: 3; cap. 8: 3; os demais 1 ou 0); empates de tamanho à parte (cap. 5 tem 2 empates).

Corrigido (antes → depois):
- Cap. 1, "Como a banca cobra": "texto de algumas centenas de palavras e de 5 a 7 questões" → BRDE 2025: texto de cerca de 450 palavras, 7 questões (13 a 19), e o texto era reportagem geral, sem TI (conferido no PDF da prova).
- Cap. 1, tabela de falsos cognatos: argument ("apenas argumento de debate", ao contrário do Longman, cujo sentido principal é desentendimento) → discussão, briga; assume ("apenas assumir o cargo") → supor, e não "assumir um erro" (admit); realize "≠ realizar" → "≠ realizar uma tarefa" (Longman também traz "realizar um desejo"); support: acrescentado tolerar; eventually: "mais cedo ou mais tarde" → "no final das contas, depois de algum tempo" (também no comentário da I002).
- Cap. 1, título do esquema dos falsos cognatos citava "data", que não estava desenhado → removido do título. Acrescentado "against all odds" (Longman) em "Palavras que mudam a resposta".
- Cap. 2: "deprecate" listado como de- (retirar) → "deactivate" (deprecate não vem de prefixo de-); "depois de preposição, sempre -ing" → "o verbo vai para -ing" (sem o absoluto).
- Cap. 3: "tempo favorito" (voz passiva não é tempo) → "construção favorita".
- Cap. 4: "o modal não leva to" ganhou a exceção ought to; acrescentada a RFC 8174 (só maiúsculas valem); esquema da RFC 2119 passou a mostrar SHOULD NOT = NOT RECOMMENDED.
- Cap. 5: "once" = "assim que, uma vez que" → "assim que, depois que" (Longman); superlativo "one of the most + plural" acrescentado (aparece na prova BRDE 2025).
- Cap. 6: título "Junto, separado ou com hífen" (hífen não era tratado) → "Junto ou separado".
- FONTES.md: seção "Pendente" resolvida com fonte e trecho (HTTP, terceira condicional, vocabulário); linha do BRDE corrigida (era "cerca de 600 palavras").

Removido: nada (as afirmações sem fonte aberta passaram a constar como "não conferido" em FONTES.md).

Continua não verificado: Cambridge, Merriam-Webster, Collins e Wikipedia recusaram a conexão (403/429) e o British Council não respondeu em 22/12/2026; a terceira condicional foi conferida em site didático (fonte secundária), não em Swan, Cambridge ou Oxford. Voz passiva, comparativos, verbos irregulares, prefixos, sufixos, lista de phrasal verbs, níveis de log e textos de botões ficam como conhecimento de gramática escolar. Comentários das questões explicam a certa e as armadilhas principais, não cada alternativa errada uma a uma. Esquemas conferidos em captura do Edge dos capítulos 1, 4 e 8 (o capítulo 4 depois da edição); os demais não foram renderizados de novo.

## Correções da auditoria 12 — 23/12/2026

- 72 questões reescritas (mesmos ids); dois textos longos próprios (manual, I001 a I004; tutorial, I064 a I069); V ou F, assertivas I a III, NOT answered, EXCEPT e lacunas.
- Capítulos: artigos e preposições, yet e despite, PEP 257, regra do pronome, 403 pela RFC 9110, command not found, trechos de manual, tutorial, README, man page e FAQ, pegadinhas com a banca; frases de frequência apagadas.
- Comentários explicam a certa e cada errada. Testes em `apostilas/test/apostila12.test.mjs`.
- Falta: nova revisão às cegas das questões reescritas; esquemas novos não conferidos a olho além do indicado no PR.

## 26/12/2026: resolução às cegas

- As 72 questões foram resolvidas sem ver o gabarito por quem não as escreveu (Sonnet, uma rodada): 72 iguais ao gabarito. Fecha o "falta" da auditoria 12.
