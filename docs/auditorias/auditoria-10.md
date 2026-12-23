# Auditoria da apostila 10 (Algoritmos e Programação)

Data: 23/12/2026. Só aponta problemas: nada da apostila foi alterado. Versão auditada: `origin/main` em `9d5eebe`.
Banca de referência: Fundatec, PGE-RS, Edital 01/2021, Analista de Informática.

## Veredito

**Não está pronta. Nenhum dos 19 capítulos atinge 8 em todos os critérios de `docs/padrao-conteudo.md`.**
Os 183 gabaritos conferem, mas: das 6 questões reais do cargo que tocam esta apostila, só 2 são ensinadas por
inteiro; o gabarito tem padrões que entregam a resposta; a linguagem C, que não está no edital, ocupa o lugar de
PHP, JavaScript e Python; um esquema ensina o contrário do certo (Promise); e não há pegadinha "errado → certo"
ligada à banca.

**Peso na prova:** 50 questões; Conhecimentos Específicos são 26 (peso 2, mínimo 13). Os assuntos desta apostila
tiveram 6 em 2021 (Q37, Q41, Q47, Q48, Q49, Q50): 12 dos 100 pontos. Uma prova só não permite ranking de temas.

**Começar o estudo por:** capítulos 17 (PHP), 12 e 11 (exceções, `final`, `abstract`), 15 (JSON) e 13 (JavaScript).

## Etapa 1: questões resolvidas às cegas

- 183 de 183 respostas iguais ao gabarito. Não notei questão sem resposta certa nem com duas.
- Executados: 16 trechos Java (JDK 21) e 3 em Python, todos iguais ao gabarito. As questões em C foram só
  rastreadas à mão: não há compilador C nesta máquina.
- Nenhum comentário cita alternativa pela posição.

## Etapa 2: padrões que entregam a resposta

| Gravidade | Padrão | Prova |
|---|---|---|
| Alta | **Assertivas: sempre exatamente duas verdadeiras** | 11 de 11 (A007, A018, A026, A037, A047, A066, A077, A085, A096, A102, A113). "Apenas I" e "I, II e III" aparecem como opção e nunca são a certa |
| Alta | **"I e II, apenas" é a resposta mais comum** | 7 de 11 (A037, A047, A066, A077, A085, A096, A113). A afirmativa I é verdadeira em 10 de 11 (só falsa na A026) |
| Alta | **Cota fixa por capítulo** | Capítulos 01 a 12 (A001 a A120) têm exatamente 2 A, 2 B, 2 C, 2 D, 2 E. Dá para acertar as últimas por contagem |
| Alta | **Quase nunca repete letra** | Nenhuma repetição em sequência nos capítulos 01 a 12; 11 em todo o banco (por acaso seriam umas 36). `REVISAO.md` registra que foi de propósito |
| Média | Letra concentrada | Cap. 18: 5 B em 9; cap. 19: 4 E em 9 |
| Média | Questões repetidas | A033 = A106 (método que altera o vetor e faz `new int[]`); A017 e A042 (laço com `j = i`); A089 e A118 (lista não é chave) |
| Média | Questão que entrega outra ou o texto entrega | A175-A descreve o `package.json`, resposta da A169; o cap. 04 traz pronta a tabela "fib(5): 5, 15 chamadas", que é a A036 |
| Baixa | Certa muito mais longa (dentro da regra de 1/3) | A055, A070, A105, A107 |
| Baixa | Distrator que não engana | A128-A ("rápido, barato..."), A157-E (PHP só em aplicativo de celular), A180-C ("é ignorada pelo Maven") |

A certa é a mais longa em no máximo 1/3 de cada capítulo: sem problema nessa regra.

## Etapa 3: questões reais e se a apostila ensina a resposta da banca

### PGE-RS 2021 (prova do cargo, gabarito definitivo)

| Q | O que cobrou | Gab. | Ensina? |
|---|---|---|---|
| 37 | Tipos que `json.loads` devolve em Python 3.7 | D (`dict`, `list`, `float`) | **NÃO.** Nenhum capítulo cita `json.loads` nem o módulo `json`, nem a troca objeto → `dict`, array → `list`. O cap. 15 mostra JSON só em JavaScript |
| 41 | Operador que faz `f32(10) == 0 && f32(11) == 1` em JavaScript (com Unit.js) | E (`v%2`) | **Em parte.** `%` é ensinado em Python, C e Java (cap. 01), não em JavaScript; que `//` abre comentário em JS não é dito. Unit.js está na apostila 08 |
| 47 | Saída de `try`/`catch`/`finally` em **PHP 5** | C (`YVZ`) | **NÃO.** Não há exceção, `throw`, classe nem `extends` em PHP na apostila. Só dá para chegar por analogia com o Java do cap. 12 |
| 48 | V ou F sobre sessões do PHP 5 | C (V, V, V, F) | **Em parte** (cap. 17). Não fala em serialização dos dados nem responde à afirmativa sobre HTTPS "preservar o estado" |
| 49 | Classe `final` com subclasse: em qual arquivo dá erro | B | **Sim** (cap. 11) |
| 50 | Classe `abstract` com `new`: em qual arquivo dá erro | C | **Sim** (cap. 11) |

Contagem: 2 sim, 2 em parte, 2 não.

### Outras provas Fundatec de TI (outros órgãos e cargos, peso menor)

**Procergs 2025, Analista (Java):** não tenho o gabarito; a resposta abaixo é **minha** (Q43 a Q47 executadas no Node).

| Ensina? | Questões (resposta que achei) |
|---|---|
| Sim (7) | Q30 declarativa (B), Q37 princípios REST (B), Q38 `<!DOCTYPE html>` (D), Q39 `<nav>` (D), Q40 tipos de `input` (C), Q48 `@Override` (B), Q52 interface funcional (D) |
| Em parte (2) | Q31 streams (C), Q46 `forEach` com `async` (A) |
| Não (9) | Q36 status 102, 302 e 503 (C); Q41 colapso de margem (A); Q42 `display: flex` (A); Q43 `splice` (C); Q44 `break` dentro de `forEach` (E); Q45 buraco em vetor com `forEach` (D); Q47 `arguments` (C); Q49 `sealed` (E); Q51 `yield` no `switch` (E) |

`display: flex` não está escrito em nenhum capítulo, embora o cap. 14 explique flexbox.

**BRDE 2025, Analista (Desenvolvimento), gabarito definitivo:** Q47 (`+` concatena, C) e Q48 (tipos do JSON, B) são
ensinadas; Q45, Q46 (encapsulamento e herança) e Q51 (SOA) são assunto da apostila 08.

## Etapa 4: cópia de questão de prova

Comparei sequências de 7 palavras das 183 questões com o texto de 20 provas: só coincidiu
`public static void main(String[] args)` seguido de `int` (A033 e A106). Nenhuma cópia.

## Etapa 5: edital (itens 3.1 a 3.6), o que falta

"Ausente" = busca por termo nos 19 capítulos e leitura deles.

| Pedido do edital | Ausente ou fraco | Gravidade |
|---|---|---|
| 3.3 PHP 5 ou superior | Sem orientação a objetos, exceções, `include` de classes. Só ensina PHP 8.3, sem avisar o que não existe no PHP 5 da prova (`int $n): int` e `??` são do PHP 7) | Alta |
| 3.3 JavaScript; 3.4 front-end e back-end | Sem métodos de vetor (`push` aparece de passagem; `splice`, `unshift`, `forEach` não são ensinados), objetos e protótipos na prática, `arguments` | Alta |
| 3.3 Python 3.7 | Sem `json`, módulos e `import` como assunto, arquivos; compreensão de lista só num exemplo | Alta |
| 3.3 compilar, executar e **depurar** | Depuração: nada. Java: sem JDK na prática (`java`, classpath, pacotes, JAR na linha de comando), sem leitura de pilha de erro | Média |
| 3.4 Ember: sintaxe, estrutura e construções básicas | Nenhuma linha de código Ember (nem um template) | Alta |
| 3.1 CSS3 | Sem a sintaxe `display: flex` / `grid` e sem colapso de margem | Média |

**Fora do edital tratado como principal (alta):** o edital cita PHP, Java, JavaScript e Python. A apostila dá a **C**,
que não está na lista, grande parte dos exemplos dos capítulos 01 a 09, e cerca de 30 das 183 questões são em C (ponteiros, `malloc`,
`sizeof`, `strlen`), contra 8 de Python, 6 de JavaScript e 6 de PHP (contagem por termo no enunciado). Na prova do
cargo, o código foi em Python, JavaScript, PHP e Java; nenhum em C.

## Etapa 6: estilo comparado com a banca

| Na Fundatec | Na apostila 10 |
|---|---|
| Código em Python, JS, PHP, Java (PGE Q37, Q41, Q47, Q49, Q50) | Muito C e pseudocódigo (ver Etapa 5) |
| "Qual o comportamento esperado / em qual classe dá erro", com o mesmo código para duas questões (PGE Q49 e Q50) | Só a A109 chega perto ("qual linha NÃO compila"); nenhum par com código comum |
| V ou F em sequência (PGE Q48) | Nenhuma |
| INCORRETA / EXCETO (PGE Q44; Procergs Q29, Q36) | Nenhuma nas 183 (só 3 com "NÃO") |
| Lacunas (Procergs Q49, Q51, Q52) | Nenhuma |
| Enunciado direto ("Analise o código abaixo...") | 40 enunciados abrem com órgão inventado (Procergs, TRE-RS, Celepar...) sem efeito na questão |

**Níveis** (classificação em `apostilas/banco/pge-rs/classificacao.json`): sem nenhuma fácil nos caps. 02, 05, 08 e
11; sem nenhuma difícil nos caps. 14, 15, 17, 18 e 19. O padrão pede os três. O cap. 18 tem 8 fáceis em 9.

## Etapa 7: correção, comentários, caixas e visual

1. **Alta. Esquema da Promise (cap. 13) ensina errado.** As setas vão Pendente → Cumprida → Rejeitada → async/await,
   como se uma Promise cumprida virasse rejeitada. O certo é de "Pendente" saírem duas setas (uma para "Cumprida",
   outra para "Rejeitada"), e async/await não é um quarto estado.
2. **Média. Sem pegadinha "errado → certo" ligada à banca** nos 19 capítulos. As caixas "atenção" são regras soltas;
   "Fundatec" não aparece.
3. **Média. Frequência sem contagem:** cap. 01 ("as bancas adoram"), 02 ("a prova quase sempre pede"), 03, 06 ("as
   bancas cobram três coisas"), 07 ("que caem em prova"), 08 ("contas que caem muito"), 09 ("é o mais cobrado"), 10
   ("complexidades que caem"), 11 ("a banca adora"), 12 ("o que as bancas perguntam"), 15 ("mais cobrados"), 16
   ("pergunta clássica"). Há uma única prova do cargo.
4. **Baixa. Frase ambígua no cap. 02:** "Duas formas que não caem" (quer dizer que não têm fall-through) lê-se como
   "não caem na prova", e o `switch` com seta caiu na Procergs 2025 (Q51).
5. **Baixa. Texto de bastidor para o aluno:** "conferido rodando", "o valgrind acusou", "testado no Node 22" em 28
   comentários e em vários trechos dos capítulos; a A150 diz "já foram explicados acima".
6. **Baixa. Cap. 17:** parêntese sobrando em "(int $n): int)".

**Visual:** renderizei os 58 SVGs em imagem (tela, não PDF) no Edge; a medição automática não achou texto sobreposto
nem fora do desenho; todos têm `<title>` e todo capítulo tem de 2 a 4. Problema achado: o do item 1.
**Caixas:** `atencao` e `resumo` têm uma afirmação por linha; não apontei problema.

## Notas por capítulo (0 a 10)

Ed edital, Co correção, Pf profundidade, Vi visual, Cx caixas, Pg pegadinhas, Rs resumo, Qs questões, Cm comentários, Gb gabarito.

| Cap. | Ed | Co | Pf | Vi | Cx | Pg | Rs | Qs | Cm | Gb | Pronto |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 Algoritmos, tipos, operadores | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 6 | Não |
| 02 Controle | 9 | 8 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 6 | Não |
| 03 Vetores e strings | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 6 | Não |
| 04 Modularização e recursão | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 6 | Não |
| 05 Complexidade | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 6 | Não |
| 06 Busca e ordenação | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 7 | 9 | 6 | Não |
| 07 Listas, pilhas, filas | 9 | 8 | 9 | 9 | 8 | 3 | 8 | 7 | 9 | 6 | Não |
| 08 Árvores | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 6 | Não |
| 09 Tabelas hash | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 7 | 9 | 6 | Não |
| 10 Grafos | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 7 | 9 | 6 | Não |
| 11 OO na prática | 7 | 9 | 8 | 9 | 8 | 3 | 8 | 6 | 9 | 6 | Não |
| 12 Paradigmas e exceções | 7 | 8 | 8 | 9 | 8 | 3 | 8 | 7 | 9 | 6 | Não |
| 13 JavaScript | 6 | 7 | 7 | 4 | 8 | 3 | 8 | 6 | 8 | 7 | Não |
| 14 HTML, CSS, Bootstrap | 7 | 9 | 7 | 8 | 8 | 3 | 8 | 5 | 8 | 7 | Não |
| 15 XML e JSON | 7 | 9 | 8 | 9 | 8 | 3 | 8 | 5 | 8 | 7 | Não |
| 16 Web services | 8 | 9 | 8 | 9 | 8 | 3 | 8 | 6 | 8 | 7 | Não |
| 17 PHP | 4 | 8 | 6 | 9 | 8 | 3 | 8 | 3 | 8 | 7 | Não |
| 18 Node, Vue, Ember | 5 | 8 | 6 | 9 | 8 | 3 | 8 | 3 | 8 | 5 | Não |
| 19 Spring e Maven | 8 | 8 | 8 | 9 | 8 | 3 | 8 | 4 | 8 | 7 | Não |

## Conferido e correto

- 183 gabaritos às cegas (19 executados; o resto rastreado ou por conceito).
- Contas dos esquemas e exemplos que refiz de cabeça: sondagens do cap. 09, Dijkstra e árvore mínima do cap. 10, rotações AVL do cap. 08, tempos de 2^50, 2^60 e 20! do cap. 05.
- Gabarito definitivo PGE-RS (Analista de Informática): Q37 D, Q41 E, Q47 C, Q48 C, Q49 B, Q50 C; texto dos itens 3.1 a 3.6 do edital.
- Regra de 1/3 para a certa mais longa: atendida nos 19 capítulos.

## O que não verifiquei

- Não reabri as fontes de `FONTES.md` (há itens "NÃO CONFERIDO" lá): a nota de Correção vem da leitura, das contas e da execução.
- Código em C (questões e capítulos) e os programas de exemplo dos capítulos não foram executados.
- Justificativas da banca para Q37, Q41 e Q47 a Q50; edital só pelo texto extraído, não pela imagem da tabela.
- PDF A4 publicado (cifrado), impressão, simulado no celular e a ordem das alternativas no simulado (os padrões de letra valem para a apostila).
- Gabaritos da Procergs 2025; demais provas Fundatec de TI (IF-RS, UFCSPA e outras) não entraram na contagem.
- Questões só do banco (`banco/pge-rs/questoes.json`).

## Riscos

- Seis questões numa única prova do cargo: amostra pequena. A próxima pode ter outra banca.
- Procergs e BRDE são de outros cargos.
- O edital lido é o de 2021; o novo pode mudar os itens.

## Fontes (cópias locais lidas em 23/12/2026)

Prova e gabarito definitivo PGE-RS 2021, Edital 01/2021, prova e gabaritos definitivos BRDE 2025 e prova Procergs 2025
(Analista, Java). Os endereços da PGE-RS estão em `docs/auditorias/auditoria-09.md`; os das demais não foram reabertos.

## Ordem sugerida de conserto

1. PHP (objetos, exceções, PHP 5 x 8), `json.loads`, `%` e comentários em JavaScript; esquema da Promise.
2. Padrões de gabarito: assertivas com 1, 2 e 3 verdadeiras, I falsa às vezes, V ou F em sequência; sortear letras sem cota nem proibição de repetir; tirar repetidas.
3. Métodos de vetor do JavaScript, Ember com código, `display: flex` e colapso de margem, depuração.
4. Questões de código em Python, JavaScript, PHP e Java no lugar de parte das de C; INCORRETA e lacunas; níveis que faltam.
5. Pegadinhas "errado → certo" ligadas às questões reais; tirar frases de frequência e de bastidor.
