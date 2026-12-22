# Plano do Vigilante TI

Atualizado em 2026-12-22.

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

## Feito depois (até 2026-12-22)

- Apostilas 01 a 13 mescladas e em `apostilas/publicado/` (PDF cifrado + simulado). A 11 é Governança de TI, a 12 Inglês técnico e a 13 Legislação de Porto Alegre (parcial: o Regimento da Câmara segue sem fonte oficial acessível).
- Banco de questões da PGE-RS mesclado.
- Aviso de vaga nova por issue do GitHub (o GitHub manda o e-mail a quem acompanha o repositório); a primeira issue foi a do IMA de Santa Catarina.
- Uma página por concurso e visual novo da página.
- Concurso da Câmara de Porto Alegre 2026 (FCC): material em `concursos/camara-porto-alegre-2026/` (edital de 2022, mapa de cobertura, 19 questões FCC para o dono aprovar). O edital novo ainda não saiu.
- Apostilas 14 (Ruby, Rails, Vue, React, XML-RPC), 15 (NPS/RADIUS e XCP-ng), 16 (LDAP, Apache, Nginx, TELNET e CVS) e 17 (XP e mapeamento objeto-relacional) entraram como apostilas numeradas do concurso da Câmara em 22/12/2026, com a aprovação do dono, depois de revisão Opus (passo 2). Também foram revisadas em 22/12/2026 as apostilas 01, 02 (ganhou o cap. 12), 03, 04, 06 e 07. Nenhum código Ruby/Rails/Vue/React foi executado (sem Ruby no PC).
- Revisão de 22/12/2026 das apostilas 05 e 08 a 13 (Sonnet, uma rodada, com fonte aberta onde havia): correções e acréscimos descritos no `REVISAO.md` de cada uma. Sem questão ainda para os temas novos (cookies, ISO 9126, PowerShell, VMware/VirtualBox, ROLAP/MOLAP, ITIL 4); questão nova pede id novo e classificação em `apostilas/banco/`. O texto oficial do Regimento da Câmara segue faltando.
- `test/previas.test.mjs` vigia o gabarito de todas as prévias (sem padrão, certa não é a mais longa, comentário bate com o gabarito).
- Aviso por issue quando a rodada diária falha: mesclado (PR 42, 22/12/2026); só vale para rodada agendada, e o passo nunca rodou numa falha de verdade.
- Teste por capítulo: a certa só pode ser a mais longa em até 1/3 das questões, em todas as apostilas (PR 67, 22/12/2026; 37 alternativas erradas alongadas). No banco só do concurso PGE-RS, os itens E9 (3 de 4) e E1.3 (2 de 2) ainda passam disso.

## Próximos passos (só plano; decisões do dono marcadas com ❓)

1. ❓ **Aviso por e-mail/Telegram além da issue:** a issue já gera o e-mail do GitHub; vale um canal a mais?
2. ❓ Aprovar as 19 questões FCC da Câmara (`concursos/camara-porto-alegre-2026/questoes-para-aprovar.md` e `COBERTURA.md`).
3. Mais fontes: `/concursos/nacional/` do PCI e bancas da região (FUNDATEC, FAURGS, FEPESE, NC-UFPR).
4. Conferência do edital ainda é manual: concurso novo aparece "ainda não conferido" até alguém conferir.
5. Quando o edital da Câmara sair: conferir os requisitos (o Analista de TI aceita tecnólogo?) e gravar em `config/editais.json`.
