# Revisão independente da Apostila 04 (Informática Básica)

Data: 15/12/2026. Dois revisores (Opus) que não escreveram o material, cada um com metade da apostila.

Resultado geral: **0 divergências** nas 120 questões resolvidas às cegas; **35 correções** (19 na
primeira metade, 16 na segunda). Depois da revisão, a posição da resposta certa foi sorteada de novo
para não formar sequência (2 de cada posição por capítulo).

## Revisão independente da Apostila 04 (Informática Básica), capítulos 01 a 06

Data: 15/12/2026. Revisor: agente revisor R1 (Opus), que não escreveu o material.
Escopo: capítulos 01-hardware-e-software, 02-windows, 03-linux, 04-arquivos-pastas-e-backup,
05-editores-de-texto, 06-planilhas-eletronicas e questões I001 a I060.

### Como foi feita

1. **Questões resolvidas às cegas.** Abri só `rev-R1/cegas.json` (sem gabarito), resolvi as 60 questões e
   gravei `rev-R1/minhas-respostas.json` antes de abrir o gabarito. Contas (bits/bytes, KB/KiB, download)
   refeitas em `python3 -I`. Para cada questão conferi que as outras quatro alternativas são falsas e que
   não há segunda leitura razoável.
   Resultado: **0 divergências** (60 de 60 iguais ao gabarito).
2. **Fórmulas no Calc.** Montei um .xlsx com `python3 -I` + openpyxl (`rev-R1/scripts/calc.py`) e converti
   no LibreOffice Calc headless para CSV. Conferidos: I053 (3 e 5), I054 (12; e as leituras erradas 18, 62,
   5), I055 (2000; e 2800 e 3 das explicações), I056 (Recuperação), I058 (Ouvidoria, #N/A, e Rui com
   correspondência aproximada), I060 (MÉDIA 4, ARRED 1200, CONT.SE 3, E falso, OU verdadeiro) e toda a
   tabela de funções do cap. 06 (35, 7, 9/5, 5, 6, 3, 24, Abaixo, VERDADEIRO, FALSO, 6, 7,5, "Ana - TI",
   =-2^2 = 4). Todos certos. A cópia de fórmula da I052 e do exemplo do cap. 06 (=C4+$B4+E$1) foi feita à mão.
3. **Comentários.** Li os 60 comentários e conferi cada afirmação contra o capítulo e a fonte. Nenhuma
   citação de letra ou posição. Os critérios do GUIA (2 de cada posição por capítulo; certa mais longa em no
   máximo 3) continuam valendo no arquivo corrigido (conferido por script; `validarBanco` sem erros).
4. **Capítulos.** Li os 6 capítulos inteiros e conferi atalhos, menus, comandos, funções e números com as
   fontes anotadas em `fontes-A.md`/`fontes-B.md` e, onde havia dúvida, com novas consultas (abaixo).
5. **Figuras.** Extraí os 16 SVG (`rev-R1/scripts/extrai.py`), converti para PNG com `soffice --headless`
   e olhei cada imagem. O Chromium do Playwright não está instalado neste ambiente, então o render foi o do
   LibreOffice (fonte DejaVu Sans). Corrigidos 4 SVG e renderizados de novo depois da correção.
6. **Validador.** `node checar.mjs todos` → "ok (12 capítulos, 120 questões)".

Fontes novas consultadas nesta revisão:
- Controlar alterações no Word (pt-br): https://support.microsoft.com/pt-br/office/controlar-altera%C3%A7%C3%B5es-no-word-197ba630-0f5f-4a8e-9a77-3712475e806a
  — "Na guia Revisão, selecione Controlar>Alterações." (a página "Tarefas básicas no Word" diz "Examinar").
- Atalhos do Word (pt-br): https://support.microsoft.com/pt-br/office/atalhos-de-teclado-do-word-95ef89dd-7142-4b50-afb2-f762f663ceb2
  — lista "Alinhar o texto à direita | Ctrl+R" e, na mesma página, "Ctrl+A" para Abrir e para Selecionar tudo
  e Ctrl+H para Substituir (teclas da versão em inglês). A página de acessibilidade "alinhar texto" em pt-br
  dá até Ctrl+L para a esquerda, contra o Ctrl+Q da outra página: as páginas pt-br misturam teclas do inglês.
- Atalhos do Word no Microsoft 365 em português (artigo, não oficial): https://www.oficinadanet.com.br/tecnologia/31003-principais-atalhos-de-teclado-no-word-para-o-office-365-microsoft-365-em-portugues-do-brasil
  — "Alinhar à direita: Ctrl + G"; "Selecionar tudo: Ctrl + T".
- Atalhos do Writer (pt-BR): https://help.libreoffice.org/latest/pt-BR/text/swriter/04/01020000.html
  — "Alinhar à direita +R" (Ctrl), "+L", "+E", "+J", "+1" Título 1, "+2" Título 2.
- Fim do suporte do Windows 10: https://support.microsoft.com/pt-pt/windows/deployment/updates-lifecycle/windows-10-support-has-ended-on-october-14-2025
  — "recomendamos que se inscreva no programa Windows 10 Atualizações de Segurança Alargada para Consumidores (ESU)".
- Referências no Calc: https://help.libreoffice.org/latest/pt-BR/text/scalc/guide/relativ_absolut_ref.html
  (consultada para o F4; ver Pendente).

### Erros achados e corrigidos (19 itens, 22 ocorrências)

A tabela conta ocorrências: alguns itens da lista numerada juntam duas (por exemplo, o item 14 tem duas figuras).

| Tipo | Nº | Onde |
|---|---|---|
| Atalho errado (alinhar à direita no Word pt-BR) | 2 | cap. 05 (texto, figura, tabela, resumo); comentário da I042 |
| Nome de guia (Examinar × Revisão) | 2 | cap. 05 (texto e figura); I049 (alternativa e comentário) |
| Afirmação errada | 1 | cap. 01 (PROM) |
| Afirmação imprecisa ou incompleta | 3 | I033 (comentário); cap. 02 (Windows 10 e ESU); cap. 03 (df) |
| Figura ilegível ou incoerente | 4 | cap. 01 fig. 1; cap. 03 fig. 2; cap. 05 figs. 1 e 3 |
| Frequência sem dado | 5 | caps. 02, 03, 04, 05, 06 |
| Clareza / texto corrido quebrado em lista (TDAH) | 3 | cap. 01 (ROM), cap. 04 (atributo de arquivamento), cap. 06 (referências relativas, PROCX) |
| Coerência capítulo × questão | 1 | cap. 01 (domínio público, usado na I007) |
| Nota nova sobre nomes de erro no Calc | 1 | cap. 06 |

Gabarito errado: **0**. Questão com duas respostas: **0**.

### Questões (`rev-R1/gabarito-e-comentarios.json`)

1. **I049 (médio, nome de guia).** A alternativa certa era "Examinar > Controlar Alterações". A página
   oficial dedicada (Controlar alterações no Word, pt-br) e o Word em português usam a guia **Revisão**; só
   a página "Tarefas básicas" usa "Examinar". Ficou "Revisão > Controlar Alterações" e o comentário avisa que
   algumas páginas da Microsoft chamam a guia de Examinar. O gabarito (posição e sentido) não mudou.
2. **I042 (médio, atalho).** O comentário dizia "Ctrl + R alinha à direita" sem programa, dando a entender
   que vale no Word em português. Ficou "Ctrl + R alinha à direita no Writer (no Word em português, alinhar à
   direita é Ctrl + G)". A resposta (Ctrl + J) não muda.
3. **I033 (baixo, generalização).** "Atalho só é criado ao arrastar segurando Ctrl + Shift" é forte demais
   (há outras formas, como o arraste com o botão direito). Ficou "arrastar um PDF sem segurar tecla não cria
   atalho; para criar atalho, segura-se Ctrl + Shift ao arrastar".

### Capítulos

4. **Cap. 01 (médio, afirmação errada).** "As variações PROM (gravada uma vez), EPROM e EEPROM permitem
   regravar o conteúdo" incluía a PROM, que não se regrava. Virou lista: PROM gravada uma única vez; EPROM
   (ultravioleta) e EEPROM (elétrica) regraváveis; flash como EEPROM rápida.
5. **Cap. 01 (médio, figura).** No esquema do computador, as setas duplas CPU ↔ RAM e RAM ↔ armazenamento
   tinham 22 e 32 unidades com duas pontas de 16 cada: as pontas se sobrepunham e a seta CPU ↔ RAM virava um
   borrão. Aumentei o vão entre CPU e RAM e fixei o tamanho das pontas (`markerUnits="userSpaceOnUse"`).
6. **Cap. 01 (baixo, coerência).** A I007 explica "software de domínio público", que o capítulo não citava.
   Acrescentado um item na lista de licenças.
7. **Cap. 02 (baixo, imprecisão).** "Desde o fim do suporte, o Windows 10 não recebe mais atualizações de
   segurança": a própria página da Microsoft recomenda o programa ESU. Ficou "salvo nos computadores inscritos
   no programa de Atualizações de Segurança Estendidas (ESU)".
8. **Cap. 02 (baixo, frequência).** "mais usado nos computadores dos órgãos públicos" e "que mais aparecem
   no dia a dia" viraram "para computadores pessoais" e "do dia a dia".
9. **Cap. 03 (médio, figura).** A legenda "r = 4 (ler)    w = 2 ..." dependia de espaços seguidos, que o SVG
   junta num só: saía tudo colado ("... x = 1 (executar) - = 0"). Ficou em quatro textos separados, cada um
   na cor do trio, com "- = 0 (sem permissão)".
10. **Cap. 03 (baixo).** "df fala do disco inteiro" virou "do sistema de arquivos inteiro (a partição)", como
    no man (`df - report file system space usage`); "muito usado em servidores de órgãos públicos" virou "muito
    usado em servidores".
11. **Cap. 04 (baixo, clareza).** O parágrafo do atributo de arquivamento tinha um "ele" ambíguo ("no dia
    seguinte, ele só pega o que mudou"). Virou 3 passos numerados (marca ligada ao alterar; completo e
    incremental desligam; diferencial não desliga). "fita (comum em servidores)" virou "usada em servidores".
12. **Cap. 05 (alto, atalho).** O capítulo dizia que alinhar à direita é **Ctrl + R nos dois** (figura,
    tabela e resumo "Iguais nos dois: Ctrl + E, R, J"). No Word em português o atalho é **Ctrl + G**; o
    Ctrl + R vem da página de atalhos pt-br da Microsoft, que mistura teclas da versão em inglês (a mesma
    página dá Ctrl + A para Abrir e para Selecionar tudo, e Ctrl + H para Substituir, o que os próprios
    autores tinham notado em `fontes-B.md`). Corrigidos: título e rótulo da figura de alinhamentos (Word:
    Ctrl+G / Writer: Ctrl+R), tabela (linha própria para "Alinhar à direita"), resumo (iguais: E, J, I, P, Z,
    Enter, F7; diferentes: + direita Word G, Writer R) e um item novo na caixa de atenção explicando a
    diferença e sugerindo conferir a dica do botão.
13. **Cap. 05 (médio, nome de guia).** "Examinar" trocado por "Revisão" na lista de guias e na figura da
    faixa de opções; no item de Controlar alterações ficou o aviso de que algumas páginas da Microsoft usam
    "Examinar".
14. **Cap. 05 (médio, figuras).** Na figura 1 as guias e os menus eram uma linha só com espaços múltiplos, que
    o SVG junta ("Inserir Layout Referências..."): cada nome virou um texto posicionado. Na figura 3, o
    `<title>` falava em "mesma orientação", que a figura não mostra; ficou "mesmo layout".
15. **Cap. 05 (baixo, frequência).** "Os dois mais cobrados" virou "Os dois principais".
16. **Cap. 06 (baixo, frequência).** "Os programas cobrados" virou "Os dois programas principais"; a seção
    "Erros mais comuns" virou "Erros de fórmula".
17. **Cap. 06 (baixo, clareza).** "se a cópia desce 3 linhas, o número da linha sobe 3" (sobe = aumenta, mas
    lê-se como "vai para cima") virou lista com exemplos (B2 vira B5; B2 vira D2; o $ trava o que vem depois).
18. **Cap. 06 (baixo, clareza).** PROCX: "Procura em qualquer coluna, inclusive à direita da coluna de
    resultado" virou "A coluna de busca pode ficar em qualquer posição, até à direita da coluna do resultado
    (o PROCV só busca na 1ª coluna)".
19. **Cap. 06 (baixo, nota).** A tabela de erros usa os nomes do Excel em português; acrescentada a frase de
    que o Calc usa nomes parecidos e, em alguns casos, mostra um código como Err:502.

### Conferido e sem erro

- Os 60 gabaritos e a unicidade da certa em cada questão (0 divergências às cegas).
- Contas: 300 MB a 50 Mbps = 48 s; 600 MB a 100 Mbps = 48 s; 2.048.000 B = 2.048 KB = 2.000 KiB;
  1 TB ≈ 931 GiB; 100 Mbps = 12,5 MB/s; diferenças KB/KiB 2,4%, MB/MiB 4,9%, GB/GiB 7,4%, TB/TiB 10%.
- Windows: todos os atalhos da tabela do cap. 02 e das questões I011 a I019 batem com a página oficial
  (Win + L, Shift + Delete, Ctrl + D, Win + V com 25 itens, Alt + P, Alt + Shift + P, Alt + D, Ctrl + T,
  Ctrl + Shift + Esc, Ctrl + Esc, Alt + ↑, Ctrl + Shift + N, Alt + Enter); barra centralizada sem opção de
  topo; guias no Explorador desde 2022; requisitos do Windows 11; contas padrão × administrador.
- Linux: hier(7), chmod 754 = -rwxr-xr--, 640 = -rw-r-----, tabela de octais, kill sem sinal = TERM,
  rmdir só vazia, apt update/upgrade/remove/purge/autoremove, cd ../../joao, cd - no exemplo.
- Arquivos e backup: 9 caracteres reservados; arrastar na mesma unidade move e entre unidades copia;
  incremental × diferencial × atributo de arquivamento (Windows Server 2003); regra 3-2-1 da CISA; a figura
  da linha do tempo marca as cópias certas para restaurar.
- Word/Writer: Ctrl + N negrito, Ctrl + S sublinhado, Ctrl + B salvar, Ctrl + O novo, Ctrl + A abrir,
  Ctrl + Q esquerda, Ctrl + E, Ctrl + J, Ctrl + Enter, Ctrl + 1 (espaçamento simples × Título 1), Ctrl + Alt + 1,
  Ctrl + Alt + M, Ctrl + Shift + E, F7, F12; Writer Ctrl + B/U/S/N/L/R, Ctrl + Shift + Enter quebra de coluna.
- Planilhas: todos os resultados no Calc headless (item 2 de "Como foi feita"); referências a outra planilha
  (! no Excel, ponto no Calc); precedência com negação antes da potência (=-2^2 = 4).
- Figuras olhadas em PNG: 01 (3), 02 (2), 03 (2), 04 (3), 05 (3), 06 (3). Sem texto cortado ou fora da
  figura; os textos de cada figura dizem o mesmo que o capítulo (depois das correções acima).

### Pontos que ficaram abertos nesta revisão (situação de cada um em "Revisão Opus 2026-12-22 (passo 2)", no fim)

- **Ctrl + G no Word em português** não foi confirmado numa página oficial da Microsoft: as páginas pt-br
  consultadas dão Ctrl + R (e outras teclas do inglês). A correção se apoia no Word em português, num artigo
  sobre o Microsoft 365 em português (Oficina da Net) e no próprio padrão de erro das páginas pt-br. Se o
  dono preferir só o que tem fonte oficial, a alternativa é tirar o atalho de "alinhar à direita" do Word.
- **Guia Revisão × Examinar:** as duas páginas oficiais em pt-br divergem; usei "Revisão" (página dedicada)
  com aviso. Não deu para abrir o Word em português para ver o rótulo na versão atual do Microsoft 365.
- **Atalho do Calc para alternar referências** (F4 ou Shift + F4): a Ajuda extraída mostra "F4", mas a
  extração perde teclas modificadoras; o capítulo continua citando só o F4 do Excel.
- **Nomes dos erros no Calc em português** (#N/D, #VALOR!): no CSV o Calc headless mostra #N/A/#VALUE!; não
  abri página do Calc com a lista em pt-BR. A I058 não diz o programa, então não muda.
- **Writer: "Registrar alterações" e "anotação"**: mantidos como na Ajuda pt-BR que os autores abriram; não
  confirmei o rótulo do menu no LibreOffice 24.x instalado.
- **Render**: feito com o LibreOffice (o Chromium do Playwright não está instalado aqui); no navegador as
  fontes podem ter largura um pouco diferente.
- **Questões nos arquivos de trabalho**: as 3 correções das questões (I033, I042, I049) estão só em
  `rev-R1/gabarito-e-comentarios.json`; `questoes-A.json` e `questoes-B.json` (que o `checar.mjs` lê)
  continuam com o texto antigo e precisam receber essas mudanças.
- Dificuldade (4 fáceis, 4 médias, 2 difíceis): não há campo de dificuldade para conferir.

## Revisão independente da Apostila 04 (Informática Básica), segunda metade

Data: 15/12/2026. Revisor: agente revisor R2 (Opus), que não escreveu o material.
Escopo: capítulos 07 a 12 e questões I061 a I120.

### Como foi feita

1. **Questões resolvidas às cegas.** Abri só `rev-R2/cegas.json` (sem `correta` e sem `comentario`) e
   resolvi as 60 questões. Para cada uma conferi também que as outras quatro alternativas são falsas e que
   o enunciado não tem segunda leitura razoável. Nos pontos de dúvida, conferi em fonte oficial com
   WebFetch: atalhos de apresentação e de criação do PowerPoint (support.microsoft.com, pt-BR), atalhos do
   Chrome (support.google.com), limite de anexos do Gmail (support.google.com/mail), nome do modo
   "Organizador de slides" no Impress (Guia do Impress 7.0 pt-BR; a ajuda on-line em pt usa a grafia de
   Portugal, "Organizador de diapositivos"). Conta do download (500 MB a 100 Mbps = 40 s) refeita em
   `python3 -I`. Gravei `minhas-respostas.json` antes de abrir o gabarito.
   Resultado: **0 divergências** (60 de 60 iguais).
2. **Comentários.** Li os 60 comentários e conferi cada afirmação, inclusive as das alternativas erradas.
   Conferi em fonte oficial: Ctrl + Shift + D e Alt + F5 no PowerPoint; operadores do Google (página de
   ajuda pt-BR: aspas, site:, hífen, before:, after:, filetype: e o aviso de não pôr espaço depois dos
   dois-pontos; before/after filtram pela data de atualização); atalhos do Edge (página pt-BR e en-US) e do
   Firefox (support.mozilla.org); Modo de Exibição de Leitura em tela cheia (Microsoft). Procurei citação
   de posição/letra, HTML e alternativas repetidas: nenhuma. Conferi as regras de banco do GUIA (2 de cada
   posição por capítulo; certa estritamente mais longa em no máximo 3 por capítulo): todas cumpridas.
3. **Capítulos.** Li os 6 capítulos inteiros e conferi atalhos, menus, portas, protocolos e definições
   contra as fontes anotadas em `fontes-C.md`/`fontes-D.md` e, nos pontos que me pareceram duvidosos,
   reabri a fonte (Edge, Firefox, Google, PowerPoint PDF, Leitura).
4. **Figuras.** Extraí os 15 SVG, renderizei cada um em PNG com `soffice --headless --convert-to png`
   (em tamanho dobrado, fonte DejaVu Sans, que é mais larga que as fontes usuais do navegador, ou seja, o
   pior caso) e olhei cada imagem. Re-renderizei e olhei de novo cada figura corrigida.
5. **Validador.** `node checar.mjs todos`: "ok (12 capítulos, 120 questões)" depois
   das correções.

### Erros achados e corrigidos (16)

| Tipo | Nº | Onde |
|---|---|---|
| Gabarito errado | 0 | — |
| Afirmação imprecisa em comentário | 1 | I066 |
| Português em comentário (minúscula depois de ponto) | 3 | I100, I109, I120 |
| Afirmação imprecisa no capítulo | 3 | cap. 09 (Ctrl + Shift + Delete), cap. 10 (Cco, texto e figura), cap. 12 ("sem internet, nada funciona") |
| Frase de frequência sem dado | 4 | cap. 09 (×2), cap. 10, cap. 11 |
| Texto sobreposto ou cortado em figura | 4 | cap. 08 (×2), cap. 10, cap. 12 |
| Clareza / formato visual | 1 | cap. 12 (parágrafo longo virou lista) |

### Banco de questões (`rev-R2/gabarito-e-comentarios.json`)

1. **I066 (baixo, imprecisão).** O comentário tratava "Folheto" como modo de exibição do Impress. No
   Impress atual os modos são Normal, Estrutura de tópicos, Notas e Organizador de slides; o folheto é
   ajustado no "Slide mestre de folhetos" (Guia do Impress pt-BR). Ficou: "Folheto é a página de impressão
   com vários slides por folha (no Impress atual, ajustada no Slide mestre de folhetos), não um modo para
   reordenar". Gabarito inalterado.
2. **I100, I109, I120 (baixo, português).** "é a afirmação incorreta. ao usar..." / ". o vírus..." / ".
   no IaaS..." passaram a começar com maiúscula.

Observação: as correções foram feitas só em `rev-R2/gabarito-e-comentarios.json`, como pedido;
`questoes-C.json` e `questoes-D.json` ainda têm o texto antigo desses 4 comentários.

### Capítulos

3. **Cap. 08 (médio, figura).** No esquema da rede, "Computador" passava da borda da caixa e encostava na
   linha. Caixas alargadas (80 → 96) e rótulos centralizados.
4. **Cap. 08 (médio, figura).** Na URL decomposta, "?ano=2026" ficava cortado pela caixa de "#anexos", e
   "#anexos" encostava na borda. Larguras recalculadas pelo tamanho do texto, fonte 13, rótulos
   centralizados embaixo de cada parte.
5. **Cap. 09 (baixo, imprecisão).** A tabela dizia que Ctrl + Shift + Delete limpa os dados "Chrome e
   Edge"; o Firefox também usa (Limpar histórico recente, support.mozilla.org). Ficou "nos três (no
   Firefox, 'Limpar histórico recente')".
6. **Cap. 09 (baixo, frequência sem dado).** "Os mais usados em concursos são o Edge, o Chrome e o
   Firefox" virou "Este capítulo trata do Edge, do Chrome e do Firefox"; "OR e intitle: aparecem em provas"
   virou "OR e intitle: não constam na página de ajuda oficial do Google consultada; se aparecerem numa
   questão, leia com cuidado o que ela afirma".
7. **Cap. 10 (médio, imprecisão, texto e figura).** "Quem está em Cco não aparece para ninguém" e
   "ninguém vê Diego": o remetente (Ana) sabe que Diego recebeu. Resumo: "não aparece para os outros
   destinatários (só o remetente sabe)"; figura: "Bruno e Carla não veem Diego" (em duas linhas, porque em
   uma passava da borda); `<title>` ajustado.
8. **Cap. 10 (baixo, frequência sem dado).** "os golpes mais comuns que chegam pela caixa de entrada" virou
   "golpes que chegam pela caixa de entrada".
9. **Cap. 11 (baixo, frequência sem dado).** "completam a lista cobrada em prova" virou "completam os cinco
   pilares deste capítulo".
10. **Cap. 12 (baixo, figura).** "Cópia de ontem" encostava nas bordas da caixa: passou para duas linhas.
    "permite voltar atrás" (pleonasmo) virou "permite recuperar o que se perdeu".
11. **Cap. 12 (baixo, afirmação absoluta).** "sem internet, nada funciona" contradiz a sincronização
    descrita no próprio capítulo (arquivos sincronizados ficam no aparelho). Ficou "sem internet, o acesso
    fica comprometido", igual à I120.
12. **Cap. 12 (baixo, formato visual).** O parágrafo de reuniões on-line (Teams/Meet) virou lista de 4
    itens.

### Conferido e sem erro

- Todos os 60 gabaritos (resolução às cegas) e a unicidade da alternativa certa.
- Atalhos do PowerPoint: F5, Shift + F5, Alt + F5, B/ponto (preto), W/vírgula (branco), Esc, N, Ctrl + M,
  Ctrl + Shift + D (página oficial pt-BR). Impress: F5, Shift + F5, número + Enter, Esc, Arquivo >
  Exportar como > Exportar como PDF, Ocultar slide, Console do apresentador.
- Chrome: Ctrl + Shift + T, Shift + F5 / Ctrl + Shift + R, Ctrl + J, Ctrl + H, Ctrl + D, Ctrl + Shift + N,
  Ctrl + L / Alt + D / F6, Ctrl + Shift + Delete. Edge: Ctrl + Shift + T (página en-US), Ctrl + Shift + N,
  Shift + F5 e Ctrl + Shift + R. Firefox: Ctrl + Shift + P, Ctrl + F5 / Ctrl + Shift + R, Ctrl + J, Ctrl + H.
- Portas (HTTP 80, HTTPS 443, FTP 20/21, SSH 22, SMTP 25/587/465, POP3 110/995, IMAP 143/993, DNS 53),
  faixas da RFC 1918, IPv6 de 128 bits e "::", camadas da RFC 1122, partes da URL (RFC 3986).
- Gmail: 25 MB e link do Drive; Lixeira do Gmail 30 dias; Lixo Eletrônico no Outlook; Responder não leva
  anexos e Encaminhar leva.
- Malware, golpes e backup conforme a Cartilha do CERT.br; chaves na assinatura digital; NIST SP 800-145
  (cinco características, três modelos de serviço, quatro de implantação); papéis do Google Drive;
  "Qualquer pessoa com o link" sem login; coautoria no OneDrive/SharePoint; lixeira do OneDrive 30/93 dias.
- Figuras sem problema depois de renderizadas: 07 (3), 08 camadas TCP/IP, 09 (2), 10 caminho da mensagem,
  11 (2), 12 IaaS/PaaS/SaaS e modelos de implantação. Cada figura diz o mesmo que o texto.

### Pontos que ficaram abertos nesta revisão (situação de cada um em "Revisão Opus 2026-12-22 (passo 2)", no fim)

- Os nomes de menu do Impress em pt-BR vieram do Guia do Impress 7.0 (a ajuda on-line em "pt" usa a
  grafia de Portugal); não conferi a interface do LibreOffice 24.x em pt-BR.
- "No Impress, os modos ficam em abas no topo": em versões recentes a barra de abas pode estar oculta por
  padrão (fica no menu Exibir). Não consegui confirmar em fonte oficial; não alterei.
- "Arquivo > Exportar, tipo PDF" no PowerPoint foi conferido só na página em espanhol (a pt-BR não abriu
  para os autores; não tentei outra).
- Não conferi em fonte oficial: definição de PAN, modem e AP (conteúdo conceitual), a opção "Pode revisar"
  do OneDrive e a frase sobre restaurar versão no Excel com outros editando (os autores anotaram a fonte).
- Dificuldade (4 fáceis, 4 médias, 2 difíceis por capítulo): o banco não tem campo de dificuldade.
- Os capítulos têm de 141 a 184 linhas, acima da faixa de "~90 a 140" do GUIA (o validador não cobra).
- As figuras foram renderizadas com LibreOffice e fonte DejaVu Sans, não no navegador com o `estilo.css`.


### Capítulos 13 a 15 (edital PGE-RS 2021, itens 8.1 a 8.3) — 15/12/2026

- Escritos para cobrir CISC × RISC, ciclo de instrução e E/S (8.1), instalação, upgrade, manutenção e diagnóstico de desktop, notebook, tablet, smartphone e servidor (8.2) e impressoras, FireWire, Bluetooth e placa de som (8.3). 27 questões novas (I121 a I147).
- Revisão cega independente: feita em 16/12/2026 (seção abaixo), com atenção aos itens marcados como Doutrina no FONTES.md (piconet com sete ativos, etapas da laser, cores P2).


## Revisão cega das questões novas — 16/12/2026

Escopo: 27 questões dos capítulos 13 a 15 (I121–I147). Um revisor que não escreveu as questões resolveu às cegas, gravou as respostas antes de abrir o gabarito e conferiu na fonte cada divergência e cada questão de confiança baixa.

Resultado: 0 divergências. Nenhum gabarito mudou e nenhuma alternativa mudou de posição.

Correções:
- Nenhuma.

## Revisão Opus 2026-12-22 (passo 2)

Revisor: Opus, que não escreveu o material. Escopo: os 15 capítulos, as 147 questões, FONTES.md e as pendências das revisões anteriores. Fontes baixadas com curl e lidas no texto bruto; cada trecho literal está em FONTES.md, seção "Conferência de 22/12/2026".

### Como foi feita

1. Li os 15 capítulos inteiros e as 147 questões (enunciado, alternativas, gabarito e comentário), resolvendo cada uma.
2. Reabri as páginas oficiais dos pontos que mudam com o tempo (Windows 11, Windows 10 ESU, Chrome, Edge, OneDrive, Google Docs, Gmail, Ajuda do LibreOffice em pt-BR, PROCX).
3. Contas e fórmulas refeitas à mão: tabela de funções do cap. 06 (35, 7, 9/5, 5, 6, 3, 24, Abaixo, VERDADEIRO, FALSO, 6, 7,5), =2+3*2^2-4/2 = 12 e as leituras erradas da I054 (18, 62, 48, 5), I053 (3 e 5), I055 (2000, 2800, 3250, 3), I058 (Ouvidoria, #N/D, Rui na correspondência aproximada), I060 (4, 1200, 3) e cópias com referência mista (20, 60, 120). Todas certas. As contas de download e de unidades (KB/KiB) não foram refeitas nesta revisão (conferidas em 15/12). Não rodei o LibreOffice nesta máquina (não está instalado); o Calc já tinha sido usado nas revisões de 15/12.
4. Rodei `conferirCapitulo` (apostilas/gerar.mjs) nos 15 capítulos: todos sem erro; todo capítulo tem SVG com `<title>` (2 a 5 por capítulo).
5. Renderizei no Chrome headless os SVGs novos ou alterados (setup do firmware, escada do USB, tela do PowerPoint, janela do navegador) e olhei a imagem: nada cortado ou sobreposto.

### Corrigido (antes → depois)

Capítulos:
1. Cap. 02, menu Iniciar (médio, desatualizado): "Todos os aplicativos (lista em ordem alfabética)" → a lista agora se chama **Todos** e pode ser vista por Categoria, Grade ou Lista (página atual da Microsoft); tabela 10 × 11 ajustada.
2. Cap. 02, Windows 10 (baixo, atualização): acrescentado até quando vai o ESU — uso doméstico até 12/10/2027; empresas e escolas até três anos depois do fim do suporte.
3. Cap. 05, Writer (médio): "Editar > Registrar alterações > **Registrar**" → "> **Gravar**" (Ajuda pt-BR atual).
4. Cap. 06 (baixo): "No Excel, F4 alterna..." → "No Excel e no Calc, F4..." (Ajuda do Calc pt-BR, conferida no HTML da tabela).
5. Cap. 06 (baixo): PROCX "Excel do Microsoft 365 e 2021" → "Microsoft 365, 2021 e 2024".
6. Cap. 07, figura (baixo): guias da faixa escritas com espaços seguidos, que o SVG junta ("Página Inicial Inserir Design...") → separadas por barras.
7. Cap. 07 (baixo): Impress "em abas no topo" → acrescentado que, se as abas não aparecerem, são ligadas no menu Exibir (Guia do Impress 26.2).
8. Cap. 09, tabela (baixo): "Chrome e Firefox: também Alt + D ou F6" → "nos três também Alt + D; Chrome e Firefox: F6" (o Edge também tem Alt + D; o F6 do Edge faz outra coisa).
9. Cap. 09, cadeado (médio, desatualizado): "ícone de segurança (o tradicional cadeado)" no texto e na figura → ícone de segurança, com item novo: o Chrome trocou o cadeado por um ícone de ajustes na versão 117 (set/2023), porque o cadeado era lido como "site confiável".
10. Cap. 12 (baixo): OneDrive "Pode revisar (sugere alterações)" → "Pode revisar (só em documentos do Word)".
11. Cap. 12 (médio): "No OneDrive dá para pôr data de expiração e senha num link" → acrescentado "na conta pessoal, só para assinantes do Microsoft 365".
12. Cap. 15, caixa de atenção (médio, contradição): "Matricial é a única de impacto" contrariava o comentário da I141 ("Margarida é outra impressora de impacto") → "Entre as impressoras deste capítulo, a matricial é a única de impacto".
13. Cap. 01 (baixo): freeware "permite redistribuir" → "em geral permite redistribuir" (a licença de cada freeware decide; há os que proíbem redistribuir).

Questões (12 alteradas; nenhum gabarito mudou de sentido, nenhuma questão tinha duas respostas):
14. Caps. 13 e 14 entregavam a resposta pelo tamanho: a certa era a mais longa em 6 de 9 (cap. 13) e 8 de 9 (cap. 14), muitas vezes com o dobro do tamanho. Reescrevi as erradas (continuam claramente erradas) e encurtei algumas certas em I124, I125, I127, I128, I130, I131, I134, I136 e I138. Depois: 2 no cap. 13, 3 no cap. 14, 3 no cap. 15 (limite do GUIA: 3).
15. I124 (baixo): o comentário não explicava a alternativa sobre "programa gravado no processador" → explica agora que o programa fica na memória principal.
16. Posição da certa (baixo): o cap. 14 não tinha nenhuma certa na 3ª posição e o cap. 15 nenhuma na 4ª, com três na 1ª e três na 5ª. Troquei alternativas de lugar em I133 (4ª → 3ª), I146 (1ª → 4ª) e I147 (5ª → 2ª). Ids não mudaram; classificacao.json não precisou de ajuste.

Acrescentado (completude frente ao item 8.3 do edital PGE-RS 2021, "configuração do BIOS", "tecnologia e dispositivos USB", "monitor de vídeo"):
17. Cap. 14: seção "Configuração do firmware (setup da BIOS ou UEFI)" com esquema SVG: como entrar (teclas Esc, Delete, F1, F2, F10, F11, F12; Shift + Reiniciar no Windows 11), modo UEFI × herdado/CSM, Inicialização Segura, dispositivo de inicialização. Fontes: learn.microsoft.com e support.microsoft.com.
18. Cap. 15: seção "USB e monitor de vídeo" com esquema SVG (escada de velocidades: 1,5 e 12 Mb/s, 480 Mb/s, 5/10/20 Gbps, até 80 Gbps; rótulos atuais da USB-IF; USB-C é conector) e resolução/taxa de atualização. Fontes: usb.org e support.microsoft.com. Caixas de atenção e resumo dos dois capítulos receberam as frases correspondentes.

### Pendências das revisões anteriores: como ficaram

- Ctrl + G no Word em português: a página oficial pt-BR, relida hoje, continua com teclas do inglês (até Ctrl + H para centralizar). Sem página oficial que confirme o Ctrl + G; mantido por regra do dono no CLAUDE.md do projeto e com o aviso no cap. 05. **Continua não verificado em fonte oficial.**
- Guia Revisão × Examinar: mantido "Revisão" (página oficial dedicada), com aviso. Não abri o Word em português.
- Atalho do Calc para alternar referências: **resolvido** (F4; cap. 06 corrigido).
- Nomes dos erros no Calc em pt-BR: o capítulo não afirma nomes do Calc (só "nomes parecidos" e Err:502); nada a confirmar. Fechado.
- "Registrar alterações" e "anotação" no Writer: **resolvido** (Ajuda pt-BR 26.8; "Registrar" virou "Gravar").
- Render das figuras: feito agora no Chrome headless para as figuras novas ou alteradas; as demais tinham sido vistas em 15/12 com o LibreOffice.
- Correções que estavam só nos arquivos de trabalho (I033, I042, I049, I066, I100, I109, I120): conferido que já estão no questoes.json. Fechado.
- Dificuldade por questão: hoje está em apostilas/banco/pge-rs/classificacao.json. Fechado.
- Nomes do Impress em pt-BR: "Organizador de slides" **confirmado** na Ajuda pt-BR 26.8; abas dos modos confirmadas no Guia do Impress 26.2 (cap. 07 ajustado).
- PowerPoint Arquivo > Exportar (PDF): a página pt-BR não abriu (404); continua conferido só na página em espanhol.
- PAN, modem, ponto de acesso: conteúdo conceitual, continua sem fonte oficial (o fascículo Redes do CERT.br pede login).
- "Pode revisar" do OneDrive: **resolvido** (só documentos do Word; cap. 12 ajustado). Restaurar versão no Excel com coautoria: **confirmado** na página de coautoria.
- Tamanho dos capítulos acima de 140 linhas: o validador não cobra; não é erro. Fechado.

### Continua não verificado (e por quê)

- Ctrl + G (Word pt-BR) e o rótulo "Revisão" na versão atual do Microsoft 365: não há Word nesta máquina e a página pt-BR da Microsoft mistura teclas.
- Fórmulas não foram rodadas no LibreOffice desta vez (não instalado); recalculadas à mão e já conferidas no Calc em 15/12.
- "USB 2.0 = 480 Mb/s" e "USB-C é o conector": uso corrente do site da USB-IF, sem frase literal que defina.
- Itens de doutrina dos caps. 13 a 15 (lista no FONTES.md) e o conteúdo conceitual de redes do cap. 08.
- Mouse (citado no item 8.3 do edital) não tem seção própria; pen drive, HD externo, placa de rede e redes sem fio aparecem só de forma breve (caps. 01, 08 e 15).
- Não criei questões para as seções novas (setup do firmware, USB, monitor): o banco continua com 147 questões.
- `apostilas/publicado/` não foi regerado (fica para o workflow); por isso o teste "banco publicado em dia" falha até lá.

## Correção pela auditoria de 22/12/2026 (feita em 23/12/2026)

Relatório: `docs/auditorias/auditoria-04.md`. Escrita por 5 professores (Opus) e revisada às cegas por 2.

- **C1:** todo capítulo abre com a marca de prioridade para o Analista de Informática (★ caiu, ● no programa, ◐ em parte, ○ fora). O cap. 01 ganhou "Como usar esta apostila", com a ordem de estudo desenhada. Os caps. 05, 06 e 07 foram marcados como fora, não apagados.
- **C2:** caps. 13, 14 e 15 completados nos itens 8.1 a 8.3: processador por dentro, conjuntos de instruções, barramentos e PCIe; placa-mãe (ATX, micro-ATX, mini-ITX, soquete, chipset), memória (DDR3/4/5, SO-DIMM, canal duplo, ECC), discos e RAID 0/1/5/6/10 com contas; setup; monitor (VGA, DVI, HDMI, DisplayPort, USB-C; TN, IPS, VA, OLED), USB 1.1 a USB4 com a renomeação do 3.x, mouse, placa de rede, pen drive e HD externo. Cada bloco novo tem esquema.
- **A1 e A5:** questões de 147 para 261, com lacunas, afirmativas I a IV, EXCETO/INCORRETA, telas e planilhas desenhadas em texto e três níveis em todo capítulo; distratores fracos reescritos. Todo capítulo tem "Como a Fundatec cobrou" e "Pegadinhas: errado e certo".
- **A2, A3, A4:** script no Linux (`chmod +x`, `./` e o PATH), pipe e redirecionamento; PowerShell, WSL, RDP e WSUS com remissão à apostila 09; Configurações > Sistema > Sobre; Opções do Explorador de Arquivos; Windows 8; opções de colagem, Colar Especial, mala direta e Localizar/Substituir; MÉDIASE, CONT.SE com comparação, SOMASES, CONT.SES, MÉDIASES, PROCH e alça de preenchimento (fórmulas rodadas no LibreOffice Calc 24.2 sem tela); DHCP por broadcast (DORA); `ping -n`/`-t`; painéis do Firefox; Zoom.
- **M1 a M5:** figuras da laser e do método refeitas; Lixeira com a exceção de pen drive e pasta de rede; frases de terceiros entre aspas reescritas; irretratabilidade = não repúdio e hash no cap. 11; método de diagnóstico, etapas da laser, RAID, ECC e piconet com fonte.
- **Revisão às cegas:** 261 de 261 respostas iguais ao gabarito (R1 119/119, R2 142/142). Ajustados 7 comentários ou enunciados (I006, I155, I160, I220, I260, I265, I269), 7 caixas de capítulo (cap. 14: a prova A+ lista 6 passos de diagnóstico, os 7 são do blog da CompTIA; M.2 com chave M = NVMe como regra prática; DPI pela ficha da Logitech) e 68 contornos de caixa cortados nos esquemas dos caps. 13 a 15. Os esquemas foram vistos como PNG pelo LibreOffice, não no PDF gerado.
- Teste novo: `apostilas/test/apostila04.test.mjs`.

### Continua não verificado

- Lixeira em pen drive e pasta de rede: sem artigo oficial da Microsoft (fonte de universidade, texto diz "em geral").
- Rótulos em português da janela Opções do Explorador (Modo de Exibição ou Exibir): só fontes não oficiais; o texto cita os dois.
- Ctrl + L e Ctrl + U no Word em português e a troca de Ctrl + Shift + V no Microsoft 365: só fontes não oficiais.
- Motivo da anulação da Q17 (Analista Jurídico): o gabarito oficial confirma a anulação; o motivo vem da auditoria do projeto.
- pcisig.com não abriu daqui; taxas PCIe conferidas na Intel, na Kingston e em apresentação de diretor da PCI-SIG.
- O PDF impresso não foi visto página a página.

## 26/12/2026

- I135 a I138 e I194: tamanho das alternativas equilibrado (a certa não é mais a mais longa).
