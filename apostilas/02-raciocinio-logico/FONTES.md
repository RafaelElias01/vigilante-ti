# Fontes da Apostila 02 — Raciocínio Lógico

Matemática e lógica não dependem de lei, norma ou manual: uma tabela-verdade, uma contagem ou uma
probabilidade está certa ou errada pela própria conta, e qualquer pessoa pode refazê-la. Por isso esta
apostila **não cita fonte externa**, e não há trecho literal a conferir como na Apostila 01.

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
