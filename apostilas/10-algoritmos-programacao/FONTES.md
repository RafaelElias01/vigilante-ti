# Fontes da Apostila 10 — Algoritmos e Programação

Material próprio, escrito com palavras dos autores (Opus). Cada fato técnico foi conferido em fonte aberta
com WebFetch em 15/12/2026: documentação oficial (Python pt-BR, Java/JLS/Oracle, cppreference), IME-USP,
NIST DADS e material de universidades. Cada item traz a URL e um trecho curto da página. O que não pôde ser
conferido está anotado como "NÃO CONFERIDO". Todo código dos capítulos e das questões foi rodado
(Python 3.13, `gcc -std=c11 -Wall -Wextra` sem warning, Java 17/21; C com malloc passou no valgrind);
pseudocódigo foi traduzido para Python e rodado. Os programas de conferência ficaram no ambiente de trabalho
(`code-A` a `code-D`), fora do repositório.

## Versões de referência

| Assunto | Versão usada |
|---|---|
| Python | 3 (conferido no 3.13) |
| Java | 17 (o JEP 513 relaxa a regra do `super(...)` como primeira instrução a partir do JDK 25) |
| C | C11 |
| Pseudocódigo | estilo Portugol/VisuAlg (cada banca tem a sua variação) |

## Pendências dos escritores resolvidas na revisão

- "Agrupamento secundário" (cap. 09) e construtor padrão do Java (cap. 11): conferidos pelo revisor R2
  (NIST DADS e tutorial da Oracle); ver `REVISAO.md`.

## Fontes do grupo A (capítulos 01, 02 e 03 da Apostila 10)

Todas as páginas abaixo foram abertas com WebFetch nesta sessão (15/12/2026). Trechos literais curtos.
Código: todos os exemplos e questões estão em `code-A/` (capítulos) e `code-A/questoes/` (questões);
pseudocódigo foi traduzido para Python e rodado.

### 01-algoritmos-tipos-e-operadores

- Definição de algoritmo — https://xlinux.nist.gov/dads/HTML/algorithm.html — "A computable set of steps to achieve a desired result."
- Propriedades de Knuth (finitude) — https://courses.cs.vt.edu/cs2104/Fall13/notes/T16_Algorithms.pdf — "The algorithm must always terminate after a finite number of steps."
- Knuth (definição) — mesma URL — "Each step must be precisely defined"
- Knuth (entrada) — mesma URL — "An algorithm has zero or more inputs, taken from a specified set of objects."
- Knuth (saída) — mesma URL — "An algorithm has one or more outputs, which have a specified relation to the inputs."
- Knuth (efetividade) — mesma URL — "All operations to be performed must be sufficiently basic that they can be done exactly and in finite length."
- Formas de representar (narrativa, pseudocódigo, fluxograma) — https://www.facom.ufu.br/~backes/gci007/Aula02-AlgoritmosFluxogramas.pdf — "linguagem natural"; "pseudo-linguagem ou pseudo-código"; "representação visual de algoritmos"
- Fluxograma: terminal, processo, decisão — mesma URL (UFU) — "Representados por retângulos"; "Representado por losangos"; "círculos ou formas ovais"
- Fluxograma: exibição, conector, ISO 5807 — https://disciplinas.uvv.br/assets/disciplinas/fundcomp/guia_rapido_fluxograma.pdf — "Este símbolo indica uma saída para, ou uma entrada de, outra parte do mesmo flowchart, na mesma página."; "International Standard (ISO) 5807"
- Formas diferentes por dispositivo — https://www.inf.ufes.br/~vitorsouza/archive/2020/wp-content/uploads/academia-br-programacaoc-aula01.pdf — "figuras geométricas diferentes são adotadas para representar operações de saída de dados realizadas em dispositivos distintos"
- VisuAlg: atribuição — https://imdtec.imd.ufrn.br/assets/download//logica-de-programacao/Aula_14-VisuAlg_Ref.pdf — "O operador de atribuição é representado por uma seta (<-) apontando para a esquerda."
- VisuAlg: divisão inteira e resto — https://cin.ufpe.br/~rrbs/AC_/LinguagemPortuguesEstruturado/VisualG_Tutorial.pdf — "Operador de divisão inteira. Por exemplo, 5 \ 2 = 2."; "8 MOD 3 = 2"
- VisuAlg: tipos inteiro, real, caractere, logico — mesma URL (UFPE) — "define variáveis do tipo booleano, ou seja, com valor VERDADEIRO ou FALSO."
- VisuAlg: xou — mesma URL (UFPE) — "Operador que resulta VERDADEIRO se seus dois operandos lógicos forem diferentes, e FALSO se forem iguais."
- VisuAlg: potência ^ — Aula_14 IMD (URL acima) — "^ ou Exp (<base>,<expoente>)"
- VisuAlg: erro sem parênteses nas comparações — Aula_14 IMD — "2*5>3 ou 5+1<2 e 2<7-2 // resulta em erro"
- Python: int sem limite — https://docs.python.org/pt-br/3/library/stdtypes.html — "Inteiros têm precisão ilimitada."
- Python: bool subtipo de int — mesma URL — "os booleanos são um subtipo de números inteiros."
- Python: // é piso — https://docs.python.org/pt-br/3/reference/expressions.html — "o resultado é o da divisão matemática com a função 'floor' aplicada ao resultado."
- Python: sinal do resto — mesma URL — "O operador módulo sempre produz um resultado com o mesmo sinal que seu segundo operando (ou zero)"
- Python: -1 ** 2 — mesma URL — "`-1**2` resulta em `-1`."
- Python: and/or (curto-circuito, devolvem operando) — mesma URL — "A expressão x and y primeiro avalia x; se x for falso, seu valor será retornado"
- Python: tabela de precedência (** > unário > * / // % > + - > comparações > not > and > or) — mesma URL, seção 6.17 — "Os operadores na mesma caixa agrupam-se da esquerda para a direita (exceto exponenciação e expressões condicionais"
- Python: constante por convenção — https://peps.python.org/pep-0008/ — "Constants are usually defined on a module level and written in all capital letters with underscores separating words."
- Java: tamanhos dos inteiros — https://docs.oracle.com/javase/specs/jls/se17/html/jls-4.html — "whose values are 8-bit, 16-bit, 32-bit and 64-bit signed two's-complement integers, respectively, and char, whose values are 16-bit unsigned integers"
- Java: boolean — mesma URL — "The boolean type has exactly two values: true and false."
- Java: final — https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html — "The final modifier indicates that the value of this field cannot change."
- Java: divisão inteira trunca; floorDiv/floorMod — https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Math.html — "Normal integer division operates under the round to zero rounding mode (truncation)."; "floorDiv(-4, 3) == -2, whereas (-4 / 3) == -1"
- Java: % com negativos — mesma URL (Math) — "floorMod(-4, +3) == +2; and (-4 % +3) == -1"
- Java: && e || em curto-circuito — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op2.html — "These operators exhibit \"short-circuiting\" behavior, which means that the second operand is evaluated only if needed."
- C: divisão inteira trunca para zero (desde C99) — https://en.cppreference.com/c/language/operator_arithmetic — "truncated towards zero(since C99)"
- C: identidade do resto — mesma URL — "(a/b)*b + a%b == a"
- C: && e || em curto-circuito, resultado int 0 ou 1 — https://en.cppreference.com/c/language/operator_logical — "If the result of lhs compares equal to zero, then rhs is not evaluated at all (so-called short-circuit evaluation)."
- C: precedência (! unário acima de * / %, relacionais, ==, &&, ||) — https://en.cppreference.com/c/language/operator_precedence — tabela "top to bottom, in descending precedence"
- C: int com pelo menos 16 bits; float/double — https://en.cppreference.com/c/language/arithmetic_types — "guaranteed to be at least 16 bits. Most current systems use 32 bits"
- C: _Bool/bool — mesma URL — "type, capable of holding one of the two values: 1 and 0"
- C: const — https://en.cppreference.com/c/language/const — "const int n = 1; n = 2; // error: the type of n is const-qualified"
- Saídas de divisão e resto (Python 3 -4 1 2 -2; C e Java 3 -3 -1 1; -7/2 e -7%2), curto-circuito, precedência, troca com auxiliar, aprovação, tabela-verdade: conferido rodando code-A/c01_divmod.py, c01_divmod.c, C01DivMod.java, c01_menos7por2.*, C01Menos7.java, c01_curto.c, c01_curto.py, c01_precedencia.py, c01_precedencia.c, c01_pseudo_troca.py, c01_pseudo_aprovacao.py, c01_verdade.py
- Questões A001–A010: A002 conferido rodando code-A/questoes/A002.java; A003 A003.py; A004 A004.c; A006 A006.c; A008 A008.py; A009 A009.py; A001, A005, A007 e A010 pelas fontes acima (A005 também por c01_verdade.py).

### 02-estruturas-de-controle

- switch: fall-through (Java e C) — https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html — "The effect is that, as in C and C++, execution of statements can \"fall through labels.\""
- switch com seta não cai — mesma URL — "the switch rule expression or statement introduced by the switch label is executed, and nothing else."
- switch com seta desde o JDK 14 — https://openjdk.org/jeps/361 — Release "14"; "only the expression or statement to the right of the arrow is executed; there is no fall through."
- C: break sai do switch — https://en.cppreference.com/c/language/switch — "The [break] statement, when encountered anywhere in statement, exits the switch statement"
- C: case marca o ponto de entrada — mesma URL — "control is transferred to the statement that is labeled with that constant-expression."
- Python: match roda só o primeiro caso — https://docs.python.org/pt-br/3/tutorial/controlflow.html — "Apenas o primeiro padrão que corresponder será executado"
- Python: match é da versão 3.10 — https://docs.python.org/pt-br/3/whatsnew/3.10.html — "PEP 634: Correspondência de padrão estrutural"
- Java: do executa ao menos uma vez — https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html — "Executing a do statement always executes the contained Statement at least once."
- Java: do repete até a expressão ficar falsa — mesma URL — "until the value of the Expression is false"
- C: do-while testa depois — https://en.cppreference.com/c/language/do — "The evaluation of expression takes place after each execution of statement"
- VisuAlg: repita...ate — Aula_14 IMD (URL no cap. 01) — "todos os comandos da lista são executados e uma expressão lógica é avaliada."
- VisuAlg: para com passo opcional — mesma URL — "para <variável de controle> de <valor inicial> ate <valor final> [passo <incremento>] faca"
- VisuAlg: escolha/outrocaso — https://cin.ufpe.br/~rrbs/AC_/LinguagemPortuguesEstruturado/VisualG_Tutorial.pdf — "O VisuAlg implementa (com certas variações) o comando case do Pascal."
- Python: sem do-while; while testa antes — https://docs.python.org/pt-br/3/reference/compound_stmts.html — "A instrução while é usada para execução repetida desde que uma expressão seja verdadeira" (a página define if, while, for, try, with, match; nenhum comando de pós-teste)
- Python: range não inclui o fim — https://docs.python.org/pt-br/3/tutorial/controlflow.html — "O ponto de parada fornecido nunca é incluído na lista"
- Python: break e continue — mesma URL — "A instrução break sai imediatamente do laço de repetição mais interno, seja for ou while"; "A instrução continue continua com a próxima iteração do laço"
- Java: break — https://docs.oracle.com/javase/specs/jls/se17/html/jls-14.html — "A break statement with no label attempts to transfer control to the innermost enclosing switch, while, do, or for statement"
- Pré × pós-incremento (Java) — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/op1.html — "the prefix version (++result) evaluates to the incremented value, whereas the postfix version (result++) evaluates to the original value."
- Pré × pós-incremento (C) — https://en.cppreference.com/c/language/operator_incdec — "The result of the postfix increment and decrement operators is the value of expr."
- Saídas do capítulo (IMC, escolha, switch AB/B/CD/D, repita 11 1, do-while x=11 vezes=1, for 0 3 6 9 e i=12, passo 3 = 4 voltas, divide por 2 = 4 voltas, sentinela 23/3, break/continue 1 2 4 5 7, aninhado total=6, incremento a=7 i=6 b=14 i=7 s=6 k=4, Java x = x++ dá 3, aviso do gcc -Wextra "may fall through"): conferido rodando code-A/c02_se.py, c02_escolha.py, c02_switch.c, C02Switch.java, c02_repita.py, c02_dowhile.c, c02_conta.c, c02_sentinela.py, c02_breakcont.c, c02_aninhado.c, c02_incremento.c, C02Incremento.java
- Questões A011–A020: A011 A011.java; A012 A012.py; A014 A014.c; A015 A015.java; A016 A016.c; A017 A017.py (distratores em A_distratores.py); A019 A019.c; A020 A020.c; A013 e A018 pelas fontes acima.

### 03-vetores-matrizes-e-strings

- Java: índice começa em 0, tamanho fixo, length — https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html — "numbering begins with 0. The 9th element, for example, would therefore be accessed at index 8."; "After creation, its length is fixed."
- VisuAlg: vetor com faixa — https://cin.ufpe.br/~rrbs/AC_/LinguagemPortuguesEstruturado/VisualG_Tutorial.pdf — "a variável vet acima tem 10 elementos, com os índices de [1] a [10]"
- C: vetor contíguo; matriz por linha — https://en.cppreference.com/c/language/array — "contiguously allocated nonempty sequence of objects"; "{4,5,6}}; // with row-major layout"
- C: sem checagem de índice — https://courses.cs.vt.edu/cs2505/fall2018/Notes/T10_CArrays.pdf — "there is no automatic checking of array index values at run-time"
- Cálculo de posição por linha (i × colunas + j) — https://ics.uci.edu/~thornton/ics46/Notes/MultidimensionalData — "a[i * columns + j]"
- C: string termina em byte nulo — https://en.cppreference.com/c/string/byte — "A null-terminated byte string (NTBS) is a sequence of nonzero bytes followed by a byte with value zero"
- C: string em português (IME-USP) — https://users.ime.usp.br/~pf/algoritmos/aulas/string.html — "uma string é um vetor de bytes em que o byte nulo 00000000 é interpretado como uma sentinela"
- C: comprimento não conta o nulo — mesma URL — "o seu número de bytes, sem contar o byte nulo final"
- Registro/struct — https://users.ime.usp.br/~pf/algoritmos/aulas/stru.html — "Um registro (= record) é um \"pacote\" de variáveis, possivelmente de tipos diferentes."
- Acesso a campo com ponto — mesma URL — "basta escrever o nome do registro e o nome do campo separados por um ponto"
- Java: String imutável — https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html — "Strings are constant; their values cannot be changed after they are created."
- Java: equals compara conteúdo — mesma URL — "is a String object that represents the same sequence of characters as this object."
- Java: charAt de 0 a length() − 1 — mesma URL — "An index ranges from 0 to length() - 1."
- Python: índice 0, negativos, fatia exclui o fim, imutável — https://docs.python.org/pt-br/3/tutorial/introduction.html — "com o primeiro caractere como índice 0."; "Observe como o início sempre está incluído, e o fim sempre é excluído."; "As strings do Python não podem ser alteradas — uma string é imutável."
- Python: fatia i <= k < j — https://docs.python.org/pt-br/3/library/stdtypes.html — "a sequência de itens com índice k tal que i <= k < j."
- Saídas do capítulo (maior/menor 9 2 5.4, C n=5 soma=27 posição 2, Java "Index 5 out of bounds for length 5", Python IndexError, paralelos Carla 9.5, diagonais 15 e 15, t[1][2] a 24 bytes, endereços 1024 e 222, sizeof/strlen 4 3 e 10 3, strcmp 0, Java true false true procergs PROCERGS, fatias V E 9 / VIG ILANTE ANTE / IIA ETNALIGIV / s[:100], TypeError, struct Davi 5000.00): conferido rodando code-A/c03_vetor_pseudo.py, c03_vetor.c, C03Limite.java, c03_limite.py, c03_paralelo.py, c03_matriz.c, c03_endereco.py, c03_string.c, C03Strings.java, c03_fatia.py, c03_struct.c
- Java: == entre objetos compara referência, e dois literais iguais são o mesmo objeto: conferido rodando code-A/C03Strings.java e questoes/A023.java.
- Questões A021–A030: A021 A021.py; A022 A022.c; A023 A023.java; A024 A024.py; A025 A025.py; A027 A027.c (distratores em A_distratores.py); A028 A028.java e A028.py; A029 A029.c; A030 A030.c; A026 pelas fontes acima.

### NÃO CONFERIDO

- NÃO CONFERIDO: o paralelogramo como símbolo de entrada/saída de dados no fluxograma. As páginas abertas (UFU, UVV, UDESC, UFES) não nomeiam a forma; a UVV usa "entrada manual" e "display", e a UFES diz que as formas variam por dispositivo. O capítulo usa o paralelogramo como "entrada/saída de dados", que é o uso mais comum em apostilas.
- (antes NÃO CONFERIDO; RESOLVIDO em 22/12/2026, ver o fim do arquivo) a frase da JLS 15.21.3 sobre == entre referências e a frase do String.intern() sobre literais "interned" (a página da JLS e a do javadoc cortaram antes dessas seções). O comportamento foi conferido rodando (ver acima).
- NÃO CONFERIDO: a ordem de precedência entre e, ou e xou no VisuAlg. O tutorial da UFPE só diz que "nao" "Tem a maior precedência entre os operadores lógicos"; o documento do IMD lista "E (3), OU (2), NAO (1)" sem explicar se 1 é a maior ou a menor. O capítulo não afirma essa ordem para o VisuAlg; a ordem não > e > ou do capítulo vem da documentação do Python.

### Onde as fontes discordam

- Divisão inteira e resto no pseudocódigo: o guia e muitas bancas usam `div` e `mod`; o tutorial do VisuAlg (UFPE) e o documento do IMD usam `\` para divisão inteira e `MOD` ou `%` para resto. O capítulo mostra `div`/`mod` e avisa da variação.
- Tipos no pseudocódigo: o manual do LSI-USP (https://www.lsi.usp.br/~paiva/algoritmo/Manual%20Visualg.pdf) diz "só existem três tipos de dados" (numerico, literal, logico); o tutorial da UFPE usa inteiro, real, caractere e logico; o documento do IMD diz "três tipos" mas lista quatro. O capítulo usa inteiro, real, caractere e logico.
- Declaração de vetor: o manual do LSI-USP usa "declare <identificador>[<tamanho>]: < tipo >"; UFPE e IMD usam "vetor [1..10] de". O capítulo usa a forma do VisuAlg (UFPE/IMD).

## Fontes do grupo B — capítulos 04, 05 e 06 (questões A031 a A060)

Todas as páginas abaixo foram abertas com WebFetch nesta sessão. Trechos literais curtos.
Código rodado nesta máquina: `code-B/` (Python 3 com `-I`, C com
`gcc -std=c11 -Wall -Wextra -O0`, sem warning, Java 17 com `javac`/`java`).

### 04-modularizacao-e-recursao

- Procedimento e função no VisuAlg — https://sistemas.eel.usp.br/docentes/arquivos/5840003/241/VisuAlg.pdf — "Em alguma parte da função (de modo geral, no seu final), este valor deve ser retornado através do comando retorne."
- Passagem por referência com `var` (VisuAlg/Pascal) — mesma URL — "No VisuAlg, de forma análoga a Pascal, essa passagem é feita através da palavra var na declaração do parâmetro."
- Locais e globais (VisuAlg) — mesma URL — "pode ter suas próprias variáveis (são as variáveis locais), que existem apenas durante sua chamada."
- VisuAlg permite recursão — mesma URL — "A atual versão do VisuAlg permite recursão, isto é, a possibilidade de que um subprograma possa chamar a si mesmo."
- Procedimento = função void em C; void não entra em expressão — https://www.inf.ufpr.br/carmem/ci180/aulas/aula16/07a-Funcoes.pdf — "Como não tem valor de retorno, uma chamada de função void não pode ser usada em expressões ou atribuições."
- Parâmetro × argumento (formal × real) — mesma URL — "Em lista_argumentos, coloca-se a variável, como no caso de passagem por valor:"
- C só passa por valor — https://en.cppreference.com/w/c/language/operator_other — "C function calls are only call-by-value"
- C: referência simulada com ponteiro — https://www.ic.unicamp.br/~ducatte/mc102/aula16.pdf — "Isto é, a função cria uma cópia do endereço da variável correspondente"
- Java: primitivos por valor — https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html — "Primitive arguments, such as an int or a double, are passed into methods by value."
- Java: referências também por valor; campos podem mudar — mesma URL — "Reference data type parameters, such as objects, are also passed into methods by value."
- Python: passagem por atribuição — https://docs.python.org/pt-br/3/faq/programming.html — "Remember that arguments are passed by assignment in Python."
- Python: regra de local × global — mesma URL — "Se uma variável for associada a um valor em qualquer lugar dentro do corpo da função, presume-se que a mesma seja local,"
- Python: UnboundLocalError — mesma URL — "Como a última instrução em foo atribui um novo valor a x, o interpretador a reconhece como uma variável local."
- Pilha de execução: locais, parâmetros e endereço de retorno — https://users.ime.usp.br/~cris/aulas/20_2_122/slides/aula10.pdf — "Para executar um programa, o computador utiliza uma pilha de execução (=execution stack=call stack)."
- Recursão: caso pequeno resolvido direto — https://www.ime.usp.br/~pf/algoritmos/aulas/recu.html — "se a instância em questão for pequena, resolva-a diretamente (use força bruta se necessário);"
- Recursão: instância menor — mesma URL — "cada instância do problema contém uma instância menor do mesmo problema."
- Limite de recursão do Python — https://docs.python.org/pt-br/3/library/sys.html — "Esse limite evita que a recursão infinita cause um estouro da pilha C e falhe o Python."
- Fibonacci (definição) — https://xlinux.nist.gov/dads/HTML/fibonacciNumber.html — "A member of the sequence of numbers such that each number is the sum of the preceding two."
- Memoização — https://xlinux.nist.gov/dads/HTML/memoize.html — "Save (memoize) a computed answer for possible later reuse, rather than recomputing the answer."
- lru_cache e cache — https://docs.python.org/pt-br/3/library/functools.html — "Decorator to wrap a function with a memoizing callable that saves up to the maxsize most recent calls."
- Hanói: regra e 2ⁿ − 1 — https://xlinux.nist.gov/dads/HTML/towersOfHanoi.html — "without putting a larger disk on a smaller one." / "The minimum is 2n-1 moves." (expoente perdido na formatação da página; confirmado por código)
- Recursão de cauda — https://xlinux.nist.gov/dads/HTML/tailRecursion.html — "A special form of recursion where the last operation of a function is a recursive call."
- Recursão de cauda economiza memória — mesma URL — "Although it may not save a lot of run time, it can save a lot of memory."
- Troca por valor × ponteiro: conferido rodando code-B/04-troca.c (saída "valor: x=1 y=2" e "ref:   x=2 y=1").
- Java `1 99 2`: conferido rodando code-B/Cap04Passagem.java.
- Python `1 [1, 2, 3, 4]`: conferido rodando code-B/04-passagem.py.
- Escopo `5 10` / `11 11` e UnboundLocalError: conferido rodando code-B/04-escopo.py.
- Procedimento/função VisuAlg (saída ----- e 7): conferido rodando a tradução code-B/04-modulos-pseudo.py.
- Rastreio de fat(4) e fat(5) = 120: conferido rodando code-B/04-fatorial.py e code-B/04-fatorial.c.
- Nº de chamadas de fib (9, 15, 177, 21891, 2692537) e cache_info com 31 misses: conferido rodando code-B/04-fibonacci.py.
- Potência: 64 × 8 multiplicações com n = 64; n + 1 chamadas: conferido rodando code-B/04-potencia.py e code-B/q04-A040.py.
- Hanói: 7 movimentos listados para n = 3 e 2ⁿ − 1 para n de 1 a 20: conferido rodando code-B/04-hanoi.c e code-B/04-hanoi-capitulo.c.
- Limite 1000 e RecursionError em soma_cauda(5000) (Python não otimiza cauda): conferido rodando code-B/04-cauda.py.
- Questões A032, A033, A034, A035, A036, A038, A040: conferido rodando code-B/q04-A032.c, q04-A033/Teste.java, q04-A034.py, q04-A035.py, q04-A036.c, q04-A038.c, q04-A040.py.

### 05-complexidade-de-algoritmos

- Definição de O — https://xlinux.nist.gov/dads/HTML/bigOnotation.html — "f(n) = O(g(n)) means there are positive constants c and k, such that 0 ≤ f(n) ≤ cg(n) for all n ≥ k."
- c e k fixos — mesma URL — "The values of c and k must be fixed for the function f and must not depend on n."
- O usado como "igual" é abuso; 3n + 4 é O(n²) — mesma URL — "Strictly speaking, 3n + 4 is O(n²), too, but big-O notation is often misused to mean "equal to" rather than "less than"."
- Definição de Ω — https://xlinux.nist.gov/dads/HTML/omegaCapital.html — "f(n) = Ω (g(n)) means there are positive constants c and k, such that 0 ≤ cg(n) ≤ f(n) for all n ≥ k."
- Definição de Θ — https://xlinux.nist.gov/dads/HTML/theta.html — "f(n) = Θ (g(n)) means there are positive constants c1, c2, and k, such that 0 ≤ c1g(n) ≤ f(n) ≤ c2g(n) for all n ≥ k."
- Definição de O em português e tabela de crescimento (lg n, √n, n lg n, n², n³, 2ⁿ) — https://users.ime.usp.br/~coelho/mac0122-2016/slides/01-notacao-assintotica.pdf — "Dizemos que T(n) é O(f(n)) se existem constantes positivas c e n0 tais que"
- Busca sequencial: pior caso compara com todos — https://www.ime.usp.br/~pf/algoritmos/aulas/bubi.html — "No pior caso, x é comparado com cada elemento do vetor"
- Busca sequencial, caso médio — https://xlinux.nist.gov/dads/HTML/linearSearch.html — "Average run time is Θ (n/2) when the item is found."
- Tempo polinomial — https://xlinux.nist.gov/dads/HTML/polynomialtm.html — "When the execution time of a computation, m(n), is no more than a polynomial function of the problem size, n."
- Teorema mestre: forma — https://xlinux.nist.gov/dads/HTML/mastertheorm.html — "A theorem giving a solution in asymptotic terms for recurrence relations of the form T(n) = aT(n/b) + f(n)"
- Teorema mestre: casos — https://www.cs.cornell.edu/courses/cs3110/2009fa/lectures/lec20.html — "The leaves grow at the same rate as f, so the same order of work is done at every level of the tree." (caso 2; casos 1 e 3 e a condição de regularidade af(n/b) ≤ cf(n) com c < 1 na mesma página)
- NP-completo — https://xlinux.nist.gov/dads/HTML/npcomplete.html — "Informally, a problem is NP-complete if answers can be verified quickly,"
- Exemplos NP-completos — mesma URL — "Other well-known NP-complete problems are satisfiability (SAT), traveling salesman,"
- NP-difícil — https://xlinux.nist.gov/dads/HTML/nphard.html — "The complexity class of decision problems that are intrinsically harder than those that can be solved"
- P vs NP em aberto — https://www.claymath.org/millennium/p-vs-np/ — "If it is easy to check that a solution to a problem is correct, is it also easy to solve the problem?" (página marcada como "Unsolved")
- Contagem de passos da soma (n + 1 atribuições): conferido rodando a tradução code-B/05-soma-pseudo.py.
- Laços A a E (16 256 120 5 64; e para n = 1000: 1000, 1000000, 499500, 10, 10000; n = 1024: divide = 11): conferido rodando code-B/05-lacos-capitulo.c e code-B/05-contagem.c.
- ⌊log₂ n⌋ + 1 voltas com n = 1.000.000 → 20 e laço triangular j desde i = n(n + 1)/2: conferido rodando code-B/05-casos.py.
- Busca sequencial 1 / 100 / 50,5 com n = 100: conferido rodando code-B/05-casos.py.
- Valores da tabela de crescimento e tempos a 10⁹ passos/s (2⁵⁰ ≈ 13 dias, 2⁶⁰ ≈ 36,6 anos, 20! ≈ 77 anos): conferido rodando code-B/05-crescimento.py.
- Exemplos do teorema mestre (T(n/2)+1, 2T(n/2)+n, 2T(n/2)+1, 4T(n/2)+n, T(n/2)+n, 2T(n/2)+n²): razões estáveis para n = 2¹⁰, 2¹⁵, 2²⁰, conferido rodando code-B/05-mestre.py.
- Questões A042, A043, A044, A050: conferido rodando code-B/q05-A042.c, q05-A043.c, q05-A044.c, q05-A050/Conta.java.
- NÃO CONFERIDO em fonte textual: "a base do logaritmo não importa no O" (só pela identidade de mudança de base, log_a n = log_b n / log_b a).

### 06-busca-e-ordenacao

- Busca binária exige vetor ordenado — https://www.ime.usp.br/~pf/algoritmos/aulas/bubi.html — "a ideia só funciona porque o vetor está ordenado."
- Busca binária: 1 + lg n no pior caso — mesma URL — "faz exatamente 1 + lg (n) comparações de x com elementos do vetor" ("sendo lg (n) o piso de log n")
- Busca binária (NIST) — https://xlinux.nist.gov/dads/HTML/binarySearch.html — "Search a sorted array by repeatedly dividing the search interval in half."
- Busca binária requer ordem (Unicamp) — https://www.ic.unicamp.br/~zanoni/teaching/mc102/2016-1s/aulas/aula14.pdf — "para utilizar a busca binária, o vetor precisa estar ordenado."
- Sentinela — https://en.wikipedia.org/wiki/Linear_search (apoio) — "the second comparison can be eliminated until the end of the search, making the algorithm faster." Conferido também rodando code-B/06-sentinela.c.
- Bolha — https://xlinux.nist.gov/dads/HTML/bubblesort.html — "Complexity is O(n2) for arbitrary data," "but approaches Θ(n) if the list is nearly in order at the beginning."
- Seleção: ~n²/2 comparações até no melhor caso — https://users.ime.usp.br/~pf/algoritmos/aulas/ordena.html — "também faz cerca de n2/2 comparações no melhor caso"
- Inserção: muito boa em vetor quase ordenado — mesma URL — "(por exemplo, se o vetor já está quase ordenados), o desempenho do algoritmo é muito bom:"
- Inserção (NIST) — https://xlinux.nist.gov/dads/HTML/insertionSort.html — "Run time is O(n2) because of moves."
- Shell sort — https://xlinux.nist.gov/dads/HTML/shellsort.html — "A good series of i values is important to efficiency."
- Shell: não estável e pior caso O(n²) com saltos de Shell — https://www.cs.usfca.edu/~galles/cs245/lecture/lecture10.printable.pdf — "Is Shell Sort stable? No!"
- Shell (apoio) — https://en.wikipedia.org/wiki/Shellsort — "Shellsort using Shell's original gap sequence makes Θ(N2) comparisons in the worst case."
- Mergesort Θ(n log n) — https://xlinux.nist.gov/dads/HTML/mergesort.html — "Run time is Θ(n log n)"
- Mergesort proporcional a n log n — https://users.ime.usp.br/~pf/algoritmos/aulas/mrgsrt.html — "O consumo de tempo do Mergesort é proporcional a n log n"
- Quicksort: pior caso com vetor ordenado — https://users.ime.usp.br/~pf/algoritmos/aulas/quick.html — "Portanto, o algoritmo é linearítmico em média e quadrático no pior caso"
- Quicksort (NIST) — https://xlinux.nist.gov/dads/HTML/quicksort.html — "Quicksort has running time Θ(n²) in the worst case"
- Heapsort O(n log n) no pior caso — https://xlinux.nist.gov/dads/HTML/heapSort.html — "Run time is O(n log n)."
- Heap: pai ≥ filhos — https://www.ime.usp.br/~pf/algoritmos/aulas/hpsrt.html — "Um heap (= monte) é um vetor em que o valor de todo pai é maior ou igual ao valor de cada um de seus dois filhos."
- Heapsort linearítmico mesmo no pior caso — mesma URL — "o Heapsort é linearítmico, mesmo no pior caso."
- Estabilidade (definição) — https://xlinux.nist.gov/dads/HTML/stable.html — "An algorithm where the relative order upon input of items with equal keys is always preserved in the output."
- Inserção e merge estáveis; seleção e quick não — https://math.oxford.emory.edu/site/cs171/stableSorts/ — "Insertion sorts are stable." / "Selection sorts are not stable." / "Quicksort is not stable."
- Bolha estável; heap não — https://www.cse.chalmers.se/edu/year/2015/course/DIT960/solutions/week2/sorting/S4.txt — "Bubble sort: stable" / "Heapsort: not stable"
- In-place — https://xlinux.nist.gov/dads/HTML/inplacesort.html — "A sort algorithm in which the sorted items occupy the same storage as the original ones."
- Contagem — https://xlinux.nist.gov/dads/HTML/countingsort.html — "The first pass counts the occurrences of each key in an auxiliary array,"
- Contagem O(n + r), estável; radix O(d(n + r)); limite Ω(n log n) por comparação — https://stanford-cs161.github.io/winter2026/assets/files/lecture6-notes.pdf — "The worst case run time of Counting sort is O(n + r )," / "The worst case running time of Radix Sort is O(d(n + r ))," / "any correct algorithm (even a randomized one!) will require Ω(n log n) such queries on some input."
- Radix do menos significativo — https://xlinux.nist.gov/dads/HTML/radixsort.html — "beginning with the least significant part of the key."
- Radix precisa de fase estável — https://xlinux.nist.gov/dads/HTML/stable.html — "A radix sort requires each phase to be stable."
- Python: sort estável e Timsort — https://docs.python.org/pt-br/3/howto/sorting.html — "Ordenações são garantidas de serem estáveis."
- Java: Dual-Pivot Quicksort para int[] — https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html — "The sorting algorithm is a Dual-Pivot Quicksort by Vladimir Yaroslavskiy, Jon Bentley, and Joshua Bloch."
- Java: sort de objetos estável (mergesort adaptativo, adaptado do sort do Python) — mesma URL — "This implementation is a stable, adaptive, iterative mergesort that requires far fewer than n lg(n) comparisons"
- C: qsort sem garantia — https://en.cppreference.com/w/c/algorithm/qsort — "Despite the name, neither C nor POSIX standards require this function to be implemented using quicksort"
- Trace da busca binária (meio 5 e 8; buscar 10 → 4 passos) e pior caso ⌊log₂ n⌋ + 1 para n = 1, 2, 3, 7, 8, 10, 15, 16, 100, 1000, 1023, 1024, 10⁶: conferido rodando code-B/06-binaria.py e code-B/06-binaria.c.
- Bolha com flag (2 passadas, 9 comparações): conferido rodando code-B/06-bolha.c.
- Passadas de bolha, seleção, inserção, shell, merge, quick (Lomuto), heap, contagem e radix; contagens com n = 10 (9/45); quick n = 1000 ordenado 499.500 e embaralhado 11.874; shell no ordenado ~ n log n; teste de estabilidade com pares: conferido rodando code-B/06-ordenacao.py (os SVG foram gerados por code-B/util-gera-svg06.py e util-gera-bin.py a partir desses resultados).
- Questões A051, A052, A053, A056, A059: conferido rodando code-B/q06-A051.py, q06-A052.py, q06-A053.c, q06-A056.c, q06-A059.c. A055 usa a contagem de 06-ordenacao.py.

### Onde as fontes discordam ou exigem cuidado

- Fibonacci: o NIST começa em F(1) = F(2) = 1; a documentação do Python (e o capítulo) usa fib(0) = 0 e fib(1) = 1. Mesma sequência, índices deslocados.
- Busca sequencial, caso médio: o NIST escreve Θ(n/2); a conta exata com chave presente e posições equiprováveis é (n + 1)/2 (conferido rodando).
- NP-difícil: o NIST define como problemas "intrinsically harder" que os de NP; os livros-texto usuais dizem "pelo menos tão difícil quanto" os NP-completos. O capítulo usa a forma usual.
- Hanói: a página do NIST mostra "2n-1" por perda do expoente na formatação; o valor 2ⁿ − 1 foi confirmado por código.
- Mergesort: as páginas do IME-USP e do NIST não afirmam a estabilidade; ela vem da Emory e da Chalmers (estável se o empate pegar a metade esquerda).

## Fontes do grupo C (capítulos 07, 08 e 09; questões A061 a A090)

Todas as páginas abaixo foram abertas com WebFetch nesta sessão (15/12/2026). Observação: para várias
páginas a ferramenta informou "stored copy" (cópia guardada pela própria ferramenta, com data de coleta
entre set. e dez. de 2026), e não a página ao vivo. Não usei cache nem arquivo da web por conta própria.
Os trechos são literais como a ferramenta os devolveu; onde a ferramenta só resumiu, está marcado.
Perto do fim, o limite de buscas por hora da ferramenta acabou; o que dependia dessas buscas foi
retirado do texto ou ficou marcado como NÃO CONFERIDO.

Todo código e toda saída citados estão em `code-C/`; as saídas reais estão em `code-C/saidas.txt`.
Programas em C com `malloc` foram rodados também com `valgrind --leak-check=full` sem erro nem vazamento
(c07_lista.c, c08_percursos.c, c09_encadeamento.c, q_ch08.c, q_A086.c). O q_A070.c é o código ERRADO
da questão A070, rodado de propósito: o gcc avisa use-after-free e o valgrind acusa "Invalid read".

### 07-listas-pilhas-e-filas

- TAD — https://xlinux.nist.gov/dads/HTML/abstractDataType.html — "A set of data values and associated operations that are precisely specified independent of any particular implementation."
- Ponteiro e & — https://users.ime.usp.br/~pf/algoritmos/aulas/pont.html — "é um tipo especial de variável que armazena um endereço." / "O endereço de uma variável é dado pelo"
- *p e NULL — mesma página — "é o valor da variável apontada por" / "que é um endereço "inválido"."
- `p->campo` equivale a `(*p).campo` — NÃO CONFERIDO em fonte (a página do IME não cobre `->`); conferido rodando code-C/c07_lista.c.
- malloc — https://users.ime.usp.br/~pf/algoritmos/aulas/aloca.html — "aloca espaço para um bloco de bytes consecutivos na memória RAM" / "malloc não consegue alocar mais espaço e devolve NULL"
- free e sizeof — mesma página — "A função free desaloca a porção de memória alocada por malloc." / "convém usar o operador sizeof, que diz quantos bytes o objeto em questão tem"
- malloc/free (C) — https://en.cppreference.com/w/c/memory/malloc — "On failure, returns a null pointer." / "To avoid a memory leak, the returned pointer must be deallocated with free() or realloc()."
- Uso após free e free duplo — https://en.cppreference.com/w/c/memory/free — "The behavior is undefined if after `free()` returns, an access is made through the pointer `ptr`" / "The behavior is undefined if the memory area referred to by `ptr` has already been deallocated"
- Lista encadeada — https://www.ime.usp.br/~pf/algoritmos/aulas/lista.html — "é uma sequência de células;" / "cada célula contém um objeto" / "e o endereço da célula seguinte."
- Nó cabeça — mesma página — "dizemos que a primeira célula é a cabeça (= head cell = dummy cell)"
- Inserção/remoção só trocam ponteiros — mesma página — "Simples e rápido!" / "basta mudar o valor de um ponteiro."
- Dupla e circular — mesma página — "Você pode também ter uma lista duplamente encadeada:"; https://xlinux.nist.gov/dads/HTML/circularlist.html — "A variant of a linked list in which the nominal tail is linked to the head."
- Pilha LIFO — https://www.ime.usp.br/~pf/algoritmos/aulas/pilha.html — "o primeiro objeto a ser inserido na pilha é o último a ser removido." ; https://xlinux.nist.gov/dads/HTML/stack.html — "A collection of items in which only the most recently added item may be removed." / "Basic operations are push and pop."
- Pilha em vetor com t — pilha.html — "O índice t indica a primeira posição vaga do vetor" / "A pilha está vazia se t vale 0 e cheia se t vale N."
- Parênteses — pilha.html — "parênteses e colchetes são fechados na ordem inversa àquela em que foram abertos"
- Pós-fixa — pilha.html — "os operadores são escritos depois dos operandos." ; avaliação (5 3 2 * + 4 - = 7) conferida rodando code-C/c07_posfixa.py
- Pilha de execução — pilha.html — "usa uma pilha de execução."
- Desfazer e botão voltar como exemplos de pilha — NÃO CONFERIDO em fonte (exemplo ilustrativo).
- Fila FIFO — https://www.ime.usp.br/~pf/algoritmos/aulas/fila.html — "o primeiro objeto inserido na fila é também o primeiro a ser removido." ; https://xlinux.nist.gov/dads/HTML/queue.html — "Basic operations are add (to the tail) or enqueue and delete (from the head) or dequeue."
- Fila circular, uma posição livre — fila.html — "A posição anterior a p ficará sempre desocupada para que possamos distinguir uma fila cheia de uma vazia." ; conferido rodando code-C/c07_fila_circular.c
- Fila e distâncias em grafo — fila.html — "A ideia de fila aparece naturalmente no cálculo de distâncias em um grafo."
- Deque — https://xlinux.nist.gov/dads/HTML/deque.html — "A data structure in which items may be added to or deleted from the head or the tail."
- Fila de prioridade — https://xlinux.nist.gov/dads/HTML/priorityque.html — "An abstract data type to efficiently support finding the item with the highest priority across a series of operations." (a página diz que pode ser implementada com heap)
- Heap: O(log n) — https://users.ime.usp.br/~pf/estruturas-de-dados/aulas/priority.html — "cada remoção do máximo faz no máximo 2 lg N comparações."
- deque O(1) e list pop(0) O(n) — https://docs.python.org/pt-br/3/library/collections.html — "com aproximadamente o mesmo desempenho O(1) em qualquer direção." / "sujeitam a custos de movimentação de memória O(n) para as operações pop(0) e insert(0, v)"
- Lista como pilha e deque como fila — https://docs.python.org/pt-br/3/tutorial/datastructures.html — "porém, listas não são eficientes para esta finalidade." / "Para implementar uma fila, use a classe collections.deque"
- heapq tira o menor — https://docs.python.org/pt-br/3/library/heapq.html — "A propriedade interessante de um heap é que a[0] é sempre seu menor elemento."
- ArrayDeque × Stack/LinkedList — https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ArrayDeque.html — "This class is likely to be faster than Stack when used as a stack, and faster than LinkedList when used as a queue."
- Saídas do capítulo: conferido rodando code-C/c07_ponteiros.c, c07_lista.c, c07_fila_circular.c, c07_parenteses.py, c07_posfixa.py, c07_deque_prioridade.py, C07Pilha.java.
- Custo de list.insert(0)/pop(0) — https://docs.python.org/3/builtins/time-complexity.html — "operating at the end of the list moves nothing and is O(1)" (o pior caso, índice 0, move o resto da lista).
- Questões A062, A063, A064, A065, A068, A070: conferido rodando code-C/q_A062.c, q_A063.py, q_A064.c, q_A065.c, Q_A068.java, q_A070.c.

### 08-arvores

- Árvore binária, raiz, folha — https://users.ime.usp.br/~pf/algoritmos/aulas/bint.html — "Uma folha (= leaf) é um nó que não tem filho algum."
- Profundidade — bint.html — "a profundidade de s é o comprimento do único caminho que vai de r até s."
- Altura — bint.html — "a altura de x é o número de passos no mais longo caminho que leva de x até uma folha." / "A altura (= height) de uma árvore é a altura da raiz da árvore."
- Altura entre lg n e n − 1 — bint.html — "Se a árvore tem n nós então" (seguido de lg(n) ≤ h ≤ n−1, em fórmula)
- Percursos — bint.html — "esquerda-raiz-direita, ou e-r-d, também conhecida como inorder traversal" / "a varredura r-e-d, que percorre a árvore em ordem raiz-esquerda-direita." / "a varredura e-d-r, que percorre a árvore em ordem esquerda-direita-raiz."
- Em nível — https://xlinux.nist.gov/dads/HTML/levelOrderTraversal.html — "Process all nodes of a tree by depth: first the root, then the children of the root, etc." (uso de fila: conferido rodando code-C/c08_percursos.c)
- Completa — https://xlinux.nist.gov/dads/HTML/completeBinaryTree.html — "A binary tree in which every level (depth), except possibly the deepest, is completely filled." / "Some authors call perfect binary trees "complete"."
- Estritamente binária (full) — https://xlinux.nist.gov/dads/HTML/fullBinaryTree.html — "in which each node has exactly zero or two children" (a página registra que alguns autores chamam de "full" a árvore perfeita)
- Terminologia varia — https://en.wikipedia.org/wiki/Binary_tree (apoio) — "Tree terminology is not well-standardized and therefore may vary among examples in the available literature."
- 2^k nós no nível k e 2^(h+1) − 1 até a altura h — conferido rodando code-C/c08_heap.py (as fórmulas da Wikipedia se perderam na extração).
- ABB: em ordem crescente — https://users.ime.usp.br/~pf/algoritmos/aulas/binst.html — "das chaves é crescente" (a ordem e-r-d)
- Busca e inserção — binst.html — "No pior caso, a busca consome tempo proporcional à altura da árvore." / "O novo nó será uma folha da árvore resultante"
- Remoção com sucessor — https://users.ime.usp.br/~pf/estruturas-de-dados/aulas/st-bst-more-ops.html — "Remover um nó que tem 2 filhos é mais difícil. Ideia: troque o nó pelo seu sucessor (que é o menor nó na subárvore direita)."
- Remoção com antecessor — binst.html — "nó anterior à raiz na ordem e-r-d assuma o papel de raiz"
- AVL — https://xlinux.nist.gov/dads/HTML/avltree.html — "where the height of the two subtrees (children) of a node differs by at most one." / "If necessary, the tree is rebalanced after insertions or deletions using rotations." / "Look-up, insertion, and deletion are O(log n), where n is the number of nodes in the tree."
- Rotação — https://xlinux.nist.gov/dads/HTML/rotation.html — "To switch children and parents among two or three adjacent nodes to restore balance to a tree."
- Casos LL, RR (simples) e LR, RL (dupla) — https://en.wikipedia.org/wiki/AVL_tree (apoio; a ferramenta resumiu sem trecho literal desta parte) ; regra dos sinais e todas as pré-ordens conferidas rodando code-C/c08_avl.py.
- Heap em vetor base 1 — https://www.ime.usp.br/~pf/algoritmos/aulas/hpsrt.html — "o pai de qualquer índice f é f/2" / "o filho esquerdo de um índice p é 2p" / "o filho direito de p é 2p+1"
- Heap base 0 — https://docs.python.org/pt-br/3/library/heapq.html — "Heaps são arrays para os quais a[k] <= a[2*k+1] e a[k] <= a[2*k+2] para todos k, contando elementos de 0."
- heapify em tempo linear — heapq (resumo da ferramenta: "converts a list to a min-heap in place, in linear time"; sem trecho literal em português).
- Inserção no heap O(log n) — priority.html (IME) — "cada remoção do máximo faz no máximo 2 lg N comparações." (inserção: no máximo 1 + lg N comparações, segundo a mesma página)
- Árvore B — https://xlinux.nist.gov/dads/HTML/btree.html — "A balanced search tree in which every node has between ⌈ m/2⌉ and m children, where m>1 is a fixed integer." / "The root may have as few as 2 children." / "This is a good structure if much of the tree is in slow memory (disk)"
- Árvore B em bancos e arquivos — https://www.ime.usp.br/~pf/estruturas-de-dados/aulas/B-trees.html — "Árvores B são a estrutura subjacente a muitos sistemas de arquivos e bancos de dados." / "perfeitamente balanceada"
- PostgreSQL — https://www.postgresql.org/docs/current/indexes-types.html — "By default, the CREATE INDEX command creates B-tree indexes, which fit the most common situations."
- Saídas do capítulo: conferido rodando code-C/c08_percursos.c, c08_bst_remocao.py, c08_avl.py, c08_heap.py.
- Questões A071, A072, A074, A080: conferido rodando code-C/q_ch08.c; A075: q_A075.py (usa a AVL de c08_avl.py); A078: q_A078.c; A073 e A076: code-C/q_A073_A076.py (A076: vetor verificado como max-heap).

### 09-tabelas-hash

- Função de espalhamento e colisão — https://users.ime.usp.br/~pf/algoritmos/aulas/hash.html — "é chamada função de espalhamento (= hash function)" / "Se a função de espalhamento levar duas chaves no mesmo índice, teremos uma colisão."
- Divisão com m primo — hash.html — "pois isso tende a reduzir o número de colisões." ; https://www.ime.usp.br/~pf/estruturas-de-dados/aulas/st-hash.html — "Em hashing modular, é bom que M seja primo"
- Multiplicação — https://xlinux.nist.gov/dads/HTML/multiplicationMethod.html — "h(k) = ⌊ m(k A (mod 1))⌋" / "A is an irrational number (or an approximation thereto) 0 < A < 1." ; valores 12, 6 e 0 conferidos rodando code-C/c09_multiplicacao.py
- Encadeamento separado — https://xlinux.nist.gov/dads/HTML/separateChaining.html — "A scheme in which each position in the hash table has a list to handle collisions." ; hash.html — "podem ser resolvidas por meio de listas encadeadas"
- Endereçamento aberto / sondagem linear — https://xlinux.nist.gov/dads/HTML/linearprobng.html — "a hash table in which a collision is resolved by putting the item in the next empty place in the array following the occupied place."
- Intervalos linear, quadrática, duplo — https://en.wikipedia.org/wiki/Open_addressing (apoio) — "the interval between probes is fixed — often set to 1." / "the interval between probes is fixed for each record but is computed by another hash function."
- Quadrática — https://xlinux.nist.gov/dads/HTML/quadraticprb.html — "The space between places in the sequence increases quadratically."
- Hash duplo — https://xlinux.nist.gov/dads/HTML/doublehashng.html — "searching the table for an empty place at intervals given by a different hash function."
- Agrupamento primário — https://xlinux.nist.gov/dads/HTML/primaryClustering.html — "The tendency for some collision resolution schemes to create long runs of filled slots" ; linearprobng.html — "Even with a moderate load factor, primary clustering tends to slow retrieval."
- (antes NÃO CONFERIDO; já resolvido pelo revisor R2 com o NIST, ver REVISAO.md) o nome "agrupamento secundário" para a sondagem quadrática (a busca da entrada do NIST bateu no limite de buscas da ferramenta). O fato em si (chaves com o mesmo h seguem a mesma sequência quadrática) decorre da fórmula e aparece na saída de code-C/c09_sondagem.py. Usado no capítulo 09 e no comentário da A090.
- Fator de carga — https://xlinux.nist.gov/dads/HTML/loadfactor.html — "The number of elements in a hash table divided by the number of slots." ; st-hash.html — "N/M : fator de carga (load factor)"
- α ≤ 1/2 na sondagem linear — st-hash.html — "Convém manter α ≤ 1/2 (ou seja, N ≤ M/2)."
- Redimensionar para cerca do dobro — hash.html — "escolhendo um novo valor de M que seja aproximadamente o dobro do anterior"
- α como tamanho médio das listas no encadeamento — hash.html (IME) usa n / M para estimar o comprimento médio das listas (resumo da ferramenta; sem trecho literal).
- Remoção com marcador — https://xlinux.nist.gov/dads/HTML/hashtabdelet.html — "If it uses open addressing, mark the item "deleted" for future reuse." ; Open_addressing (Wikipedia, apoio) — "else lookups will terminate before finding the record." ; conferido rodando code-C/c09_remocao.py
- Médio O(1), pior O(n) — https://docs.python.org/3/builtins/time-complexity.html — "In the worst case, when every key hashes to the same value, each of the O(1) operations below instead takes O(n) time."
- HashMap — https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashMap.html — "Constructs an empty HashMap with the default initial capacity (16) and the default load factor (0.75)." / "This class makes no guarantees as to the order of the map." / tabela refeita com "approximately twice the number of buckets"
- equals/hashCode — https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html — "If two objects are equal according to the equals method, then calling the hashCode method on each of the two objects must produce the same integer result."
- record gera equals e hashCode — (antes NÃO CONFERIDO; RESOLVIDO em 22/12/2026 pela JLS §8.10.3, ver o fim do arquivo) (a busca na página Record bateu no limite); conferido rodando code-C/C09Hash.java (a busca por um record novo e igual achou "Pelotas"). O `null` do Cpf sem hashCode é o resultado da execução; depende do hashCode de identidade e, em tese, poderia coincidir.
- Chave hasheável — https://docs.python.org/pt-br/3/glossary.html — "Um objeto é hasheável se tem um valor de hash que nunca muda durante seu ciclo de vida" / "contêineres mutáveis (tais como listas ou dicionários) não são"
- Chaves imutáveis e ordem de inserção do dict — https://docs.python.org/pt-br/3/tutorial/datastructures.html — "dicionários são indexados por chaves (keys), que podem ser de qualquer tipo imutável" / "na ordem de inserção"
- hashlib — https://docs.python.org/pt-br/3/library/hashlib.html — "Estão incluídos os algoritmos de hash seguros FIPS SHA224, SHA256, SHA384 e SHA512"
- Saídas do capítulo: conferido rodando code-C/c09_sondagem.py, c09_encadeamento.c, c09_remocao.py, c09_multiplicacao.py, C09Hash.java.
- Questões A081 a A084 e A087: conferido rodando code-C/q_ch09.py; A086: q_A086.c; A088: Q_A088.java; A089: q_A089.py.

### Onde as fontes discordam

- Nome da árvore em que todo nó tem 0 ou 2 filhos: o NIST chama de "full" (ou "proper"); outros autores usam "full" para a árvore perfeita, e alguns chamam a perfeita de "complete". O capítulo usa "estritamente binária", "completa" e "cheia (perfeita)" e avisa para seguir a definição do enunciado.
- Remoção na ABB com dois filhos: o IME (algoritmos/binst) usa o antecessor; o IME (estruturas-de-dados) e Hibbard usam o sucessor. O capítulo apresenta o sucessor e cita o antecessor como alternativa; a A074 diz no enunciado qual usar.
- Fator de balanceamento: o capítulo usa esquerda − direita; parte da literatura usa direita − esquerda (sinal invertido).
- Nível/altura: aqui raiz no nível 0 e folha com altura 0 (convenção do IME); há bancas que começam em 1. As questões A073 e A079 fixam a convenção no enunciado.
- Árvore B: o NIST define pela quantidade de filhos (entre ⌈m/2⌉ e m); outros textos definem a ordem pela quantidade de chaves.

## Fontes do grupo D (capítulos 10, 11 e 12; questões A091 a A120)

Páginas abertas com WebFetch nesta sessão (15/12/2026). Os endereços www.ime.usp.br/~pf/... redirecionam para users.ime.usp.br/~pf/...; os trechos abaixo vêm do endereço final.

### 10-grafos

- Grafo, arcos, aresta = par de arcos antiparalelos — https://users.ime.usp.br/~pf/algoritmos_para_grafos/aulas/graphs.html — "Cada arco é um par ordenado de vértices." / "diremos que cada par de arcos antiparalelos é uma aresta."
- Grau de saída — mesma página — "o número de arcos que saem do vértice."
- Esparso × denso — mesma página — "Um grafo é esparso se seu número de arcos é da mesma ordem que V." / "Um grafo é denso se tem muitos arcos em relação ao seu número de vértices."
- Soma dos graus = 2E — https://users.ime.usp.br/~pf/teoriadosgrafos/texto/TeoriaDosGrafos.pdf — "Em todo grafo, a soma dos graus dos vértices é igual ao dobro do número de arestas."
- Número par de vértices de grau ímpar — mesmo PDF (exercício E 1.20) — "Mostre que todo grafo tem um número par de vértices de grau ímpar."
- Matriz de adjacência — https://xlinux.nist.gov/dads/HTML/adjacencyMatrixRep.html — "where the entry at (i,j) is 1 if there is an edge from vertex i to vertex j; otherwise the entry is 0."
- Listas de adjacência — https://xlinux.nist.gov/dads/HTML/adjacencyListRep.html — "A representation of a directed graph with n vertices using an array of n lists of vertices."
- Espaço V² × V + E, listas para esparso — https://users.ime.usp.br/~pf/algoritmos_para_grafos/aulas/graphdatastructs.html — "O espaço ocupado por uma matriz de adjacências é proporcional a V2" / "Para grafos esparsos, listas de adjacência ocupam menos espaço que uma matriz de adjacências."
- BFS usa fila — https://xlinux.nist.gov/dads/HTML/breadthfirst.html — "This is typically implemented with a queue."
- BFS fila × DFS pilha; custo — https://users.ime.usp.br/~pf/algoritmos_para_grafos/aulas/bfs.html — "A BFS usa uma fila (de vértices), enquanto a DFS usa uma pilha." / "o consumo total de tempo é proporcional a V + A no pior caso" (listas); V² com matriz.
- BFS ligada a distância e caminho mínimo — mesma página — "intimamente relacionada com os conceitos de distância e caminho mínimo."
- DFS recursiva — https://xlinux.nist.gov/dads/HTML/depthfirst.html — "This is easily implemented with recursion."
- DFS custo — https://users.ime.usp.br/~pf/algoritmos_para_grafos/aulas/dfs.html — "cada arco é examinado uma só vez" (V + A com listas; V² com matriz).
- DAG — https://xlinux.nist.gov/dads/HTML/directAcycGraph.html — "A directed graph with no path that starts and ends at the same vertex."
- Ordenação topológica — https://xlinux.nist.gov/dads/HTML/topologicalSort.html — "To arrange items when some pairs of items have no comparison, that is, according to a partial order."
- Remoção de fontes; sem numeração topológica se sobrar vértice — https://users.ime.usp.br/~pf/algoritmos_para_grafos/aulas/topo-graphs.html — "Remova uma fonte do grafo; depois remova uma fonte do grafo resultante; e assim sucessivamente." / "Grafos topológicos não têm ciclos."
- Dijkstra: uma origem, pesos não negativos, O(V²) — https://xlinux.nist.gov/dads/HTML/dijkstraalgo.html — "An algorithm to find the shortest paths from a single source vertex to all other vertices in a weighted, directed graph." / "All weights must be nonnegative."
- Dijkstra com heap — https://users.ime.usp.br/~pf/algoritmos_para_grafos/aulas/dijkstra.html — "consumirá tempo proporcional a (V+A) log V no pior caso."
- Dijkstra erra com custo negativo — mesma página (exercício) — "Mostre que o algoritmo de Dijkstra pode produzir resultados errados se o grafo tiver arcos de custo negativo"; o exemplo A→B 2, A→C 3, C→B −2 foi conferido rodando code-D/10-grafos-negativo.py.
- Bellman-Ford: V−1 passadas, ciclo negativo, O(VE) — https://xlinux.nist.gov/dads/HTML/bellmanford.html — "Weights may be negative." / "It then does V-1 passes (V is the number of vertices) over all edges relaxing" / "The time complexity is O(VE)"
- Bellman-Ford anuncia ciclo negativo — https://users.ime.usp.br/~pf/algoritmos_para_grafos/aulas/bellman-ford.html — "ou anunciará que o grafo tem um ciclo negativo"
- Árvore geradora mínima — https://xlinux.nist.gov/dads/HTML/minimumSpanningTree.html — "A minimum-weight tree in a weighted graph which contains all of the graph's vertices."
- Prim — https://xlinux.nist.gov/dads/HTML/primJarnik.html — "At each step add a least edge between any vertex not in the tree and any vertex in the tree."
- Prim com heap — https://www.ime.usp.br/~pf/algoritmos_para_grafos/aulas/prim.html — "consome tempo proporcional a(V+E) log V no pior caso" / a versão ingênua "é quadrática".
- Kruskal — https://xlinux.nist.gov/dads/HTML/kruskalsalgo.html — "repeatedly adds the shortest edge in the graph" / "whose vertices are in different partial minimum spanning trees."
- Kruskal: ordenar e pular circuito; E log V — https://users.ime.usp.br/~pf/algoritmos_para_grafos/aulas/kruskal.html — "basta colocar as arestas em ordem crescente de custo e então examinar cada aresta uma só vez" / "o algoritmo consome tempo proporcional a E log V no pior caso"
- Ordens de BFS e DFS do capítulo: conferido rodando code-D/10-grafos-bfs.py, 10-grafos-dfs.py e 10-cap-bfs-dfs.py.
- Distâncias de Dijkstra (A0 C2 B3 D8 E9 F12) e árvore de caminhos mínimos: conferido rodando code-D/10-grafos-dijkstra.py, 10-cap-dijkstra.py e 10-grafos-dijkstra-arvore.py.
- AGM de peso 13 (Kruskal e Prim): conferido rodando code-D/10-grafos-agm.py.
- Kahn e detecção de ciclo: conferido rodando code-D/10-cap-kahn.py.
- Matriz em C (graus de entrada e saída): conferido rodando code-D/10-cap-matriz.c.
- Questões: A092, A093, A100 conferidas rodando code-D/q-A092.c, q-A093.c, q-A100.c; A092 a A095 (alternativas erradas) com code-D/q-A09x-verifica.py; A097 com code-D/q-A097.py.
- (antes NÃO CONFERIDO; RESOLVIDO em 22/12/2026, ver o fim do arquivo) "árvore com V vértices tem exatamente V − 1 arestas" (nenhuma das páginas abertas traz a frase; os exemplos rodados dão 5 arestas para 6 vértices). Base das questões A095 e A099.
- (antes NÃO CONFERIDO; RESOLVIDO em 22/12/2026, ver o fim do arquivo) equivalência O(E log E) = O(E log V) para Kruskal (dedução: E ≤ V², logo log E ≤ 2 log V).

### 11-orientacao-a-objetos-na-pratica

- Ligação com a apostila 08: conteúdo lido com git show origin/apostila/08-engenharia-software:apostilas/08-engenharia-software/capitulos/07-orientacao-a-objetos-e-padroes.html.
- this e this(...) — https://docs.oracle.com/javase/tutorial/java/javaOO/thiskey.html — "Within an instance method or a constructor, this is a reference to the current object" / "If present, the invocation of another constructor must be the first line in the constructor."
- super(...) na primeira linha, super() implícito, encadeamento — https://docs.oracle.com/javase/tutorial/java/IandI/super.html — "Invocation of a superclass constructor must be the first line in the subclass constructor." / "the Java compiler automatically inserts a call to the no-argument constructor of the superclass." / "It is called constructor chaining"
- Regra antiga × JDK 25 (instruções antes de super) — https://openjdk.org/jeps/513 — "allow statements to appear before an explicit constructor invocation, i.e., super(...) or this(...)" (release 25). O capítulo afirma a regra só para o Java 17.
- Tabela de acesso — https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html — "If a class has no modifier (the default, also known as package-private), it is visible only within its own package" (tabela public/protected/no modifier/private × Class/Package/Subclass/World).
- private não é herdado; cast; instanceof; ClassCastException em execução — https://docs.oracle.com/javase/tutorial/java/IandI/subclasses.html — "A subclass does not inherit the private members of its parent class." / "This cast inserts a runtime check" / "You can make a logical test as to the type of a particular object using the instanceof operator."
- static e final — https://docs.oracle.com/javase/tutorial/java/javaOO/classvars.html — "Every instance of the class shares a class variable" / "class methods cannot use the this keyword as there is no instance for this to refer to." / "By convention, the names of constant values are spelled in uppercase letters."
- final em método e classe — https://docs.oracle.com/javase/tutorial/java/IandI/final.html — "the method cannot be overridden by subclasses" / "A class that is declared final cannot be subclassed."
- Invocação virtual (ligação dinâmica) — https://docs.oracle.com/javase/tutorial/java/IandI/polymorphism.html — "It does not call the method that is defined by the variable's type."
- Classe abstrata — https://docs.oracle.com/javase/tutorial/java/IandI/abstract.html — "Abstract classes cannot be instantiated, but they can be subclassed."
- equals, hashCode, toString — https://docs.oracle.com/javase/tutorial/java/IandI/objectclass.html — "The equals() method provided in the Object class uses the identity operator (==)" / "If you override equals(), you must override hashCode() as well." / "if two objects are equal, their hash code must also be equal."
- Java passa referência por valor — https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html — "Reference data type parameters, such as objects, are also passed into methods by value."
- Agregação × composição — https://www.facom.ufu.br/~rpimentel/files/facom39502-2023-2/facom39502.rel.pdf (slides de POO, UFU) — "relacionamento todo-parte em que as partes não podem existir independentes do todo" / "associação representada com um losango sólido do lado todo"
- Python: __init__, self, privado, name mangling, variável de classe — https://docs.python.org/pt-br/3/tutorial/classes.html — "o processo de instanciação automaticamente invoca __init__()" / "o identificador self não é uma palavra reservada" / "é textualmente substituído por _classname__spam"
- super() e property em Python — https://docs.python.org/pt-br/3/library/functions.html — "Retorna um objeto proxy que delega chamadas de método a uma classe pai ou irmão do type." / "Retorna um atributo de propriedade."
- Saídas do capítulo conferidas rodando: code-D/11/cap0 (construtores), cap2 (static/final), cap4 (composição), cap5 (ligação dinâmica, atributo escondido, static, ClassCastException), cap7 (abstrata/interface), cap9 (equals/hashCode), cap10 (passagem), cap-servidor.py (Python). Afirmações de compilação conferidas em code-D/11/extra (this e super juntos, método de interface sem public, new de classe abstrata, final List com add) e code-D/11/qA102 (pacote × subclasse). "Sem hashCode o HashSet fica com 2": code-D/11/qA105. Python sem super().__init__: code-D/11/semsuper.py.
- Questões A101, A103, A104, A106, A110: conferidas rodando code-D/11/qA101, qA103, qA104, qA106, qA110; A102 com qA102; A105 com qA105; A109 com qA109 e qA109b.
- NÃO CONFERIDO com fonte: "se você não escreve nenhum construtor, o Java cria um construtor padrão" (o tutorial de super.html só fala da chamada implícita); "todo método de interface é público" foi conferido só pela mensagem do compilador ("attempting to assign weaker access privileges; was public").

### 12-paradigmas-linguagens-e-excecoes

- Procedural, declarativo (SQL), OO (Smalltalk, Java), funcional (ML, Haskell), multiparadigma (Lisp, C++, Python) — https://docs.python.org/pt-br/3/howto/functional.html — "C, Pascal, e mesmo o Unix shells são linguagens procedurais." / "O SQL é o idioma declarativo com o qual provavelmente você está familiarizado" / "Smalltalk e Java são linguagens orientadas a objetos." / "Lisp, C++ e Python são multiparadigmas"
- Função pura — mesma página — "As funções que não têm efeitos colaterais são chamadas puramente funcionais."
- reduce e lambda — mesma página — "functools.reduce(func, iter, [initial_value]) cumulatively performs an operation on all the iterable’s elements" / "creates an anonymous function that returns the value of the expression"
- Lógico: Prolog, fatos, regras, consultas — https://www.cs.uaf.edu/~chappell/class/2026_spr/cs331/read/prolog_quick.html (Univ. do Alasca Fairbanks) — "Prolog is a logic programming language" / "a Prolog program consists of facts and rules." / "Program execution is driven by a query"
- Python interpretado, tipagem dinâmica, vários paradigmas — https://docs.python.org/pt-br/3/faq/general.html — "O Python é uma linguagem de programação interpretada, interativa e orientada a objetos." / "tipagem dinâmica"
- Bytecode do CPython e .pyc — https://docs.python.org/pt-br/3/glossary.html — "O código-fonte Python é compilado para bytecode, a representação interna de um programa em Python no interpretador CPython."
- javac, .class, bytecode, JVM, mesmo .class em vários SO — https://docs.oracle.com/javase/tutorial/getStarted/intro/definition.html — "Those source files are then compiled into .class files by the javac compiler." / "it instead contains bytecodes — the machine language of the Java Virtual Machine" / "recompiling (to native code) frequently used sections of code."
- HotSpot interpreta e compila pontos quentes — https://docs.oracle.com/en/java/javase/17/vm/java-virtual-machine-technology-overview.html — "A standard interpreter is used to launch the applications." / "The Java HotSpot VM compiles the performance-critical portions of the code"
- Termo JIT na HotSpot — https://docs.oracle.com/en/java/javase/11/vm/java-hotspot-virtual-machine-performance-enhancements.html — "Though just-in-time (JIT) compilers are fast, it takes time to compile large Java programs."
- Imutável, mutável, hasheável — https://docs.python.org/pt-br/3/glossary.html — "Objetos imutáveis incluem números, strings e tuplos." / "contêineres mutáveis (tais como listas ou dicionários) não são"
- map e filter devolvem iteradores — https://docs.python.org/pt-br/3/library/functions.html — "Devolve um iterador que aplica function para cada item de iterable"
- Lambda Java e interface funcional; filter/map — https://docs.oracle.com/javase/tutorial/java/javaOO/lambdaexpressions.html — "A functional interface is any interface that contains only one abstract method." / "The operations filter, map, and forEach are aggregate operations."
- Exceções verificadas e não verificadas — https://docs.oracle.com/javase/tutorial/essential/exceptions/catchOrDeclare.html — "Checked exceptions are subject to the Catch or Specify Requirement." / "Errors and runtime exceptions are collectively known as unchecked exceptions."
- throw e hierarquia Throwable — https://docs.oracle.com/javase/tutorial/essential/exceptions/throwing.html — "Throwable has two direct descendants: Error and Exception." / "The throw statement requires a single argument: a throwable object."
- throws — https://docs.oracle.com/javase/tutorial/essential/exceptions/declaring.html — "The throws clause comprises the throws keyword followed by a comma-separated list of all the exceptions thrown by that method."
- finally — https://docs.oracle.com/javase/tutorial/essential/exceptions/finally.html — "The finally block always executes when the try block exits." / "The finally block may not execute if the JVM exits while the try or catch code is being executed."
- catch e o primeiro compatível — https://docs.oracle.com/javase/tutorial/essential/exceptions/catch.html — "the handler is the first one in the call stack whose ExceptionType matches the type of the exception thrown."
- Python try/except/else/finally/raise — https://docs.python.org/pt-br/3/tutorial/errors.html — "É útil para um código que precisa ser executado se nenhuma exceção foi levantada." / "A instrução raise permite ao programador forçar a ocorrência de um determinado tipo de exceção."
- List, Set, Map genéricos — https://docs.oracle.com/javase/tutorial/collections/interfaces/index.html — "Set — a collection that cannot contain duplicate elements." / "A Map cannot contain duplicate keys" / "all the core collection interfaces are generic."
- tuple imutável, set sem repetidos, chave de dict imutável — https://docs.python.org/pt-br/3/tutorial/datastructures.html — "Um conjunto é uma coleção desordenada de elementos, sem elementos repetidos." / "dicionários são indexados por chaves (keys), que podem ser de qualquer tipo imutável"
- Saídas do capítulo conferidas rodando: code-D/12/cap/tip.c, func.py, f/F.java, e/Excecoes.java, exc.py, c/C.java, col.py; tipagem em code-D/12/tipagem.py, tipagem.c, Tipagem.java (erro de compilação) e node -e para JavaScript (1 + '1' dá 11; '5' * 2 dá 10); hierarquia de exceções em code-D/12/hier/Hier.java; erro checked em code-D/12/checked; ordem dos catch em code-D/12/ordem; List<int> em code-D/12/gen; except com tupla em code-D/12/tupla-except.py.
- Questões A112, A116, A120: conferidas rodando code-D/12/qA112, qA116, qA120; A114 com code-D/12/qA114.py; A113 (ordem de catch) com code-D/12/ordem; A115 e A118 com tipagem.py, tipagem.c e colecoes.py.
- NÃO CONFERIDO com fonte: definição de "estruturado" como imperativo sem goto; "OO costuma ser imperativo dentro dos métodos"; classificação forte × fraca (não há definição oficial única; o capítulo e a A115 usam a classificação comum e mostram o comportamento rodando); "Python não tem exceção verificada" (conferido só rodando: raise sem declaração).


## Complemento de 16/12/2026 (capítulos 13 a 19, questões A121–A183)

Itens do edital PGE-RS 2021 que faltavam: JavaScript e os paradigmas declarativo e reativo; HTML5, CSS3 e Bootstrap; XML, XML Schema e JSON; web services (SOAP, WSDL, UDDI, REST e GraphQL); PHP, sessões e cookies; Node.js, Vue.js e Ember.js; Spring e Maven. Páginas lidas em 16/12/2026.

- **Cap. 13 (JavaScript):**
  - Promise, then, catch, async/await — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Using_promises — "A Promise is an object representing the eventual completion or failure of an asynchronous operation." / "The then() function returns a new promise" / "catch(failureCallback) is short for then(null, failureCallback)" / "async/await builds on promises"
  - Closures, var × let/const — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Closures — "A closure is the combination of a function bundled together (enclosed) with references to its surrounding state (the lexical environment)."
  - == × === — https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Equality e .../Strict_equality
  - ReactiveX — https://reactivex.io/intro.html — "ReactiveX is a library for composing asynchronous and event-based programs by using observable sequences." / "An Observable is the asynchronous/push dual to the synchronous/pull Iterable."
  - Manifesto Reativo — https://www.reactivemanifesto.org/ — Responsive, Resilient, Elastic, Message Driven, com as frases citadas.
- **Cap. 14 (HTML5, CSS3, Bootstrap):**
  - Elementos semânticos — https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_documents
  - h1–h6, required, placeholder — páginas de referência dos elementos e atributos na MDN.
  - Especificidade — https://developer.mozilla.org/en-US/docs/Web/CSS/Specificity — colunas ID-CLASS-TYPE; inline; "the only way to override inline styles is by using !important"
  - Modelo de caixa — https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model — exemplo "350 + 25 + 25 + 5 + 5" = 410px; border-box.
  - Flexbox — https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Flexbox — "one-dimensional layout method"; justify-content no eixo principal.
  - Grid do Bootstrap 5.3 — https://getbootstrap.com/docs/5.3/layout/grid/ e https://getbootstrap.com/docs/5.3/layout/breakpoints/ — 12 colunas, seis faixas, min-width; xs <576, sm 576, md 768, lg 992, xl 1200, xxl 1400.
- **Cap. 15 (XML e JSON):**
  - XML 1.0 — https://www.w3.org/TR/xml/ — "exactly one element, called the root"; documento válido; entidades amp, lt, gt, apos, quot.
  - XML Schema 1.1 — https://www.w3.org/TR/xmlschema11-1/ (resumo) e https://www.w3schools.com/xml/schema_simple.asp (tipos comuns, default, fixed).
  - JSON — https://www.rfc-editor.org/rfc/rfc8259 — "lightweight, text-based, language-independent data interchange format"; quatro primitivos e dois estruturados; nomes SHOULD be unique; literais MUST be lowercase.
- **Cap. 16 (web services):**
  - SOAP 1.2 — https://www.w3.org/TR/soap12-part1/ — "lightweight protocol intended for exchanging structured information"; Envelope, Header opcional, Body obrigatório; Fault com Code e Reason.
  - WSDL 2.0 — https://www.w3.org/TR/wsdl20/ — "an XML language for describing Web services"; interface, binding, service, endpoint.
  - UDDI — ajuda do Eclipse sobre UDDI (help.eclipse.org, Web Tools Platform) — páginas brancas, amarelas (NAICS, ISO 3166, UNSPSC) e verdes.
  - GraphQL — https://graphql.org/learn/ e https://graphql.org/learn/schema/ — "a query language for APIs and a runtime for fulfilling those queries with your existing data"; Query, Mutation, Subscription; Int, Float, String, Boolean, ID.
- **Cap. 17 (PHP):**
  - O que é PHP — https://www.php.net/manual/en/introduction.php (a URL antiga intro-whatis.php dá 404 em 22/12/2026) — "the code is executed on the server, generating HTML which is then sent to the client"
  - Sessões — https://www.php.net/manual/en/session.examples.basic.php e https://www.php.net/manual/en/intro.session.php
  - setcookie — https://www.php.net/manual/en/function.setcookie.php — antes de qualquer saída; $_COOKIE só na próxima carga.
  - Superglobais — https://www.php.net/manual/en/language.variables.superglobals.php
  - Cookies HTTP — https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Cookies — sessão × permanente; HttpOnly, Secure, SameSite.
- **Cap. 18 (Node.js, Vue.js, Ember.js):**
  - Node.js — https://nodejs.org/en/about — "asynchronous event-driven JavaScript runtime"; "the process never blocks except when the I/O is performed using synchronous methods"
  - Vue — https://vuejs.org/guide/introduction.html — declarative rendering, reactivity, "The Progressive Framework", SFC, Options e Composition API.
  - Ember.js — https://en.wikipedia.org/wiki/Ember.js — component-service pattern, CoC e DRY, Ember CLI, Ember Data, Yehuda Katz, 2011.
- **Cap. 19 (Maven e Spring):**
  - POM — https://maven.apache.org/guides/introduction/introduction-to-the-pom.html
  - Ciclo de vida — https://maven.apache.org/guides/introduction/introduction-to-the-lifecycle.html — default, clean, site; validate, compile, test, package, verify, install, deploy.
  - IoC e DI — https://docs.spring.io/spring-framework/reference/core/beans/introduction.html — DI "is a specialized form of IoC"; BeanFactory e ApplicationContext.
  - Spring Boot — https://spring.io/projects/spring-boot — "stand-alone, production-grade"; servidores embutidos; "no requirement for XML configuration".
- **Saídas conferidas rodando:** Node 22 (closure 1 2 3; var 3 3 3 e let 0 1 2; 0=='0' true e 0==='0' false; filter/map/reduce [8,10,11] e 29; ordem A, B, C; JSON.parse com aspas simples dá SyntaxError; servidor http na porta 3000 devolvendo {"ok":true,"rota":"/teste"}); PHP 8.3 (interpolação, dobro(21)=42, comparações, htmlspecialchars, session.name = PHPSESSID); xmllint (turma.xml valida contra o XSD; "sete" falha como xs:decimal; tags cruzadas dão "Opening and ending tag mismatch").
- NÃO CONFERIDO com fonte: lista das seis restrições do REST e definição de métodos seguros e idempotentes (resumo comum da tese de Fielding e da RFC 9110, não reabertos hoje); nomes do WSDL 1.1 (message, portType, port); detalhes do motor de templates do Ember (HTMLBars, Glimmer); exemplos de Spring e Vue não foram executados (sem Java Spring nem Vue instalados aqui).


## Revisão 2026-12-22 (passo 2, Sonnet): pendências resolvidas e fontes novas

Páginas baixadas inteiras com curl em 22/12/2026 e buscadas com grep (não só lidas por resumo). Onde a fonte é a Wikipédia, está dito: é fonte secundária.

### Resolvido com fonte

- JLS 17 §3.10.5 — https://docs.oracle.com/javase/specs/jls/se17/html/jls-3.html — "a string literal always refers to the same instance of class String. This is because string literals - or, more generally, strings that are the values of constant expressions (§15.29) - are "interned" so as to share unique instances, as if by execution of the method String.intern". Sustenta `a == b` verdadeiro para dois literais iguais (cap. 03, A023).
- JLS 17 §15.21.3 — https://docs.oracle.com/javase/specs/jls/se17/html/jls-15.html — "At run time, the result of == is true if the operand values are both null or both refer to the same object or array; otherwise, the result is false."
- String.intern — https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html — "All literal strings and string-valued constant expressions are interned."
- JLS 17 §8.8.7 e §8.8.9 — https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html — "the constructor body implicitly begins with a superclass constructor invocation "super();", an invocation of the constructor of its direct superclass that takes no arguments" e "If a class contains no constructor declarations, then a default constructor is implicitly declared." Sustenta o cap. 11 e a A101.
- JLS 17 §8.10.3 (record) — mesma página do §8.8 — "A method public final boolean equals(Object) that returns true if and only if the argument is an instance of R, and the current instance is equal to the argument instance at every record component of R" e "A method public final int hashCode() that returns a hash code value derived from the hash code values at every record component of R."
- RFC 9110 §9.2.1 e §9.2.2 — https://www.rfc-editor.org/rfc/rfc9110.txt — "the GET, HEAD, OPTIONS, and TRACE methods are defined to be safe" e "PUT, DELETE, and safe request methods are idempotent". O cap. 16 não citava o TRACE; corrigido.
- Kruskal em O(E log E) = O(E log V) — https://en.wikipedia.org/wiki/Kruskal%27s_algorithm (secundária) — "Kruskal's algorithm can be shown to run in time O(E log E) time, with simple data structures. This time bound is often written instead as O(E log V), which is equivalent for graphs with no isolated vertices".
- Árvore tem V − 1 arestas — https://en.wikipedia.org/wiki/Tree_(graph_theory) (secundária) — "a tree is an undirected graph in which every pair of distinct vertices is connected by exactly one path, or equivalently, a connected acyclic undirected graph"; o quadro da página traz "Edges v − 1".
- Bellman-Ford — https://en.wikipedia.org/wiki/Bellman%E2%80%93Ford_algorithm (secundária) — "|V|−1 ... iterations" e "If a graph contains a "negative cycle" ... that is reachable from the source, then there is no cheapest path".
- REST, restrições — Fielding, tese, cap. 5, https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm — seções 5.1.2 Client-Server, 5.1.3 Stateless, 5.1.4 Cache, 5.1.5 Uniform Interface, 5.1.6 Layered System e 5.1.7 Code-On-Demand ("An optional constraint allows us to design an architecture that supports the desired behavior in the general case").
- WSDL 1.1 — https://www.w3.org/TR/2001/NOTE-wsdl-20010315 — "portType, which is a set of abstract operations" e "port, which specifies an address for a binding, thus defining a single communication endpoint"; message, binding e service também aparecem na nota.
- Ember — https://en.wikipedia.org/wiki/Ember.js (secundária) — "utilizes a component-service pattern"; "Ember follows convention over configuration (CoC), and the don't repeat yourself (DRY) principle"; "HTMLBars is a variation of Handlebars that builds DOM elements rather than a String"; criado por Yehuda Katz; "Release 8 December 2011". A frase sobre o motor "depois Glimmer" saiu do capítulo 18: não confirmada.
- ReactiveX — https://reactivex.io/intro.html — "An Observable is the asynchronous/push “dual” to the synchronous/pull Iterable" (a página traz "dual" entre aspas; conferido de novo em 22/12/2026 no HTML baixado. A frase não está em documentation/observable.html).
- Spring Boot 4 sem Undertow — https://github.com/spring-projects/spring-boot/wiki/Spring-Boot-4.0-Migration-Guide — "Spring Boot 4 requires a Servlet 6.1 baseline, with which Undertow is not yet compatible. As a result, Undertow support is dropped".
- Existência da ISO 5807 — https://pt.wikipedia.org/wiki/Fluxograma (secundária) — "O padrão atual, ISO 5807, foi revisado em 1985". O site da ISO devolveu 403 (não contornado).
- Paradigmas (cap. 12) — https://en.wikipedia.org/wiki/Programming_paradigm (secundária) — "Imperative – code directly controls execution flow and state change" e "Declarative – code declares properties of the desired result, but not how to compute it"; https://en.wikipedia.org/wiki/Structured_programming — "characterized by source code that uses block-based source code structure to encode control flow such as sequence, selection ... and iteration".
- Aspas das fontes dos caps. 13 a 19 e das questões A121–A183 conferidas por script contra o texto baixado (67 trechos em inglês achados; os que o script não achou eram só falhas do recorte de aspas ou saída de programa, como a do xmllint).

### Código executado em 22/12/2026 (por quem revisou)

- Java: JDK 17.0.18 (`java T1.java`) rodou as questões A002, A011, A015, A023, A033, A050, A068, A088, A101, A103, A104, A106, A110, A112, A116 e A120: todas batem com o gabarito.
- JavaScript: Node 24.15 rodou o código do cap. 13 (closure `1 2 3`; var `3 3 3`; let `0 1 2`; `0 == '0'` true; ordem A, B, C do event loop).
- Porta em JavaScript de trechos em Python que não pude executar (sem Python): BFS e DFS do cap. 10 (`A B C D E F G` e `A B D G E C F`), Dijkstra (`A C B D E F`, distâncias 0, 3, 2, 8, 9, 12), Kruskal (peso 13), Shell (`1 7 5 2 9 8 6 3`), radix, contagem de chamadas de fib (15, 177, 2.692.537) e teste de estabilidade (seleção, quick com `<=` e heap invertem 2c e 2a). Todos batem com o texto.
- Dijkstra do capítulo com aresta negativa: o código do capítulo (sem conjunto de fechados, reinsere na fila) dá B = 1 no grafo A→B (2), A→C (3), C→B (−2); a versão clássica com conjunto de fechados dá B = 2. O capítulo 10 passou a dizer isso.

### Continua NÃO CONFERIDO

- O paralelogramo como símbolo de entrada/saída na ISO 5807 (norma paga; site da ISO recusou a conexão). Uso comum em apostilas e sites de ensino.
- Precedência entre e, ou e xou no VisuAlg (o capítulo não afirma).
- `p->campo` equivale a `(*p).campo`: a cppreference (https://en.cppreference.com/w/c/language/operator_member_access) diz "a -> b access member b of struct or union pointed to by a", sem a palavra "equivalente"; confirmado por execução anterior (code-C/c07_lista.c, não reexecutada: sem compilador C nesta máquina).
- Desfazer e botão voltar como exemplos de pilha; "Python não tem exceção verificada"; definição de forte × fraca (exemplos ilustrativos ou sem definição oficial única; os capítulos avisam).
- WS-Security, WS-Addressing e WS-ReliableMessaging como "normas de apoio" do SOAP e SOAP por SMTP (cap. 16): nomes de especificações conhecidas, não abertos nesta revisão.
- Exemplos de Spring (cap. 19) e de Vue (cap. 18) não executados; saídas de PHP 8.3 e xmllint do cap. 15 e 17 vieram da execução dos escritores (sem PHP nem xmllint nesta máquina).
- Programas em C e em Python dos caps. 01 a 12: não reexecutados (sem gcc nem Python); rastreados à mão nesta revisão, e executados pelos revisores de 15/12.

## Acréscimos da auditoria de 23/12/2026

Páginas baixadas em 23/12/2026. Código executado em PHP 5.6.40 (windows.php.net), Python 3.7.9
(python.org), Node 24 e JDK 21, todos fora do repositório.

- json.loads, tabela de conversão, nomes repetidos: https://docs.python.org/3.7/library/json.html
- Módulos, `__name__`, arquivos, depurador: https://docs.python.org/3.7/tutorial/modules.html , https://docs.python.org/3.7/tutorial/inputoutput.html , https://docs.python.org/3.7/library/pdb.html
- Exceções e finally no PHP: https://raw.githubusercontent.com/php/doc-en/master/language/error-handling.xml (a página de exceções do php.net respondeu 404); `finally` entrou no PHP 5.5 (https://www.php.net/ChangeLog-5.php, "Added finally keyword"); executado no 5.6
- final, abstract, include, sessões: https://www.php.net/manual/en/language.oop5.final.php , https://www.php.net/manual/en/language.oop5.abstract.php , https://www.php.net/manual/en/function.include.php , https://www.php.net/manual/en/function.session-start.php , https://www.php.net/manual/en/session.security.ini.php
- Novidades do PHP 7.0 (tipos escalares, tipo de retorno, `??`): https://www.php.net/manual/en/migration70.new-features.php ; o erro de sintaxe no 5.6 foi executado
- splice, forEach, arguments, resto, comentários, protótipos: MDN (`Global_Objects/Array/splice`, `Array/forEach`, `Functions/arguments`, `Operators/Remainder`, `Lexical_grammar`, `Inheritance_and_the_prototype_chain`)
- Colapso de margem, flexbox e grid: https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_box_model/Mastering_margin_collapsing , https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_flexible_box_layout/Basic_concepts_of_flexbox ; itens flex não colapsam: https://www.w3.org/TR/css-flexbox-1/
- Status HTTP: https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status/102 , /302 , /503 ; /204 e /401
- java -cp, -jar, Main-Class, pilha de erro: https://docs.oracle.com/en/java/javase/17/docs/specs/man/java.html , https://docs.oracle.com/javase/tutorial/deployment/jar/run.html ; sealed e yield compilados com `--release 17` / executados no JDK 21
- Ember: https://guides.emberjs.com/v5.12.0/components/component-state-and-actions/ , https://guides.emberjs.com/release/routing/defining-your-routes/ , https://guides.emberjs.com/release/routing/specifying-a-routes-model/ , https://guides.emberjs.com/release/components/looping-through-lists/ . Os exemplos de Ember NÃO foram executados
- O que caiu na PGE-RS 2021 e na Procergs 2025: docs/auditorias/auditoria-10.md e provas-fundatec.json
