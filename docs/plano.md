# Plano do Vigilante TI

Atualizado em 2026-12-16.

## Feito (esqueleto, 2026-12-09)

- Leitura da lista da região Sul do PCI Concursos e filtro RS/SC/PR.
- Filtro de cargos de TI por palavra inteira, sem acento; "TI" só em maiúsculas.
- Abertura da notícia quando o resumo diz só "Vários Cargos" (máx. 200 notícias e 10 minutos por rodada, 1,5 s de pausa).
- Estado em `dados/estado.json`: aviso uma vez só; esquece concurso com inscrição encerrada há mais de 30 dias.
- Relatório `saida/relatorio.md`. Modo `--offline` para ensaio.
- Testes com trechos reais das páginas e CI no GitHub Actions.
- Regra do tecnólogo (sem bacharelado, médio ou professor).
- Página pública no GitHub Pages com salário, carga horária, diploma, inscrição, taxa, prova e validade; atualização diária.
- Portão visual (360/390/480/600/768/1024 px, claro e escuro, axe) no CI.
- Primeira rodada real (2026-12-09): 178 concursos lidos, 40 notícias abertas, 7 de TI, 0 falhas.
- Dados do cargo conferidos no edital oficial (7 concursos, 2026-12-12): `config/editais.json`, trechos em `docs/conferencia-editais.md`.
- Apostila 01 (Português) e simulado na página pública (2026-12-12).
- Apostila 02 (Raciocínio Lógico, 11 capítulos, 110 questões) e geração das apostilas pelo GitHub Actions (2026-12-15).
- Apostila 05 (Segurança da Informação, 12 capítulos, 120 questões), em revisão do dono antes de publicar (2026-12-15).
- Apostila 06 (Banco de Dados, 15 capítulos, 150 questões, cobre o item 7 do edital PGE-RS 2021), em PR, publicar só com o sim do dono (2026-12-15).
- Apostila 07 (Redes de Computadores, 12 capítulos, 120 questões), em PR (2026-12-15).
- Apostila 09 (Sistemas Operacionais, 12 capítulos, 120 questões), em PR, publicar só com o sim do dono (2026-12-15).
- Apostila 10 (Algoritmos e Programação, 12 capítulos, 120 questões), publicação aprovada pelo dono (2026-12-15).

- Banco de questões da PGE-RS (1.627 questões por item do edital 01/2021 e dificuldade, 138 novas com esquema; filtro já caiu ou inédita), em PR, publicar só com o sim do dono (2026-12-16).

## Próximos passos (só plano; decisões do dono marcadas com ❓)

1. ❓ **Aviso ativo:** e-mail (Resend) ou Telegram quando surgir vaga nova? Hoje: página e relatório.
2. Mais fontes: `/concursos/nacional/` do PCI e bancas da região (FUNDATEC, FAURGS, FEPESE, NC-UFPR).
3. Aviso quando a rodada diária falhar (hoje o GitHub só manda o e-mail padrão de workflow com falha).
4. Conferência do edital ainda é manual: concurso novo aparece "ainda não conferido" até alguém conferir.
