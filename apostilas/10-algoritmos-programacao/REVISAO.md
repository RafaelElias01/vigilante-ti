# Revisão independente da Apostila 10 (Algoritmos e Programação)

Data: 15/12/2026. Dois revisores (Opus) que não escreveram o material, cada um com metade da apostila.

Resultado geral: **0 divergências** nas 120 questões resolvidas às cegas (cada questão de saída de código
foi reescrita e rodada pelo revisor); **25 correções** (12 na primeira metade, 13 na segunda), nenhuma em
gabarito. Depois da revisão, a posição da resposta certa foi sorteada de novo (2 de cada posição por
capítulo, sem repetir em seguida e sem sequência fixa no banco inteiro); o texto da alternativa certa de
cada questão foi conferido por script antes e depois do sorteio.

## Revisão independente R1 — Apostila 10 (Algoritmos e Programação), capítulos 01 a 06 e questões A001–A060

Data: 15/12/2026

### Como fiz

1. **Às cegas.** Abri só `cego-1.json` e resolvi as 60 questões. Todas as questões com saída de código
   foram reescritas e rodadas por mim em `rev-R1/code/` (`q01.c` com `gcc -std=c11 -Wall -Wextra -O0`,
   sem warning; `Q01.java` e `Teste.java` com javac/java; `q01.py` com `python3 -I`, que também traduz
   os pseudocódigos). Gravei `minhas-respostas.json` e `notas-cegas.md` antes de abrir o gabarito.
2. **Comparação** com `gab-1.json` pelo texto da alternativa; conferi também que enunciados e
   alternativas do gabarito são idênticos aos do arquivo cego.
3. **Leitura** dos 60 comentários e dos 6 capítulos inteiros. Extraí os 41 blocos `<pre>`
   (`rev-R1/pre/`) e rodei todos os que são código: C embrulhado em `main` (`rev-R1/code/caps/c*.c`),
   Python (`p*.py`), Java (`Cap03Str.java`, `Cap04Passagem.java`, `X.java`), pseudocódigos traduzidos
   (`pseudo_caps.py`) e as afirmações numéricas do cap. 05 e 06 (`cap06_conf.py`: pior caso da busca
   binária para todas as chaves, seleção/inserção, shell, Lomuto, estabilidade, contagem, radix,
   razões do teorema mestre). Todas as saídas afirmadas no texto conferem com a saída real.
4. **Esquemas:** extraí os 19 `<svg>` para `rev-R1/svg/`, renderizei com soffice para `rev-R1/png/` e
   olhei cada imagem. Nenhum texto cortado ou sobreposto; o conteúdo bate com o texto e com o `<title>`.
5. **Fontes:** conferi fatos por amostragem com WebFetch (lista abaixo), pelo menos 3 por capítulo.
6. **Correções** nos HTML (originais em `rev-R1/orig/`) e em `rev-R1/questoes-corrigidas.json`.
   `node checar.mjs rev-R1/questoes-corrigidas.json <capítulos 01 a 06>` → `ok (6 capítulos, 60 questões)`.

### Resultado às cegas

**0 divergências em 60.** Todas as minhas respostas coincidem com o gabarito. Nenhuma questão com duas
certas ou nenhuma certa. Pontos que anotei às cegas e reavaliei:

- A037, afirmação I ("Toda função recursiva precisa de ao menos um caso base..."): rigorosamente, uma
  função recursiva sem caso base continua sendo recursiva, só não termina. A leitura pretendida
  (verdadeira) ficou explícita com "Para terminar, ..." (correção 4 das questões). Gabarito mantido.
- A045 (500,5), A051 (11), A057 e A060 dependiam de detalhe; confirmei rodando (A045, A051) e na
  documentação oficial (A060). Gabarito certo.

### Correções feitas

Questões (nenhuma no gabarito; posição da certa e alternativas inalteradas):

1. **A016, comentário.** Dizia que "4 8 12 inverte os dois operadores"; invertendo, a saída seria
   `5 8 12`. Novo texto explica de onde sai 4 8 12. Código rodado: `b = ++a * 2; c = a++ + b;` com a = 3
   dá a = 5, b = 8, c = 12 (`rev-R1/code/q01.c` e conta manual).
2. **A031, comentário.** "em C e Java, é o método void" → "em C, a função void; em Java, o método void"
   (C não tem métodos).
3. **A036, comentário.** "5 5 ... só acontece com memoização (e mesmo assim seriam 6)" era impreciso:
   com memoização a contagem de chamadas de `fib(5)` não é 5. Reescrito para dizer que nem cada valor
   calculado uma só vez daria 5, pois são 6 valores distintos (0 a 5).
4. **A037, enunciado.** Afirmação I passou a começar por "Para terminar, toda função recursiva precisa
   de ao menos um caso base...", tirando a ambiguidade (ver acima). Fonte do conceito: NIST DADS,
   https://xlinux.nist.gov/dads/HTML/tailRecursion.html (definição de recursão de cauda, apoio da II):
   "A special form of recursion where the last operation of a function is a recursive call."

Capítulos:

5. **Cap. 02, contagem de voltas.** A fórmula "parte inteira de (fim − ini)/passo, mais 1" só vale com
   fim ≥ ini; acrescentado "(se fim for menor que ini, são zero voltas)". Código rodado (`rev-R1/code/caps/c02_zero.c`, imprime 0): `for (int i = 2; i <= 1; i += 1)`
   não executa; regra de pré-teste já descrita no próprio capítulo.
6. **Cap. 04, procedimento.** "Em C e Java, é a função void" → "Em C, é a função void; em Java, o método
   void". Fonte: https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html — "are passed into
   methods *by value*" (Java fala de métodos).
7. **Cap. 04, recursão de cauda.** "Nesta máquina, o limite de recursão do Python é 1000, e
   soma_cauda(5000) deu RecursionError" → "O limite padrão de recursão do Python
   (sys.getrecursionlimit()) é 1000, e soma_cauda(5000) dá RecursionError" (o leitor não está "nesta
   máquina"). Código rodado: `rev-R1/code/caps/p04_11.py` imprime `1000` e `RecursionError` (Python
   3.13). Fonte: https://docs.python.org/pt-br/3/library/sys.html — "Esse limite evita que a recursão
   infinita cause um estouro da pilha C e falhe o Python."
8. **Cap. 05, polinomiais.** "Até O(n³) os algoritmos são polinomiais" sugeria que n⁴, n⁵... não são.
   Novo: "De O(1) a O(n³), e em geral O(nᵏ) com k fixo, os algoritmos são polinomiais". Fonte:
   https://xlinux.nist.gov/dads/HTML/bigOnotation.html (definição de O usada na classificação):
   "f(n) = O(g(n)) means there are positive constants c and k, such that 0 ≤ f(n) ≤ cg(n) for all n ≥ k."
9. **Cap. 05, `<title>` da tabela de crescimento.** "da mais lenta para a mais rápida" era ambíguo (O(1)
   é a que cresce mais devagar, mas é o algoritmo mais rápido). Novo: "da que cresce mais devagar para a
   que cresce mais depressa". Conferido olhando `rev-R1/png/c05_2.png`.
10. **Cap. 05, exemplos de NP-completo.** "caixeiro-viajante (versão de decisão), mochila" → "caixeiro-
    viajante e mochila (nas versões de decisão)": a mochila também só é NP-completa como problema de
    decisão. Fonte: https://xlinux.nist.gov/dads/HTML/npcomplete.html — "The complexity class of
    decision problems for which answers can be checked for correctness, given a certificate".
11. **Cap. 06, Java Arrays.sort.** "O(n log n) nos dados da documentação" (frase confusa) → "a
    documentação do Java 17 promete O(n log n) em todos os conjuntos de dados". Fonte:
    https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html — "This algorithm
    offers O(n log(n)) performance on all data sets".
12. **Cap. 06, teste de estabilidade.** O resultado "quick inverteu 2c antes de 2a" depende da partição:
    com Lomuto usando `<` meu teste manteve 2a antes de 2c (e inverteu 1b/1d); com `<=` (versão dos
    escritores, a do CLRS) inverte 2a/2c. Acrescentado "quick (Lomuto, com v[j] <= pivô)". Código rodado:
    `rev-R1/code/caps/cap06_conf.py` (saída `0e 1d 1b 2a 2c` com `<`) e o script dos escritores (saída
    `0e 1b 1d 2c 2a` com `<=`).

Total: **12 correções** (4 em questões, 0 no gabarito; 8 em capítulos: 02, 04, 05, 06).

### Fontes conferidas nesta revisão

Cap. 01
- https://docs.oracle.com/javase/specs/jls/se17/html/jls-4.html — "byte, short, int, and long, whose
  values are 8-bit, 16-bit, 32-bit and 64-bit ... and char, whose values are 16-bit unsigned integers"
- https://docs.python.org/pt-br/3/reference/expressions.html — "O operador de potência vincula-se com
  mais força do que os operadores unários à sua esquerda"; "-1**2 resulta em -1"; "The modulo operator
  always yields a result with the same sign as its second operand"
- https://en.cppreference.com/c/language/arithmetic_types — "is guaranteed to be at least 16 bits"
- https://imdtec.imd.ufrn.br/assets/download//logica-de-programacao/Aula_14-VisuAlg_Ref.pdf —
  "2*5>3 ou 5+1<2 e 2<7-2 // resulta em erro"
- https://www.lsi.usp.br/~paiva/algoritmo/Manual%20Visualg.pdf — "Divisão Inteira \"; "A instrução passo
  é necessária se o incremento for diferente de 1."
- https://www.facom.ufu.br/~backes/gci007/Aula02-AlgoritmosFluxogramas.pdf — oval "Início e Fim",
  retângulo "Processo ou operação", losango "Condição ou Decisão"

Cap. 02
- https://openjdk.org/jeps/361 — "Release 14"; "only the expression or statement to the right of the
  arrow is executed; there is no fall through."
- https://docs.python.org/pt-br/3/whatsnew/3.10.html — "PEP 634: Correspondência de padrão estrutural"
- https://en.cppreference.com/c/language/switch — "then prints "2" ("fall-through")"; "exits the
  switch statement"
- Código rodado: gcc 13.3 com `-Wall -Wextra` avisa "this statement may fall through
  [-Wimplicit-fallthrough=]" sem o comentário e não avisa com `/* fall through */`
  (`rev-R1/code/caps/c02_03*.c`); Java `x = x++` mantém 3 (`X.java`).

Cap. 03
- https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/String.html — "Strings are
  constant; their values cannot be changed after they are created."
- https://docs.python.org/pt-br/3/tutorial/introduction.html — "uma string é imutável"; "o início sempre
  está incluído, e o fim sempre é excluído"; "índices de fatiamento fora do alcance são tratados
  graciosamente"
- https://users.ime.usp.br/~pf/algoritmos/aulas/string.html — "O comprimento (= length) de uma string é o
  seu número de bytes, sem contar o byte nulo final."
- https://docs.oracle.com/javase/tutorial/java/nutsandbolts/arrays.html — "numbering begins with 0";
  "After creation, its length is fixed."

Cap. 04
- https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html — "Reference data type parameters,
  such as objects, are also passed into methods by value."
- https://docs.python.org/pt-br/3/library/sys.html — trecho citado na correção 7
- https://xlinux.nist.gov/dads/HTML/towersOfHanoi.html — "The minimum is 2n-1 moves." (expoente perdido
  na página; 2ⁿ − 1 conferido rodando a recorrência para n = 3, 4, 10, 20)
- https://xlinux.nist.gov/dads/HTML/tailRecursion.html — "The recursion may be optimized away by
  executing the call in the current stack frame"

Cap. 05
- https://xlinux.nist.gov/dads/HTML/bigOnotation.html — "The values of c and k must be fixed for the
  function f and must not depend on n."
- https://www.claymath.org/millennium/p-vs-np/ — problema marcado "Unsolved"
- https://xlinux.nist.gov/dads/HTML/npcomplete.html — trecho citado na correção 10
- https://xlinux.nist.gov/dads/HTML/mastertheorm.html — só a forma "T(n) = aT(n/b) + f(n)", a ≥ 1,
  b > 1 (os três casos não estão na página; conferidos rodando as seis recorrências: razões estáveis
  em 2 ou tendendo a 1)

Cap. 06
- https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/Arrays.html — "This sort is
  guaranteed to be stable"; "adapted from Tim Peters's list sort for Python ( TimSort)"
- https://en.cppreference.com/w/c/algorithm/qsort — "neither C nor POSIX standards require this function
  to be implemented using quicksort or make any complexity or stability guarantees."
- https://docs.python.org/pt-br/3/howto/sorting.html — "Ordenações são garantidas de serem estáveis."
- https://xlinux.nist.gov/dads/HTML/quicksort.html — "Quicksort has running time Θ(n²) in the worst
  case, but it is typically O(n log n)."
- https://en.wikipedia.org/wiki/Shellsort (apoio) — sequência de Shell: "Θ(N^2) [e.g. when N = 2^{p}]";
  "not a stable sort"

Observação: várias respostas do WebFetch vieram marcadas como cópia armazenada da própria ferramenta
(com data de coleta), não como cópia de terceiros; os trechos batem com o texto oficial esperado.

### O que segue não conferido

- **Paralelogramo como "entrada/saída de dados" e o símbolo de exibição (ISO 5807):** a página da UFU
  não traz esses símbolos e a norma ISO não é aberta. Já estava como NÃO CONFERIDO nas fontes dos
  escritores; continua.
- **Frase da documentação de `toUpperCase` dizendo que devolve nova String:** a página cortou antes do
  detalhe; o comportamento foi conferido rodando (`Cap03Str.java`) e decorre de "Strings are constant".
- **Valor padrão 1000 do limite de recursão em texto da documentação:** a página do `sys` não diz o
  valor; conferido rodando no CPython 3.13.
- **Comparações do quicksort com vetor embaralhado (11.874 para n = 1000):** depende da semente
  (`random.seed(1)` no script dos escritores, que reproduz o número); com outras sementes, meu teste deu
  entre 9.688 e 14.879 (média ≈ 11.000). O texto apresenta como exemplo de uma execução; mantido.
- **Precedência entre e/ou/xou no VisuAlg:** o capítulo não afirma essa ordem; não conferido.
- **Tamanho dos capítulos:** sem os SVG, o texto puro tem de 6,3 mil (cap. 05) a 9,5 mil caracteres;
  o HTML sem SVG fica perto da faixa de 10–17 mil do guia. O verificador não mede isso; não alterei.
- Java usado para rodar: OpenJDK 21 (o guia pede 17); nenhum código dos caps. 01–06 depende de recurso
  posterior ao 17.

## Revisão independente R2 — Apostila 10 (Algoritmos e Programação), capítulos 07 a 12 e questões A061–A120

Data: 15/12/2026

### Como fiz

1. **Às cegas.** Abri só `cego-2.json`. Resolvi as 60 questões e escrevi e rodei meu próprio código para todas as que pedem saída, percurso, posição em hash ou distância (`rev-R2/code/`: C com `gcc -std=c11 -Wall -Wextra -O0`, Java com `javac --release 17`, Python com `python3 -I`; ABB, AVL, heap, sondagens linear/quadrática/dupla, Dijkstra, Kruskal, topológica e checagem de compilação de A109 e A113). Gravei `minhas-respostas.json` e `notas-cegas.md` antes de abrir o gabarito.
2. **Comparação** com `gab-2.json` pelo texto da alternativa. Também conferi que o enunciado e as alternativas do cego são iguais aos do gabarito.
3. **Leitura** dos 60 comentários e dos 6 capítulos inteiros. Extraí os 51 blocos `<pre>`. Montei programas de teste para os trechos que não rodam sozinhos e rodei todos (`rev-R2/code/caps/`). Os programas em C rodaram também no valgrind (sem erro e sem vazamento). Extraí os 19 `<svg>` para `rev-R2/svg/`, renderizei com soffice em `rev-R2/png/` e olhei cada imagem.
4. **Correções** nos HTML (originais em `rev-R2/orig/`) e em `questoes-corrigidas.json`. Nenhuma posição de resposta certa mudou. Ao final, `node checar.mjs questoes-corrigidas.json <caps 07–12>` deu `ok (6 capítulos, 60 questões)`.
5. **Sobreposição com a apostila 08.** Comparei o capítulo 11 com o capítulo 7 da apostila 08 (`origin/apostila/08-engenharia-software`). A 08 trata conceitos, SOLID, GoF e a tabela de classe abstrata × interface. O 11 só faz a ligação e trata código: construtores, acesso, static/final, dispatch e passagem de referência. Não há repetição.

### Resultado às cegas

**0 divergências em 60 questões.** Todas as minhas respostas bateram com o gabarito pelo texto. As saídas que rodei batem letra por letra com as alternativas certas: A062, A064, A065, A068, A071, A072, A074, A075, A078, A080–A083, A086, A088, A092–A095, A100, A101, A103, A104, A106, A110, A112, A116 e A120.

A única dúvida às cegas foi a **A109**. A linha `Circulo c = (Circulo) f;` só compila se `f` já existir, e o `f` vinha de outra alternativa. Como o simulado embaralha as alternativas, a questão dependia da ordem delas. Corrigi (item 9).

### Correções feitas

**Capítulos**

1. **Cap. 08, árvore B.** Antes: "cada nó tem no máximo m filhos e, fora a raiz, no mínimo ⌈m/2⌉". Do jeito que estava, a regra valia também para as folhas, que não têm filhos. Agora: "cada nó interno tem no máximo m filhos e, fora a raiz, no mínimo ⌈m/2⌉. A raiz pode ter só 2 filhos." Fonte: https://xlinux.nist.gov/dads/HTML/btree.html — "every node has between ⌈ m/2⌉ and m children" / "The root may have as few as 2 children."
2. **Cap. 09, caixa de atenção.** Antes: "No redimensionamento, todas as chaves mudam de lugar". Isso não é verdade. Agora: "todas as chaves são reinseridas e muitas mudam de lugar, porque a função depende de m". Código rodado (`rev-R2/code/rehash.py`): ao passar de m = 7 para m = 14, as chaves 15, 3 e 5 ficam na mesma posição, e 10, 24 e 12 mudam.
3. **Cap. 11, interface.** Antes: "todo método de interface é público". Desde o Java 9, interface pode ter método `private`. Agora: "método de interface sem modificador é implicitamente público". Fonte: https://docs.oracle.com/javase/specs/jls/se17/html/jls-9.html (§9.4) — "may be declared public or private … If no access modifier is given, the method is implicitly public."
4. **Cap. 11, esquema pilha × heap.** A legenda de baixo encostava na caixa de `dobra(x)`. Aumentei o viewBox de 260 para 272 e desci a legenda para y = 262. Renderizei de novo e olhei.
5. **Cap. 12, tabela de coleções do Python.** Antes, a tupla "pode ser chave de dict". Agora: "pode ser chave de dict se os itens forem imutáveis". Fonte: https://docs.python.org/pt-br/3/tutorial/datastructures.html — "Se a tupla contiver, direta ou indiretamente, qualquer valor mutável, não poderá ser chave."
6. **Cap. 12, resumo.** Mesmo ajuste do item 5: "tuple de imutáveis pode ser chave de dict, list não".
7. **Cap. 12, esquema de compilação.** A linha "JIT nos trechos quentes" (22 caracteres em fonte 12) ocupava a caixa de 140 px inteira e podia sair dela no navegador. Reparti em "interpreta + JIT" e "nos trechos quentes". Renderizei de novo e olhei.
8. **Cap. 07, resumo.** Antes: "inserir e remover O(1)". Agora: "inserir e remover O(1) quando já se tem o nó", igual ao corpo do capítulo e à tabela de custos. A busca do nó custa O(n).

**Questões** (nenhuma correção de gabarito; a posição da certa ficou igual em todas)

9. **A109 (enunciado, uma alternativa e o comentário).** A questão dependia da ordem das alternativas, que o simulado embaralha. Agora o enunciado declara `Forma x = new Circulo(2);` antes de cada linha testada sozinha, e a alternativa passou a ser `Circulo c = (Circulo) x;`. O comentário acompanha a mudança. Código rodado (`code/j/Comp109b.java`): as quatro linhas compilam, o cast roda ("cast ok 2.0") e `Forma g = new Forma();` dá "Forma is abstract; cannot be instantiated".
10. **A075 (comentário).** Antes, dizia que "a raiz 20 tem fator −1, dentro do permitido". Mas, logo depois de inserir o 28, o 20 também fica com fator −2: a subárvore esquerda tem altura 1 e a direita 3, contando em nós. Agora o comentário diz que a AVL corrige o nó desequilibrado mais próximo do 28, que é o 30, e que depois disso o 20 volta a −1. Código rodado (`code/avl.py`): rotação dupla esquerda-direita no 30, pré-ordem 20 10 28 25 30.
11. **A064 (comentário).** Antes: "'2 5 9' esquece o % N e deixa fim crescer". Mas sem o % o 9 não iria para f[0], e a saída seria outra. Agora: o erro é esquecer o % N só no valor final de fim, que daria 5, o total de inserções. Código rodado: `code/a064.c`.
12. **A082 (comentário).** A frase "10 soma 7 = 3 + 4 em vez de i² = 9" estava confusa. Agora: "10 soma 7 ao h no último passo (como se o salto fosse 3 + 4), em vez de i² = 9". Código rodado: `code/calc.py`.
13. **A096 (comentário).** A frase "só III é a única falsa" ficou assim: '"III, apenas" marca justamente a única falsa'.

### Fontes conferidas nesta revisão

- **Cap. 07:**
  - https://en.cppreference.com/w/c/memory/free — "The behavior is undefined if after free() returns, an access is made through the pointer ptr"
  - https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/ArrayDeque.html — "likely to be faster than Stack when used as a stack, and faster than LinkedList when used as a queue"; push "inserts the element at the front of this deque"; offer "Inserts the specified element at the end"
  - https://docs.python.org/pt-br/3/tutorial/datastructures.html — "Para implementar uma fila, use a classe collections.deque"
- **Cap. 08:**
  - https://xlinux.nist.gov/dads/HTML/btree.html — item 1
  - https://xlinux.nist.gov/dads/HTML/avltree.html — "the height of the two subtrees (children) of a node differs by at most one"; "Look-up, insertion, and deletion are O(log n)"
  - https://www.postgresql.org/docs/current/indexes-types.html — "By default, the CREATE INDEX command creates B-tree indexes"
  - https://www.ime.usp.br/~pf/estruturas-de-dados/aulas/B-trees.html — "todos os caminhos da raiz até uma folha têm o mesmo comprimento"
- **Cap. 09:**
  - https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/util/HashMap.html — "When the number of entries in the hash table exceeds the product of the load factor and the current capacity, the hash table is rehashed … approximately twice the number of buckets"; "default initial capacity (16) and the default load factor (0.75)"; "makes no guarantees as to the order"; put "Returns: the previous value associated with key, or null". Confirma a A084 (13ª inserção) e a A088.
  - https://xlinux.nist.gov/dads/HTML/secondaryClustering.html — "Even quadratic probing is susceptible to secondary clustering" / "since keys that have the same hash value also have the same probe sequence". Resolve o "NÃO CONFERIDO" dos escritores sobre o agrupamento secundário (capítulo 09 e A090).
  - https://xlinux.nist.gov/dads/HTML/primaryClustering.html — "The tendency for some collision resolution schemes to create long runs of filled slots"
  - https://xlinux.nist.gov/dads/HTML/hashtabdelet.html — "mark the item "deleted" for future reuse"
  - https://xlinux.nist.gov/dads/HTML/quadraticprb.html — "The space between places in the sequence increases quadratically."
- **Cap. 10:**
  - https://users.ime.usp.br/~pf/algoritmos_para_grafos/aulas/dijkstra.html — "Mostre que o algoritmo de Dijkstra pode produzir resultados errados se o grafo tiver arcos de custo negativo"; "(V+A) log V no pior caso"
  - https://users.ime.usp.br/~pf/algoritmos_para_grafos/aulas/bellman-ford.html — "custos arbitrários (positivos e negativos)"; "Senão, G tem um ciclo negativo e portanto não tem CPT". A página conta V rodadas, o que equivale às V − 1 passadas do texto mais a passada de teste.
  - https://users.ime.usp.br/~pf/algoritmos_para_grafos/aulas/bfs.html — "o algoritmo usa uma fila (= queue) de vértices"; com listas o tempo é proporcional a V + A, e com matriz a V²
- **Cap. 11:**
  - https://docs.oracle.com/javase/specs/jls/se17/html/jls-9.html — item 3
  - https://docs.oracle.com/javase/specs/jls/se17/html/jls-8.html — "Members of a class that are declared private are not inherited by subclasses of that class."
  - https://docs.oracle.com/javase/tutorial/java/javaOO/constructors.html — "The compiler automatically provides a no-argument, default constructor for any class without constructors." Resolve um "NÃO CONFERIDO" do escritor D.
  - https://docs.oracle.com/javase/tutorial/java/javaOO/accesscontrol.html — "can only be accessed within its own package … and, in addition, by a subclass of its class in another package"; tabela Y/N igual ao esquema
  - https://docs.oracle.com/en/java/javase/17/docs/api/java.base/java/lang/Object.html — "If two objects are equal according to the equals method, then calling the hashCode method on each of the two objects must produce the same integer result."
  - https://docs.python.org/pt-br/3/tutorial/classes.html — "Qualquer identificador no formato __spam … é textualmente substituído por _classname__spam"; "o identificador self não é uma palavra reservada"
- **Cap. 12:**
  - https://docs.oracle.com/javase/tutorial/essential/exceptions/finally.html — "The finally block always executes when the try block exits."; "may not execute if the JVM exits"
  - https://docs.python.org/pt-br/3/tutorial/errors.html — cláusula else "deve ser colocada após todas as demais cláusulas. É útil para um código que precisa ser executado se nenhuma exceção foi levantada"; "a cláusula finally será executada como a última tarefa"
  - https://docs.oracle.com/en/java/javase/17/vm/java-virtual-machine-technology-overview.html — "the code is analyzed to detect performance bottlenecks, or hot spots"; "compiles the performance-critical portions of the code"
  - https://docs.python.org/pt-br/3/tutorial/datastructures.html — itens 5 e 6
- **Mensagens de compilador e programas conferidos rodando** (`rev-R2/code/`): "exception IOException has already been caught" e "exception ArithmeticException has already been caught"; "unreported exception IOException; must be caught or declared to be thrown"; "incompatible types: String cannot be converted to int"; "semMod is not public in Base; cannot be accessed from outside package"; o aviso do `-Xlint` "static variable should be qualified by type name"; os avisos `-Wuse-after-free` do gcc e "Invalid read of size 8" do valgrind citados na A070; `int t = 3.99;` compila sem aviso com `-Wall -Wextra`. Rodei também os 51 blocos de código dos capítulos 07–12: todas as saídas batem com o texto.

### O que segue não conferido

- **Construtor implícito (§8.8.7 da JLS).** A frase literal "o construtor começa implicitamente com super()" não foi lida: a ferramenta cortou a página da JLS antes da §8.8, e o host está fora da rede liberada para curl. O comportamento foi conferido só rodando, com a saída A5BC da A101 e a do exemplo Posse do capítulo 11.
- **Bellman-Ford em V − 1 passadas.** A fonte do IME descreve V rodadas, e não abri outra fonte com a forma "V − 1".
- **Kruskal em O(E log E) = O(E log V)** e **"árvore com V vértices tem V − 1 arestas"**: continuam sem fonte externa aberta, como os escritores já tinham marcado. São resultados clássicos e conferem nos exemplos rodados.
- **`record` gera `equals` e `hashCode`.** Conferido só rodando (o resultado "Pelotas"). Não abri a página da API de `Record`.
- **Classificação forte × fraca** (C e JavaScript como fracas, Python como forte; capítulo 12 e A115). Não há definição oficial única. O capítulo avisa disso, e o comportamento foi conferido rodando: C trunca 3.99 para 3, e o node dá "11" para `1 + '1'` e 10 para `'5' * 2`.
- **Exemplos de aplicação de pilha** (desfazer, botão voltar): continuam ilustrativos, sem fonte, como os escritores marcaram.

## Complemento de 16/12/2026

- Capítulos 13 a 19 e questões A121–A183 escritos para cobrir o que faltava do edital PGE-RS 2021 (desenvolvimento web). Cada capítulo tem esquemas coloridos, todos renderizados e conferidos à vista.
- Conferência automática local: "ok: 19 capítulos, 183 questões".
- Pendente: revisão cega dos capítulos 13 a 19; abrir a RFC 9110 para as definições de métodos seguros e idempotentes; rodar os exemplos de Vue e Spring Boot num ambiente com essas ferramentas.


## Revisão cega das questões novas — 16/12/2026

Escopo: 63 questões dos capítulos 13 a 19 (A121–A183); código de A122, A124 e A158 rodado no Node 22 e no PHP 8.3. Um revisor que não escreveu as questões resolveu às cegas, gravou as respostas antes de abrir o gabarito e conferiu na fonte cada divergência e cada questão de confiança baixa.

Resultado: 0 divergências. Nenhum gabarito mudou e nenhuma alternativa mudou de posição.

Correções:
- A125, comentário: "resolvida" trocado por "assentada (cumprida ou rejeitada)" (MDN, Promise).
- A158, comentário: aviso de que "${nome}" está obsoleta desde o PHP 8.2 (testado no PHP 8.3.6).
- A183, comentário, e capítulo 19: o Undertow saiu dos servidores embutidos no Spring Boot 4.0 (guia de migração do Spring Boot 4.0).


## Revisão 2026-12-22 (passo 2, Sonnet)

Escopo: os 19 capítulos e as 183 questões, como prova. Máquina sem gcc e sem Python: rodei Java 17 e Node; o resto foi rastreado à mão ou portado para JavaScript (ver FONTES.md, seção "Revisão 2026-12-22").

### O que conferi

- Cada capítulo e cada questão lidos; cada trecho de código das questões rastreado à mão (saída esperada), e rodados em Java 17: A002, A011, A015, A023, A033, A050, A068, A088, A101, A103, A104, A106, A110, A112, A116, A120 (16 questões, 0 divergências). Código do cap. 13 rodado no Node. Algoritmos de grafos, hash, Shell, radix, fib e estabilidade portados para JavaScript: todas as saídas do texto conferem.
- Gabarito: 183 de 183 questões com uma única resposta defensável; nenhum gabarito mudou, nenhum id nem ordem mudou.
- Posição da certa: caps. 01 a 12 com 2 de cada letra; caps. 13 a 19 variados; nenhuma sequência de 3 iguais no banco, exceto dois "EEE" nos caps. 13 a 19; contagem total A 35, B 37, C 36, D 36, E 39.
- Alternativa certa estritamente mais longa (script): no máximo 3 por capítulo (caps. 06, 11, 12 e 15 com 3; os demais com 0 a 2); empates só de tamanho em respostas numéricas ou de sequências.
- Caixas atencao e resumo e tabelas-resumo comparadas com o corpo e com os comentários: 2 contradições achadas (abaixo).
- conferirCapitulo em todos os 19 capítulos: sem erro; cada capítulo tem de 2 a 4 esquemas SVG com <title>.
- Citações em inglês dos caps. 13 a 19 contra o texto baixado das fontes: 67 achadas; 1 inexata (abaixo).
- `node --test apostilas/test/apostila.test.mjs`: 22 testes, todos passam.

### Corrigido (antes → depois)

1. Cap. 06, parágrafo da contagem e radix: "Ordenação por comparação nunca passa de Ω(n log n)" (lido como limite superior) → "Toda ordenação por comparação precisa de Ω(n log n) comparações no pior caso: não dá para ser mais rápida".
2. Cap. 06, resumo: "Contagem ... e radix ... são estáveis" contradizia o corpo ("a versão com soma acumulada é estável") → "Contagem (com soma acumulada) ... e radix ...".
3. Cap. 09: "O hash duplo ... evita os dois [agrupamentos]" contradizia a caixa de atenção ("reduz os dois") → "reduz os dois".
4. Cap. 10, ordenação topológica: "é uma fila de todos os vértices" (fila é outra estrutura) → "é uma sequência".
5. Cap. 10, Dijkstra com peso negativo: o texto dizia que a versão clássica erra, mas o código mostrado no capítulo (reinsere na fila, sem conjunto de fechados) acerta o grafo do exemplo (testado: B = 1) → texto explica a diferença e mantém a regra "Dijkstra exige pesos não negativos".
6. Cap. 13, event loop: citava "No exemplo, a saída foi A, B e só então C" sem exemplo no capítulo → exemplo de uma linha incluído e testado no Node.
7. Cap. 13 e A127: a citação do ReactiveX omitia as aspas de "dual" → citação literal.
8. Cap. 16, métodos seguros: "GET, HEAD, OPTIONS" → "GET, HEAD, OPTIONS e TRACE" (RFC 9110 §9.2.1); idempotentes: "GET, PUT, DELETE" → "PUT, DELETE e todos os seguros, como o GET" (§9.2.2). Acrescentada a indicação de que SOA em geral e microsserviços estão na apostila 08, capítulo 8 (itens do edital PGE-RS E3.5 e do da Câmara).
9. Cap. 18, Ember: "o motor do Ember se chamou HTMLBars, depois Glimmer" (Glimmer não confirmado) → só o HTMLBars, descrito pela fonte.
10. A004, comentário: frase sem sentido sobre as alternativas 2 e 3 → "iscas sem causa: nenhuma ordem de cálculo dá esses valores".
11. A046, comentário: justificativa confusa do Θ(n) → explicada pelo caso 3 do teorema mestre.
12. A031, A058 e A180: alternativa certa bem mais longa que as outras (133 contra 91; 120 contra 83; 57 contra 55) → alternativa certa encurtada, mesmo sentido.
13. Comentários ampliados em 46 questões dos caps. 13 a 19 (A121–A183): antes explicavam só a certa ou só parte das erradas; agora cada alternativa errada tem a sua razão, sem citar letras (o simulado embaralha).
14. FONTES.md: URL do PHP corrigida (intro-whatis.php dá 404; vale introduction.php).

### Pendências resolvidas com fonte

JLS 15.21.3 e String.intern, construtor implícito e padrão (JLS 8.8.7 e 8.8.9), equals/hashCode do record (JLS 8.10.3), métodos seguros e idempotentes (RFC 9110), restrições do REST (Fielding), nomes do WSDL 1.1, V − 1 arestas da árvore, Kruskal O(E log E), Bellman-Ford com V − 1 passadas, Undertow fora do Spring Boot 4. Trechos literais em FONTES.md, seção "Revisão 2026-12-22".

### Continua não verificado (e por quê)

- Paralelogramo como símbolo de entrada/saída (ISO 5807): norma paga, site da ISO deu 403.
- Programas em C e em Python dos caps. 01 a 12: sem gcc nem Python aqui; rastreados à mão e portados quando complexos; a execução real foi a dos revisores de 15/12.
- Saídas de PHP 8.3 e xmllint (caps. 15 e 17), exemplos de Spring e de Vue: sem as ferramentas aqui.
- WS-Security, WS-Addressing, WS-ReliableMessaging e SOAP por SMTP; `p->campo` como `(*p).campo`; exemplos de pilha (desfazer, botão voltar); definição de forte × fraca. Detalhes em FONTES.md.
- Frases como "as bancas adoram", "cai em prova" e "pergunta clássica" não têm contagem de provas por trás (nenhum arquivo de contagem desta apostila): são opinião de escritor, não ranking. A ênfase para Fundatec e FCC não foi refeita aqui.
- Os capítulos 13 a 19 seguem sem revisão cega completa dos capítulos (só das questões, em 16/12).

## Auditoria de 23/12/2026: correções

- Ensinados `json.loads`, exceções e orientação a objetos em PHP 5, `%` e comentários em JavaScript, métodos de array, Ember com código, flex e colapso de margem, depuração.
- Esquema da Promise refeito. Pegadinhas em todos os capítulos. Exemplos em C marcados como fora do edital.
- Questões em C, repetidas e de afirmativas antigas saíram; entraram novas (ids A184 em diante).
- Gabarito sorteado sem cota por capítulo e sem proibir repetição. A regra antiga deste arquivo ("nunca repetir letra") deixou de valer. Testes em `apostilas/test/apostila10.test.mjs`.
