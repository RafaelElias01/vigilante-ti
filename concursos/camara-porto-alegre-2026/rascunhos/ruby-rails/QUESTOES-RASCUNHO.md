# Questões inéditas — Ruby e Ruby on Rails

**Rascunho para revisão do Claude.** Questões de apoio, não integradas ao banco oficial nem publicadas. Cada capítulo tem oito itens; revisar nível, redação e aderência ao edital antes de usar.

## Capítulo 01 — Ruby: fundamentos, paradigmas e controle

### 1. Tipagem dinâmica

Considere:

```ruby
valor = 7
valor = "sete"
```

Qual afirmação descreve corretamente o exemplo?

A) O código é inválido porque uma variável só pode receber um tipo.
B) A variável passa a referenciar um objeto String na segunda atribuição.
C) Ruby converte automaticamente `"sete"` em número inteiro.
D) A variável perde seu valor e se torna `nil`.
E) Ruby exige que a variável seja declarada como String.

**Gabarito: B.** Ruby é dinamicamente tipada: a variável pode referenciar objetos de classes diferentes ao longo da execução.

### 2. Índices de Array

Em Ruby, qual expressão acessa o segundo elemento de `nomes = ["Ana", "Beto", "Caio"]`?

A) `nomes[2]`
B) `nomes[1]`
C) `nomes.second(2)`
D) `nomes["2"]`
E) `nomes[-2]`

**Gabarito: B.** Os índices começam em zero; portanto, o segundo elemento está no índice `1`.

### 3. Valores verdadeiros

Qual é o resultado da condição abaixo?

```ruby
if 0
  "entrou"
else
  "não entrou"
end
```

A) `"entrou"`, pois em Ruby apenas `false` e `nil` são falsos.
B) `"não entrou"`, pois zero é falso em toda linguagem dinâmica.
C) O código gera erro por usar número como condição.
D) O resultado é `nil`, pois não há comparação explícita.
E) O resultado varia conforme a versão do Ruby.

**Gabarito: A.** Diferentemente de linguagens em que zero é falsy, em Ruby o valor `0` é verdadeiro em uma condição.

### 4. Retorno de método

O que retorna a chamada `situacao`?

```ruby
def situacao
  "em análise"
end
```

A) `nil`, porque falta a palavra `return`.
B) `true`, porque o método terminou sem erro.
C) A string `"em análise"`.
D) A definição do método.
E) Um erro por falta de retorno explícito.

**Gabarito: C.** Por padrão, Ruby devolve o resultado da última expressão executada no método.

### 5. Método `each`

Qual afirmação sobre `Array#each` está correta?

A) Sempre devolve um novo Array com os resultados do bloco.
B) Devolve o primeiro elemento da coleção.
C) Devolve a coleção original após percorrer seus elementos.
D) Remove os elementos para os quais o bloco retorna falso.
E) Só funciona com arrays de números.

**Gabarito: C.** `each` percorre a coleção e retorna o próprio receptor; para transformar elementos, use `map`.

### 6. Método `select`

Dado `numeros = [2, 5, 8]`, qual é o papel de `numeros.select { |n| n > 4 }`?

A) Substituir cada número por `true` ou `false`.
B) Retornar os elementos que satisfazem a condição, em uma nova coleção.
C) Retornar apenas o primeiro elemento que satisfaz a condição.
D) Ordenar a coleção em ordem decrescente.
E) Alterar todos os elementos da coleção original.

**Gabarito: B.** `select` filtra: mantém os elementos para os quais o bloco é verdadeiro.

### 7. Blocos

Qual alternativa mostra delimitadores válidos de bloco em Ruby?

A) Apenas parênteses.
B) Apenas colchetes.
C) `do...end` ou chaves.
D) Apenas aspas simples.
E) `begin...rescue` obrigatoriamente.

**Gabarito: C.** Blocos Ruby podem ser delimitados por `do...end` ou por `{...}`; convenções de estilo variam conforme o uso.

### 8. Paradigmas

Qual afirmação é correta a respeito de Ruby e JavaScript?

A) Ambas permitem exclusivamente programação estruturada.
B) Ruby é orientada a objetos, mas JavaScript não possui objetos.
C) Ambas permitem diferentes estilos, como orientação a objetos e transformações de coleções.
D) Ambas exigem classes estáticas e compilação antes da execução.
E) A sintaxe de controle de uma é intercambiável com a da outra.

**Gabarito: C.** As linguagens oferecem mais de um estilo de programação; compartilhar conceitos não torna a sintaxe idêntica.

## Capítulo 02 — Arrays, hashes, metaprogramação, gems e APIs

### 9. Hash

Considere:

```ruby
vaga = { nome: "Analista", ativa: true }
```

Qual expressão acessa o valor associado à chave `nome`?

A) `vaga.nome`
B) `vaga[0]`
C) `vaga[:nome]`
D) `vaga("nome")`
E) `vaga.nome()`

**Gabarito: C.** Hashes associam chaves a valores; neste caso a chave é o símbolo `:nome`.

### 10. Metaprogramação

Em uma classe Ruby, qual é o efeito de chamar `define_method(:resumo) { "OK" }` no contexto adequado da definição da classe?

A) Cria um método de instância chamado `resumo`.
B) Cria uma tabela chamada `resumo` no banco de dados.
C) Executa automaticamente o método em todos os objetos existentes.
D) Converte a classe em módulo.
E) Instala uma gem chamada `resumo`.

**Gabarito: A.** `define_method` permite definir métodos durante a execução; o contexto em que é chamado determina onde o método é criado.

### 11. Método `map`

Qual é o resultado de `[1, 2, 3].map { |n| n * 2 }`?

A) `[1, 2, 3]`
B) `[2, 4, 6]`
C) `[false, false, false]`
D) `6`
E) `nil`

**Gabarito: B.** `map` aplica a transformação a cada elemento e devolve uma nova coleção com os resultados.

### 12. Método `select`

Qual expressão seleciona somente os números pares de `valores = [1, 2, 3, 4]`?

A) `valores.map { |n| n.even? }`
B) `valores.select { |n| n.even? }`
C) `valores.each { |n| n.even? }`
D) `valores.reduce { |n| n.even? }`
E) `valores.sort { |n| n.even? }`

**Gabarito: B.** `select` devolve os elementos cuja condição do bloco é verdadeira; `map` devolveria os resultados booleanos.

### 13. Gems e Bundler

Qual alternativa descreve melhor a relação entre gems e Bundler?

A) Gem é um banco de dados; Bundler cria tabelas SQL.
B) Gem é um pacote Ruby; Bundler ajuda a declarar, resolver e instalar dependências da aplicação.
C) Gem é uma rota Rails; Bundler gera controllers.
D) Gem é um ambiente de execução; Bundler compila Ruby para JavaScript.
E) Gem e Bundler são nomes diferentes para o interpretador Ruby.

**Gabarito: B.** Gems empacotam bibliotecas e ferramentas Ruby; Bundler gerencia dependências declaradas pela aplicação.

### 14. Arquivos de dependências

Em um projeto Ruby que usa Bundler, qual é a função geral do `Gemfile.lock`?

A) Guardar as senhas de produção.
B) Registrar a resolução concreta das dependências para instalações mais consistentes.
C) Substituir o código-fonte da aplicação.
D) Descrever as rotas HTTP do Rails.
E) Armazenar os dados de todas as tabelas.

**Gabarito: B.** O lockfile registra as versões resolvidas das dependências, contribuindo para reproduzir o conjunto instalado.

### 15. Organização de API

Em uma API organizada em camadas, qual responsabilidade é mais adequada à rota?

A) Decidir regras de negócio complexas e executar toda a persistência.
B) Associar método e caminho HTTP a um ponto de entrada da aplicação.
C) Substituir os testes automatizados.
D) Gerar e armazenar o lockfile.
E) Definir a interface visual do usuário.

**Gabarito: B.** A rota encaminha a requisição; validação, regras e acesso a dados devem ficar em componentes apropriados.

### 16. HTTP e recursos

Qual desenho é mais coerente com uma API orientada a recursos?

A) Usar sempre o verbo GET, inclusive para apagar dados.
B) Representar o recurso em um caminho e usar métodos HTTP com semântica apropriada.
C) Codificar toda a resposta em nomes de classes Ruby.
D) Evitar qualquer código de status HTTP.
E) Usar apenas caminhos diferentes, sem considerar método ou representação.

**Gabarito: B.** Uma API coerente considera recursos, métodos HTTP, status e representação; a URL sozinha não descreve toda a operação.

## Capítulo 03 — Rails: MVC, migrations, Active Record, environments e routes

### 17. MVC

Em uma aplicação Rails, qual alternativa atribui corretamente as responsabilidades gerais?

A) Model: rota HTTP; Controller: tabela HTML; View: conexão TCP.
B) Model: dados e regras associadas; Controller: coordena a requisição; View: compõe a resposta.
C) Model: ambiente de execução; Controller: migration; View: banco de dados.
D) Model: CSS; Controller: JavaScript; View: rota.
E) As três partes são nomes diferentes para a mesma camada.

**Gabarito: B.** O padrão separa dados/regras, coordenação da requisição e apresentação da resposta.

### 18. Rota para recurso

Em uma rota convencional de Rails, a requisição `GET /concursos/7` associada à ação `show` de `ConcursosController` representa:

A) A criação de todos os concursos.
B) A exibição de um recurso identificado pelo parâmetro `7`.
C) A remoção do banco de dados.
D) A execução de uma migration.
E) A configuração do ambiente de teste.

**Gabarito: B.** O caminho identifica o recurso e a rota encaminha a requisição para a ação de exibição.

### 19. Macro `resources`

O que expressa, em termos gerais, esta declaração?

```ruby
resources :concursos, only: [:index, :show]
```

A) Gera rotas convencionais apenas para listar e exibir concursos.
B) Cria automaticamente os registros de concurso.
C) Executa todas as migrations do projeto.
D) Define os ambientes `development` e `production`.
E) Cria somente a rota de exclusão.

**Gabarito: A.** `resources` declara rotas convencionais para um recurso; `only` limita as ações expostas.

### 20. Active Record

Qual é a finalidade principal de Active Record no Rails?

A) Gerenciar a apresentação CSS.
B) Mapear objetos Ruby a registros/tabelas e oferecer operações de persistência.
C) Substituir as rotas da aplicação.
D) Empacotar gems de terceiros.
E) Definir as regras do protocolo HTTP.

**Gabarito: B.** Active Record é a camada ORM que relaciona modelos e dados persistidos.

### 21. Migrations

Para que servem migrations em uma aplicação Rails?

A) Versionar alterações na estrutura do banco de dados.
B) Listar as requisições HTTP de um usuário.
C) Definir o conteúdo de cada página HTML.
D) Substituir os modelos da aplicação.
E) Instalar a linguagem Ruby.

**Gabarito: A.** Migrations descrevem mudanças evolutivas no esquema do banco de dados.

### 22. `timestamps`

Em uma migration que cria uma tabela, qual é o propósito usual de `t.timestamps`?

A) Criar automaticamente colunas usuais de criação e atualização temporal.
B) Definir uma rota para cada data.
C) Configurar o relógio do servidor.
D) Executar a tabela a cada requisição.
E) Criar uma chave primária textual.

**Gabarito: A.** A convenção de Rails adiciona campos de registro temporal, normalmente `created_at` e `updated_at`.

### 23. Environments

Qual conjunto corresponde aos ambientes convencionais mais comuns de uma aplicação Rails?

A) `development`, `test` e `production`.
B) `browser`, `server` e `database`.
C) `local`, `remote` e `cloud`.
D) `compile`, `link` e `execute`.
E) `controller`, `model` e `view`.

**Gabarito: A.** Esses ambientes separam configurações e comportamentos de desenvolvimento, testes e produção.

### 24. Migration e execução da aplicação

Qual afirmação distingue corretamente uma migration de uma consulta executada em cada requisição?

A) Migration registra uma alteração versionada do esquema; consulta lê ou modifica dados durante a execução.
B) Migration é um arquivo de rota e consulta é um model.
C) Migration só existe em JavaScript.
D) Migration sempre apaga o banco e cria outro do zero.
E) Não há diferença: toda migration é executada em cada requisição.

**Gabarito: A.** Migrations evoluem o esquema de forma controlada; operações de leitura e gravação são feitas pela aplicação conforme necessário.
