# Auditoria 13: projeto inteiro

Nota de 01/01/2027: retrato daquela data; parte dos achados foi tratada depois (PR 135).

Data: 27/12/2026. Só relatório: nada do projeto foi alterado. Versão auditada: `main` em `15679d5` e o site no ar nessa noite.
As auditorias 02 a 12 foram uma por apostila; esta olha o conjunto.

## Resumo: o que corrigir primeiro

1. **O site mostra como aberta uma vaga suspensa pela Justiça** (Jacinto Machado, Agente de TI), com o selo "Conferido no edital".
2. **O vigia não reconhece nomes comuns de cargo de TI**, até "Tecnólogo em Redes". A vaga some sem aviso nenhum.
3. **Edital conferido não é reconferido.** SCGÁS e IMA tiveram mudança oficial que o site não traz. Na SCGÁS, o pedido
   de isenção da taxa por doação (sangue ou medula) vai só até **28/12/2026**.
4. **O e-mail pessoal do dono está no histórico público do git**, inclusive em commits de hoje.

O que está bem: todos os testes passaram, o login e o painel resistiram à leitura do código, e as 54 questões
sorteadas têm gabarito que considero certo.

| Gravidade | Confirmados | Suspeitas ou riscos |
|---|---|---|
| Alta | 2 | 0 |
| Média | 3 | 1 |
| Baixa | 6 | 2 |

## Achados CONFIRMADOS

### 1. ALTA: vaga suspensa aparece como aberta

- **Onde:** `config/editais.json` (item de Jacinto Machado) e `src/editais.mjs`, função `aplicarEditais`.
- **Na prática:** a página inicial mostra "Prefeitura de Jacinto Machado, até 27/12/2026, último dia" em primeiro lugar.
  Quem confia no site pode pagar taxa de um processo parado.
- **Evidência:** comunicado oficial da Prefeitura de 18/12/2026, na página da banca
  (https://portal.editais.legalleconcursos.com.br/edital/ver/2584, aberta em 27/12/2026): "RESTA SUSPENSO o Processo
  Seletivo Simplificado disciplinados pelo Edital n. 03/2026 (... Agente de TI ...)", por decisão judicial.
- **Por que passou:** o PCI publicou a suspensão como **outra notícia**, com outro endereço. O edital conferido fica preso ao
  endereço antigo, que continua na lista. O aviso de "suspende" (`ALERTA`, `src/pagina.mjs:238`) só lê o título da notícia antiga.
  O vigia já tinha lido a notícia nova ("suspende parcialmente processos seletivos"), mas não ligou uma à outra.
- **Correção:** tirar ou marcar a vaga já. Depois, criar em `editais.json` um campo de situação ("suspenso") que a página
  mostre, e avisar quando houver duas notícias do mesmo órgão e uma falar em suspensão, retificação ou reabertura.
- **Observação:** o prazo vencia hoje, então o cartão deve sumir na próxima rodada. A falha que o causou continua.

### 2. ALTA: cargos de TI que o vigia não enxerga

- **Onde:** `config/vigia.json` (`palavrasTI`) e `src/filtro.mjs`.
- **Na prática:** se a notícia lista só um destes cargos, o concurso é gravado como "sem TI" e não aparece em lugar nenhum,
  nem em "Citam TI só no texto".
- **Evidência:** simulei a rodada completa, sem internet, com uma notícia de exemplo para cada nome. Resultado `sem-ti` para:
  **Tecnólogo em Redes, Tecnólogo em Sistemas para Internet**, Analista de TIC, Analista de T.I., Analista de Dados,
  Analista de Suporte e Administrador de Redes. Com "Analista de Sistemas", o mesmo teste deu `ti`.
  Só no filtro de palavras, também falham: Analista de Infraestrutura, Cibersegurança, Inteligência Artificial, Software,
  Requisitos, Telemática, Arquiteto de Software, Web Designer e DBA.
- **O que não sei:** se alguma vaga real já foi perdida. O estado guarda 332 concursos "sem TI", mas não a lista de cargos deles.
- **Correção:** incluir os nomes inequívocos. Mandar os ambíguos ("Analista de Suporte", "Analista de Dados") para
  "conferir". Pôr cada nome num teste e guardar no estado os cargos lidos, para poder auditar depois.

### 3. MÉDIA: edital conferido envelhece sem aviso

- **Onde:** `config/editais.json`; nada no código cobra nova conferência.
- **Evidência** (páginas oficiais das bancas, 27/12/2026):

| Concurso | O que mudou | O que o site mostra |
|---|---|---|
| SCGÁS | Retificação 001, de 18/12: pedido de isenção por doação de sangue ou medula até **28/12/2026**; prova de nível superior de manhã, portões fechados às 8h | Edital antigo no botão, sem citar a retificação |
| IMA-SC | Errata 03, de 19/12: inscrições suspensas de 19/12 a 04/01; reabrem de 05 a 11/01/2027; taxa até 12/01 | Prazo certo, vindo da notícia, mas "Ainda não conferido no edital". O requisito já conferido se perdeu porque o endereço da notícia mudou |
| Lages | Errata 02, de 22/12: muda só a prova de nível médio | Dados do cargo seguem certos |
| Paranaguá | Só a Retificação 01, já registrada | Certo |

- **Correção:** atualizar SCGÁS (link do edital consolidado) e IMA (endereço novo e Errata 03). Avisar na rodada diária quando
  a conferência de uma vaga aberta tiver mais de 7 dias ou quando um edital conferido deixar de casar com a lista. Hoje esse
  segundo aviso só sai no registro da rodada (`src/cli.mjs`), que ninguém lê.

### 4. MÉDIA: e-mail pessoal no histórico público

- **Onde:** autoria dos commits. São 114 na `main`, de 09/12 a 27/12/2026, 16 deles de hoje.
- **Na prática:** qualquer pessoa lê o endereço. Contraria a regra do `CLAUDE.md` ("commits com e-mail noreply").
- **Causa provável:** o git deste computador já usa o endereço protegido. Os commits expostos que olhei são merges feitos pelo GitHub,
  o que aponta para a opção de privacidade de e-mail desligada na conta.
- **Correção:** no GitHub, *Settings → Emails*, ligar *Keep my email addresses private* e o bloqueio de push que expõe e-mail.
  Isso protege daqui para a frente. Apagar o passado exige reescrever o histórico, decisão do dono.

### 5. MÉDIA: "Agente", "Assistente" ou "Técnico" sem nível informado é descartado

- **Onde:** `src/classifica.mjs`, trecho que devolve "nível médio ou técnico" só pelo nome.
- **Na prática:** "Agente de TI" de Jacinto Machado pedia nível superior e foi descartado pela regra automática. Só entrou no
  site porque alguém conferiu o edital à mão (`docs/conferencia-editais.md`, item 8).
- **Correção:** quando a notícia não diz o nível e o concurso tem vagas de nível superior, usar "conferir" para "Agente" e
  "Assistente". "Técnico" pode continuar fora.

### 6. BAIXA: o contrário também acontece

"Educador Social de Informática", "Oficineiro de Informática" e "Facilitador de Informática" passam como vaga de TI.
Costumam ser função de ensino, que a regra do dono deixa fora. **Correção:** somar esses nomes à lista de professor/instrutor
em `src/classifica.mjs`, com teste.

### 7. BAIXA: a palavra "Cronograma" sai partida em 768 px

- **Onde:** `src/pagina.mjs`, estilo `main>nav.areas` a partir de 768 px (8 botões numa linha só).
- **Evidência:** medido no site no ar: aparece "Cronogra / ma" na inicial, em vídeos, cartões e preparação. Visto também no print.
- **Correção:** duas linhas de quatro botões entre 768 e 1023 px.

### 8. BAIXA: o portão visual não pega palavra partida e usa dados de exemplo

- **Onde:** `visual/visual.mjs`.
- **Na prática:** o teste passou ("sem falhas") com o defeito 7 na tela. As páginas também permitem quebrar qualquer palavra, o que
  esconde o problema da medição de rolagem.
- **Correção:** acrescentar um caso que reprova palavra partida em botão.

### 9. BAIXA: a branch `acessos` não tem proteção

- **Evidência:** consulta de leitura ao GitHub: `main` protegida, `acessos` não.
- **Na prática:** um engano pode apagar ou sobrescrever a lista de quem entra. O README já avisa "não apague".
- **Correção:** proteger contra exclusão e push forçado, sem impedir o workflow de gravar.

### 10. BAIXA: documentos desatualizados

| Documento | Diz | Realidade |
|---|---|---|
| `docs/padrao-conteudo.md:20` | "As outras 16 ainda não foram avaliadas" | `docs/plano.md` registra a auditoria de todas as 17 |
| `docs/plano.md:3` | "Atualizado em 2026-12-23" | Traz fatos de 24/12; não cita login, painel, cronograma nem CORTA |
| `docs/plano.md:26` | Banco com 1.627 questões, "em PR" | 1.992 questões, no ar |
| `README.md` | "Antes de ativar, continua valendo a senha única" | O painel foi ativado em 27/12 |

### 11. BAIXA: branches antigas ainda no GitHub

A mensagem do commit `61a5f93` diz "branches antigas apagadas". Há 101 branches no GitHub, a maioria com nome de trabalho antigo.
A `apostila/06-auditoria`, citada em `PENDENCIAS.md`, foi mesmo apagada. **Correção:** conferir o que não foi mesclado
e apagar o resto; ligar a exclusão automática após o merge.

## Suspeitas e riscos (PENDENTE)

- **MÉDIA, força da senha do administrador.** A lista de acessos é pública por projeto, então a proteção depende de a senha ser
  forte. Por ordem do dono, o painel não exige tamanho mínimo. Não testei senha nenhuma. **Recomendação:** usar a senha
  sugerida pelo painel ou uma frase longa e única. O mesmo vale para a senha única antiga, que ainda protege o que foi publicado antes.
- **BAIXA, chave original entregue a todo convidado.** Para abrir o material antigo, cada convidado recebe também a chave que
  autoriza a **primeira** ativação (`apostilas/modelo/administrar.mjs:96`). Com o painel ativo, isso não dá poder nenhum: o porteiro recusa.
  Só pesa se a branch `acessos` for apagada para recomeçar, como o README ensina. Nesse caso, ainda seria preciso o código
  do GitHub. **Correção:** proteger a branch (achado 9) e trocar esse procedimento de recuperação.
- **BAIXA, valores de licitação para 2027.** Os de 2026 na apostila 03 (R$ 130.984,20 e R$ 65.492,11) batem com o Decreto
  12.807/2025 no Planalto. Não achei ato com os valores de 2027. Reconferir na primeira semana de janeiro (já está em `PENDENCIAS.md`).

## Segurança: o que foi lido e está certo

- A lista de acessos só entra com assinatura do administrador atual; versão antiga é recusada. Falha de rede não é confundida
  com "não ativado".
- O texto que vem do painel entra no workflow só como variável de ambiente, nunca dentro do comando.
- As Actions estão fixadas por commit. A `main` exige o teste verde, e a regra vale também para o administrador.
- Texto vindo do PCI é escapado na página e limpo no aviso. As páginas têm CSP; as públicas não rodam script.
- Busca por padrões de chave e senha nos arquivos atuais: nada. A busca de segredos do GitHub está ligada.
- `npm audit`: nenhuma vulnerabilidade conhecida.

## Conteúdo das apostilas e do banco

- **Contagem automática:** 2.883 questões (17 apostilas e as 138 só do banco). Todas têm 5 alternativas; nenhuma tem alternativa repetida.
- **Certa mais longa:** entre 2% e 21% por apostila, dentro do limite de 1/3. Letras do gabarito sem concentração forte.
- **Pista de forma:** palavras como "apenas", "sempre" e "nunca" aparecem mais nas erradas nas apostilas 13 (20% contra 11%), 15 (23% contra 13%)
  e 17 (23% contra 13%). Na 17, a certa é a mais curta em 25% das questões, acima dos 20% do acaso. É pouco, mas vale equilibrar.
- **Amostra lida:** 54 questões sorteadas, 3 de cada conjunto (1,9% do total). Não achei gabarito errado. Refiz as contas de disco,
  dias de trabalho, anagramas, pontos de função e TCP. As demais julguei por conhecimento, **sem abrir a fonte de cada uma**.
- **Provas reais:** o filtro "já caiu" do banco tem 0 questões; as 171 de prova real ficam na página ao lado, e o site explica isso.
- **Continua aberto, dos registros do projeto:** Regimento da Câmara (apostila 13) sem texto oficial; nenhuma apostila corrigida teve segunda
  nota pelo padrão; itens do banco com uma ou duas questões passam de 1/3; dúvidas de `apostilas/banco/pge-rs/REVISAO.md`.

## Testes e telas

| Verificação | Resultado |
|---|---|
| `npm test` | 158 de 158 |
| Testes de `apostilas/test` | 166 de 166 |
| `npm run ensaio` | terminou certo |
| `npm run visual` | 7 larguras, 2 temas, sem falhas; pior contraste 5,47:1 |
| 12 páginas do site no ar em 390, 768 e 1280 px | sem rolagem lateral, texto menor que 16 px, falha do axe ou erro no console; em 390 e 768, nenhum botão medido abaixo de 44 px |
| Links de vídeo | 82 de 491 testados, todos no ar |
| Validador da pasta `PGE/` | 0 erros |

**Buracos nos testes:** nomes de cargo do achado 2; suspensão publicada em outro endereço; idade da conferência; palavra partida.

## O que NÃO foi verificado

- **PCI Concursos:** não acessei, por regra desta auditoria. Usei a última coleta salva pelo próprio vigia (27/12).
- **Hulha Negra:** o edital não foi conferido. O diploma exigido segue desconhecido.
- **Depois do login:** não abri conteúdo cifrado. Banco, provas, CORTA, cronograma e painel foram vistos no ar só na tela de entrada; por
  dentro, contei com os testes automáticos.
- **Questões:** 2.829 das 2.883 não foram lidas. Os capítulos, os PDFs e os esquemas não foram relidos.
- **Vídeos:** não assisti a nenhum; só conferi se o link existe.
- **Prints:** olhei seis (três do teste e três do site no ar). As outras telas foram só medidas. Não testei em aparelho real.
- **Teclado e foco:** só o que o teste visual cobre.
- **Histórico do git:** olhei autoria, não procurei segredos em versões antigas.
- **Falhas passadas do teste no GitHub:** 50 das 106 rodadas de PR recentes terminaram em falha. Só examinei três: uma foi por
  material ainda não gerado; das outras duas não consegui ver o motivo.

## Ordem sugerida

1. Hoje: Jacinto Machado e SCGÁS (isenção até 28/12).
2. Privacidade do e-mail na conta do GitHub (dono).
3. Palavras de TI que faltam, com testes, e a regra de "Agente" e "Assistente".
4. IMA com o endereço novo; campo de suspensão e aviso de conferência velha.
5. Proteção da branch `acessos`; botão "Cronograma"; documentos; branches.
