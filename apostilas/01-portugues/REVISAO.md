# Revisão independente da Apostila 01 (Língua Portuguesa)

Data: 12/12/2026. Revisor: agente professor (Opus), que não escreveu o material.

## Como foi feita

1. **Questões resolvidas às cegas.** Gerei uma cópia das 123 questões sem os campos `correta` e
   `comentario` (fora do repositório), respondi todas e só depois comparei com o gabarito.
   Resultado: **0 divergências** (123 de 123 iguais). Depois li os 123 comentários.
2. **Fontes reabertas nesta revisão** (não confiei no FONTES.md):
   - Manual de Redação da Presidência, 3ª ed. (cópia da UFGD; o SHA-256 confere com o do FONTES.md),
     convertido em texto e consultado por busca: itens 3.4, 4.1, 4.3, 4.4, 5, 5.1.5, 5.1.6, 5.1.7,
     5.2, 6.1, 6.2.1, 6.3.1, 11.2, 11.7.1, 11.7.2, 11.8.1, 11.9.1 a 11.9.5, 12.1, 12.2.
   - Manual de Comunicação do Senado (PDF baixado de www12.senado.leg.br em 12/12/2026): verbetes
     citados (mesmo, à medida que, crase, vírgula, etc., visar, se não, onde, por que).
   - Acordo Ortográfico (cópia em `apostilas/fontes/`): Bases XI, XII, XIII, XV, XVI, XVII, XIX.
   - Decreto nº 9.758/2019: página do Planalto aberta em 12/12/2026, **sem nota de revogação ou
     alteração**; o parágrafo único do art. 2º ("flexionado para o feminino e para o plural") confere.

## Erros achados e corrigidos (22)

| Tipo | Nº |
|---|---|
| Questão com duas respostas defensáveis (P022) | 1 |
| Dica que entrega a resposta (sequência do gabarito; certa muito mais longa em 11 questões) | 2 |
| Comentário absoluto onde há divergência ou incoerente com o capítulo (P063, P113) | 2 |
| Afirmação absoluta ou incompleta no capítulo (caps. 02, 05 ×2, 08 ×2, 09, 10, 13, 14) | 9 |
| Definição atribuída ao Manual que não é a do Manual (cap. 04, 2 linhas) | 1 |
| Redação ambígua (cap. 12) | 1 |
| Frase de frequência sem dado (caps. 01 ×2, 02, 03, 04, 14) | 6 |

Gabarito errado: **0**. Regra gramatical errada: **0** (os achados são exageros, absolutos e
atribuições, não regras invertidas). Os itens 16 e 17 abaixo são atualizações, não erros.

### Banco de questões (`questoes.json`)

1. **P022 (alto, duas respostas).** Era: "O candidato deve ler o edital, conferir os documentos e a
   inscrição até sexta." como errada. "Conferir os documentos e a inscrição" é paralelo (dois objetos
   de "conferir"), então a alternativa também respeitava o paralelismo. Ficou: "...conferir os
   documentos e que faça a inscrição até sexta." (infinitivos + oração com "que" = quebra). Comentário
   ajustado.
2. **Banco inteiro (médio, dica).** A certa seguia a sequência fixa A, C, E, B, D, repetida nas 123
   questões. O simulado embaralha as alternativas, então o aluno não via isso; mas quem usar o banco na
   ordem do arquivo (impressão, outro gerador) acertaria tudo pela sequência. Ficou: alternativas
   embaralhadas uma vez com sorte fixa (script na revisão); a certa de cada questão é o mesmo texto de
   antes (conferido por script: só P121 teve o texto da certa encurtado de propósito). Distribuição
   nova: 26/25/21/24/27.
3. **Certa muito mais longa que as outras (médio, dica).** 46 de 123 questões tinham a certa como a
   alternativa mais longa; em 11 ela era de 1,35 a 2,3 vezes maior que a segunda. Alonguei as erradas
   (sem mudar o erro de cada uma) em P007, P009, P038, P066, P076, P077, P078, P082, P106, P121, P123;
   em P121 encurtei a certa. Comentários de P077 e P078 ajustados.
4. **P063 (médio, comentário absoluto).** Dizia que "tinha entregue" e "tinha aceito" "invertem a
   regra", como erro certo. Parte dos gramáticos aceita essas formas com "ter". As alternativas
   continuam erradas por outro motivo ("foram aceitados", "foram imprimidos"); o comentário agora diz
   isso e registra a divergência.
5. **P113 (baixo, coerência com o capítulo).** As erradas usavam "Este analista ajudou-nos", e o
   comentário dizia que a ênclise é aceita; mas o cap. 14 listava "pronomes demonstrativos" como
   atrativos. Troquei "Este analista" por "O analista" e o comentário por "sujeito substantivo".

### Capítulos

6. **Cap. 04 (médio).** A tabela diz "Definições segundo a lista do Manual (item 12.1)", mas trazia
   "descriminar: tirar a culpa, deixar de ser crime" e "eminente: elevado, ilustre". O Manual diz
   "absolver de crime, tirar a culpa de" e "alto, elevado, sublime". Ficou como no Manual.
7. **Cap. 05 (médio).** "H sempre separa" contradizia a própria tabela (des-/in- sem hífen: desumano,
   inábil). Ficou: "H separa ... (exceção: des- e in- com palavra que perdeu o h)". Resumo "Ex-, vice-:
   sempre hífen" virou "Ex- (= anterior) e vice-" (a caixa já explicava que "expatriar" não leva hífen).
8. **Cap. 08 (médio).** Particípios apresentados sem divergência; acrescentei a linha de divergência
   ("tinha aceito/entregue"). "Só verbo com objeto direto vai para a passiva" virou "em regra", com a
   exceção tradicional de "obedecer" (não conferi em gramática: ver PENDENTE).
9. **Cap. 09 (baixo).** "Predicado verbal: núcleo é um verbo de ação" virou "verbo significativo (não
   de ligação), em geral de ação" ("precisar", "dormir" também formam predicado verbal).
10. **Cap. 10 (baixo).** "o Manual o restringe [o ponto de exclamação] a discursos" era mais forte que o
    texto; agora cita o Manual: "fica geralmente restrito aos discursos e às peças de retórica".
11. **Cap. 12 (baixo, redação).** "Nunca as duas pessoas sem preposição" virou "Nunca os dois
    complementos sem preposição, nem os dois com preposição".
12. **Cap. 13 (baixo).** "os mais consagrados pelo uso são à vista, à mão e à força" não tem fonte;
    removido.
13. **Cap. 14 (baixo).** Atrativo "pronomes demonstrativos" restringido a "usados sozinhos (isso, isto,
    aquilo)", para não induzir próclise obrigatória em "Este analista ajudou-nos".
14. **Cap. 02 (baixo).** Editorial "sem assinatura" virou "em geral sem assinatura" (tabela e resumo),
    como já dizia a questão P012.
15. **Frases de frequência sem dado (baixo, 6).** Cap. 01: "praticamente todo edital" e "Questão muito
    comum"; cap. 02: "muito cobrada"; cap. 03: "Questão típica"; cap. 04: "Na prova, ela aparece de três
    jeitos"; cap. 14: "que é o que a prova cobra". Trocadas por frases neutras.
16. **Cap. 15 (baixo).** Data da conferência do Decreto atualizada (09/12 e 12/12/2026).
17. **FONTES.md.** Acrescentados os trechos conferidos nesta revisão (MRPR 11.9.5, 11.7.1 "Tu e o teu
    colega devem"; MCSF "Etc."; Decreto, parágrafo único do art. 2º) e dois itens novos no PENDENTE.

## Conferido e sem erro

- Todos os 123 gabaritos (resolução às cegas).
- Comentários com citação do Manual da Presidência conferidos no texto: P025, P028, P072 ("Não vejo mal
  em o Governo", "Antes de estes requisitos"), P075, P079, P080, P082, P083, P084, P085, P087, P088, P090
  ("fê-los entrar (e não *entrarem)"), P091, P092, P094 ("implica isso, implica-o"), P115 a P123
  (incluindo 5.1.5: "inicial maiúscula, não se deve utilizar verbos", e 5.2 i: evitar itálico,
  sublinhado e maiúsculas).
- P077: a frase do Manual do Senado "O sujeito do verbo, por mais longo que seja o sujeito" existe.
- Cap. 15: tabela de tratamento (Chefes de Poder "Não se usa" abreviatura; outros postos militares
  "Vossa Senhoria"), "Evite-se o uso de doutor indiscriminadamente", vocativo "Senhor Contribuinte" e
  "Prezado Senhor", aviso/ofício/memorando até a 2ª edição, OFÍCIO CONJUNTO CIRCULAR, recuo de 2,5 cm,
  fechos e "rito e tradição próprios", mensagem (abertura da sessão legislativa, veto).
- Cap. 11: exemplos do Manual ("Venceremos eu e você / Vencerei eu e você", "A sociedade, o povo
  une-se", "Um e outro decreto trata/tratam", "Assiste-se a mudanças", "Há (e jamais Hão)
  descontentes", "as mais variadas possíveis/possível").
- Cap. 05: exemplos de cargos com hífen (item 4.3) e Base XVI inteira; cap. 06: Bases XI 3º e XIII 2º.
- Formato: cada capítulo com um `<h2>`, sem style/script, tabelas com até 3 colunas, caixas só com
  listas (o gerador confere e passou).

## PENDENTE (não verificado nesta revisão)

- Gramática tradicional sem fonte aberta (continua como no PENDENTE do FONTES.md): próclise/ênclise,
  particípios abundantes, "obedecer" na passiva, "adequar", crase depois de "até", "à uma hora", vírgula
  depois de oração adverbial posposta, regência de chegar/namorar/simpatizar.
- Classificações de doutrina (Marcuschi, Jakobson, variação linguística): não li as obras.
- Cópia do Manual da Presidência é a da UFGD (o site do Planalto recusou a conexão em 09/12/2026; não
  tentei de novo por curl hoje).
- O site do Planalto continua sem nota de revogação do Decreto nº 9.758/2019 (12/12/2026); uma busca
  web não achou norma posterior que o revogue. Não pesquisei no DOU.
- Ainda há 45 questões em que a certa é a alternativa mais longa (contra ~25 esperadas ao acaso); corrigi
  só as 11 com diferença grande. As restantes ficam de 1,2 a 1,4 vezes maiores.
- Redundância (não é erro): P004, P071 e P078 testam a mesma oposição restritiva × explicativa; P025 e
  P076 testam a mesma elipse; podem sair juntas no simulado.

## Acréscimos de 15/12/2026 (edital PGE-RS 2021), sem revisão independente ainda

- Capítulos novos 05 (fonologia e divisão silábica) e 06 (estrutura e formação de palavras); os antigos
  05–15 viraram 07–17 (arquivos renomeados e `capitulo` das questões remapeado).
- Seções novas: pressupostos e subentendidos, expressões quantificadas e estrutura do texto (01),
  hiponímia (04), flexão nominal, locuções e interjeições (09), aspecto e valores dos tempos (10),
  ordem e transformações de frases (11). Fontes em `FONTES.md`, marcadas "acréscimo de 15/12/2026".
- Todo capítulo tem ao menos um esquema colorido (regra do dono: apostilas visuais).
- 33 questões novas (P124–P156). Ainda falta uma revisão independente desses acréscimos, como a de
  antes; o gerador passou (capítulos, banco e mínimo de 8 por capítulo).

## Revisão Opus 2026-12-22 (passo 2)

Revisor: agente professor (Opus), que não escreveu o material. Foco: capítulos 05 a 16, as 156 questões
e os itens PENDENTE do `FONTES.md`. Fontes novas desta rodada (endereço e trechos no `FONTES.md`,
seção "Conferências da revisão de 22/12/2026"): VOLP pela busca do site da ABL, Dicionário Michaelis
on-line (só regência e defectivos) e Manual de Redação Administrativa da ALESP (2003).

### O que foi conferido

- As 156 questões: gabarito refeito, comentário lido, alternativas comparadas. **Nenhum gabarito errado.**
- Regras dos capítulos contra MRPR (itens 11.2, 11.7, 11.8.1, 11.9, 11.10, 12.1, 12.2), MCSF (crase,
  vírgula, particípios, lista de regência nominal, à medida que/na medida em que, "o mesmo"), Acordo
  (Bases VIII a XX), VOLP (grafias, gêneros e superlativos citados) e ALESP (itens 40, 41, 45, 46, 52, 63).
- Formato: os 17 capítulos passam no `conferirCapitulo` (um `<h2>`, sem script/style/img, tabelas de até
  3 colunas); todos têm ao menos um SVG colorido, todos os SVG têm `<title>`.
- Cobertura: itens P1.1 a P6.4 do PGE-RS (`apostilas/banco/pge-rs/itens.json`) e programa de Português da
  FCC 2022 (`concursos/camara-porto-alegre-2026/EDITAL-2022.md`): todos têm capítulo.

### Corrigido (antes → depois)

- Cap. 01: "isto/este anunciam ou indicam o mais próximo" → "anunciam o que vem a seguir (MRPR 11.10.3)".
- Cap. 05: "ditongo e tritongo nunca se separam; hiato sempre se separa" → "ditongo decrescente e tritongo
  nunca se separam (Base XX, 4º e 5º); hiato se separa", com o aviso de que o Acordo permite separar
  vogais fora de ditongo decrescente (áre-as). Resumo igual. P127: alternativa "história" → "água".
- Cap. 06: "pró-reforma" (não está no VOLP) → "pró-europeu" (exemplo do Acordo).
- Cap. 07: "super-resistente" → "super-revista" (Acordo); "co-herdeiro" → o VOLP registra "coerdeiro";
  caixa "casos que o Acordo não trata" agora diz o que o VOLP registra (sub-reitor, sub-região, sub-rogar;
  não fumante).
- Cap. 08: "pólen/polens" → "éden/edens" (Base IX, 2º a); P048 igual. "xiita, vadiice" com nota do VOLP.
- Cap. 09: "o champanha" saiu da lista de masculinos (o VOLP registra os dois gêneros; aviso no texto).
- Cap. 10: "adequar" defectivo com "evite adéqua e adequo" (Michaelis); particípios de pagar, ganhar,
  gastar, pegar com os dois auxiliares (MCSF). P063: comentário refeito pelo MCSF.
- Cap. 11: "obedecer a e assistir a não vão para a passiva" → "em regra; assistir a (ver) não vai (MRPR)".
  O cap. 10 dizia o contrário sobre "obedecer" (contradição entre capítulos).
- Cap. 12: vírgula da adverbial anteposta passou a se apoiar no MCSF ("orações deslocadas").
- Cap. 13: exemplo de adjetivo com substantivos de gêneros diferentes era "língua e literatura
  portuguesas" (dois femininos!) → "comércio e navegação costeiros" (ALESP, item 63).
- Cap. 14: tabela de regência nominal refeita pela lista do MCSF (alheio a/de; compatível com; dúvida
  sobre/em/acerca de); "esquecer/lembrar" reescrito: o Michaelis registra "esquecer de", então o erro
  ensinado passou a ser só "esqueci-me o prazo" (texto, SVG, resumo e P095). P096: comentário refeito.
- Cap. 15: "até" deixou de ser "crase facultativa" → escrever sem acento (ALESP item 41, 9; MCSF "até as
  23h59"), com aviso de que há gramáticas que aceitam "até à"; SVG e resumo iguais. "matar à fome, ferir
  à bala" (ALESP) no lugar dos exemplos sem fonte; casa, terra e distância com fonte (ALESP item 41).
- Cap. 16: infinitivo impessoal saiu da "ênclise obrigatória" → aceita as duas posições (ALESP item 45);
  atrativo novo "pronome pessoal reto" (lista da ALESP: "Ele se chama João"), com pegadinha refeita
  (sujeito substantivo continua sem atrair); locução com estar/continuar pelos exemplos da ALESP.
- P139: alternativas erradas alongadas (a certa era 2 vezes maior).

### Removido (sem fonte; "não confirmado some")

- Cap. 09: "o champanha" como único gênero. Cap. 10: "parte dos gramáticos já aceita tinha aceito/entregue"
  (o MCSF põe aceitar na lista de particípio irregular só com ser/estar) e "obedecer" como exceção da
  passiva. Cap. 12: vírgula da posposta "salvo concessivas", vírgula antes de "e" adversativo e no
  polissíndeto. Cap. 13: "vasta cultura e conhecimento". Cap. 14: linha "namorar" (o Michaelis registra
  "namorar com"), linhas "contrário" e "residente/situado/sito", "alguns gramáticos toleram certeza que".
  Cap. 15: "senhora/senhorita/dona podem ter crase" (a ALESP escreve "a Dona Maria"), "à vista, à
  máquina" e a divergência "à faca". Cap. 16: "Quero lhe falar" com divergência.

### Continua sem verificação (e por quê)

- Tabela de conectivos (cap. 03), "mal/mau" e figuras de linguagem (cap. 04), Marcuschi, Jakobson e
  variação (cap. 02, marcados como doutrina): nenhuma fonte aberta que trate do tema inteiro.
- Prosódia (rubrica, Nobel, ruim): o VOLP não marca a sílaba tônica. Formas de ver/vir, intervir,
  requerer; imperativo; correlação de tempos (cap. 10): gramática tradicional.
- "Chegar em" como coloquial e "lembrar de" (cap. 14): o verbete do Michaelis não traz "lembrar de".
- "Nunca pronome depois do particípio" (cap. 16; a P112 depende disso): a ALESP só exemplifica
  "Tinham-lhe dito". Relativo "que", "obrigado", "menos", "meio-dia e meia", "é proibido" (cap. 13).
- Decreto 9.758/2019 não foi reaberto: o site do Planalto recusou a conexão em 22/12/2026.
- A certa ainda é a mais longa em 66 das 156 questões (letras certas: A 33, B 40, C 30, D 26, E 27);
  só a P139 foi corrigida nesta rodada. As de maior diferença (1,25 vez ou mais): P001, P005, P012,
  P021, P025, P053, P055, P058, P071, P082, P102, P116, P120, P121, P145, P151.
- Nenhum id nem ordem de questão mudou: `apostilas/banco/*/classificacao.json` não foi tocado. O
  `banco-pge-rs` publicado ficou desatualizado (o hash mudou com o `questoes.json`): falta rodar
  `node apostilas/gerar.mjs --publicar` (ou deixar o workflow `apostilas.yml` gravar na branch).

## Correção após a auditoria de conteúdo (22/12/2026), sem revisão independente ainda

- Revertidas duas mudanças da revisão anterior do mesmo dia: (1) "depois de 'até' escreva sem acento" agora é
  "crase facultativa depois de 'até'", com a ressalva das horas ("até as 17h"; o manual do RS aceita "até às");
  (2) "pronome reto atrai o pronome átono" saiu: sujeito antes do verbo aceita as duas posições.
- Corrigidos: "à qual / à que" no cap. 15, pronomes de tratamento, esquema do ditongo no cap. 05.
- Acrescentado o que as questões cobravam e o capítulo não ensinava (caps. 01, 07, 09, 10, 13, 14, 17).
- Banco: 52 questões novas (P217 a P268) no estilo da prova da Fundatec; 3 distratores trocados (P097, P104,
  P108); comentários quebrados em linhas curtas sem mudar o texto (menos nos 3 trocados).
- Cada capítulo ganhou o trecho "Como a banca cobrou"; os dados estão em `prova-pge-rs-2021.json`.
  Base: uma só prova (16 questões de Português), caderno em cópia de agregador e gabarito definitivo oficial.
- Não verificado: Bechara e Cegalla não foram abertos; sentidos das preposições e parte de "dar/bater horas"
  são doutrina; "caber", "valer" e "crer" conferidos só em fonte secundária; prova da FCC não analisada por
  capítulo; as 52 questões novas não têm revisão independente.
- A nota antiga "A certa ainda é a mais longa em 66 das 156 questões" está superada: `npm test` limita a um
  terço por capítulo.

## Code-review e revisão às cegas (22/12/2026)

- Revisão às cegas das 52 questões novas (P217 a P268): 52 de 52 gabaritos conferem.
- Corrigidos: P224, P226, P228, P236 (linha citada), P249 e P268; comentários em que parte da explicação da certa tinha virado marcador.
- Novo teste `apostilas/test/textos-base.test.mjs`: trecho citado com número de linha tem de existir no texto.
- Caps. 07, 10 e 15 corrigidos; esquemas SVG nas seções novas dos caps. 01, 07, 09, 10, 13, 14 e 17.

## 26/12/2026: ajustes

- P061, P064 e P185: a certa deixou de ser a alternativa mais longa.
- P089: a alternativa certa trocada por uma sem leitura ambígua de "mesmo".
- P105: distrator de crase discutível trocado por um erro claro (crase antes de verbo).
- Cap. 06: quadro "errado → certo" com o que o próprio capítulo já ensina.
