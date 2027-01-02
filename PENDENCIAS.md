# Pendências do Vigilante TI

Lista do que está aberto. O gestor confere toda segunda-feira. Item fechado sai daqui no mesmo trabalho que o fechou.
Cada item tem de ter dono do próximo passo: **dono** (decidir) ou **Claude** (fazer).

| Aberto desde | Item | Próximo passo | De quem |
|---|---|---|---|
| 2026-12-22 | Capítulo do Regimento da Câmara (apostila 13) sem o texto oficial atualizado | Pedir o texto à Câmara (e-SIC) | dono |
| 2026-12-22 | "Vão abrir" (`config/previstos.json`) é mantido à mão | Conferir a cada semana em fonte oficial. Conferido em 27/12: Câmara segue sem edital (documentos da contratação da FCC no site da Câmara; nada no site da FCC). A PGE-RS segue fora: não foi achada confirmação oficial | Claude |
| 2026-12-23 | Qual é a prefeitura que o dono vai prestar | Informar o nome | dono |
| 2026-12-23 | Questões quase copiadas da prova: o arquivo gerado com elas foi apagado em 24/12, mas o texto segue no histórico do PR 83 (fora do site e da main; a branch `apostila/06-auditoria` foi apagada em 27/12) | Se quiser remover de vez: pedir ao suporte do GitHub que apague o histórico do PR 83 | dono |
| 2026-12-26 | Edital do 8º concurso da PGE-RS ainda não publicado | Quando sair, comparar o programa e ajustar apostilas, banco e videoaulas | Claude |
| 2026-12-26 | Apostilas 14, 15 e 16 sem videoaula de cursinho | Procurar de novo quando o edital da Câmara sair | Claude |
| 2026-12-27 | Conferir na fonte os comentários das questões 17, 18, 19 e 30 (itens I e III) da UFRGS: o JSON das provas (`banco-provas/`) não está neste computador | Fazer na sessão que tem a pasta, ou copiar o JSON para este PC, fora do repositório | Claude |
| 2027-01-01 | Valores de dispensa da Lei 14.133 mudam todo 1º de janeiro (2027 já na apostila 03) | Em janeiro de 2028, procurar a portaria do MGI no DOU de 30 e 31/12 | Claude |
| 2027-01-01 | A geração das apostilas no GitHub usa outra letra (o PDF da 03 ia de 128 para 141 páginas) | Embutir uma fonte no modelo; até lá, gerar no Windows com `npm run apostilas` | Claude |
| 2026-12-27 | Vaga da issue 91 (Hulha Negra, Analista de Suporte em TI, inscrição até 01/02/2027) sem conferência no edital: o site da Fundatec não entrega a página a acesso automático | Baixar o PDF do edital da Prefeitura no site da Fundatec e passar ao Claude, que confere o diploma exigido e grava em `config/editais.json` | dono |
| 2026-12-27 | E-mail pessoal aparece na autoria dos merges feitos pelo GitHub | Em *GitHub → Settings → Emails*, ligar *Keep my email addresses private* | dono |
| 2026-12-27 | 3 branches antigas não entraram na main por PR: `apostila/02-esquemas`, `fix/pge-code-review`, `prints/ui-modernizar` | Dizer se apaga (não tem volta) | dono |
