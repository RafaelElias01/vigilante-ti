# Revisão da apostila 14

Feita em 17/12/2026 por Claude Sonnet (o CLAUDE.md pede Opus; o dono pediu Sonnet neste dia).

## Conferido
- Formato dos capítulos, 10 questões por capítulo (60; 37 médias, 23 difíceis), 5 alternativas, posição e tamanho da certa.

## Pendências antes de publicar
- **Nenhum código Ruby ou Rails foi executado** (sem Ruby neste PC). Rodar os exemplos e as questões dos capítulos 01 a 03.
- Exemplos de Vue e React não foram executados em projeto real.
- Fontes oficiais: conferidos em parte em 17/12/2026 (lista no fim do FONTES.md); falta o restante dos trechos acrescentados.
- Ver os esquemas e tabelas desenhados no PDF.
- Mover esta pasta para `apostilas/14-web-ruby-javascript/` (fica aqui para `npm test` não falhar antes da publicação).
- Registrar em `gerar.mjs` (APOSTILAS), `config/concursos.json` e no laço de `test/apostila.test.mjs`, numa branch `apostila/...` para o Actions gerar o publicado.
- NPS/RADIUS ficou de fora: rascunho ainda em escrita pelo Copilot.

## Revisão Opus de 2026-12-22

Feita por Claude Opus em 22/12/2026. Só revisão: nada do conteúdo foi alterado. Conferência nas páginas oficiais (WebFetch, acesso em 22/12/2026). **Nenhum código foi executado**: tentei baixar o JRuby (Ruby que roda no Java já instalado) para rodar os exemplos, mas o modo automático bloqueou o download; continua sem execução.

### Problemas encontrados (do mais grave ao menos grave)

**1. Médio: status 422 tratado como se `:unprocessable_entity` fosse só de "código mais antigo"** (capítulo 03, seção "Controller e parâmetros permitidos", parágrafo abaixo do código).
- Trecho atual: "O status 422 tem hoje o símbolo :unprocessable_content. Em código mais antigo aparece :unprocessable_entity, que é o mesmo número e está marcado como obsoleto no Rack."
- Fonte 1 (Rack, https://raw.githubusercontent.com/rack/rack/main/lib/rack/utils.rb): `422 => 'Unprocessable Content'` e o aviso "Status code ... is deprecated ... Please use :unprocessable_content instead" para `unprocessable_entity`.
- Fonte 2 (guia oficial do Rails 8.1.4.1, https://guides.rubyonrails.org/getting_started.html): o próprio guia atual usa `render :new, status: :unprocessable_entity`.
- As duas fontes discordam: o Rack marca como obsoleto, o guia atual do Rails ainda usa. Não é "código antigo".
- Correção proposta: "O 422 aparece com dois símbolos: :unprocessable_content (nome atual do Rack, que marca o outro como obsoleto) e :unprocessable_entity (ainda usado no guia oficial do Rails 8.1). Os dois dão 422; reconheça os dois na prova."

**2. Médio: strong parameters só na forma `require(...).permit(...)`** (capítulo 03, código do `ConcursosController`, método `concurso_params`).
- Trecho atual: `params.require(:concurso).permit(:nome, :banca)`.
- Fonte (https://guides.rubyonrails.org/getting_started.html e https://guides.rubyonrails.org/action_controller_overview.html, Rails 8.1): os exemplos principais usam `params.expect(product: [ :name ])`; o guia de controllers não mostra mais `require(...).permit(...)`.
- Correção proposta: manter `require/permit` (é o que aparece em material e prova mais antigos) e acrescentar uma linha: "No Rails 8 os guias usam `params.expect(concurso: [:nome, :banca])`, com o mesmo efeito." PENDENTE: não conferi se `require/permit` está marcado como obsoleto (acho que não, mas não li na API).

**3. Médio: alternativa certa é a mais longa em proporção acima do acaso** (questoes.json).
- Contagem refeita (script sobre o questoes.json): a certa é estritamente a mais longa em **18 de 60** (30%) e empata com a mais longa em mais 4 (22 de 60, 37%); ao acaso seria cerca de 1 em 5 (20%). A certa é a mais curta em 14 de 60.
- Casos em que a certa é bem mais longa que a maior errada (razão de caracteres): W046 (1,77), W053 (1,68), W054 (1,65), W044 (1,63), W060 (1,58), W017 (1,46), W026 (1,45), W057 (1,42), W030 (1,39), W033 (1,36). As 18 em que é a mais longa: W017, W020, W021, W025, W026, W030, W033, W034, W036, W037, W044, W046, W047, W050, W053, W054, W057, W060.
- A revisão de 17/12 diz que o tamanho da certa foi conferido; esta contagem discorda.
- Correção proposta: alongar uma ou duas erradas em ao menos as cinco primeiras (por exemplo, em W046 escrever "um irmão alterar diretamente as props do outro irmão, sem passar pelo pai"; em W053 "HTTP 404 Not Found sem corpo, pois o método não existe").

**4. Baixo: saída de `group_by` no formato antigo do Ruby** (capítulo 02, "Aprofundamento: agrupar, ordenar e encadear").
- Trecho atual: `# {3=>["Ana", "Bia"], 6=>["Carlos"]}`.
- Fonte (anúncio do Ruby 3.4.0, https://www.ruby-lang.org/en/news/2024/12/25/ruby-3-4-0-released/): "Other keys now have spaces around `=>`: `'{"user" => 1}'`, while previously they didn't". A própria página da classe Enumerable ainda mostra o formato antigo (`{1=>[1, 4], ...}`).
- Correção proposta: `# {3 => ["Ana", "Bia"], 6 => ["Carlos"]}  (antes do Ruby 3.4: {3=>[...]})`. O valor é o mesmo; só muda a escrita.

**5. Baixo: definição de `protected` incompleta** (capítulo 01, "Passagem de argumentos e mutabilidade", último parágrafo).
- Trecho atual: "protected (chamável por outros objetos da mesma classe, dentro dela)".
- Fonte (https://docs.ruby-lang.org/en/master/syntax/modules_and_classes_rdoc.html): "When calling a protected method the sender must inherit the Class or Module which defines the method." Ou seja, vale também para subclasses.
- Correção proposta: "protected (pode ser chamado com receptor explícito, mas só de dentro de métodos da mesma classe ou de suas subclasses)". O `private` está certo ("without a receiver", exceto `self` literal).

**6. Baixo: cabeçalhos obrigatórios do XML-RPC ficaram de fora** (capítulo 06, "Como a chamada acontece", passo 2).
- Trecho atual: só "com Content-Type: text/xml".
- Fonte (https://xmlrpc.com/spec.md): "A User-Agent and Host must be specified." / "The Content-Type is text/xml." / "The Content-Length must be specified and must be correct."
- Correção proposta: acrescentar "A especificação exige também User-Agent, Host e Content-Length correto." (Detalhe que banca pode cobrar como item certo/errado.)

**7. Baixo, PENDENTE: possível ambiguidade em W023, alternativa D** (`order(params[:nome])`).
- Até onde sei, versões novas do Rails recusam SQL bruto em `order` sem `Arel.sql`, o que deixaria D "parcialmente protegida". **Não conferi na fonte** (o guia de segurança lido não trata de `order`). O gabarito E continua o único plenamente certo. Proposta, se confirmado: trocar D por `find_by_sql("... where nome = '" + params[:nome] + "'")`.

**8. Baixo: três letras iguais seguidas** (W051, W052, W053 = A, A, A; abertura do capítulo 06).
- Distribuição geral equilibrada (12 de cada letra); maior repetição seguida é 3; trios que se repetem (AEC nas posições 4 e 43, DCD em 18 e 29, BEA em 32 e 41, DAC em 36 e 46) são compatíveis com o acaso. Não há padrão de trio.
- Correção proposta: trocar a posição da certa em W052 ou W053 para quebrar o AAA.

### Conferido e correto (com a fonte)
- **Capítulo 06 / XML-RPC** (https://xmlrpc.com/spec.md): HTTP POST; Content-Type text/xml; "If no type is indicated, the type is string"; i4/int "four-byte signed integer"; boolean 0/1; exemplo 19980717T14:08:55; "Unless there's a lower-level error, always return 200 OK"; params com um único param; "can not contain both a <fault> and a <params>"; faultCode int e faultString string; struct e array recursivos e com tipos misturados; Dave Winer, 15/06/1999; não há tipo nulo. Batem com o capítulo e com W051 a W056 e W059.
- **Ruby**: só false e nil são falsos (control_expressions); `unless` é o oposto de `if`; `&.` pula a chamada quando o receptor é nil (calling_methods); `||=` atribui se nil ou false e `@@` é compartilhada com subclasses e instâncias (assignment); else só sem exceção e ensure sempre (exceptions); lambda estrita com ArgumentError, Proc preenche com nil, return da Proc sai do método (Proc); `Array.new(n, obj)` repete o mesmo objeto, índice fora devolve nil, negativo conta do fim, `map!` substitui no próprio Array, `each` devolve self (Array); `select` de Hash devolve Hash novo, `[]` devolve o padrão, fetch levanta KeyError (Hash); find, partition, group_by, reduce, sum e a regra de definir `each` (Enumerable); `respond_to_missing?` é o gancho do `respond_to?` e `extend` acrescenta métodos ao objeto (Object); `~> 1.5` = ">= 1.5 e < 2.0" (https://guides.rubygems.org/versioning/).
- **Rails 8.1.4.1**: rotas casadas na ordem declarada; as 7 rotas de `resources`; `only:` (routing); chave estrangeira na tabela de quem declara belongs_to; `dependent: :destroy` chama destroy nos associados (association_basics); pluralização em inglês, find levanta exceção (RecordNotFound na API FinderMethods), find_by devolve nil, save/update devolvem false, versões com ! levantam RecordInvalid (active_record_basics); db/migrate com data-hora, schema.rb atualizado, rollback STEP, db:seed, "não editar migration já versionada, criar outra", timestamps (migrations); N+1 resolvido com includes "2 queries, as opposed to the 11" e placeholder `?` contra injeção (querying); CSRF por token (security); escape automático na view ("Since escaping tags is now default", OutputSafetyHelper#raw); partial com sublinhado e layout (action_view_overview); RAILS_ENV define o ambiente (configuring); convenção sobre configuração, DRY e MVC (getting_started).
- **Vue**: ref desembrulhado no template, Proxy, desestruturar perde a reatividade, reactive só para objetos, atualização do DOM assíncrona e nextTick (reactivity-fundamentals); watch preguiçoso, `immediate: true`, `once` (só 3.4+), watchEffect imediato (watchers); computed com cache e sem efeitos colaterais (computed); `{{ }}` é texto, v-html arrisca XSS, `:` e `@` (template-syntax); v-if × v-show (conditional); props somente leitura, filho emite evento (props); key com id estável (list); .prevent e .stop (event-handling); .trim, .number, .lazy (forms); onMounted, onUpdated, onUnmounted com limpeza de temporizador (lifecycle API); Pinia recomendado (state-management).
- **React**: fila de atualizações (exemplo idêntico ao W041, resultado 6; regra do "replace" que sustenta W042); `0 && ...` mostra 0; regras dos Hooks; useRef não renderiza; useEffect sem lista, com `[]`, com dependências, limpeza e ciclo extra do modo estrito; Object.is e mutação ignorada; fragmento, tags fechadas, className, htmlFor; key estável, índice e Math.random como erro.
- **Gabaritos**: as 60 respostas refeitas uma a uma; nenhuma errada. Com apoio direto em fonte oficial: 48 (W001, W002, W005, W007, W008, W010, W012 a W014, W016 a W018, W020 a W045, W047 a W049, W051 a W056, W059).

### NÃO verificado (PENDENTE)
- Execução de todo o código Ruby/Rails (capítulos 01 a 03; W001 a W030) e dos exemplos Vue/React.
- Gabaritos só por raciocínio, sem trecho de fonte: W003, W004 (ordem de busca com módulo incluído), W006, W009 (item I, TypeError), W011, W015 (partition em Hash com `|_, v|`), W019 (item II, `bundle exec`: página do Bundler veio vazia), W046, W050, W057 (itens II e III, REST e SOAP), W058, W060 (XXE).
- Capítulos: aviso ao reatribuir constante; mensagem "divided by 0"; símbolo como objeto único; FrozenError; `soma.call(1)` → "1-"; `sum` com `|_, v|` em Hash; tabela de status HTTP (RFC 9110 não chegou à seção 15); DOM virtual e toRef no Vue; linhas de useMemo/useCallback/useContext; tabela JSON-RPC 2.0; `system.listMethods` como extensão; SOAP/WSDL; contagem "51 consultas" com `.size`; significado do número em `Migration[8.1]` (o guia só mostra, não explica).

### Riscos
- Fonte única em quase tudo (uma página oficial por fato); WebFetch resume a página com um modelo pequeno, e páginas longas (Array, Hash, Enumerable) foram lidas em partes.
- Duas fontes oficiais discordam no 422 (Rack × guia do Rails) e no formato do inspect (anúncio do Ruby 3.4 × página da Enumerable); por isso a proposta é ensinar as duas formas.

### Resumo
- Afirmações e gabaritos conferidos: 60 gabaritos refeitos + cerca de 70 afirmações dos capítulos checadas.
- Corretos: 60 de 60 gabaritos, **por leitura e raciocínio, sem executar nenhum código** (o download do JRuby foi bloqueado); 48 deles com trecho de fonte oficial e 12 só por raciocínio (W003, W004, W006, W009, W011, W015, W019, W046, W050, W057, W058, W060). Os que dependem do comportamento real do Ruby só ficam confirmados depois de rodar os exemplos.
- Com problema: 8 achados (3 médios: 422, strong parameters, certa mais longa; 5 baixos: inspect do Ruby 3.4, protected, cabeçalhos XML-RPC, W023-D, sequência AAA).
- PENDENTES: execução do código; 12 gabaritos sem trecho de fonte; cerca de 15 afirmações de capítulo listadas acima; W023-D.

## Correções aplicadas em 22/12/2026

Feitas por Claude Opus em 22/12/2026, a partir da "Revisão Opus de 2026-12-22" acima. Cada fonte foi **baixada de novo em texto bruto (curl) e a frase procurada no arquivo** antes de mudar. Nenhum código foi executado (continua sem Ruby neste PC).

### Aplicadas (fonte reconferida)
1. **Status 422** (capítulo 03, logo abaixo do código do controller). Agora ensina os dois símbolos, com versão:
   - `:unprocessable_content`: Rack 3.1 em diante. Reconferido em https://raw.githubusercontent.com/rack/rack/main/lib/rack/utils.rb (`422 => 'Unprocessable Content'`; `OBSOLETE_SYMBOL_MAPPINGS` com `unprocessable_entity: :unprocessable_content`; aviso "Status code ... is deprecated ... Please use :unprocessable_content instead") e no CHANGELOG do Rack (https://raw.githubusercontent.com/rack/rack/main/CHANGELOG.md, seção "[3.1.0] - 2024-06-11": "update descriptions for 413, 422, & 451").
   - `:unprocessable_entity`: o guia atual do Rails 8.1 (https://guides.rubyonrails.org/getting_started.html, rodapé "v8.1.4.1") usa `status: :unprocessable_entity` (14 ocorrências; nenhuma de `:unprocessable_content`).
   - O código de exemplo continua com `:unprocessable_content`; o texto diz que os dois valem 422 e que `:unprocessable_entity` não é "código antigo".
2. **Strong parameters** (capítulo 03). Mantido `params.require(:concurso).permit(:nome, :banca)` e acrescentado `params.expect(concurso: [:nome, :banca])` (comentário no código + parágrafo). Reconferido: notas do Rails 8.0 (https://guides.rubyonrails.org/8_0_release_notes.html): "Introduce safer, more explicit params handling method with params#expect such that params.expect(table: [ :attr ]) replaces params.require(:table).permit(:attr)"; guia de controllers 8.1 (https://guides.rubyonrails.org/action_controller_overview.html): "The expect method provides a concise and safe way to require and permit parameters" e exemplo `params.expect(person: [:name, :age])`; getting_started usa `params.expect(product: [ :name ])`. Não afirmei que `require/permit` está obsoleto (as notas dizem "replaces", não "deprecated").
3. **Saída do `group_by`** (capítulo 02, "Aprofundamento"). Agora `# {3 => ["Ana", "Bia"], 6 => ["Carlos"]}` e uma linha explicando a mudança do Ruby 3.4. Reconferido no anúncio do Ruby 3.4.0 (https://www.ruby-lang.org/en/news/2024/12/25/ruby-3-4-0-released/): "Other keys now have spaces around `=>`: `'{"user" => 1}'`, while previously they didn't: `'{"user"=>1}'`". W013 (`h[3].inspect`, saída de Array) não muda.
4. **`protected`** (capítulo 01, último parágrafo de "Passagem de argumentos e mutabilidade"). Agora: "pode ser chamado com receptor explícito, como `outro.m`, mas só de dentro de métodos da classe que o define ou de suas subclasses". Reconferido em https://docs.ruby-lang.org/en/master/syntax/modules_and_classes_rdoc.html: "When calling a protected method the sender must inherit the Class or Module which defines the method. Otherwise a NoMethodError will be raised." (o exemplo da página usa `other.m`).
5. **Cabeçalhos do XML-RPC** (capítulo 06, "Como a chamada acontece", passo 2). Acrescentado User-Agent, Host e Content-Length presente e correto. Reconferido em https://xmlrpc.com/spec.md: "A User-Agent and Host must be specified." / "The Content-Type is text/xml." / "The Content-Length must be specified and must be correct."
6. **W023, alternativa D** (era `order(params[:nome])`). Confirmado na API do Rails (https://api.rubyonrails.org/classes/ActiveRecord/QueryMethods.html, método `order`, item "strings"): "This could be a source of SQL injection, so only strings composed of plain column names and simple function(column_name) expressions with optional ASC/DESC modifiers are allowed." Ou seja, `order` com texto do usuário já é parcialmente barrado, e D podia ser discutida em recurso. Troquei D por `find_by_sql("select * from c where nome = '" + params[:nome] + "'")` (concatenação, claramente vulnerável) e o comentário. Gabarito continua E.
7. **Certa mais longa** (questoes.json). Alonguei uma errada, sem mudar o sentido, em 7 questões: W046 (B: "um irmão alterar diretamente as props do outro irmão, sem passar pelo pai"), W053 (B: "HTTP 404 Not Found sem corpo, pois o método não existe"), W054 (C: "status e reason, copiados da linha de status do HTTP"), W044 (D: "a limpeza do efeito anterior é executada e a busca é repetida com o novo id"), W060 (C: "de injeção de SQL, evitado criando índices nas tabelas do banco"), W026 (C: "os cargos têm a coluna concurso_id trocada para nil e continuam na tabela", efeito de `dependent: :nullify`), W017 (troquei a errada `initialize` por `instance_variable_get`; conferido em https://docs.ruby-lang.org/en/master/Object.html: "Returns the value of the given instance variable, or nil if the instance variable is not set"). Comentários atualizados junto. Resultado: 18 de 60 (30%) caiu para 11 de 60 (18,3%).
8. **Trio AAA** (W051 a W053). Em W052 a certa ("value, array, data, value") trocou de lugar com "array, member, name, value": passou de A para C. Os comentários citam o texto das alternativas, não a letra; nenhuma alternativa diz "todas as anteriores" ou "alternativa A" (conferido com grep).

### Conta do gabarito (mesma conta de `apostilas/test/apostila.test.mjs`, bloco "o banco real não entrega a resposta"), rodada em 22/12/2026 depois das mudanças
```
Repetição a cada N (precisa < 0,5): N=1: 6/59 = 0.102; N=2: 8/58 = 0.138; N=3: 8/57 = 0.140; N=4: 11/56 = 0.196; N=5: 10/55 = 0.182; N=6: 10/54 = 0.185; N=7: 10/53 = 0.189; N=8: 13/52 = 0.250; N=9: 14/51 = 0.275; N=10: 10/50 = 0.200
Giro máximo: 16/59 = 0.271 (precisa < 0,4)
Certa estritamente mais longa: 11/60 = 18.3% (W020, W021, W025, W030, W033, W034, W036, W037, W047, W050, W057)
Letras: A=11 B=12 C=13 D=12 E=12
Trios iguais seguidos: nenhum
Sequência: EDCAECABEDECBDDEBDCDCEEBBAEDDCDBEABDACCBBEAECDACBCACADBACEBA
```
Também conferido por script: JSON válido, 60 questões, 5 alternativas distintas em cada, e o comentário de cada questão cita a certa ("Certa: ...") e todas as erradas pelo texto atual.

### Não aplicado / PENDENTE
- Nenhum item dos 8 ficou sem aplicar.
- Continua PENDENTE tudo da lista "NÃO verificado" acima (execução do código Ruby/Rails, Vue e React; 12 gabaritos só por raciocínio; cerca de 15 afirmações de capítulo).
- As 11 questões em que a certa ainda é a mais longa têm razão de no máximo 1,42 (W057, só "II e III, apenas." contra "I, II e III."); não mexi.
- O PDF não foi gerado nem olhado (a prévia ainda não está em `gerar.mjs`).

## Revisão Opus 2026-12-22 (apostila 14, passo 2)

Feita por Claude Opus em 22/12/2026, sobre a pasta já movida para `apostilas/14-ruby-rails-web/` (o item "Mover esta pasta" da lista de 17/12 está feito; ela já está em `gerar.mjs` e no laço de `apostilas/test/apostila.test.mjs`). Cada fonte foi **baixada em texto bruto** (curl; páginas HTML convertidas em texto por script) e a frase procurada no arquivo. Versões: Ruby = documentação `docs.ruby-lang.org/en/master` (ramo de desenvolvimento, série 4.x; nada do que está na apostila mudou nela); Rails = guias v8.1.4.1 e API do Rails 8.1; Vue = repositório oficial `vuejs/docs` (Vue 3); React = repositório oficial `reactjs/react.dev` (React 19); XML-RPC = `xmlrpc.com/spec.md`.

**Nenhum código foi executado.** Tentei de novo baixar o JRuby (Ruby que roda no Java já instalado) do Maven Central; o modo automático bloqueou outra vez. Toda saída de exemplo Ruby/Rails foi conferida pela documentação (exemplo igual ou regra escrita), não por execução: **não executado**.

### Corrigido (antes → depois)
1. Cap. 02, caixa "atenção": "`select` devolve sempre uma lista" → "`select` devolve uma coleção: Array quando aplicado a Array, Hash quando aplicado a Hash". O próprio capítulo (exemplo do `total`) e a W018 dizem que `select` em Hash devolve Hash; a caixa se contradizia. Também "`find` devolve um elemento" ganhou "(ou nil)" (Enumerable#find: "→ object or nil").
2. Cap. 01, símbolos: "imutável e único ... a chave preferida de um Hash" → "único: durante toda a execução, o mesmo nome dá sempre o mesmo objeto ... muito usado como chave de Hash, que tem escrita curta para chave símbolo". "Imutável" e "preferida" não estão na documentação; ficou só o que está (Symbol: "The same Symbol object will be created for a given name or string for the duration of a program's execution"; Hash: "only for a key that's a symbol, you can use a newer JSON-style syntax").
3. Cap. 01, Proc e lambda: "Um bloco não é um objeto, mas pode virar um" → "Um bloco pode ser guardado num objeto: Proc e lambda ...". A frase "não é um objeto" não foi achada na documentação; Proc: "A Proc object is an encapsulation of a block of code".
4. Cap. 03, migration: "# O número entre colchetes é a versão do Rails que gerou o arquivo" → "versão do Rails para a qual a migration foi escrita; garante que ela rode igual depois de atualizar o Rails". Fonte: código do Rails, `activerecord/lib/active_record/migration/compatibility.rb` (comentário oficial: "This file exists to ensure that old migrations run the same way they did before a Rails upgrade. e.g. if you write a migration on Rails 6.1, then upgrade to Rails 7, the migration should do the same thing").
5. Cap. 03, ambientes: test "banco próprio, que pode ser limpo" → "banco próprio, separado dos dados reais" (guia de testes: "A dedicated test database allows you to set up and interact with test data in isolation"). "Pode ser limpo" não foi achado.
6. Cap. 04, evento do filho: `@somar="total += $event"` → `@somar="(n) => total += n"`. O guia do Vue 3 documenta `$event` só para o evento do DOM; para evento de componente com valor, o exemplo oficial é `@increase-by="(n) => count += n"` (guide/components/events.md).
7. Cap. 05, tabela de Hooks: useCallback "recria se a dependência mudar" → "devolve a mesma função até a dependência mudar" (useCallback: "React will give you the same function again if the dependencies have not changed").
8. Cap. 05, "Aprofundamento: DOM virtual": acrescentada a origem do nome, com fonte (Vue, rendering-mechanism: "The concept was pioneered by React"). react.dev, nas páginas lidas, fala em "render and commit" e "React only changes the DOM nodes if there's a difference between renders", sem o nome "virtual DOM".
9. Cap. 02, tabela HTTP: DELETE "204 No Content" → "204 No Content (ou 200 OK)" (RFC 9110, 9.3.5: 202, 204 ou 200).
10. W011, comentário da errada "225": "Eleva a soma ao quadrado" estava com a conta errada (soma dos ímpares 9, 9² = 81, não 225) → "É o quadrado da soma de todos os números (1 + 2 + 3 + 4 + 5 = 15; 15 × 15 = 225), sem filtrar os ímpares".
11. W047, comentário da errada `setP(idade = 31)`: "Passaria um número no lugar do objeto" → acrescentado que em módulo JavaScript (modo estrito) atribuir a variável não declarada dá erro (MDN, Strict mode: "The entire contents of JavaScript modules are automatically in strict mode"; "Assigning to an undeclared variable throws a ReferenceError").

### Acrescentado (lacuna do edital, item 15 "estruturas de controle")
12. Cap. 01: `until`, `for ... in`, `next` e `break`, com exemplo e uma linha de explicação. Fonte: control_expressions ("The until loop executes while a condition is false"; "The for loop ... using #each"; "The for loop is rarely used in modern ruby programs"; "Use break to leave a block early"; "Use next to skip the rest of the current iteration"). Saída do exemplo (`1`) por raciocínio, não executado.

### Removido
- "imutável" (símbolo), "chave preferida" (símbolo), "um bloco não é um objeto", "pode ser limpo" (banco de teste): sem trecho de fonte; reescritos sem a afirmação (itens 2, 3 e 5).

### Pendências anteriores resolvidas com fonte (sem mudar o texto)
- Aviso ao reatribuir constante: ruby-lang.org, "Ruby from other languages": "If you modify an already initialized constant, it will trigger a warning, but not halt your program."
- "divided by 0": ZeroDivisionError ("42 / 0 #=> ZeroDivisionError: divided by 0").
- FrozenError: "Raised when there is an attempt to modify a frozen object."
- `soma.call(1)` → `"1-"`: Proc ("p.call(1) #=> "x=1, y=", nil substituted instead of error") + NilClass#to_s ("nil.to_s # => """).
- `"2" + 3` → TypeError (W009, item I): language/implicit_conversion_rdoc (método que espera String sem `to_str` "Raises TypeError (no implicit conversion of ... into String)").
- Ordem de busca com módulo incluído (cap. 01 e W004): Module#ancestors ("Object.ancestors # => [Object, JSON::GeneratorMethods, PP::ObjectMixin, Kernel, BasicObject]": classe, módulos incluídos, superclasse) e modules_and_classes ("[Object, A, Kernel, BasicObject]").
- W006: `yield` equivale a `bloco.call` (methods_rdoc: "This method is equivalent to the first method", `my_block.call(self)`); Proc#call "Returns the value of the last expression evaluated in the block"; Proc "closures ... remember and can use the entire context". O valor 13 de `x += n` é por raciocínio (a documentação de atribuição não traz frase sobre o valor da expressão).
- W015 e `sum { |_, v| v }`: Enumerable#partition em Hash ("h.partition {|key, value| ...} # => [[[:bar, 1], ...], [[:foo, 0]]]"); Enumerable#sum com bloco ("calls the block with each element; returns the sum"). O `sum` em Hash com `|_, v|` segue a mesma regra de desmontar o par; não executado.
- W019 item II e Gemfile.lock (cap. 02): guides.rubygems.org (Bundler 4.1.3; bundler.io agora redireciona para lá): bundle exec "executes the command, making all gems specified in the Gemfile available"; bundle install "persist the full names and versions of all gems ... into a file called Gemfile.lock".
- `define_method` com nome em String (cap. 02): assinatura RBS da documentação "(interned symbol)" e `core/builtin.rbs` do ruby/rbs: "type interned = Symbol | string".
- Enumerable vale para Array, Hash e Range: "These Ruby core classes include (or extend) Enumerable: ... Array ... Hash ... Range".
- `&:length`: Symbol#to_proc ("Returns a Proc object which calls the method with name of self on the first parameter").
- Classes abertas (monkey patching): "Ruby classes are open" (ruby-lang.org).
- Tabela de status HTTP (cap. 02) e W020: RFC 9110 (POST criou → "SHOULD send a 201 (Created)"; PUT → "200 (OK) or a 204 (No Content)"; DELETE → 202, 204 ou 200; 4xx "client", 5xx "server"; "422 Unprocessable Content"). PATCH não está na RFC 9110 (é a RFC 5789; não conferi).
- "51 consultas" com `.size` (cap. 03): API CollectionProxy#size "If the collection hasn't been loaded, it executes a SELECT COUNT(*) query" (1 + 50 = 51; com includes a coleção já vem carregada).
- Ambientes (cap. 03): configuring ("config.enable_reloading ... Defaults to true in the development environment, and false in the production environment"; "consider_all_requests_local ... true by default in the development and test environments, and false in production"; "ENV["RAILS_ENV"] defines the Rails environment"); `bin/rails routes`, `except:` (routing); `permit!` (action_controller_overview).
- W022, 404 do `find`: configuring, rescue_responses `"ActiveRecord::RecordNotFound" => :not_found`.
- Vue (cap. 04): DOM virtual ("Vue's rendering system is based upon" o virtual DOM; patch/diff); toRef ("The created ref is synced with its source property"); v-if × v-show ("prefer v-show if you need to toggle something very often"); SFC com template/script/style; computed × método ("a method invocation will always run the function whenever a re-render happens"); Vue Router/SPA; provide/inject e "prop drilling"; Proxy no Vue 3; `.trim`, `.number`.
- React (cap. 05): useMemo ("cache the result of a calculation between re-renders"), useContext ("closest SomeContext above"; "React automatically re-renders components that read some context if it changes"); render recursivo; ordem dos Hooks ("rely on a stable call order on every render"); "0 &&" mostra 0; key com índice/Math.random; nome com maiúscula; "the library for web and native user interfaces" (react.dev).
- XML-RPC (cap. 06): JSON-RPC 2.0 (jsonrpc.org/specification: membro "method"; "Either the result member or error member MUST be included"); `system.listMethods` é extensão (não aparece na spec; a biblioteca padrão do Python oferece "register_introspection_functions ... system.listMethods"); SOAP 1.2 (W3C, Part 1, 5.1: Envelope com "An optional Header" e "A mandatory Body"); WSDL 1.1 (W3C Note: "WSDL is an XML format for describing network services", com ligação a SOAP 1.1); REST como estilo arquitetural (Fielding, cap. 5: "the Representational State Transfer (REST) architectural style"); XXE (OWASP: "Disable document type definitions (DTDs) whenever possible ... disable external entity resolution"); spec sem nada de segurança (busca por "secur"/"auth" vazia).
- Gabaritos antes "só por raciocínio" agora com fonte: W003 (regra do `<<` × `+`, cap. 01; não executado), W004, W006, W009, W011 (reduce(0, :+)), W015, W019, W057, W058, W060. W046 e W050 seguem o react.dev (sharing-state, responding-to-events).

### Questões: refeitas uma a uma
- 60 gabaritos conferidos de novo: nenhum errado; nenhuma questão com duas respostas defensáveis achada; nenhuma "todas as anteriores"; cada comentário explica a certa e todas as erradas (2 comentários corrigidos, itens 10 e 11).
- `node --test test/previas.test.mjs`: 5 de 5 passam (inclui "prévia 14-ruby-rails-web: gabarito sem padrão, certa não é a mais longa e formato válido").
- `node --test apostilas/test/apostila.test.mjs`: 22 de 22 passam.
- Conferência dos capítulos (`conferirCapitulo` do `gerar.mjs`): 6 de 6 ok; esquemas SVG com `<title>` em todos (3, 3, 2, 3, 2, 2).

### Continua NÃO verificado (e por quê)
- Execução de qualquer código Ruby/Rails (sem Ruby no PC; download do JRuby bloqueado pelo modo automático) e dos exemplos Vue/React (não montei projeto). As saídas estão conferidas pela documentação, não rodadas.
- `x += n` devolver 13 (W006) e `sum { |_, v| v }` em Hash dar 12: raciocínio apoiado nas regras citadas, sem frase literal.
- PATCH (RFC 5789) na tabela HTTP: não conferido.
- O PDF não foi olhado nesta revisão (os esquemas foram lidos no código SVG: textos dentro das caixas, cores fortes com texto branco).

## Execução do código e acréscimos (22/12/2026)

Feito por Claude Sonnet 5.6. **As pendências de execução acima estão encerradas** (ficam só as listadas no fim desta seção).

### Executado
- Ruby 4.0.10 portátil (RubyInstaller oficial, fora do repositório): exemplos dos capítulos 01 e 02 e o código de W001 a W006 e W010 a W018. Todas as saídas bateram.
- Rails 8.1.4.1 com SQLite, numa aplicação mínima montada à mão: rotas, only, ordem declarada na listagem, strong parameters (require/permit e expect), 422 com os dois símbolos, 404, CSRF, escape na view, before_action, validações, save/save!/create!, scope, before_save, dependent: :destroy, N+1 (51 contra 2 consultas), where com ?, interpolação e concatenação injetáveis, order com SQL bruto recusado, migrate, rollback, STEP=2, seed. Ambientes: conferidos nos modelos de config/environments do gerador (não subi os três).
- RubyGems e Bundler: Gemfile com "pg", "~> 1.5" (instalou pg 1.7.1), Gemfile.lock e bundle exec.
- XML-RPC: exemplos lidos e chamadas feitas com a biblioteca xmlrpc do Python 3.12 (value sem tipo vira texto; método inexistente volta 200 com fault). Não foi usado um cliente XML-RPC em Ruby.
- Vue 3.5.48 e React 19.3.1 em jsdom (Node 24): refs, computed, watch, watchEffect, toRef, diretivas, .prevent, SFC com script setup, props e emit; lotes de estado, W041, W042, W043, W047, W050, useEffect e modo estrito, useRef, useMemo, useCallback, useContext.
- JavaScript (capítulo 07 e W061 a W070) no Node 24.

### Erros achados
- Nenhuma saída nem gabarito errado nas questões W001 a W060 executáveis.
- W033, comentário de "lazy: true": "O watch já é preguiçoso por padrão." → "Não é opção do watch, que já é preguiçoso por padrão."

### Acrescentado (lacunas frente ao edital)
- Cap. 01: ternário, case com intervalo, loop, super. Cap. 02: push/pop/shift/unshift, merge, transform_values, class_eval e instance_variable_get/set. Cap. 03: rotas aninhadas, member, collection, resource singular, namespace, API (--api, ActionController::API, render json), add_column/add_index, up/down, has_one, has_many through, inflexão em português. Cada bloco com esquema SVG (menos os dois parágrafos curtos de metaprogramação e migrations).
- Cap. 07 novo (item 15, "javascript: conceitos, estruturas de controle"): não havia if/switch/laços de JavaScript em nenhuma apostila (a 10, cap. 13, trata de var/let, ===, funções e assincronia).
- Questões W061 a W072 (10 do cap. 07, 2 do cap. 03).

### Conferências
- test/previas.test.mjs: 5 de 5. conferirCapitulo e problemasDeEquilibrio: sem achados. Esquemas dos capítulos 01, 02, 03 e 07 desenhados no Edge e olhados.
- Não rodei apostilas/test nem gerar.mjs; o PDF não foi gerado.

### Continua sem verificar
- PATCH na RFC 5789.
- Fora desta pasta: o título da apostila em gerar.mjs não cita JavaScript; COBERTURA.md ainda diz que nenhum código foi executado e não lista o cap. 07.

## Auditoria de 24/12/2026 (apostilas 13 a 17)

Feita pelo Claude Sonnet 5.6, a pedido do dono. Nenhum capítulo nem questão desta apostila foi alterado: não achei erro comprovado.

### Conferido
- 72 gabaritos resolvidos às cegas: 72 de 72 iguais.
- Código rodado de novo (Ruby 3.3.6 e Node 22): W001 a W006, W010 a W015, W063 a W065, W067, W070 e os exemplos Ruby e JavaScript dos capítulos 01, 02 e 07. Todas as saídas bateram.
- Capítulo 07 (ainda sem revisão independente antes desta): fatos de JavaScript lidos e exemplos rodados, sem erro.
- PATCH: RFC 5789, seção 2.1, usa 204 e admite outros códigos de sucesso. Encerra a pendência.
- Todos os capítulos têm esquema SVG com `<title>`.

### Falta frente a `docs/padrao-conteudo.md`
- Nenhuma questão de nível fácil (46 médias, 26 difíceis).
- As caixas de atenção não estão no formato "errado → certo" nem ligadas à FCC.

### Não conferido
- Rails, Vue e React não foram rodados de novo (valem as execuções de 22/12/2026).
- As demais páginas de documentação não foram relidas nesta passada (valem as conferências de 22/12/2026).
- O PDF gerado e o desenho dos esquemas em imagem.

## Estilo da banca, 24/12/2026

Feito pelo Claude Sonnet 5.6, a pedido do dono. Fecha as duas faltas apontadas na auditoria acima.

### Entrou
- 15 questões (W073 a W087): 14 de nível fácil, 2 por capítulo, e 1 de afirmativas I, II e III no cap. 07 (W087, média). Total: 87.
- Em cada um dos 7 capítulos, o quadro "Pegadinhas: errado e certo". Ele substitui a caixa de atenção anterior e mantém os pontos dela. O texto avisa que não há contagem de cobrança da FCC.

### Conferido
- `node --test test/previas.test.mjs apostilas/test/estilo.test.mjs apostilas/test/textos-base.test.mjs`: 8 de 8.
- `problemasDeEquilibrio` e `problemasDeTamanhoPorCapitulo`: sem achados.
- Rodado em Ruby e Node: valores falsos em Ruby, interpolação, `map`, `do...while`, chaves do `for...in`, queda no `switch` e `forEach` em array vazio.

### Não conferido
- As questões novas não passaram por revisão independente.
- `apostilas/test/apostila.test.mjs` não rodou (dependência não instalada); o PDF não foi gerado e os quadros não foram vistos em navegador.
