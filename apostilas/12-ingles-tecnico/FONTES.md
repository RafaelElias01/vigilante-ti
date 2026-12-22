# Fontes da Apostila 12 — Inglês Técnico (PGE/RS, Analista de Informática)

Item do edital de 2021 (Fundatec, Edital 01/2021, Conhecimentos Específicos, item 9): "Compreender e interpretar manuais, tutoriais, documentações, telas de sistemas e especificações escritas em língua inglesa."

Todos os textos em inglês das explicações e das questões (notas de versão, telas, ajuda de comando, referência de API, especificação) foram escritos para esta apostila. Nada foi copiado de prova ou de cursinho.

## Conferido em 16/12/2026

| Item | Fonte | Como |
|---|---|---|
| Programa do item 9 | `concursos/pge-rs-analista-informatica/edital/programa-especificos-analista-informatica-2021.txt` (branch pge-codigo) | arquivo lido |
| Formato das questões de inglês da Fundatec: na prova BRDE 2025, Analista de Sistemas (Desenvolvimento), a Língua Inglesa tem as questões 13 a 19 (7 questões), sobre um texto de cerca de 450 palavras que é reportagem geral (acidente aéreo), sem assunto de TI; perguntas: detalhe, V ou F, o que o texto não responde, sentido de "against all odds", terceira condicional e superlativo | PDF da prova (URL do arquivo em `material/estilo-fundatec/manifest.tsv`, branch pge-codigo), baixado e lido com pdftotext em 22/12/2026 | curl + pdftotext, só a descrição do formato, sem copiar texto |
| A prova da PGE-RS de 2021 não teve bloco de inglês: Português 1 a 16, legislação 17 a 24, TI 25 a 50 | `material/estilo-fundatec/ESTILO.md` (branch pge-codigo) | arquivo lido |
| MUST, REQUIRED, SHALL; MUST NOT, SHALL NOT; SHOULD, RECOMMENDED; SHOULD NOT, NOT RECOMMENDED; MAY, OPTIONAL | https://www.rfc-editor.org/rfc/rfc2119 | WebFetch: "absolute requirement", "absolute prohibition", "valid reasons in particular circumstances to ignore", "truly optional" |
| Tipos de mudança do changelog (Added, Changed, Deprecated, Removed, Fixed, Security) e "the latest version comes first" | https://keepachangelog.com/en/1.1.0/ | WebFetch |
| Seções de man page (NAME, SYNOPSIS, DESCRIPTION, OPTIONS, EXIT STATUS, FILES, EXAMPLES, SEE ALSO); colchetes para argumentos opcionais, barra para escolhas, reticências para repetição; seções 1 a 8 | https://man7.org/linux/man-pages/man7/man-pages.7.html | WebFetch: "Brackets ([]) surround optional arguments, vertical bars (|) separate choices, and ellipses (...) can be repeated." |
| Condicionais zero, primeira e segunda (tempos de cada oração) | https://learnenglish.britishcouncil.org/free-resources/grammar/b1-b2/conditionals-zero-first-second | WebFetch |

## Conferido em 22/12/2026 (revisão passo 2)

| Item | Fonte | Trecho literal |
|---|---|---|
| RFC 2119: MUST = REQUIRED = SHALL ("absolute requirement"); MUST NOT = SHALL NOT ("absolute prohibition"); SHOULD = RECOMMENDED ("valid reasons in particular circumstances to ignore a particular item, but the full implications must be understood and carefully weighed"); SHOULD NOT = NOT RECOMMENDED; MAY = OPTIONAL ("truly optional") | https://www.rfc-editor.org/rfc/rfc2119.txt | texto integral baixado com curl |
| Só as palavras em MAIÚSCULAS têm o sentido especial | https://www.rfc-editor.org/rfc/rfc8174.txt | "only UPPERCASE usage of the key words have the defined special meanings" |
| 400, 401, 403, 500, 503 | https://www.rfc-editor.org/rfc/rfc9110.txt, seções 15.5.1, 15.5.2, 15.5.4, 15.6.1, 15.6.4 | 403: "the server understood the request but refuses to fulfill it"; 401: "lacks valid authentication credentials"; 503: "currently unable to handle the request due to a temporary overload or scheduled maintenance"; 404 está na seção 15.5.5 (título conferido, texto não relido) |
| Seções de man page 1 a 8; seção 8 "System management commands: Commands like mount(8), many of which only root can execute"; colchetes, barras e reticências | https://man7.org/linux/man-pages/man7/man-pages.7.html e man.7.html | texto integral baixado com curl |
| Tipos de mudança do changelog e "The latest version comes first" | https://keepachangelog.com/en/1.1.0/ | texto integral baixado com curl |
| actually, eventually ("after a long time, or after a lot of things have happened"), pretend, library (com remissão a bookshop), realize, assume, argument (sentido principal: desentendimento), support, application, once ("from the time when something happens"), unless | https://www.ldoceonline.com/dictionary/<palavra> (Longman) | definições baixadas com curl; "realize" também tem o sentido de realizar um desejo, por isso a tabela diz "realizar uma tarefa" |
| against all odds ("despite great difficulties", "very unlikely") | https://www.ldoceonline.com/dictionary/odds | curl |
| back up (verbo, duas palavras) e backup (substantivo ou adjetivo, uma palavra); set up e setup; shut down e shutdown | https://learn.microsoft.com/en-us/style-guide/a-z-word-list-term-collections/ (páginas back-up-backup, set-up-setup, shut-down-shutdown) | "Two words as a verb, one word as an adjective or a noun" |
| Terceira condicional: if + past perfect, would + have + particípio | https://www.perfect-english-grammar.com/third-conditional.html (site didático, fonte secundária) | "if + past perfect, ...would + have + past participle" |

Não conferido: os sites da Cambridge, Merriam-Webster, Collins e Wikipedia recusaram a conexão (403/429) e o British Council não respondeu (22/12/2026); por isso não há citação deles. Regras de gramática sem fonte aberta nesta rodada (conhecimento de gramática escolar): voz passiva (be + particípio, agente com by), comparativo e superlativo, verbos irregulares, prefixos e sufixos, lista de phrasal verbs, níveis de log, textos dos botões e das mensagens de erro (convenção de uso, não norma).
