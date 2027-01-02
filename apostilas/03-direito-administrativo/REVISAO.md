# Revisão independente da Apostila 03 (Direito Administrativo)

Data: 15/12/2026. Dois revisores (Opus) que não escreveram o material: parte A (capítulos 01 a 06, D001 a
D060) e parte B (capítulos 07 a 12, D061 a D120). Cada um resolveu as questões às cegas, sem gabarito
nem comentário, conferindo na fonte oficial o que dependia de letra de lei, e só depois comparou.

**Resultado às cegas: 0 divergências (120 de 120 iguais).** Erros achados e corrigidos: 14 (7 em cada
parte); nenhum gabarito mudou.

Depois da revisão, a posição da resposta certa foi sorteada de novo em todas as questões (os autores
escreveram a certa sempre primeiro), sem mudar o texto de nenhuma alternativa.

---

## Revisão independente da Apostila 03 (Direito Administrativo), parte A: capítulos 01 a 06

Data: 15/12/2026. Revisor: agente revisor (Opus), que não escreveu o material. Escopo: capítulos 01 a 06,
questões D001 a D060, fontes-01.md a fontes-06.md. Não abri cego-B.json nem os arquivos dos capítulos 07 a 12.

## Como foi feita

1. **Questões resolvidas às cegas.** Abri só `/home/claude/cego/cego-A.json` (60 questões sem `correta` e
   sem `comentario`), resolvi todas e anotei, para cada uma, se alguma errada podia ser defendida ou se
   havia duas certas. As respostas que dependem de letra de lei foram conferidas na fonte oficial com
   WebFetch (trechos curtos) ou no fontes-NN.md do capítulo. Pontos que conferi na fonte antes de comparar:
   EC 138/2025 e o texto atual do art. 37, XVI, b (D043); art. 84, VI, a e b, pela EC 32/2001 (D025);
   Lei 13.848/2019, art. 3º (D016); Lei 13.303/2016, art. 3º, parágrafo único, e art. 4º (D014, D018);
   Lei 8.987/1995, art. 6º, § 3º (D010); Lei 9.784/1999, arts. 13, 24, 54, § 1º, 55, 59, 65 e 66 (D038,
   D052, D055, D057, D058); Lei 8.112/1990, arts. 8º, 29 e 33 (D047, D048). As datas da D058 e do
   exemplo do cap. 06 foram conferidas com `datetime` (02/12/2026 quarta; 12/12 sábado; 14/12 segunda;
   06/11 sexta; 16/11 segunda; contando só dias úteis a partir de 03/12, o 10º dia é 16/12).
   Só depois abri `partes/questoes-NN.json` e comparei o texto da minha resposta com o da `correta`.
   Resultado: **0 divergências** (60 de 60 iguais). Não achei questão com duas certas nem errada
   defensável.
2. **Comentários.** Li os 60 comentários: os dispositivos citados existem e dizem o que o comentário
   afirma; todos explicam cada alternativa errada pelo conteúdo, sem citar posição. (A busca automática
   por "anteriores" acusou a D009, mas é "pareceres anteriores", não referência a alternativas.)
3. **Capítulos.** Li os seis capítulos inteiros, procurando regra de lei errada ou desatualizada,
   doutrina apresentada como lei, contradição entre capítulos e com o banco, frase confusa e português.
   Conferi por amostragem, com WebFetch no Planalto, pelo menos 3 linhas do fontes-NN.md de cada capítulo
   (lista abaixo). Todas bateram.
4. **Validador.** Rodei a checagem do briefing para 01 a 06 antes e depois das correções: tudo `[]`,
   10 questões por capítulo, 0 capítulo errado, tamanhos entre 9,4 e 10,7 KB. Conferi também, por script:
   "assinale a incorreta" no máximo 1 por capítulo; I/II/III no máximo 2; a certa não é a mais longa
   em 6 a 9 das 10 de cada capítulo; nenhum travessão nos capítulos.

### Linhas de fontes conferidas por amostragem (WebFetch, 15/12/2026)

| Cap. | Dispositivos reconferidos |
|---|---|
| 01 | CF, art. 37, § 1º (início); Lei 9.784/1999, art. 2º, parágrafo único, VI; Lei 8.987/1995, art. 6º, § 3º, caput e I |
| 02 | CF, art. 37, XIX; DL 200/1967, arts. 4º, parágrafo único, 5º, III, e 26, I; Lei 13.303/2016, arts. 3º, parágrafo único, e 4º; Lei 13.848/2019, arts. 2º, XII, e 3º |
| 03 | Lei 9.784/1999, art. 13, I a III; CF, art. 84, VI, a e b (EC 32/2001); CTN, art. 78, caput e parágrafo único |
| 04 | Lei 4.717/1965, art. 2º, parágrafo único, a, d e e; Lei 9.784/1999, arts. 54, § 1º, e 55 |
| 05 | CF, art. 37, V, XVI, b (EC 138/2025, também na página da própria emenda), e art. 38, III; EC 19/1998, art. 41, § 4º; Lei 8.112/1990, arts. 8º, II e V, 29, I, e 33, III e VI |
| 06 | Lei 9.784/1999, arts. 24, parágrafo único, 59, caput, 65, parágrafo único, e 66, § 1º |

## Erros achados e corrigidos (7)

| Tipo | Onde | Nº |
|---|---|---|
| Regra de lei aplicada errado em exemplo (prazo do art. 54 sem o § 1º) e contradição com o cap. 04 e a D038 | cap. 01 | 1 |
| Lei federal aplicada a ente municipal sem ressalva | cap. 01, cap. 04 | 2 |
| Exemplo em conflito com a Constituição (taxa de certidão) | cap. 01 | 1 |
| Regra de lei apresentada fora do seu campo (Lei 8.987 aplicada a sistema próprio do órgão) | cap. 01 | 1 |
| Regra incompleta (cargo em comissão) | cap. 05 | 1 |
| Português/clareza ("culpa da lei nova") | cap. 04 | 1 |

Gabarito errado: **0**. Questão alterada: **0** (nenhum `questoes-NN.json` foi modificado).

### Capítulos

1. **Cap. 01, exemplo da autotutela (médio, regra errada e contradição).** O caso falava de gratificação
   concedida por engano e dizia que o prazo para anular é de cinco anos "da prática do ato" (art. 54).
   Gratificação é paga todo mês: com efeitos patrimoniais contínuos, o prazo conta da percepção do primeiro
   pagamento (Lei 9.784/1999, art. 54, § 1º), que é justamente o que ensinam o cap. 04 e a D038. Ficou
   "gratificação mensal" e "por ser pagamento mensal, conta-se do primeiro pagamento (art. 54, § 1º)".
   Acrescentei a linha do art. 54, § 1º em fontes-01.md.
2. **Cap. 01, mesmo exemplo (baixo, ente errado).** O caso era de uma prefeitura, mas aplicava a Lei
   9.784/1999, que é a lei do processo administrativo federal. Ficou "uma autarquia federal".
3. **Cap. 04, exemplo da decadência (baixo, ente).** "Uma autarquia" passou a "uma autarquia federal",
   pelo mesmo motivo (o caso aplica o art. 54 da Lei 9.784/1999).
4. **Cap. 01, tabela do LIMPE (baixo, exemplo em conflito com a CF).** O exemplo de legalidade era "só
   cobrar taxa de emissão de certidão digital se uma lei a criou". A CF assegura a obtenção de certidões
   para defesa de direitos e esclarecimento de situações de interesse pessoal "independentemente do
   pagamento de taxas" (art. 5º, XXXIV, b, conferido no Planalto), então o exemplo sugeria algo que a
   própria Constituição veda. Ficou "Só cobrar uma taxa (por exemplo, a de licença de funcionamento) se
   uma lei a criou".
5. **Cap. 01, continuidade (baixo, campo da lei).** O texto aplicava a Lei 8.987/1995 diretamente ao
   desligamento de um sistema de agendamento do próprio órgão, mas essa lei trata de concessões e
   permissões. O parágrafo agora diz isso ("que trata das concessões e permissões, dá a regra mais
   cobrada") e o item do exemplo fala em "pela mesma lógica do art. 6º, § 3º". A D010, que usa uma
   concessionária, já estava correta.
6. **Cap. 05, caixa "atencao" (baixo, regra incompleta).** "Cargo em comissão pode ir a quem não é
   servidor" omitia que o art. 37, V, manda preencher cargos em comissão por servidores de carreira "nos
   casos, condições e percentuais mínimos" previstos em lei. Ficou "respeitado o percentual mínimo que a
   lei reserva a servidores de carreira (art. 37, V)". Acrescentei o trecho literal (EC 19/1998) em
   fontes-05.md.
7. **Cap. 04, caixa "atencao" (baixo, português).** "Cassação é culpa do beneficiário; caducidade é culpa
   da lei nova" virou "Na cassação, a causa é o descumprimento pelo beneficiário; na caducidade, é a lei
   nova".

### Observações sem correção

- **Posição da certa.** Nos bancos 01 a 06 a certa está quase sempre na primeira posição (só D034, D044,
  D052 e D060 fogem disso). O briefing diz que a posição será reembaralhada depois; não mexi para não
  reembaralhar sem necessidade, mas o coordenador precisa fazer esse embaralhamento antes de publicar.
- **D035 (complexo x composto)** e **D033 (motivos determinantes)** dependem de doutrina, e os enunciados
  dizem isso; as definições usadas são as majoritárias e batem com o cap. 04.
- **Lei 15.352/2026 x 15.452/2026 (ANPD, cap. 02):** a divergência anotada pelos autores em fontes-02.md
  continua; o capítulo não cita o número da lei nova, só os dispositivos, o que está correto.

## O que ficou sem conferir

- **Súmula Vinculante 13** e **Súmula 473** no site do STF: os autores não conseguiram abrir; não tentei de
  novo (o texto da SV 13 está conferido na reprodução do TCE-TO e a regra da Súmula 473 no art. 53 da Lei
  9.784/1999; nenhuma questão depende do texto literal da 473).
- **Tema 532 do STF** (delegação do poder de polícia a estatais): tentei de novo em 15/12/2026 a página do
  tema (portal.stf.jus.br/jurisprudenciaRepercussao/tema.asp?num=532) e o Informativo 996 em stf.jus.br;
  as duas falharam no próprio site ("client_error"). O cap. 03 continua sem a tese, só com a remissão
  genérica à jurisprudência; nenhuma questão trata dele.
- **Lei 9.784/1999 e processo eletrônico (cap. 06):** a frase "a lei não traz regras sobre processo
  eletrônico" se apoia numa resposta resumida da ferramenta, não num trecho literal; não consegui conferir
  de outra forma e mantive (é coerente com o texto que conheço da lei).
- **EC 143/2026 e quadro de emendas:** não reconferi; confiei na anotação de fontes-05.md de que as EC 137
  a 143 não mudam os arts. 38 e 41 nem o que o cap. 05 usa do art. 37 (a EC 138/2025 eu conferi).
- **LC estadual 10.098/1994 (RS):** só citada como nome do estatuto; não reconferi.

---

## Revisão independente da Apostila 03 (Direito Administrativo), parte B

Data: 15/12/2026. Revisor: agente revisor (Opus), que não escreveu o material.
Escopo: capítulos 07 a 12 (questões D061 a D120). Não abri `cego-A.json` nem os capítulos, questões ou
fontes 01 a 06.

## Como foi feita

1. **Questões resolvidas às cegas.** Abri só `/home/claude/cego/cego-B.json` (60 questões sem gabarito e
   sem comentário), resolvi todas e anotei a resposta e as dúvidas de cada uma. Onde a resposta dependia
   de letra de lei, conferi na fonte oficial com WebFetch: Decreto 12.807/2025 no Planalto (limites de
   dispensa de 2026, D066) e Lei 8.429/1992 no Planalto (art. 11, caput; art. 16, § 3º, D104). O resto
   foi resolvido pela letra da lei que conheço e conferido depois nos `fontes-NN.md`. Só então abri os
   `questoes-NN.json` e comparei com `correta` (também conferi por script que enunciados e alternativas
   do arquivo cego são iguais aos do banco).
   Resultado: **0 divergências** (60 de 60 iguais). Dúvidas anotadas às cegas, antes de comparar:
   D104 (afirmativa III incompleta), D090 (afirmativa I omitia o controle interno) e D097 (omissão
   genérica/específica é tese doutrinária; o enunciado já avisa "posição majoritária cobrada em
   concursos", então ficou como está).
2. **Comentários.** Li os 60 comentários e conferi se o dispositivo citado existe e diz o que o
   comentário afirma, e se cada alternativa errada é explicada pelo texto (nenhum cita posição ou letra).
3. **Capítulos.** Li os seis capítulos inteiros, atento a Lei 14.230/2021 (improbidade), Lei 14.133/2021
   (licitação e contratos), valores atualizados por decreto, prazos e percentuais, doutrina apresentada
   como lei, coerência entre capítulos 07 a 12 e entre capítulo e questão, clareza e português.
4. **Fontes por amostragem (WebFetch, 15/12/2026).** Pelo menos 3 linhas por capítulo:
   - Cap. 07: Lei 14.133, art. 1º, I; art. 17, § 2º; art. 29, parágrafo único (Planalto); dispensa e rol
     taxativo (TCU); Decreto 12.807/2025, art. 75, I e II, e vigência (Planalto). Todos batem.
   - Cap. 08: art. 98, parágrafo único (TCU); art. 140, I, a, e II, a (TCU); art. 138 (TCE-SP). Batem,
     mas o capítulo generalizava o art. 140, I, a (ver erro 2).
   - Cap. 09: Lei 9.507, art. 8º, parágrafo único; Lei 12.016, arts. 5º, I, 23 e 25; Lei 4.717, arts. 1º,
     § 3º, e 21; CF, art. 31, § 4º (Planalto). Todos batem.
   - Cap. 10: CF, art. 37, § 6º (Planalto, offset 100000); Tema 940 e Tema 592 (páginas do TJDFT). Batem.
   - Cap. 11: CF, art. 37, § 4º; Lei 8.429, arts. 12, III, 16, § 3º, 17-B, 23 e 23, § 5º (Planalto).
     Batem, mas o art. 16, § 3º estava citado pela metade (ver erro 4).
   - Cap. 12: LAI, arts. 8º, § 4º, 15 e 24, § 1º; LGPD, arts. 24 e 52, II e § 3º (Planalto); notícia da
     Agência Senado sobre a Lei 15.352/2026 (ANPD virou agência). Todos batem.
5. **Validadores.** Checagem do briefing antes e depois das correções: `conferirCapitulo` e
   `validarBanco` vazios ([]), 10 questões por capítulo, 0 capítulo errado. Também conferi por script:
   no máximo 2 "INCORRETA" e 3 de afirmativas I/II/III por capítulo; a certa é estritamente a mais longa
   em no máximo 4 de 10 por capítulo; nenhum travessão; nenhuma referência a posição.

## Erros achados e corrigidos (7)

| Tipo | Onde | Nº |
|---|---|---|
| Regra de lei citada pela metade (questão, comentário e capítulo) | D104; cap. 11 | 2 |
| Regra de lei generalizada de forma errada (capítulo e comentário) | cap. 08; D078 | 2 |
| Afirmativa com leitura dupla (incompleta) | D090 | 1 |
| Regra de lei incompleta (alcance da lei) | cap. 07 | 1 |
| Frase imprecisa em caixa "atencao" | cap. 08 | 1 |

Gabarito trocado: **0**. Nenhuma alternativa foi reembaralhada; ids e número de questões mantidos.

1. **D104 (médio, afirmativa III incompleta).** "A indisponibilidade de bens só é deferida com a
   demonstração de perigo de dano irreparável." O art. 16, § 3º, da Lei 8.429/1992 diz "perigo de dano
   irreparável **ou de risco ao resultado útil do processo**". Com o "só", a frase podia ser defendida
   como falsa, e aí a resposta seria "Apenas II", que não existe entre as alternativas. Ficou "perigo de
   dano irreparável ou de risco ao resultado útil do processo"; o gabarito ("Apenas II e III") não muda.
   O comentário passou a citar o trecho inteiro.
2. **Cap. 11 (médio, mesma regra).** O item "Indisponibilidade de bens" citava só "perigo de dano
   irreparável". Ficou "perigo de dano irreparável ou de risco ao resultado útil do processo". Acrescentei
   o segundo trecho literal no `fontes-11.md`.
3. **Cap. 08 (médio, recebimento provisório).** O capítulo dizia que o recebimento provisório é feito
   "mediante termo detalhado", sem distinguir. Isso vale para obras e serviços (art. 140, I, a); nas
   compras, como os notebooks dos exemplos, o provisório é "de forma sumária", com verificação posterior
   (art. 140, II, a). Ficaram as duas regras, com os dispositivos; o definitivo ganhou a citação
   (art. 140, I, b, e II, b). Trecho do art. 140, II, a acrescentado ao `fontes-08.md`.
4. **D078 (baixo, comentário).** O comentário explicava a alternativa do fiscal "de forma verbal"
   dizendo que o provisório também exige termo detalhado (art. 140, I, a), regra de obras e serviços,
   numa questão sobre compra. Ficou: o fiscal faz o recebimento provisório, que nas compras é sumário
   (art. 140, II, a); o definitivo exige termo detalhado e não pode ser verbal. Gabarito igual.
5. **D090 (baixo, leitura dupla).** A afirmativa I dizia "A fiscalização do Município é exercida pela
   Câmara Municipal, mediante controle externo, com o auxílio...", mas o art. 31, caput, divide a
   fiscalização entre o controle externo da Câmara e o controle interno do Executivo; um candidato podia
   marcar a I como falsa. Ficou "O controle externo do Município é exercido pela Câmara Municipal, com o
   auxílio..." (art. 31, § 1º). Gabarito ("Apenas I e II") igual; o comentário continua certo.
6. **Cap. 07 (baixo, alcance da lei).** "Vale também para os órgãos dos Poderes Legislativo e
   Judiciário" omitia que o art. 1º, I, alcança o Legislativo e o Judiciário da União, dos Estados e do
   DF e o Legislativo municipal, "quando no desempenho de função administrativa". Ficou com esses
   limites. O trecho final do inciso foi acrescentado ao `fontes-07.md`.
7. **Cap. 08 (baixo, caixa "atencao").** "A Administração altera sozinha o objeto" contradizia o próprio
   capítulo (o art. 126 proíbe transfigurar o objeto). Ficou "altera sozinha especificações e
   quantidades".

### Fontes atualizadas

- `fontes-08.md`: o PENDENTE do art. 138 foi resolvido com o texto literal da página do TCE-SP
  (legislação comentada, art. 138: caput e incisos I a III).
- `fontes-07.md`, `fontes-08.md` e `fontes-11.md`: trechos novos marcados "revisão B".

## Conferido e sem erro

- Os 60 gabaritos (resolução às cegas) e a unicidade da certa em cada questão.
- Valores de dispensa de 2026 (R$ 130.984,20 e R$ 65.492,11, Decreto 12.807/2025, em vigor desde
  1º/1/2026) no cap. 07, na D066 e no `fontes-07.md`.
- Lei 14.230/2021 em todo o cap. 11 e nas D101 a D110: só dolo, rol taxativo do art. 11, sanções do
  art. 12 (14/12/sem suspensão; multa de até 24 vezes no art. 11; proibição de contratar 14/12/4),
  prescrição de 8 anos com recontagem pela metade, ADIs 7042 e 7043.
- Lei 14.133/2021: nenhuma menção à Lei 8.666/1993 como vigente; prazos (5, 10 e 15 anos), percentuais
  (25%, 50% só para acréscimos em reforma, garantia de 5%/10%, valor anual nos contínuos, 30% no
  seguro-garantia de grande vulto), sanções do art. 156 e extinção dos arts. 137 e 138.
- LAI (prazos 20 + 10, recurso em 10 dias e decisão em 5, graus 25/15/5 anos, informação pessoal 100
  anos) e LGPD (conceitos do art. 5º, art. 7º, III, arts. 23 a 26, art. 48, art. 52, § 3º, e a
  transformação da ANPD em agência pela Lei 15.352/2026, conferida na Agência Senado).
- Coerência entre os capítulos 07 a 12 e as questões deles (ex.: Tema 940 no cap. 10 e na D096; art. 37,
  § 4º, no cap. 11 e na D110; habeas data no cap. 09 e na D083/D084).

## PENDENTE (não verificado nesta revisão)

- Contradições com os capítulos 01 a 06: não abri esses arquivos (outro revisor cuida deles). Pontos que
  merecem cruzamento: autotutela e art. 54 da Lei 9.784 (cap. 09 x cap. 04/06), agentes públicos e
  regresso (cap. 10 x cap. 05), estatais e Lei 13.303 (cap. 07 x cap. 02).
- CF, arts. 70, 71 e 74, § 1º: continuam conferidos só por páginas do TCU, da Revista do TCU, do MinC e
  da IN TCU 84/2020 que resumem ou remetem ao texto (a cópia da CF no Planalto não chega lá); não achei
  transcrição literal oficial. Os gabaritos D082, D087 e D090 dependem disso, mas o conteúdo é o texto
  constitucional consolidado.
- Súmulas 473 e 365 do STF: as páginas do STF continuam sem abrir; o capítulo ensina as regras pela Lei
  9.784/1999 e pela Lei 4.717/1965.
- Lei 8.112/1990, art. 122, e ações no STF sobre outros pontos da Lei 14.230/2021 (como a ADI 7236): não
  conferidos; o material não os ensina.
- Art. 156, § 6º, da Lei 14.133 (competência para a inidoneidade): não conferido; o exemplo do cap. 08
  diz só que "o município aplica", sem dizer qual autoridade.
- Dificuldade (fácil/médio/difícil): o banco não tem campo de dificuldade, então não há como conferir a
  distribuição.

---

## Capítulos 13 a 22 (edital PGE-RS 2021), 15/12/2026

Escritos para cobrir o edital anterior da PGE-RS (Fundatec, 2021): Direito Constitucional (13 a 16),
Constituição do RS (17), legislação da PGE (18), LC 10.098 (19), Lei 8.987 (20), Lei RS 15.612 (21) e
equidade de gênero e igualdade racial (22). Questões D121 a D208, com a posição da certa sorteada.
Cada regra aponta para trecho em FONTES.md. **Ainda sem revisão independente às cegas**: fazer antes
de publicar, como nos capítulos 01 a 12.

## Complemento de 16/12/2026

- Capítulo 19: entraram a apuração disciplinar (sindicância × inquérito, comissão, afastamento preventivo), os prazos do processo (arts. 211 a 213 e 244 a 246) e a prescrição (art. 197, redação da LC 11.928/2003), com 3 diagramas novos. Saiu o aviso de que os prazos estavam de fora.
- Capítulo 22: a Lei 13.694/2011 agora está artigo por artigo (conceitos, quem é negro para o Estatuto, saúde, educação, trabalho, quilombos, comunicação, vigência), com 1 diagrama novo.
- Questões D209 a D218 (7 do capítulo 19, 3 do 22), com a certa nas posições menos usadas do banco.
- Diagramas renderizados e olhados.
- **Pendente:** conferir no site da Assembleia (fora do ar daqui) se houve mudança nesses artigos depois de 2012, e a revisão cega dos capítulos 13 a 22.


## Revisão cega das questões novas — 16/12/2026

Escopo: 98 questões dos capítulos 13 a 22 (D121–D218), em dois lotes. Um revisor que não escreveu as questões resolveu às cegas, gravou as respostas antes de abrir o gabarito e conferiu na fonte cada divergência e cada questão de confiança baixa.

Resultado: 1 divergência (D136: o revisor marcou a jornada de 44 horas; o gabarito está certo, porque a EC 141/2026 mudou o art. 7º, XIII, para 40 horas, conferido no planalto.gov.br). Nenhum gabarito mudou e nenhuma alternativa mudou de posição.

Correções:
- D136, comentário: acrescentada a transição da EC 141/2026 (42 horas a partir de 16/12/2026, 40 um ano depois; art. 6º da EC, planalto.gov.br).
- D178, comentário: a lista das penas do art. 187 da LC 10.098 passa a incluir a multa (inciso VI, LC 11.928/2003).
- D197, comentário: ressalva do § 3º do art. 68 da Lei 15.612/2021 (interrupção a partir da cientificação do interessado).

Em dúvida: Não conferidos na fonte oficial (site da Assembleia não abriu daqui): Constituição do RS depois da EC 78/2020; LC 11.742 (D166); arts. 197, 201 e 204 da LC 10.098 (D209, D210, D214); art. 24 da Lei 13.694/2011 (D218); Lei 15.612/2021 lida em cópias não oficiais.

## Conferência em texto oficial — 16/12/2026

Detalhes e endereços em FONTES.md, seção de mesmo nome.

- Capítulo 19: a LC 14.821/2015 mudou a prescrição (art. 197) e criou a pena de destituição de cargo em comissão ou de função gratificada (art. 187, VII). Diagrama das penas refeito com 6 faixas (multa e destituição entraram); diagrama da prescrição refeito (12 meses, 24 meses, 5 anos); interrupção e suspensão reescritas; resumo atualizado.
- D214: enunciado, alternativas e comentário refeitos para a redação atual (demissão prescreve em 5 anos). A certa continua na posição 3 (índice 2).
- D178 e D215: comentários atualizados (destituição; relatório também interrompe a prescrição).
- Conferidos sem mudança: Constituição do RS até a EC 85/2023 (D126, D156 a D164), LC 11.742 art. 34 (D166), Lei 15.612 art. 68 (D197), Lei 13.694 arts. 1º e 24 (D218), LC 10.098 arts. 198, 200, 201, 204 e 212 (D209 a D213).
- **Sem conferência oficial:** emendas à Constituição do RS depois da EC 85/2023; arts. 244 a 246 da LC 10.098 na redação atual; alterações posteriores das Leis 15.612 e 13.694.

## Revisão Opus 2026-12-22 (passo 2)

Revisor: Opus, independente. Leitura de todos os 22 capítulos e das questões, conferindo cada regra de lei no texto oficial em vigor em 22/12/2026. Trechos literais no fim de `FONTES.md` ("Conferência Opus 22/12/2026").

### O que foi conferido
- CF (Planalto): quadro de emendas até a EC 143/2026; arts. 5º (LXXX), 7º (XIII e XV), 15, 24, 31, 70, 71, 74 e 75.
- Lei 9.784/1999: arts. 2º, 49-A, 49-B, 54, 56, 66 e 69-A. Lei 14.133/2021 e Decreto 12.807/2025 (valores de 2026). Lei 8.429/1992 e o estado das ADIs 7042, 7043, 7156 e 7236. LGPD (art. 55-A, ANPD como agência, Lei 15.352/2026).
- Compilações oficiais da AL-RS até a LC 16.181/2024: LC 10.098/1994 (lida por inteiro nos artigos usados), LC 11.742/2002 e Lei 13.380/2010. Texto oficial original da Lei RS 13.694/2011.
- Leis 11.340/2006 e 12.288/2010 (Planalto compilado, com as leis de 2026).
- Regras de forma em todos os capítulos (um h2, sem script/style/img, tabelas com até 3 colunas, SVG com `<title>`). Quebras de linha CRLF mantidas nos HTML; `questoes.json` continua em LF, como no git.

### O que foi corrigido (antes → depois)
1. Cap. 09: TCs → "instituições permanentes, essenciais ao exercício do controle externo" (CF, art. 75, caput, EC 139/2026).
2. Cap. 09: "vedada a criação de TC municipal" → vedada também a extinção dos que existem (EC 139/2026), no texto e na caixa.
3. Cap. 04: sigla do texto "COM-FI-FOR-M-OB" → "CO-FI-FO-M-OB", igual ao esquema.
4. Cap. 06: frase não conferida ("a Lei 9.784 não traz regras de processo eletrônico") → removida; entrou a decisão coordenada (arts. 49-A e 49-B, Lei 14.210/2021).
5. Cap. 11: prescrição intercorrente "pela metade (4 anos)" → anulada pelo STF (ADIs 7156 e 7236, 1º/7/2026): de novo 8 anos após cada interrupção, com limite total de 20 anos.
6. Cap. 14: art. 5º ganhou a linha LXXX (tutela judicial efetiva à vítima de crime, EC 142/2026).
7. Cap. 14: jornada → transição de 42 horas desde 16/12/2026 e 40 horas um ano depois (EC 141/2026, art. 6º), no texto e na caixa.
8. Cap. 14: novo item sobre o repouso semanal de 2 dias (art. 7º, XV, EC 141/2026).
9. Cap. 14: novo item com o art. 15 inteiro, incluindo o III-A (prisão provisória, EC 142/2026).
10. Cap. 15: art. 24 ganhou "segurança pública e defesa social" (XVII, EC 142/2026).
11. Cap. 18: carreira dos Serviços Auxiliares, que estava pela Lei 14.668/2014 (graus A–D/A–C, Analista de Informática, promoção a cada 2 anos) → reescrita pela Lei 13.380 atual (Lei 16.165/2024 e LC 16.181/2024): ingresso no grau inicial e nível I, estágio de 3 anos, 13 especialidades de Analista (incluindo TI e Engenheiro de Dados), Técnico em TI, graus A–F e níveis I–III, interstícios 4/5 anos (promoção) e 2/3 anos (progressão). Esquema novo, caixa, resumo e introdução refeitos.
12. Questão D171: ingresso "na classe inicial" → "no grau inicial e no nível I"; comentário refeito.
13. Questão D172: Analista de Informática → Analista de Tecnologia da Informação, com a escolaridade literal do Anexo III; dois distratores trocados para não ficarem absurdos; comentário refeito.
14. Cap. 19: posse "prorrogável" → "prorrogável por igual período a pedido do interessado" (art. 18).
15. Cap. 19: aproveitamento → incluída a ressalva "salvo doença comprovada por junta médica" (art. 53).
16. Cap. 19: novo item sobre o art. 200-A (processo disciplinar preferencialmente eletrônico, LC 15.680/2021).
17. Cap. 21: sigla "NOR-RE-EX" (que não existe no cap. 06) → remissão à sigla CE-NO-RE do capítulo "Processo administrativo".
18. Cap. 22: art. 8º da Lei 13.694 sem o lúpus → lista literal com "o lúpus".
19. Cap. 22: quilombos na lei gaúcha "com emissão dos títulos pelo Estado" → "estando o Estado autorizado a emitir-lhes os títulos" (art. 19), em contraste com o "devendo" da lei federal (art. 31).
20. Cap. 22: tabela de processo ganhou o prazo de 12 meses para queixa ou representação (art. 16-A, Lei 15.438/2026).

Nenhum id nem ordem de questão mudou; `banco/*/classificacao.json` não precisou mudar.

### O que foi removido
- A frase sobre processo eletrônico na Lei 9.784 (item 4).
- PENDENTEs resolvidos em `FONTES.md`: CF arts. 70/71/74; LIA e ADI 7236; LC 10.098 (prazos do PAD e arts. 244–246); carreira da Lei 13.380; Lei 13.694 (texto e data de publicação); Lei 12.990 (a apostila não trata de cotas em concursos federais: fora do edital).

### O que ficou sem verificar, e por quê
- Constituição do RS depois da EC 85/2023: a AL-RS não tem compilação no endereço de arquivos (404); cap. 17 continua conferido em cópia do texto da Assembleia hospedada por terceiros.
- Lei RS 15.612/2021: só o texto original (sem compilação oficial achada); alterações posteriores não conferidas.
- Páginas do STF (Súmulas 365 e 473, Tema 532, acórdãos das ADIs): o site devolveu 403. As regras ensinadas estão apoiadas em lei ou em fonte oficial secundária (TJMG, PGR/MPF).
- Lei 14.133/2021: lida só até cerca do art. 100 nesta rodada (o resto ficou como na revisão anterior).
- EC 142/2026 nos arts. 49 (V-A), 84 (XXIX) e 103-B: não incluídos no cap. 16 (não são o que a prova costuma cobrar; entram se o edital novo pedir). EC 143/2026 (arts. 100, 149, 175-A etc.): não incluída.
- Lacuna de edital: "crimes contra a Administração Pública" (Código Penal, arts. 312 a 327), pedido no item de Ética do edital da Câmara de Porto Alegre, não está em nenhuma apostila. Não foi escrito nesta rodada (precisa de texto oficial do CP e de questões novas).
- Lei 13.694: sem compilação na AL-RS (404), o que sugere que não houve alteração, mas não prova.

## 22/12/2026: correção pela auditoria 03

Feito: art. 40 e art. 19 da CE-RS (cap. 17); o que caiu na PGE-RS 2021 (caps. 05, 14, 16, 18, 19); listas de competências, intervenção, processo legislativo, STF e STJ (caps. 15 e 16); pegadinhas em todos os capítulos; exemplos do 13 ao 22; selo nos capítulos fora do programa; 62 questões reescritas ou novas no formato da banca; teste `apostilas/test/conteudo-03.test.mjs`.

Aberto:
- Capítulos 01 a 12 e 20: a lei não foi baixada de novo nesta rodada.
- Capítulos 06, 07, 08, 11 e 12 não ganharam questões no formato da banca (fora do programa do cargo); 01 a 05, 09 e 10 ganharam só duas ou três cada.
- Constituição do RS: conferida até a EC 85/2023.
- Decreto 42.819: não relido.
- Notas por critério: falta uma nova auditoria independente.

## 26/12/2026

- D207: um distrator alongado para a certa não ser a mais longa.

## 01/01/2027: limites de dispensa de 2027

- Cap. 07: tabela, parágrafo e resumo passaram aos valores da Portaria MGI 10.379/2026 (art. 75, I: R$ 137.634,36; II: R$ 68.817,19), lidos no DOU. O texto agora explica por que veio portaria e não decreto (Decreto 12.807/2025, art. 3º).
- D066 não mudou: é datada de março de 2026 e cita os limites daquele ano.
- Teste: `test/limites-dispensa.test.mjs`. Conferir de novo em janeiro de 2028.
