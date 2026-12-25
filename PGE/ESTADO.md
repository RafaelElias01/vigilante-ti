# Estado — PGE/RS TI (Analista de Informática, Fundatec)

Atualizado em 15/12/2026 (PC com proxy; Chrome usado para a Fundatec, que tem verificação anti-robô).
Para retomar em outra sessão: leia `RETOMAR.md`.

## Situação do concurso
- Edital do 8º concurso (servidores) **NÃO publicado**. Banca: Fundatec. Base de tudo: edital 01/2021 + prova 2021.
- Vigia diário: tarefa do Windows "Vigia edital PGE-RS" (09:00, `ferramentas/vigiar-edital.ps1`); aviso em `ALERTA-EDITAL.txt` e janela na tela. Só neste PC.

## Apostilas (uma por vez; Sonnet escreve, Opus confere duas vezes)
| # | Apostila | Estado |
|---|---|---|
| 01 | Português | Pronta (vinda do vigilante-ti, 123 questões). Faltam: hiponímia, equivalência de estruturas, checagem item a item do programa |
| 02 | Governança e Gestão de TI | EM APROFUNDAMENTO (15/12). Caps. 02 ITIL (~4.900 palavras) e 03 ISO 20000 (~2.700): reescritos e com as 2 conferências Opus aplicadas. Cap. 04 COBIT (~3.900): reescrito, só a 1ª conferência Opus aplicada; a 2ª foi INTERROMPIDA a pedido do dono (conferir se o HTML ficou íntegro). Caps. 01 e 05–09 ainda enxutos (não aprofundados). Banco: 108 questões, validador 0 erros. NÃO publicar antes de aprofundar o resto e fechar as 2 conferências. Cobertura em `concursos/pge-rs-analista-informatica/COBERTURA.md` |
| 03–11 | Eng. Software, Desenvolvimento, Segurança, Redes, SO, BD, Sistemas de Computação, Inglês, Direito | Não começadas. Ordem sugerida: BD, Redes, SO, Segurança, Eng. Software, Desenvolvimento, Sist. Computação; Inglês e Direito por último |

Gerar: `node ferramentas/gerar.mjs <modulo>` (da raiz `PGE`; o comando antigo `node apostilas/gerar-caderno.mjs 02-governanca-gestao-ti` continua funcionando). Saída em `gerado/pge-rs-analista-informatica/`. Conferir: `node ferramentas/conferir.mjs`. Resposta e comentário ficam logo abaixo de cada questão.

## Material baixado
- `concursos/pge-rs-analista-informatica/edital/`: edital 01/2021 (PDF + texto) e programa de Específicos.
- `material/estilo-fundatec/provas/2021_pge-rs_analista-informatica_prova.pdf`: prova 2021 Analista de Informática (única real da PGE).
- `material/estilo-fundatec/`: 19 provas de TI de outros órgãos + 1 gabarito (BRDE 2025), `ESTILO.md` (padrão extraído, 545 questões), `LEIAME.md`.
- `material/fontes/`: fontes gratuitas por assunto (120 arquivos, ~169 MB), `LEIAME.md`, `manifest.tsv`. Lacunas: BD (modelagem/normalização), hardware, inglês; pagos: PMBOK, ITIL, ISO/ABNT, EIA/TIA, CMMI.
- `.claude/skills/professor-fundatec/SKILL.md`: método de montar e revisar (regras do aluno, revisão efetiva, fontes do edital).

## Migracao de estrutura (docs/ARQUITETURA.md, secao 13)
Decisoes do dono: D1 2o concurso = IFFar (pasta so na E5); D3 mover agora; D4 sempre 5 alternativas + campo `descartavel` (E4); D5 revisao por modulo.
- [x] E0 linha de base (hash do HTML gerado, contagens). [x] E1 `ferramentas/conferir.mjs` e `.gitattributes`. [x] E2 dados da PGE sem mover nada: `concursos/pge-rs-analista-informatica/` (concurso.json, programa-2021.json com 45 itens, cobertura.json, COBERTURA.md gerado por `node ferramentas/gerar-cobertura.mjs <id>`), `bancas/fundatec/perfil.json` e `material/estilo-fundatec/manifest.tsv` (20 provas, sha256 conferidos). Pendente: extrair do Anexo II o programa de Português e de Direito. [x] E3 mover: `apostilas/01-portugues` -> `modulos/portugues`, `apostilas/02-governanca-gestao-ti` -> `modulos/governanca-gestao-ti` (cada um com `modulo.json`, campo `antes`), `edital/` -> `concursos/pge-rs-analista-informatica/edital/`, prova 2021 -> `material/estilo-fundatec/provas/`, `sorteio.mjs` -> `ferramentas/lib/`, `gerar-caderno.mjs` -> `ferramentas/gerar.mjs` (atalho em `apostilas/gerar-caderno.mjs`). Gerados (PDF, simulado, HTML) saem do git e vão para `gerado/pge-rs-analista-informatica/` (ignorado). Os nomes de saída continuam `01-portugues.html`/`02-governanca-gestao-ti.html` (byte a byte iguais à linha de base) até a E4 numerar pela trilha. Próximo: E4 (gerador por concurso, `descartavel`, `revisao.json`, SKILL por `concurso.json`).
- [ ] **D2 PENDENTE (o que vai ao GitHub): a limpeza de git NAO foi feita.** Os PDFs de provas (material/estilo-fundatec), as fontes (material/fontes) e a prova da PGE 2021 (hoje em `material/estilo-fundatec/provas/`) continuam rastreados (226 arquivos de material e provas no índice antes da E3, ~202 MB). Nao ha `git rm --cached`, nem `.gitignore` de binarios de terceiros, nem `baixar.mjs`. Decidir D2 e limpar ANTES do primeiro push (depois fica no historico publico).
- [ ] Defeito real achado pelo `conferir.mjs` (E1), nao corrigido: apostila de Portugues, correta e a mais longa em 47,2% das questoes com empate (36,6% sem empate), acima do limite de 30%. A 02 (Governanca) passa (29,5% com empate).

## Pendente
- [ ] QUALIDADE (dono, 15/12): toda apostila no padrão de cursinho. Governança: feitos 02, 03 (2 conferências) e 04 (1 conferência). Falta: 2ª conferência do 04 (rodar com UM Opus por vez, regra do dono) e aprofundar 01, 05, 06, 07, 08, 09 (mesmo fluxo: Sonnet escreve, Opus 1, Opus 2 independente; correções das questões vão para modulos/governanca-gestao-ti/_rascunho/ e eu aplico ao questoes.json). REGRA DO DONO 15/12: só 1 Opus por vez.
- [ ] DESIGN do site (dono, 15/12): depois da publicacao das apostilas, melhorar o design de https://rafaelelias01.github.io/vigilante-ti/ com um agente de UI; mexe em src/pagina.mjs: exige `npm run visual`, code review e olhar os prints.
- [ ] ENVIO: repositório local próprio nesta pasta (PGE/.git), sem remoto. Fazer code review do código, criar repositório PÚBLICO (nome a combinar) (dono mandou publicar tudo; fontes "não redistribuir" ficam no .gitignore) e push. Reaproveitar `.github/workflows/apostilas.yml` do vigilante-ti para PDF e simulado.
- [ ] Apostila de Raciocínio Lógico do vigilante-ti (02-raciocinio-logico) pode servir se o edital novo cobrar a matéria.
- [ ] Criar `apostilas/PADRAO-FUNDATEC.md` a partir de `material/estilo-fundatec/ESTILO.md` e do `REVISAO-OPUS.md` da 02 (inclui: provas de 2026 têm 4 alternativas; formato "1ª parte..3ª parte"; 31% das questões da PGE 2021 têm código).
- [ ] Skills por assunto (governança, eng. software, ... ligados ao professor-fundatec e a `material/fontes/`).
- [ ] Sessão de vídeos (`material/videos/LISTA_DE_VIDEOS_para_assistir.html`): links primeiro; download só se o dono pedir.
- [ ] Banco de questões central (apostilas + provas reais, campos assunto/formato/origem); decisão pendente: HTML para imprimir ou simulado interativo (sugestão: interativo).
- [ ] Cronograma web estilo HCPA (não decidido).
- [ ] Pastas dos outros 7 concursos do vigilante (confirmar com o dono).
- [ ] Prova de Técnico em Informática 2021 (cargo 2), gabaritos definitivos e edital 05/2021 (Fundatec, concurso 626), cargos de TI dos concursos 625, 290, 336.
- [ ] Quando o edital sair: baixar, conferir requisito (tecnólogo?), vagas, programa, nº de alternativas, e ajustar as apostilas.

## Como a Fundatec entrega as provas
Página https://www.fundatec.org.br/portal/concursos/provas_anteriores.php : digitar o concurso, escolher o cargo e clicar em "Abrir prova"; a prova abre em outra aba e o download é pelo botão do visualizador. `curl` não funciona (AWS WAF). Não adivinhar endereços de arquivo; não contornar bloqueios.
