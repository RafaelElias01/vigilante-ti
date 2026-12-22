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
