# Questões inéditas — VueJS e ReactJS

**Rascunho para revisão do Claude.** Questões de apoio, não integradas ao banco oficial nem publicadas. Cada capítulo tem oito itens; revisar nível, redação e aderência ao edital antes de usar.

## Capítulo 01 — VueJS: componentes, templates e reatividade

### 1. Vue

Qual alternativa caracteriza melhor Vue?

A) Um banco de dados relacional para aplicações web.
B) Um framework JavaScript para construir interfaces.
C) Uma linguagem de marcação que substitui HTML.
D) Um protocolo de comunicação entre navegadores.
E) Um sistema operacional para aplicações de servidor.

**Gabarito: B.** Vue é um framework JavaScript voltado à construção de interfaces de usuário.

### 2. Componentes

Qual é uma vantagem de dividir uma interface em componentes?

A) Eliminar a necessidade de HTML e CSS.
B) Reutilizar e organizar partes da interface de forma independente.
C) Fazer com que todo componente compartilhe obrigatoriamente o mesmo estado.
D) Executar a aplicação sem JavaScript.
E) Impedir que componentes sejam aninhados.

**Gabarito: B.** Componentes encapsulam partes reutilizáveis da interface e podem ser compostos em uma árvore.

### 3. SFC

Em projetos Vue com etapa de build, o que significa um arquivo `.vue` no formato Single-File Component?

A) Um arquivo que só pode conter CSS.
B) Um arquivo que pode agrupar script, template e estilos de um componente.
C) Um documento de banco de dados criado por uma migration.
D) Um arquivo de configuração exclusivo de rotas.
E) Um arquivo que substitui todos os componentes da aplicação.

**Gabarito: B.** O SFC reúne, em um arquivo, as partes principais de um componente Vue.

### 4. Reatividade com `ref`

No exemplo Vue 3 abaixo, qual expressão incrementa corretamente o estado dentro do script?

```javascript
const cliques = ref(0)
```

A) `cliques++`
B) `cliques.value++`
C) `ref.cliques++`
D) `cliques[0]++`
E) `this.ref++`

**Gabarito: B.** No script, o valor interno de um `ref` é acessado por `.value`.

### 5. Template Vue

Em um template Vue, o que faz `{{ mensagem }}`?

A) Declara uma variável global.
B) Exibe o valor da expressão como texto.
C) Registra um ouvinte de clique.
D) Importa um componente.
E) Cria uma tabela no banco.

**Gabarito: B.** A interpolação de texto apresenta na interface o valor da expressão.

### 6. Diretiva condicional

Qual diretiva Vue é usada para incluir ou não um elemento conforme uma condição?

A) `v-for`
B) `v-bind`
C) `v-if`
D) `v-on`
E) `v-model`

**Gabarito: C.** `v-if` controla condicionalmente a presença do trecho na interface.

### 7. Eventos no template

Qual é o significado de `@click="recarregar"` em um template Vue?

A) Vincular o atributo HTML `click` a uma string.
B) Registrar `recarregar` como manipulador do evento de clique.
C) Executar `recarregar` durante a instalação do framework.
D) Criar uma rota chamada `click`.
E) Declarar uma propriedade imutável.

**Gabarito: B.** `@click` é a forma abreviada de `v-on:click`, que registra um manipulador de evento.

### 8. `v-for` e chaves

Ao renderizar uma lista com `v-for`, qual prática ajuda Vue a identificar os itens?

A) Usar uma chave estável, como um identificador único.
B) Atribuir a todos os itens a mesma chave.
C) Omitir os dados e renderizar sempre uma lista fixa.
D) Usar `v-if` como chave.
E) Ordenar obrigatoriamente a lista pelo texto exibido.

**Gabarito: A.** Chaves estáveis ajudam o framework a acompanhar cada item quando a lista muda.

## Capítulo 02 — ReactJS: componentes, JSX, props e estado

### 9. Componentes React

Qual alternativa é uma declaração válida de componente de função React?

A) `function perfil() { return <h1>Oi</h1>; }`
B) `function Perfil() { return <h1>Oi</h1>; }`
C) `route Perfil() => <h1>Oi</h1>`
D) `model Perfil { return <h1>Oi</h1>; }`
E) `SELECT Perfil FROM React`

**Gabarito: B.** Componentes React começam com letra maiúscula; nomes minúsculos são tratados como tags nativas.

### 10. JSX

Qual afirmação sobre JSX é correta?

A) É uma linguagem de consulta a bancos de dados.
B) É uma sintaxe semelhante a HTML que pode ser usada para descrever interface em JavaScript.
C) É o nome do servidor que executa React.
D) Substitui integralmente JavaScript.
E) Não permite expressões JavaScript.

**Gabarito: B.** JSX combina marcação e expressões JavaScript na descrição declarativa da interface.

### 11. Classe CSS em JSX

Qual atributo é usado normalmente em JSX para indicar uma classe CSS?

A) `class`
B) `className`
C) `cssClass`
D) `styleClass`
E) `selector`

**Gabarito: B.** Em JSX, a propriedade usada para classes CSS é `className`.

### 12. Props

Em React, props são:

A) Dados passados para um componente, normalmente do pai para o filho.
B) Consultas SQL executadas na renderização.
C) Valores que só podem ser números.
D) Eventos globais que o navegador envia ao servidor.
E) Arquivos de configuração do compilador.

**Gabarito: A.** Props são entradas do componente e podem conter diferentes valores JavaScript; o componente filho não deve mutá-las.

### 13. Estado local

Qual é a finalidade de `useState` em um componente de função React?

A) Declarar uma rota da aplicação.
B) Armazenar estado local e fornecer uma função para solicitar sua atualização.
C) Converter JSX em CSS.
D) Criar automaticamente uma tabela no servidor.
E) Substituir todas as props do componente.

**Gabarito: B.** O Hook retorna o valor de estado e uma função atualizadora; atualizar o estado pode provocar nova renderização.

### 14. Manipulador de evento

Qual forma passa a função `salvar` para ser executada em um clique, em vez de chamá-la durante a renderização?

A) `<button onClick={salvar()}>Salvar</button>`
B) `<button onClick={salvar}>Salvar</button>`
C) `<button click="salvar">Salvar</button>`
D) `<button event={salvar}>Salvar</button>`
E) `<button onClick="salvar()">Salvar</button>`

**Gabarito: B.** O manipulador recebe a referência da função; com parênteses, ela seria executada imediatamente.

### 15. Listas

Ao transformar uma coleção em elementos JSX com `map`, qual atributo especial deve ajudar React a identificar cada item?

A) `idKey`
B) `index`
C) `key`
D) `name`
E) `refId`

**Gabarito: C.** Cada elemento repetido deve receber uma `key` estável, geralmente baseada no identificador do dado.

### 16. Estado e renderização

Uma variável local comum é incrementada dentro de um componente React, mas nenhuma função de atualização de estado é chamada. Qual conclusão é a mais adequada?

A) A variável sempre atualiza a tela automaticamente.
B) A mudança na variável, por si só, não solicita uma nova renderização React.
C) React converte a variável em prop.
D) O componente passa a ser uma classe.
E) A aplicação encerra a execução.

**Gabarito: B.** Para atualizar a interface em resposta a estado, use o mecanismo de estado do React, como `useState`, em vez de depender da mutação de uma variável local.
