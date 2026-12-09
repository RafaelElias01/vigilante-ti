# Vigilante TI

Vigia concursos públicos com cargo de TI no RS, SC e PR (fonte atual: PCI Concursos,
região Sul) e gera `saida/relatorio.md` com os novos. Node 20+, sem dependências.
Visão geral para leigo: `README.md`. Plano e decisões pendentes: `docs/plano.md`.

## Comandos
- `npm test`: suíte (`node --test`, sem internet). Não usar Vitest (quebra no Windows pelo Git Bash).
- `npm run ensaio`: rodada offline com `test/fixtures/`; grava em `dados/offline/` e `saida/offline/`.
- `npm run vigiar`: rodada real; grava `dados/estado.json` e `saida/relatorio.md`.

## Regras do projeto
- Educação com o site: um pedido por vez, pausa (`pausaEntrePedidosMs`) e limite
  (`maxNoticiasPorRodada`) em `config/vigia.json`. Só caminhos permitidos pelo robots.txt
  (`/concursos/`, `/noticias/`; conferido em 2026-12-09).
- O núcleo (`src/vigia.mjs`) não acessa rede nem disco: recebe `buscar` e `dormir`. Rede e disco ficam em `src/cli.mjs`.
- Leitor novo de fonte = trecho REAL da página salvo em `test/fixtures/` (com data e URL no comentário) + teste.
- Antes de mudar a expectativa de um teste com dado real, conferir no trecho salvo (ex.: Paranaguá tem 2 cargos de TI).
- `dados/` e `saida/` ficam fora do git. Segredo (chave de e-mail/Telegram) só em `.env`, nunca no código.
- Relatório termina com "confira o edital oficial": o vigia lê agregador e pode errar.
- Sem tela por enquanto. Se ganhar página: portão visual antes de construir (regra global).
