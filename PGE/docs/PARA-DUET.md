# Para o Claude Duet: contexto do projeto PGE (lido em 15/12/2026)

## Atualização de 27/12/2026 (ler primeiro)

O resto deste arquivo é de 15/12/2026. Mudou: a pasta `PGE/` agora faz parte do repositório `vigilante-ti`, que é público e tem remoto. A `main` está protegida: toda mudança vai por PR, com o teste `testes` passando.

**Feito em 27/12**
- O painel de convidados aceita qualquer senha que não esteja em branco (PR 127, publicado e conferido no ar).
- Proteção da `main` ligada.
- Regra dos cargos "Agente" e "Assistente" mantida.

**Esperando o dono:** ativar o painel (`apostilas/painel.html`, ainda não testado de verdade), informar a prefeitura, pedir o Regimento à Câmara, fechar a issue 41, ver a issue 91 e decidir sobre o histórico do PR 83.

**Parado:** o arquivo do Método CORTA não foi achado; Lei 14.133 a conferir em janeiro de 2027; programa da PGE-RS e videoaulas dependem dos editais novos.

A lista que vale é `PENDENCIAS.md`, na raiz do repositório.

Leia este arquivo, depois `ESTADO.md` e `RETOMAR.md` (raiz de `PGE/`). Tudo é local: a pasta tem git próprio, **sem remoto**.

## O que é
Apostilas de estudo para o concurso de **Analista de Informática (TI) da PGE/RS**, banca **Fundatec**. O edital do 8º concurso ainda não saiu; a base é o edital 01/2021 e a prova de 2021. O dono estuda no papel: resposta e comentário ficam logo abaixo de cada questão. Projeto separado do `vigilante-ti` (não mexer lá, não ler memória de outros projetos).

## Estrutura
- `modulos/<assunto>/`: conteúdo reutilizável (capítulos HTML, `questoes.json`, `FONTES.md`). Prontos/andamento: `portugues`, `governanca-gestao-ti`.
- `concursos/pge-rs-analista-informatica/`: dados do concurso (programa 2021, cobertura, edital).
- `bancas/fundatec/`: perfil da banca. `material/`: provas e fontes baixadas (só locais, fora do git).
- `ferramentas/`: `gerar.mjs`, `conferir.mjs` (validador), `gerar-cobertura.mjs`, `vigiar-edital.mjs/.ps1`, `lib/`.
- `.claude/skills/professor-fundatec/SKILL.md`: regras de montar e revisar apostilas.

## Estado em 15/12/2026 (último commit local `3287a71`)
- Governança: caps. 02 ITIL e 03 ISO 20000 aprofundados e conferidos por 2 Opus; cap. 04 COBIT com 1 conferência (a 2ª foi interrompida pelo dono). Caps. 01 e 05 a 09 ainda enxutos. Banco: 108 questões, `node ferramentas/conferir.mjs --concurso pge-rs-analista-informatica` = 0 erros.
- Código: o code review cobriu só `gerar.mjs`, o atalho `apostilas/gerar-caderno.mjs` e `lib/modulos.mjs`.

## Tarefas, por ordem (faça uma, relate, e só então passe à próxima)
1. **Ler** este arquivo, `ESTADO.md`, `RETOMAR.md` e `.claude/skills/professor-fundatec/SKILL.md`. Rodar `git log --oneline -3` e `git status`; deve estar limpo no commit `3287a71` (ou posterior).
2. **Code review** dos arquivos ainda não revisados: `ferramentas/conferir.mjs`, `ferramentas/gerar-cobertura.mjs`, `ferramentas/lib/cobertura.mjs`, `ferramentas/lib/sorteio.mjs`, `ferramentas/vigiar-edital.mjs` e `.ps1`. Procure bugs de correção, não estilo. Entregue achados com arquivo e linha, cenário de falha e sugestão. **Não corrija nada sem o dono ver os achados.** Se a ferramenta de review falhar, diga que o review NÃO rodou. Não rodar o review junto com testes.
3. **Depois da aprovação do dono:** aplicar só as correções aprovadas e rodar o review de novo sobre o diff das correções. Depois `node ferramentas/conferir.mjs` (esperado: só o erro conhecido do Português, correta mais longa em 47,2%, que é conteúdo do vigilante-ti e fica fora do escopo).
4. **Conferir o cap. 04 (COBIT)** (`modulos/governanca-gestao-ti/capitulos/04-cobit-4-1.html`): a 2ª conferência foi cortada no meio. Verificar que o HTML está íntegro (um só `<h2>`, tabelas até 3 colunas, sem style/script/img). A 2ª conferência de fatos, com UM Opus independente, só com o dono mandando.
5. **Aprofundar os caps. 01 e 05 a 09 de Governança**, um por vez: Sonnet escreve (meta de teoria no padrão de cursinho, ver SKILL), Opus 1 confere, Opus 2 independente confere, correções das questões vão em `modulos/governanca-gestao-ti/_rascunho/` e são aplicadas ao `questoes.json` por quem coordena. Só com o dono mandando.
6. **Fora do seu alcance, esperar o dono:** push, repositório público, publicação no site do vigilante-ti, design do site.

## Regras do dono (não afrouxar)
- Um **Opus por vez** (nunca revisores Opus em paralelo). Sonnet escreve, Opus confere, Haiku faz o trabalho braçal.
- Nunca dizer "verificado" sem ter aberto a fonte; nunca prometer "zero erro". Só fica o que tem fonte aberta.
- **Não fazer push, não criar repositório, não publicar** nada: o push (GitHub público, nome ainda a combinar) e o site ficam com o dono. Só material próprio vai a um repositório público; provas e fontes de terceiros ficam locais.
- Não mexer em proxy, credenciais ou configuração do PC. Não gravar segredos nem dados pessoais em arquivo.
- Não usar `git stash`. Commits só quando o dono pedir; terminar mensagens com a linha de co-autoria do ambiente.
- Material de estudo: fato certo primeiro, erro comum apresentado como erro uma vez só, sem citar letras no comentário.

## Quando terminar
Responda ao dono com os achados e diga o que NÃO conseguiu conferir.
