# Handoff para Claude — fontes do edital da Câmara de Porto Alegre

**Atualizado em 17/12/2026.** Este trabalho é exclusivamente para o concurso da Câmara Municipal de Porto Alegre, usando o edital de 2022. Não misturar com PGE-RS.

## Objetivo e estado

O usuário rejeitou rascunhos sintéticos anteriores e pediu material real para apoiar a elaboração da apostila. A tarefa feita aqui foi localizar e baixar documentação oficial/primária citada pelo edital ou necessária para cobrir lacunas técnicas. **Não é uma apostila pronta**: não desenvolver conteúdo com base apenas nos rascunhos, nem os publicar.

Os arquivos baixados estão em `dados/fontes-camara-porto-alegre/edital-2022/`. Comece por `INDICE.md`, que lista cada arquivo, origem e pendências. `dados/` é ignorado pelo Git e não é publicado no site. PDFs são os documentos baixados; arquivos `.txt` junto deles são extrações para busca e leitura.

## Material reunido

- Documentação oficial de Ruby e Rails, React e Microsoft NPS.
- Especificação original XML-RPC e RFCs oficiais de RADIUS e LDAP.
- Fontes legislativas: Lei Orgânica municipal e Emendas 49–51; LC 133/1985; LC 611/2009; Lei 8.429/1992; Código Penal.
- A apostila já existente sobre Vue tem fontes oficiais; por isso não foi duplicada.

## Limites que precisam ser respeitados

- O Regimento Interno da Câmara (Resolução 1.178/1992) ainda não foi obtido de fonte oficial: o portal da Câmara respondeu 403. Não usar cópias de sites privados nem inventar regras. A busca sem resultado no portal municipal não prova que a resolução não exista ou esteja revogada.
- Confirmar a atualização completa da LC 133/1985 e da Lei Orgânica antes de tratar os arquivos como consolidações atuais; as pendências estão detalhadas em `dados/fontes-camara-porto-alegre/edital-2022/INDICE.md`.
- O item 9.10 dos editais menciona “bibliografia indicada”, mas não foi encontrada uma lista de bibliografia nos textos dos dois editais. Não inventar ou presumir uma lista anexa.
- Arquivos do cache são fontes de consulta, não material autoral. Não copiar ou republicar documentos sem verificar licença e condições.

## Escopo do próximo trabalho

- Trabalhar apenas em `concursos/camara-porto-alegre-2026/` e manter os materiais separados por concurso. Não escrever em `apostilas/` gerais, publicar, gerar apostilas ou alterar a PGE-RS sem pedido explícito.
- Os diretórios `concursos/camara-porto-alegre-2026/rascunhos/{ruby-rails,vue-react,xml-rpc,nps}/` contêm rascunhos que o usuário considerou ruins. Não continuar, integrar ou usar como fonte autoritativa.
- Antes de criar qualquer conteúdo didático, ler o edital e as fontes primárias pertinentes; citar a fonte consultada e marcar com clareza o que ainda não foi verificado.
- Há alterações locais não commitadas no repositório. Inspecionar o estado antes de editar e não descartar mudanças existentes.
