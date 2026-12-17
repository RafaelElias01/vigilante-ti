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
