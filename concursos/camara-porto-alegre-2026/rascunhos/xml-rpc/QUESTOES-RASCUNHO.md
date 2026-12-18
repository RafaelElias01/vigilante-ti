# Questões inéditas — XML-RPC

**Rascunho para revisão do Claude.** Questões de apoio, não integradas ao banco oficial nem publicadas. Revisar nível, redação e aderência ao edital antes de usar.

### 1. Natureza do XML-RPC

Qual alternativa descreve corretamente XML-RPC?

A) Estilo arquitetural baseado exclusivamente em recursos e URIs.
B) Protocolo de chamada remota que envia chamadas e respostas XML pela rede.
C) Formato binário de armazenamento relacional.
D) Linguagem de programação orientada a objetos.
E) Extensão do HTML para criar formulários.

**Gabarito: B.** XML-RPC codifica chamadas de procedimentos e seus resultados em XML, usando HTTP como transporte típico.

### 2. Transporte

Segundo a especificação original, como uma chamada XML-RPC é enviada?

A) Em uma requisição HTTP POST, com o corpo em XML.
B) Somente por uma conexão FTP, em CSV.
C) Por uma mensagem DNS codificada em Base64.
D) Em uma requisição GET sem corpo.
E) Exclusivamente por uma fila SOAP.

**Gabarito: A.** A chamada é enviada no corpo XML de uma requisição HTTP POST.

### 3. Elemento da chamada

Qual elemento XML identifica o nome do procedimento que o servidor deve executar?

A) `<procedure>`
B) `<methodName>`
C) `<resource>`
D) `<operationURI>`
E) `<fault>`

**Gabarito: B.** A solicitação usa `<methodCall>` e o nome do procedimento aparece em `<methodName>`.

### 4. Parâmetros

Em uma chamada XML-RPC, onde ficam normalmente os argumentos do procedimento?

A) Em `<params>`, com cada argumento representado por `<param>` e `<value>`.
B) Apenas no cabeçalho `Host` do HTTP.
C) Dentro de `<methodName>`.
D) Em um elemento `<soap:Envelope>` obrigatório.
E) Em uma query SQL anexada ao XML.

**Gabarito: A.** A estrutura da chamada agrupa parâmetros em `<params>` e representa cada valor com `<param>` e `<value>`.

### 5. Tipos compostos

Qual afirmação distingue corretamente os tipos compostos descritos na especificação?

A) `array` é uma sequência de valores; `struct` reúne membros nomeados.
B) `array` contém apenas nomes de métodos; `struct` só aceita números.
C) Ambos são tipos escalares e não podem conter valores.
D) `struct` representa uma conexão HTTP; `array` representa uma URI.
E) `array` é usado apenas para falhas.

**Gabarito: A.** Arrays guardam valores em sequência; structs agrupam membros que associam nome e valor.

### 6. Resposta de sucesso

Qual elemento forma a raiz de uma resposta XML-RPC?

A) `<methodResponse>`
B) `<httpResult>`
C) `<soap:Body>`
D) `<jsonResponse>`
E) `<methodCall>`

**Gabarito: A.** Uma resposta XML-RPC usa `<methodResponse>`; em caso de sucesso, contém o valor retornado em `<params>`.

### 7. Falha remota

Como a especificação original representa uma falha da execução do método?

A) Com um elemento `<fault>` dentro de `<methodResponse>`.
B) Substituindo o XML por uma página HTML obrigatoriamente.
C) Apenas por um código 404, sem corpo.
D) Por um segundo elemento `<methodCall>` na resposta.
E) Por um registro em UDDI.

**Gabarito: A.** A resposta contém sucesso em `<params>` ou falha em `<fault>`, não ambos ao mesmo tempo.

### 8. XML-RPC, SOAP e REST

Qual afirmação está correta?

A) XML-RPC e SOAP são nomes diferentes para o mesmo envelope.
B) REST exige que toda chamada use XML-RPC.
C) XML-RPC representa chamadas a procedimentos; REST organiza a interface em torno de recursos; SOAP usa seu próprio envelope XML.
D) XML-RPC é um padrão do W3C para folhas de estilo.
E) SOAP não pode usar XML.

**Gabarito: C.** Os conceitos centrais são diferentes: chamada remota em XML-RPC, recursos no estilo REST e mensagens estruturadas no protocolo SOAP.
