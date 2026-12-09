# Plano do Vigilante TI

Atualizado em 2026-12-09.

## Feito (esqueleto, 2026-12-09)

- Leitura da lista da região Sul do PCI Concursos e filtro RS/SC/PR.
- Filtro de cargos de TI por palavra inteira, sem acento; "TI" só em maiúsculas.
- Abertura da notícia quando o resumo diz só "Vários Cargos" (máx. 40 por rodada, 1,5 s de pausa).
- Estado em `dados/estado.json`: aviso uma vez só; esquece concurso com inscrição encerrada há mais de 30 dias.
- Relatório `saida/relatorio.md`. Modo `--offline` para ensaio.
- Testes com trechos reais das páginas e CI no GitHub Actions.
- Primeira rodada real (2026-12-09): 178 concursos lidos, 40 notícias abertas, 7 de TI, 0 falhas.

## Próximos passos (só plano; decisões do dono marcadas com ❓)

1. ❓ **Como avisar:** e-mail (Resend), Telegram ou só o relatório? Hoje só gera o relatório.
2. ❓ **Onde rodar todo dia:** Agendador de Tarefas do Windows neste PC, ou GitHub Actions com
   agendamento (cron; precisa guardar o estado entre rodadas, ex.: cache ou branch de dados).
3. ❓ **Professor de Computação conta como TI?** Hoje conta (ex.: IFRS, UTFPR). Para tirar:
   `palavrasExcluir: ["professor"]` em `config/vigia.json`.
4. Mais fontes: `/concursos/nacional/` do PCI (concursos federais com vaga no Sul) e sites das
   bancas da região (ex.: FUNDATEC e FAURGS no RS, FEPESE em SC, NC-UFPR no PR). Cada fonte nova
   precisa de leitor próprio e trecho real salvo em `test/fixtures/`.
5. Alerta quando o site mudar o HTML: hoje a rodada para com "lista vazia" (código de saída 1);
   com agendamento, isso deve virar aviso.
6. Se ganhar tela (página com a lista), antes de construir: portão visual (teste em Chrome
   headless em 390/768/1024 px no CI), conforme regra global do dono.
