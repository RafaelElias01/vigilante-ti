# Fontes da apostila 14 (Ruby, Rails, VueJS, ReactJS e XML-RPC)

Base: rascunhos em `concursos/camara-porto-alegre-2026/rascunhos/` (feitos com o Copilot), ampliados e revisados pelo Claude em 17/12/2026. Questões reescritas do zero (W001 a W060).

As páginas abaixo foram consultadas na fase de rascunho (acesso registrado em 17/12/2026). Os acréscimos da revisão vêm de conhecimento do modelo e **não foram relidos nas fontes**.

| Tema | Fonte | Uso no rascunho | Acesso |
|---|---|---|---|
| Tutorial introdutório de Ruby | https://www.ruby-lang.org/pt/documentation/quickstart/ | Expressões, métodos, módulos e noções da linguagem | 17/12/2026 |
| Documentação Ruby em português | https://www.ruby-lang.org/pt/documentation/ | Portal de tutoriais e documentação de referência | 17/12/2026 |
| Classe `Array` | https://docs.ruby-lang.org/en/master/Array.html | Coleção ordenada e indexada, criação e operações | 17/12/2026 |
| Classe `Hash` | https://docs.ruby-lang.org/en/master/Hash.html | Pares chave-valor e formas de acesso | 17/12/2026 |
| Classe `Module` | https://docs.ruby-lang.org/en/master/Module.html | Módulos e recursos de reflexão/metaprogramação | 17/12/2026 |
| Guia oficial de início do Rails | https://guides.rubyonrails.org/getting_started.html | Estrutura de aplicação e MVC | 17/12/2026 |
| Active Record Basics | https://guides.rubyonrails.org/active_record_basics.html | ORM, modelos e convenções | 17/12/2026 |
| Active Record Migrations | https://guides.rubyonrails.org/active_record_migrations.html | Alterações versionadas de esquema | 17/12/2026 |
| Routing from the Outside In | https://guides.rubyonrails.org/routing.html | `config/routes.rb`, verbos HTTP e ações | 17/12/2026 |
| Rails Environments | https://guides.rubyonrails.org/configuring.html | Configurações por ambiente e defaults | 17/12/2026 |


| Tema | Fonte | Uso no rascunho | Acesso |
|---|---|---|---|
| Introdução ao Vue 3 | https://vuejs.org/guide/introduction.html | Framework, renderização declarativa, reatividade e componentes de arquivo único | 17/12/2026 |
| Fundamentos da reatividade no Vue | https://vuejs.org/guide/essentials/reactivity-fundamentals.html | `ref`, estado reativo e leitura em templates | 17/12/2026 |
| Componentes Vue | https://vuejs.org/guide/essentials/component-basics.html | Componentes reutilizáveis e comunicação | 17/12/2026 |
| Introdução rápida ao React | https://react.dev/learn | Componentes de função, JSX, eventos e listas | 17/12/2026 |
| State de componentes React | https://react.dev/learn/state-a-components-memory | Estado local e `useState` | 17/12/2026 |
| Props em React | https://react.dev/learn/passing-props-to-a-component | Passagem de dados entre componentes | 17/12/2026 |
| Eventos em React | https://react.dev/learn/responding-to-events | Manipuladores de eventos em JSX | 17/12/2026 |


| Tema | Fonte | Uso no rascunho | Acesso |
|---|---|---|---|
| Especificação XML-RPC | https://xmlrpc.com/spec.html | Transporte HTTP POST, elementos XML, tipos básicos, resposta e falha | 17/12/2026 |



## Conferência em 17/12/2026

Releitos para os acréscimos da revisão (só os pontos citados, não as páginas inteiras):

- Especificação XML-RPC (https://xmlrpc.com/spec.md): tipos, string como padrão, fault, resposta 200 OK.
- Proc e lambda (https://docs.ruby-lang.org/en/master/Proc.html): argumentos e return.
- Rails (getting_started, routing, active_record_migrations, association_basics): versão 8.1, ordem das rotas, dependent: :destroy.
- Status 422 (https://github.com/rack/rack, lib/rack/utils.rb): :unprocessable_entity obsoleto, usar :unprocessable_content.
- Vue (guide/essentials, reactivity-fundamentals e watchers): nextTick, watch preguiçoso.
- React (reference/react/useEffect): comparação com Object.is e ciclo extra no modo estrito.

O restante continua sem releitura na fonte, e o código Ruby/Rails continua sem execução.

## Reconferência em 22/12/2026 (correções da revisão Opus)

Baixadas em texto bruto (curl) e a frase procurada no arquivo; trechos completos no REVISAO.md, seção "Correções aplicadas em 22/12/2026".

| Tema | Fonte | Trecho usado | Acesso |
|---|---|---|---|
| Status 422 no Rack | https://raw.githubusercontent.com/rack/rack/main/lib/rack/utils.rb | `422 => 'Unprocessable Content'`; `unprocessable_entity` obsoleto, "Please use :unprocessable_content instead" | 22/12/2026 |
| Versão da mudança do 422 | https://raw.githubusercontent.com/rack/rack/main/CHANGELOG.md | "[3.1.0] - 2024-06-11 ... update descriptions for 413, 422, & 451" | 22/12/2026 |
| 422 e `params.expect` no guia atual | https://guides.rubyonrails.org/getting_started.html (v8.1.4.1) | `status: :unprocessable_entity`; `params.expect(product: [ :name ])` | 22/12/2026 |
| `params.expect` | https://guides.rubyonrails.org/action_controller_overview.html | "The expect method provides a concise and safe way to require and permit parameters" | 22/12/2026 |
| Origem do `params.expect` | https://guides.rubyonrails.org/8_0_release_notes.html | "params.expect(table: [ :attr ]) replaces params.require(:table).permit(:attr)" | 22/12/2026 |
| Inspect de Hash no Ruby 3.4 | https://www.ruby-lang.org/en/news/2024/12/25/ruby-3-4-0-released/ | "Other keys now have spaces around `=>`" | 22/12/2026 |
| `protected` | https://docs.ruby-lang.org/en/master/syntax/modules_and_classes_rdoc.html | "the sender must inherit the Class or Module which defines the method" | 22/12/2026 |
| Cabeçalhos do XML-RPC | https://xmlrpc.com/spec.md | "A User-Agent and Host must be specified." / "The Content-Length must be specified and must be correct." | 22/12/2026 |
| `order` com texto (W023) | https://api.rubyonrails.org/classes/ActiveRecord/QueryMethods.html | "only strings composed of plain column names and simple function(column_name) expressions ... are allowed" | 22/12/2026 |
| `instance_variable_get` (W017) | https://docs.ruby-lang.org/en/master/Object.html | "Returns the value of the given instance variable" | 22/12/2026 |

## Revisão Opus de 22/12/2026, passo 2 (texto bruto por curl)

Os "acréscimos não relidos" citados no topo foram conferidos nesta passada; o que não teve trecho foi reescrito sem a afirmação (lista no REVISAO.md, seção "Revisão Opus 2026-12-22 (apostila 14, passo 2)").

| Tema | Fonte | Trecho usado | Acesso |
|---|---|---|---|
| Símbolo único | https://docs.ruby-lang.org/en/master/Symbol.html | "The same Symbol object will be created for a given name or string for the duration of a program's execution" | 22/12/2026 |
| Aviso ao reatribuir constante | https://www.ruby-lang.org/en/documentation/ruby-from-other-languages/ | "If you modify an already initialized constant, it will trigger a warning" | 22/12/2026 |
| until, for, break, next | https://docs.ruby-lang.org/en/master/syntax/control_expressions_rdoc.html | "The until loop executes while a condition is false"; "The for loop is rarely used in modern ruby programs" | 22/12/2026 |
| ZeroDivisionError, FrozenError | https://docs.ruby-lang.org/en/master/ZeroDivisionError.html e FrozenError.html | "divided by 0"; "attempt to modify a frozen object" | 22/12/2026 |
| Proc com argumento faltando | https://docs.ruby-lang.org/en/master/Proc.html | "p.call(1) #=> "x=1, y=", nil substituted instead of error" | 22/12/2026 |
| TypeError sem conversão | https://docs.ruby-lang.org/en/master/language/implicit_conversion_rdoc.html | "Raises TypeError (no implicit conversion of NotStringConvertible into String)" | 22/12/2026 |
| Ordem de busca (módulo antes da superclasse) | https://docs.ruby-lang.org/en/master/Module.html (ancestors) | "Object.ancestors # => [Object, ..., Kernel, BasicObject]" | 22/12/2026 |
| partition e sum | https://docs.ruby-lang.org/en/master/Enumerable.html | "h.partition {|key, value| ...}"; sum "calls the block with each element" | 22/12/2026 |
| define_method com String | https://raw.githubusercontent.com/ruby/rbs/master/core/builtin.rbs | "type interned = Symbol \| string" | 22/12/2026 |
| bundle exec e Gemfile.lock | https://guides.rubygems.org/command-reference/bundle-exec/ e .../bundle-install/ | "making all gems specified in the Gemfile available"; "persist the full names and versions of all gems" | 22/12/2026 |
| Status HTTP | https://www.rfc-editor.org/rfc/rfc9110.txt | 201 para POST que cria; DELETE 202/204/200; "422 Unprocessable Content" | 22/12/2026 |
| Migration[8.1] | https://raw.githubusercontent.com/rails/rails/main/activerecord/lib/active_record/migration/compatibility.rb | "ensure that old migrations run the same way they did before a Rails upgrade" | 22/12/2026 |
| size em associação | https://api.rubyonrails.org/classes/ActiveRecord/Associations/CollectionProxy.html | "If the collection hasn't been loaded, it executes a SELECT COUNT(*) query" | 22/12/2026 |
| Ambientes | https://guides.rubyonrails.org/configuring.html e testing.html | enable_reloading; consider_all_requests_local; "dedicated test database ... in isolation" | 22/12/2026 |
| Vue (DOM virtual, toRef, v-show, computed, eventos) | https://github.com/vuejs/docs (src/guide e src/api, ramo main) | "pioneered by React"; "synced with its source property"; "prefer v-show if you need to toggle something very often"; `@increase-by="(n) => count += n"` | 22/12/2026 |
| React (useMemo, useCallback, useContext, render) | https://github.com/reactjs/react.dev (src/content, ramo main) | "cache the result of a calculation"; "give you the same function again"; "closest SomeContext above"; "React only changes the DOM nodes if there's a difference" | 22/12/2026 |
| Modo estrito em módulos JS (W047) | https://github.com/mdn/content (strict_mode/index.md) | "JavaScript modules are automatically in strict mode"; "Assigning to an undeclared variable throws a ReferenceError" | 22/12/2026 |
| JSON-RPC 2.0 | https://www.jsonrpc.org/specification | membro "method"; "Either the result member or error member MUST be included" | 22/12/2026 |
| system.listMethods | https://docs.python.org/3/library/xmlrpc.server.html | "Registers the XML-RPC introspection functions system.listMethods" | 22/12/2026 |
| SOAP 1.2 | https://www.w3.org/TR/soap12-part1/ | "An optional Header"; "A mandatory Body" | 22/12/2026 |
| WSDL 1.1 | https://www.w3.org/TR/2001/NOTE-wsdl-20010315 | "WSDL is an XML format for describing network services" | 22/12/2026 |
| REST | https://ics.uci.edu/~fielding/pubs/dissertation/rest_arch_style.htm | "the Representational State Transfer (REST) architectural style" | 22/12/2026 |
| XXE | https://cheatsheetseries.owasp.org/cheatsheets/XML_External_Entity_Prevention_Cheat_Sheet.html | "Disable document type definitions (DTDs) whenever possible" | 22/12/2026 |

Nenhum código foi executado (sem Ruby; download do JRuby bloqueado).

## Execução e acréscimos de 22/12/2026

A frase "Nenhum código foi executado", acima, vale só até a revisão anterior. O código foi executado depois (lista no REVISAO.md, "Execução do código e acréscimos"). Os acréscimos (capítulos 01 a 03 e 07) têm como base a própria execução; a documentação não foi relida para eles.

Para reproduzir, fora do repositório:

| Ferramenta | Origem | Observação |
|---|---|---|
| Ruby 4.0.10 | https://github.com/oneclick/rubyinstaller2/releases (rubyinstaller-4.0.10-1-x64.7z) | SHA-256 0d8f693bb4027378d2c92c285c0bb405f9825623bfbf2caad0d52acabbd4978c; extrair com 7-Zip |
| Gems | rubygems.org: activerecord, actionpack, actionview, railties 8.1.4.1, sqlite3, tzinfo-data | no PC com proxy, apontar SSL_CERT_FILE para um PEM com os certificados confiáveis do Windows |
| Vue, React | npm: vue 3.5.48, @vue/compiler-sfc, react e react-dom 19.3.1, jsdom, @babel/preset-react | pasta temporária |

## Correções da auditoria (22/12/2026)

- W064: MDN, statements/switch: "If `break` is omitted, execution will proceed to the next `case` clause, even to the `default` clause, regardless of whether the value of that clause's expression matches."

Segunda conferência em 22/12/2026 (Ruby 4.0.10, o mesmo pacote, SHA-256 conferido; só Ruby puro): os exemplos dos capítulos 01 e 02 (menos o Gemfile), o código de W001 a W006 e W010 a W015 e as afirmações de W007 a W009 e W016 a W018 deram o resultado escrito. Rails, Vue, React, XML-RPC e JavaScript não foram rodados de novo. Nada mudou no conteúdo.

## Auditoria de 24/12/2026

| Tema | Fonte | Uso | Acesso |
|---|---|---|---|
| Status de sucesso do PATCH | https://www.rfc-editor.org/rfc/rfc5789.html | seção 2.1: 204, e outros códigos de sucesso podem ser usados | 24/12/2026 |
