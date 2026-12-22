# Fontes da Apostila 02 — Raciocínio Lógico

Matemática e lógica não dependem de lei, norma ou manual: uma tabela-verdade, uma contagem ou uma
probabilidade está certa ou errada pela própria conta, e qualquer pessoa pode refazê-la. Por isso esta
apostila **não cita fonte externa**, e não há trecho literal a conferir como na Apostila 01. A única
exceção são as relações de unidade de medida do cap. 12 (litro, minuto, hora), conferidas no NIST (ver abaixo).

O que garante o conteúdo é a conferência por programa. Toda conta, tabela-verdade, equivalência,
validade de argumento, contagem, porcentagem e probabilidade (dos exemplos dos capítulos e das 110
questões, incluindo as alternativas erradas) foi conferida em Python (`python3 -I`, com
`itertools.product`, força bruta e `fractions.Fraction`) duas vezes: pelos autores, na escrita, e pelo
revisor independente, na revisão de 15/12/2026, que resolveu as questões às cegas antes de ver o gabarito
(ver `REVISAO.md`).

## Convenções adotadas

Onde os livros variam, a apostila escolheu uma convenção e a usa em todos os capítulos e questões.

| Convenção | Onde aparece |
|---|---|
| Negação ~p (alguns livros usam ¬p); V e F para verdadeiro e falso | Cap. 01 (repetida no cap. 05) |
| Conectivos: ∧ (e), ∨ (ou inclusivo), ⊻ ("ou... ou", disjunção exclusiva), → (se... então), ↔ (se e somente se) | Cap. 01 |
| "Ou" sozinho é inclusivo; é exclusivo com "ou... ou" ou "mas não ambos"; "mas", "porém" e "embora" valem como "e" | Cap. 01 |
| Ordem de precedência: parênteses, ~, ∧, ∨ e ⊻, →, ↔ (com aviso de que alguns livros dão o mesmo peso a ∧ e ∨) | Cap. 02 |
| Equivalência escrita com ≡ (alguns livros usam ⇔); ~p → ~q chamada de inversa, q → p de recíproca | Cap. 03 |
| Quantificadores: "algum" = pelo menos um (podem ser todos); nas relações do quadro de oposição, supõe-se que os grupos não são vazios | Cap. 04 |
| Alfabeto de 26 letras (com K, W e Y), salvo aviso no enunciado | Cap. 06 (e enunciado da R053) |
| Contagem: A(n, p) para arranjo e C(n, p) para combinação (alguns livros escrevem A<sub>n,p</sub> e C<sub>n,p</sub>); 0! = 1 | Cap. 09 |
| Espaço amostral Ω (alguns livros usam S); resultados igualmente prováveis quando o enunciado fala em dado, moeda ou sorteio honestos | Cap. 10 |
| Ordem das operações: ( ), [ ], { }; potência e raiz; × e ÷ da esquerda para a direita; + e − por último. −3² = −9 (o expoente vale só para o 3) e (−3)² = 9 | Cap. 12 |
| Pontos cardeais em português: N, L (Leste), S, O (Oeste); giro “para a direita” = sentido horário | Cap. 12 |

## Unidades de medida (cap. 12)

As relações de unidade usadas no cap. 12 e nas questões R117 e R118 foram conferidas no guia do NIST sobre unidades fora do SI
(https://www.nist.gov/pml/nist-guide-si-chapter-5-units-outside-si, aberto em 22/12/2026), que reproduz a tabela do BIPM:
"liter | L, l | 1 L = 1 dm3 = 10-3 m3"; "minute | min | 1 min = 60 s"; "hour | h | 1 h = 60 min = 3600 s".
Os prefixos decimais (k, h, da, d, c, m = 10³, 10², 10, 10⁻¹, 10⁻², 10⁻³) são os do SI; a brochura do BIPM em si não foi aberta.

## Conferência de 22/12/2026 (revisão Opus, passo 2)

Sem Python na máquina, as 120 questões e todos os exemplos dos 12 capítulos foram refeitos em Node.js: tabelas-verdade e
validade por enumeração de todas as valorações, quantificadores por enumeração dos 256 diagramas de três conjuntos (grupos não
vazios), contagens por força bruta (permutações, combinações, varredura de 1.000 a 9.999), probabilidades por enumeração com
frações exatas, dias da semana com `Date` e problemas de verdades/mentiras e de associação por força bruta. Ver `REVISAO.md`.

## Cobertura do programa

- PGE-RS (edital 01/2021, Fundatec, Analista de Informática): o programa **não tem** Raciocínio Lógico (registrado em
  `apostilas/banco/pge-rs/itens.json`, item "Complementar"). Esta apostila é só da Câmara de Porto Alegre.
- Câmara de Porto Alegre (programa do edital de 2022, trecho em `concursos/camara-porto-alegre-2026/editais/2022-analista.txt`;
  o edital de 2026, com a FCC, ainda não saiu):
  1 inteiros e racionais, expressões, potenciação, múltiplos e divisores → cap. 12; 2 frações → cap. 12; 3 razões, proporções,
  divisão proporcional, regra de três e porcentagem → cap. 08; 4 medidas de tempo, sistema decimal e sistema monetário → cap. 12
  (e calendário no cap. 06); 5 estrutura lógica de relações arbitrárias → cap. 11; 6 raciocínio verbal, matemático e sequencial,
  orientação espacial e temporal, formação de conceitos, discriminação de elementos → caps. 06, 11 e 12 (orientação espacial só
  com pontos cardeais e giros; "formação de conceitos" e "discriminação de elementos" não têm capítulo próprio); 7 argumentos
  válidos → caps. 04 e 05. Conectivos, tabela-verdade, equivalências, combinatória e probabilidade (caps. 01–03, 09, 10) não
  estão escritas por extenso no programa de 2022; ficaram como base (os caps. 01–03 sustentam o item 7). Não há contagem de
  provas da FCC no repositório, então nenhuma frase da apostila diz o que "mais cai".
