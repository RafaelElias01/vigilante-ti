# Revisão da Apostila 13

> A seção "Acréscimo de 22/12/2026" (no fim) atualiza o que se diz abaixo sobre a LC 133 e sobre as lacunas da LOM.

Conteúdo criado em 17/12/2026 com base na Lei Orgânica municipal e em fontes oficiais listadas em `FONTES.md`.

## Revisão 2026-12-22 (passo 2, Sonnet)

### O que foi conferido
- LOM: PDF oficial baixado de novo (atualizada até a Emenda 48); data de 3/4/1990 confirmada na página da norma. Emendas posteriores: 49/2022 (art. 183, fora dos capítulos), 50 e 51/2024 (textos baixados da Câmara). Busca por emendas de 2023, 2025 e 2026 no portal: nenhuma.
- Todos os trechos entre aspas de `FONTES.md` foram comparados por script com o texto-fonte (192 trechos; 14 diferenças são só quebra de palavra do PDF/OCR, conferidas a olho).
- Capítulos 1 a 3 relidos artigo por artigo contra a LOM: sem erro de prazo, quórum ou número; ajustes abaixo.
- LC 611/2009: texto local lido inteiro (arts. 1º a 34); o portal não registra lei alteradora.
- LC 133/1985: o portal só tem a redação ORIGINAL; levantadas as ementas de todas as leis alteradoras (até a LC 1.071/2026) para saber quais artigos mudaram.
- Questões: 64 relidas; contagem de "certa é a mais longa" por script: cap. 1: 3 de 8, cap. 2: 1 de 8, cap. 3: 3 de 8, cap. 4: 3 de 8, cap. 5: 0 de 8, cap. 6: 2 de 8, cap. 7: 4 de 16; gabarito sem padrão (A 15, B 10, C 15, D 12, E 12). `node --test apostilas/test/apostila.test.mjs`: 22 passam.

### Corrigido (antes → depois)
- **Cap. 4 e L025 (erro grave):** o capítulo e a questão diziam que a LC 611/2009 "integra o estatuto e o regime jurídico dos servidores" e era "legislação de servidor público". → A LC 611 trata da elaboração das leis; o estatuto é a LC 133/1985 (LOM, arts. 33 e 76). Capítulo reescrito com o que a LOM diz dos servidores (arts. 30 a 49: estabilidade do candidato, licença-prêmio, aposentadoria do art. 43, abono de permanência etc.).
- **Cap. 5 reescrito:** o texto antigo afirmava, sem fonte, que "corrupção exige vantagem indevida; desvio de função envolve uso irregular da atribuição" e não citava um artigo da Lei 8.429. → Agora traz arts. 1º a 3º, 9º a 12 e 23 da Lei 8.429 (redação da Lei 14.230/2021, dolo obrigatório), CF art. 37, motivação (Lei 9.784, arts. 2º e 50) e crimes do Código Penal (arts. 312, 316, 317, 319, 327 e 333), com a ressalva de que a leitura foi por resumo e trechos curtos.
- **Cap. 6 (Regimento):** capítulo era "rascunho estrutural" com listas de temas sem fonte. → Passou a afirmar só o que a LOM diz do Regimento (arts. 57 XVI, 82 § 1º II, 75 V, 79, 58, 81, 100 § 1º, 67 § 1º), mais a citação do art. 131 do Regimento nas emendas, com selo explícito de "não conferido" para o resto.
- **Cap. 7:** LC 611 expandida (arts. 3º, 5º, 7º a 9º, 16, 17, 24 a 26, tudo do texto local); LC 133: acrescentados arts. 3º, 5º, 6º, 9º (redação da LC 957/2022: cargos em comissão têm 30 dias para a inspeção de saúde), 10, 195 e aviso de que o texto consolidado vigente não foi obtido. Removida a frase "Inspeção de saúde ... vale por noventa dias (art. 9º)" sem ressalva (só o parágrafo único original diz isso). Corrigido "Edits novos" (era erro de digitação). Tabela do art. 19 trocada por lista com os três conceitos (coletânea, compilação, consolidação).
- **Cap. 3:** "salvo prévia autorização do Legislativo" (art. 116, § 4º) → "salvo se o conteúdo da divulgação for previamente autorizado pelo Poder Legislativo", que é a redação da LOM. Tabela de tributos citava só IPTU, ITBI e ISS; a LOM (art. 108) traz também vendas a varejo de combustíveis (exceto diesel). Acrescentados: relatório mensal e prestação de contas (art. 119) e a relação de programas do fim do mandato (art. 94, XXI).
- **Cap. 2:** quóruns do art. 82 estavam incompletos e "alteração de limites" sem dizer de quê; título do SVG citava "lei ordinária", que o desenho não mostra. → Completados e título ajustado. Acrescentados: perda de mandato (arts. 67 e 68), proposição parada 45 dias (art. 81) e vedação nos 180 dias finais (art. 84).
- **Cap. 1:** o resumo dizia jornada "salvo disposição legal específica" → "facultadas a compensação de horários e a redução da jornada, conforme a lei" (art. 31, XIII). Acrescentados: concurso e declaração de bens (arts. 18 e 19) e a anotação de que os incisos III, VI e XVI do art. 31 foram declarados inconstitucionais pelo TJRS (o adicional de 100% do XVI não vale).
- **Questões:** 27 substituídas por conteúdo com fonte, em vez de perguntas sobre "como estudar" (L028 a L030 sobre conceito de remuneração sem fonte, L034 a L040 genéricas, L041 a L048 sobre a apostila e o Regimento sem texto, L051 a L056 sobre "conferir o texto atualizado", L012 repetia a L011 e agora cobra o prazo de 30 dias das conclusões da CPI ao Ministério Público, art. 59, parágrafo único). As demais foram reescritas com alternativas de tamanho parecido. Os 64 comentários agora explicam a certa e cada errada. Ids e ordem mantidos.

### Removido
- "A LC 611/2009 integra o estatuto" (cap. 4 e L025).
- Todas as questões que perguntavam o que fazer ao estudar (conferir o portal, não usar notícia etc.): não são conteúdo de prova.
- Afirmações sobre o Regimento sem texto oficial (temas "a conferir": sessões, Mesa, proposições, ordem dos trabalhos), exceto o que a LOM remete ao Regimento.

### Continua NÃO verificado (e por quê)
- **Regimento da Câmara (Resolução 1.178/1992):** o portal da Câmara devolve 403; o texto não foi obtido nem por fonte alternativa oficial. O cap. 6 é só "o que a LOM diz sobre o Regimento". Baixar o PDF à mão (ver `concursos/camara-porto-alegre-2026/README.md`) e conferir antes de qualquer estudo detalhado. A busca na web citou resoluções posteriores (ex.: 2.871/2024) que mudaram o Regimento; não lidas.
- **LC 133/1985 consolidada:** o portal só oferece a redação original (nota "atualizada até a LC 677/2011") e a lista mostra dezenas de leis alteradoras, a última a LC 1.071/2026. Os artigos citados (1º a 10, 191, 195 e 198 a 202) aparecem sem alteração nas ementas, exceto o art. 9º; algumas ementas são genéricas (LC 233/1990, 385/1996, 478/2002), então pode haver mudança não vista. Os arts. 197, 206 e 207 (deveres e penalidades) foram deixados de fora de propósito porque as LCs 498/2003 e 735/2014 os alteraram e o texto atual não foi obtido.
- **Leis federais (Lei 8.429, Lei 9.784, CF, Código Penal):** o curl ao Planalto expirou; foram lidas pela ferramenta de leitura de páginas, que devolve resumo e trechos curtos. Só os trechos entre aspas de `FONTES.md` são literais; os exemplos dos incisos do art. 9º e as multas equivalentes ao acréscimo e ao dano (art. 12, I e II) vêm de resumo. O texto integral dos arts. 9º a 12 não foi relido.
- **Emendas à LOM após a nº 51:** o portal oficial e a busca na web não mostram nenhuma, mas o portal pode estar atrasado; conferir antes da prova.
- **Lacuna de cobertura da LOM:** os capítulos cobrem os arts. 1º a 119, com lacunas pontuais (ex.: arts. 9º, 22, 27, 28, 44, 48, 49, 55, 56, 85 a 88, 101 a 106, 110, 111, 117 e 118 só aparecem em parte ou não aparecem). Do art. 120 em diante (resto do orçamento, ordem econômica, ordem social, desenvolvimento urbano e meio ambiente, disposição final e Ato das Disposições Transitórias) nada foi incluído; sem programa novo do edital não dá para saber o que cairá.
- **Visual:** SVGs conferidos por script (um <h2>, <title>, sem tag proibida, tabelas de até 3 colunas); não foram renderizados como imagem nesta máquina (sem navegador). Conferir textos dentro das caixas no PDF.
- `apostilas/publicado/` NÃO foi regerado (ordem do briefing); `npm test` da raiz falha até alguém rodar `node apostilas/gerar.mjs --publicar` (ou o workflow da branch).

## Pendências anteriores (17/12/2026), situação em 22/12/2026
- Conferir as alterações futuras da Lei Orgânica, especialmente emendas posteriores à Emenda nº 51/2024: nenhuma encontrada em 22/12/2026.
- Completar o Regimento: ainda pendente (ver acima).
- No novo edital da Câmara, substituir os exemplos de conteúdo pelo programa oficial: o edital ainda não saiu.
- Revisar emendas posteriores à versão LC 133/1985: feito o levantamento das leis alteradoras; o texto consolidado continua não obtido.

## Acréscimo de 22/12/2026 (Sonnet 5.6): caps. 08 a 19, questões L065 a L170

### Entrou
- LOM: arts. 120 a 254 e ADT (arts. 1, 6, 9 e 13), mais as lacunas 9, 22, 27, 28, 44, 48, 49, 55, 56, 85 a 88, 101 a 106, 110, 111, 116-A, 117 e 118 (caps. 08 a 14).
- LC 133: texto consolidado oficial até a LC 677/2011 (página SIREL), com as alterações das LCs 735, 768, 798, 800, 812, 851, 886, 934, 957, 1.038, 1.041, 1.055 e 1.071 (caps. 15 a 19). Cap. 07 ajustado.

### NÃO verificado (e por quê)
- **LC 133 consolidada depois de 2011:** não há texto oficial único; a consolidação foi feita aqui, lei a lei, a partir das normas relacionadas na página da norma. Lei alteradora não listada ali passaria despercebida. Da LC 1.049/2025 (Guarda Civil) só se usou o art. 109-A (subsídio); o restante dela não foi lido. A LC 782 e a 682 não foram usadas (tratam de outras leis/situações).
- **Inconstitucionalidades na LC 133:** o texto SIREL não traz anotações; não foi feita pesquisa de ADIns.
- **Constituição x Estatuto:** as ressalvas sobre estabilidade, acumulação e prisão administrativa citam só a Constituição; não foi pesquisada jurisprudência.
- **Previdência (aposentadoria, pensão):** artigos revogados pela LC 478/2002; essa lei não foi estudada.
- **LOM após a Emenda 48:** o PDF usado não incorpora as Emendas 49 a 51; a 49 muda o art. 183, § 2º (não afirmado).
- **Regimento:** continua não obtido (403 no portal da Câmara, testado de novo em 22/12/2026).
- **ADT:** só os artigos 1, 6, 9 e 13 foram apresentados; os demais são prazos de transição.
- SVGs novos não foram renderizados como imagem; só há conferência de largura de texto por estimativa.
- `apostilas/publicado/` não foi regerado e a suíte de testes não foi rodada.

## Auditoria de 24/12/2026 (Sonnet 5.6, a pedido do dono)

- Questões: as 170 respondidas às cegas. Onde a resposta divergiu do gabarito, o texto literal da fonte confirmou o gabarito. Nenhum gabarito errado achado.
- Corrigido: cap. 05 não dizia que os arts. 9º e 10 da Lei 8.429 levam à perda da função pública e dos bens acrescidos (tabela, esquema novo e caixa). Cap. 12 citava o art. 206 sem dizer do que trata. Cap. 16 não apresentava as vantagens do art. 110 do Estatuto (seção nova com esquema e tabela).
- Ficou aberto: nenhuma das 170 questões tem nível de dificuldade nem formato de assertivas I a III; quase nenhuma é caso prático; os capítulos não têm quadro "errado → certo"; há um esquema por capítulo (o mínimo). Regimento da Câmara continua de fora.
- Não verificado: texto das leis federais além dos trechos; PDF e esquemas renderizados; emendas à LOM depois de 22/12/2026.

## Estilo da banca, 24/12/2026

Complemento no formato da FCC, sem contagem de provas da banca: nada aqui afirma com que frequência um ponto é cobrado.

**Critério de dificuldade** (campo `dificuldade` nas 206 questões; classificação editorial, sem teste com alunos):

- `facil` (62): lembrar uma regra ou definição central, com alternativas bem distintas entre si.
- `media` (102): número, prazo, quórum ou redação exata, com alternativas próximas.
- `dificil` (42): afirmativas I, II e III, comando negativo, exceção, distinção entre institutos parecidos ou aplicação de mais de uma regra a um caso.

**O que entrou**

- 36 questões novas (L171 a L206): em cada capítulo de 01 a 05 e de 07 a 19, uma de afirmativas I, II e III e uma de caso prático, apoiadas em trechos registrados em FONTES.md.
- 18 quadros "Pegadinhas: errado e certo", antes da caixa de atenção, nos mesmos capítulos.

**Ficou de fora:** o capítulo 06 (Regimento), porque o texto do Regimento ainda não foi obtido.

**Limite conhecido:** os trechos da LC 133 vêm da cópia registrada em FONTES.md; as ressalvas de redação e de alterações posteriores anotadas lá continuam valendo.
