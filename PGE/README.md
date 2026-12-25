# PGE/RS — Analista de Informática (Tecnologia da Informação)

Pasta de estudo para o concurso da Procuradoria-Geral do Estado do RS, serviços auxiliares, cargo de nível superior em TI.

## Situação (15/12/2026)
**O edital do 8º concurso ainda NÃO foi publicado.** Previsão: dezembro de 2026. Banca: **Fundatec** (contrato ainda por formalizar). Regulamento: Resolução nº 316, de 17/09/2026. Vagas, taxa, requisitos e programa novos: desconhecidos.
A pasta se baseia no concurso anterior (7º, edital 01/2021, mesma banca). **O programa de 2021 serve de referência, não vale para a prova nova.**
Aceita tecnólogo? Em 2021 o requisito foi "curso superior com habilitação na área de processamento eletrônico de dados ou equivalente". Conferir no edital novo.

## O que há aqui
- `concursos/pge-rs-analista-informatica/edital/edital-01-2021-servidores.pdf`: edital de abertura do 7º concurso (fonte: pge.rs.gov.br, edital 01/2021).
- `concursos/pge-rs-analista-informatica/edital/edital-01-2021-texto.txt`: texto extraído do PDF (pdftotext); conferir sempre no PDF.
- `concursos/pge-rs-analista-informatica/edital/programa-especificos-analista-informatica-2021.txt`: só o programa de Conhecimentos Específicos do cargo.
- `material/estilo-fundatec/provas/2021_pge-rs_analista-informatica_prova.pdf`: prova do cargo (22 pág., 50 objetivas + discursiva). Fonte: Fundatec, Provas Anteriores, concurso nº 626.
## Mapa da pasta
| Pasta ou arquivo | O que tem |
|---|---|
| `ESTADO.md` | situação, apostilas, pendências (fonte da verdade) |
| `RETOMAR.md` | por onde recomeçar numa sessão nova |
| `.claude/skills/professor-fundatec/` | método de montar e revisar apostilas |
| `concursos/<id>/` | dados do concurso: `concurso.json`, `programa-2021.json`, `cobertura.json`, `COBERTURA.md` (gerado), `edital/` (edital 01/2021 e programa de Específicos) |
| `bancas/fundatec/` | `perfil.json` (estilo, formatos, nº de alternativas) |
| `modulos/` | conteúdo por assunto: `portugues` (antes apostila 01), `governanca-gestao-ti` (antes 02); cada um com `modulo.json`, `capitulos/`, `questoes.json`, `FONTES.md` |
| `gerado/` | caderno HTML, PDF e simulado gerados (fora do git) |
| `apostilas/gerar-caderno.mjs` | atalho do comando antigo (chama `ferramentas/gerar.mjs`) |
| `material/estilo-fundatec/` | provas da Fundatec (inclui a da PGE 2021), `ESTILO.md`, `manifest.tsv` |
| `material/fontes/` | fontes gratuitas por assunto (`manifest.tsv`) |
| `ferramentas/` | `gerar.mjs`, `conferir.mjs`, `gerar-cobertura.mjs`, `lib/`, vigia diário do edital |
| `docs/ARQUITETURA.md` | plano de migração para vários concursos |

## Dados de 2021 (referência)
Analista de Informática: 10 vagas, vencimento R$ 7.652,74 (ref. 09/2021). Prova objetiva (Língua Portuguesa, Noções de Direito e Legislação, Conhecimentos Específicos) + discursiva. Mínimos: 50% em cada matéria e 60% do total na objetiva; 60% na discursiva.
