# Fontes da Apostila 02 — Raciocínio Lógico

Matemática e lógica não dependem de lei, norma ou manual: uma tabela-verdade, uma contagem ou uma
probabilidade está certa ou errada pela própria conta, e qualquer pessoa pode refazê-la. Por isso esta
apostila **não cita fonte externa**, e não há trecho literal a conferir como na Apostila 01. A única
exceção são as relações de unidade de medida do cap. 01 (litro, minuto, hora), conferidas no NIST (ver abaixo).

O que garante o conteúdo é a conferência por programa. Toda conta, tabela-verdade, equivalência,
validade de argumento, contagem, porcentagem e probabilidade (dos exemplos dos capítulos e das
questões, incluindo as alternativas erradas) foi conferida em Python (`python3 -I`, com
`itertools.product`, força bruta e `fractions.Fraction`) duas vezes: pelos autores, na escrita, e pelo
revisor independente, na revisão de 15/12/2026, que resolveu as questões às cegas antes de ver o gabarito
(ver `REVISAO.md`).

## Convenções adotadas

Onde os livros variam, a apostila escolheu uma convenção e a usa em todos os capítulos e questões.

| Convenção | Onde aparece |
|---|---|
| Negação ~p (alguns livros usam ¬p); V e F para verdadeiro e falso | Cap. 10 (repetida no cap. 14) |
| Conectivos: ∧ (e), ∨ (ou inclusivo), ⊻ ("ou... ou", disjunção exclusiva), → (se... então), ↔ (se e somente se) | Cap. 10 |
| "Ou" sozinho é inclusivo; é exclusivo com "ou... ou" ou "mas não ambos"; "mas", "porém" e "embora" valem como "e" | Cap. 10 |
| Ordem de precedência: parênteses, ~, ∧, ∨ e ⊻, →, ↔ (com aviso de que alguns livros dão o mesmo peso a ∧ e ∨) | Cap. 11 |
| Equivalência escrita com ≡ (alguns livros usam ⇔); ~p → ~q chamada de inversa, q → p de recíproca | Cap. 12 |
| Quantificadores: "algum" = pelo menos um (podem ser todos); nas relações do quadro de oposição, supõe-se que os grupos não são vazios | Cap. 13 |
| Alfabeto de 26 letras (com K, W e Y), salvo aviso no enunciado | Cap. 09 (e enunciado da R053) |
| Contagem: A(n, p) para arranjo e C(n, p) para combinação (alguns livros escrevem A<sub>n,p</sub> e C<sub>n,p</sub>); 0! = 1 | Cap. 07 |
| Espaço amostral Ω (alguns livros usam S); resultados igualmente prováveis quando o enunciado fala em dado, moeda ou sorteio honestos | Cap. 08 |
| Ordem das operações: ( ), [ ], { }; potência e raiz; × e ÷ da esquerda para a direita; + e − por último. −3² = −9 (o expoente vale só para o 3) e (−3)² = 9 | Cap. 01 |
| Mesa circular com todos voltados para o centro: "à direita" de alguém = sentido anti-horário; "à esquerda" = horário (o enunciado sempre diz "voltados para o centro") | Cap. 05 |
| Pontos cardeais em português: N, L (Leste), S, O (Oeste); giro “para a direita” = sentido horário | Cap. 01 |

## Unidades de medida (cap. 01)

As relações de unidade usadas no cap. 01 e nas questões R117 e R118 foram conferidas no guia do NIST sobre unidades fora do SI
(https://www.nist.gov/pml/nist-guide-si-chapter-5-units-outside-si, aberto em 22/12/2026), que reproduz a tabela do BIPM:
"liter | L, l | 1 L = 1 dm3 = 10-3 m3"; "minute | min | 1 min = 60 s"; "hour | h | 1 h = 60 min = 3600 s".
Os prefixos decimais (k, h, da, d, c, m = 10³, 10², 10, 10⁻¹, 10⁻², 10⁻³) são os do SI; a brochura do BIPM em si não foi aberta.

## Conferência de 22/12/2026 (revisão Opus, passo 2)

Sem Python na máquina, as 120 questões e todos os exemplos dos 12 capítulos (numeração anterior a 23/12/2026) foram refeitos em Node.js: tabelas-verdade e
validade por enumeração de todas as valorações, quantificadores por enumeração dos 256 diagramas de três conjuntos (grupos não
vazios), contagens por força bruta (permutações, combinações, varredura de 1.000 a 9.999), probabilidades por enumeração com
frações exatas, dias da semana com `Date` e problemas de verdades/mentiras e de associação por força bruta. Ver `REVISAO.md`.

## Cobertura do programa (desde 23/12/2026)

- PGE-RS (edital 01/2021, Fundatec, Analista de Informática): o programa **não tem** Raciocínio Lógico (registrado em
  `apostilas/banco/pge-rs/itens.json`, item "Complementar"). Esta apostila é só da Câmara de Porto Alegre.
- Câmara de Porto Alegre (programa do edital de 2022, trecho em `concursos/camara-porto-alegre-2026/editais/2022-analista.txt`;
  o edital de 2026, com a FCC, ainda não saiu):
  1 inteiros e racionais, expressões, potenciação, múltiplos e divisores → cap. 01, e os "problemas" → caps. 02 e 04;
  2 frações → cap. 01; 3 razões, proporções, divisão proporcional, regra de três e porcentagem → cap. 03 (média no cap. 02);
  4 medidas de tempo, sistema decimal e sistema monetário → cap. 01 (calendário no cap. 09); 5 estrutura lógica de relações
  arbitrárias → caps. 04 e 05; 6 raciocínio verbal, matemático e sequencial, orientação espacial e temporal, formação de
  conceitos, discriminação de elementos → caps. 01 (orientação espacial), 06, 07 e 09 (sequências, calendário, formação de
  conceitos e discriminação de elementos); 7 argumentos válidos → caps. 13 e 14, com a base nos caps. 10 a 12.
- Conectivos, tabela-verdade, equivalências e probabilidade não estão escritas por extenso no programa de 2022.

## A banca: amostra da FCC (auditoria de 22/12/2026)

A ordem dos capítulos e as marcas de prioridade vêm da amostra de 39 questões de Raciocínio Lógico de 8 provas da FCC
(2022 a 2025, quase todas de tribunais, cargos de TI) contadas em `docs/auditorias/auditoria-02.md`: equações e problemas de
1º grau 10; regra de três, razão, porcentagem e média 8 (média em 4); montar número ou tabela por pistas 6; contar
possibilidades listando 3; múltiplos e divisores 3; frações e expressões 3; conjuntos 3; associação lógica 1; probabilidade 1;
padrão numérico com figura 1; lógica formal 0. A classificação por assunto é do auditor. Os cadernos foram lidos em cópias de
agregadores (endereços na auditoria), não no site da FCC; esta correção não os reabriu, porque o acesso a esses sites estava
bloqueado na máquina usada. As questões da apostila são inéditas, escritas no formato da amostra; nenhuma é cópia de prova.
Toda frase da apostila sobre a FCC cita essa contagem.

## Conferência de 23/12/2026 (correção da auditoria)

As 197 questões e os exemplos dos 14 capítulos foram recalculados em Python (`python3 -I`, `fractions.Fraction`,
`itertools`, `datetime`) por quem escreveu cada capítulo: a certa, cada alternativa errada a partir do engano descrito no
comentário, e a solução única de cada problema de pistas, criptoaritmética, senha e mesa circular, por força bruta. Depois,
um revisor independente resolveu as 197 às cegas (ver `REVISAO.md`).
