# Plano do Vigilante TI

Atualizado em 2026-12-27.

- 27/12/2026: no ar o login com painel de convidados (ativado), o cronograma de estudos, o método CORTA e as correções da auditoria 13 (cargos de TI que faltavam, suspensão e retificação de edital, botão Cronograma).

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

- Banco de questões da PGE-RS (1.627 questões por item do edital 01/2021 e dificuldade, 138 novas com esquema; filtro já caiu ou inédita), em PR, publicar só com o sim do dono (2026-12-16). Depois foi publicado; em 27/12/2026 o banco tinha 1.992 questões.

## Feito depois (até 2026-12-22)

- Apostilas 01 a 13 mescladas e em `apostilas/publicado/` (PDF cifrado + simulado). A 11 é Governança de TI, a 12 Inglês técnico e a 13 Legislação de Porto Alegre (parcial: o Regimento da Câmara segue sem fonte oficial acessível).
- Banco de questões da PGE-RS mesclado.
- Aviso de vaga nova por issue do GitHub (o GitHub manda o e-mail a quem acompanha o repositório); a primeira issue foi a do IMA de Santa Catarina.
- Uma página por concurso e visual novo da página.
- Concurso da Câmara de Porto Alegre 2026 (FCC): material em `concursos/camara-porto-alegre-2026/` (edital de 2022, mapa de cobertura; as 19 questões FCC que estavam em `questoes-para-aprovar.md` entraram nas apostilas 01 e 02 pelo PR 66, com P186 e P207 reescritas na revisão e as de Raciocínio renumeradas). O edital novo ainda não saiu.
- Apostilas 14 (Ruby, Rails, Vue, React, XML-RPC), 15 (NPS/RADIUS e XCP-ng), 16 (LDAP, Apache, Nginx, TELNET e CVS) e 17 (XP e mapeamento objeto-relacional) entraram como apostilas numeradas do concurso da Câmara em 22/12/2026, com a aprovação do dono, depois de revisão Opus (passo 2). Também foram revisadas em 22/12/2026 as apostilas 01, 02 (ganhou o cap. 12), 03, 04, 06 e 07. O código Ruby, Rails, Vue, React e JavaScript da apostila 14 foi executado em 22/12/2026, depois dessa revisão, com ferramentas fora do repositório (limites em `apostilas/14-ruby-rails-web/REVISAO.md`, "Execução do código e acréscimos": os três ambientes do Rails não foram subidos e o XML-RPC foi chamado com a biblioteca do Python, não com um cliente Ruby).
- Revisão de 22/12/2026 das apostilas 05 e 08 a 13 (Sonnet, uma rodada, com fonte aberta onde havia): correções e acréscimos descritos no `REVISAO.md` de cada uma. As questões dos temas novos (cookies, ISO 9126, PowerShell, VMware/VirtualBox, ROLAP/MOLAP, ITIL 4) já existem. O texto oficial do Regimento da Câmara segue faltando.
- `test/previas.test.mjs` vigia o gabarito de todas as prévias (sem padrão, certa não é a mais longa, comentário bate com o gabarito).
- Aviso por issue quando a rodada diária falha: mesclado (PR 42, 22/12/2026); só vale para rodada agendada, e o passo nunca rodou numa falha de verdade.
- Teste por capítulo: a certa só pode ser a mais longa em até 1/3 das questões, em todas as apostilas (PR 67, 22/12/2026; 37 alternativas erradas alongadas). No banco só do concurso PGE-RS, os itens E9 e E1.3 foram corrigidos em 22/12/2026 (teste em `apostilas/test/banco-equilibrio.test.mjs`). Outros itens com poucas questões ainda passam de 1/3 (pendente): P1.1, P2.4, P3.2, P3.4, P4, P6.2 e D5.2 (1 de 1); E2.1, E2.2, E2.6, E3.2, E5.1, E5.6, E5.10, E6.1, E6.2, E7.5, E7.6 e E8.2 (1 de 2).
- Arte 3D como fundo de todas as páginas, com painéis sólidos para o contraste (PRs 78 e 84, 22/12/2026).
- Nova auditoria das apostilas 01 a 12 pelo padrão de `docs/padrao-conteudo.md` (relatórios em `docs/auditorias/`, 02 a 12). Corrigidas e publicadas: 01, 03 e 05 a 12 (22 e 23/12/2026). A 04 (PR 99) e a 02 (PR 100, 14 capítulos na ordem da amostra da FCC, 197 questões) foram corrigidas e publicadas. As 13 a 17 foram auditadas, corrigidas e publicadas em 24/12/2026 (PR 101) e completadas no estilo da banca (PR 104). Nenhuma corrigida passou por segunda auditoria com nota; o PDF impresso não foi visto página a página.

## Próximos passos (só plano; decisões do dono marcadas com ❓)

1. ❓ **Aviso por e-mail/Telegram além da issue:** a issue já gera o e-mail do GitHub; vale um canal a mais?
2. Mais fontes: `/concursos/nacional/` do PCI e bancas da região (FUNDATEC, FAURGS, FEPESE, NC-UFPR).
3. Conferência do edital ainda é manual: concurso novo aparece "ainda não conferido" até alguém conferir.
4. Quando o edital da Câmara sair: conferir os requisitos (o Analista de TI aceita tecnólogo?) e gravar em `config/editais.json`.
