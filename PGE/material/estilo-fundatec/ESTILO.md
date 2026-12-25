# Estilo Fundatec em questões de TI (nível superior)

Data da análise: 2026-12-15. Base: provas reais em `provas/` (ver `LEIAME.md`) mais a prova da PGE/RS 2021 (`provas/2021_pge-rs_analista-informatica_prova.pdf`). Textos extraídos com `pdftotext -layout` (pasta `txt/`, só leitura).

## 0. Honestidade sobre o método (ler primeiro)

- **Amostra:** 545 questões de TI de 20 provas (a PGE 2021 + 19 baixadas), de 2021 a 2026. A fronteira "Conhecimentos Específicos de TI" de cada prova foi definida por mim lendo os enunciados (primeira questão de TI de cada caderno; tabela na seção 9). Português, inglês, matemática/raciocínio, legislação, conhecimentos gerais e informática básica (Word/Excel) ficaram de fora.
- **Gabarito:** só existe para 2 provas (BRDE 2025, cargos C.08 e C.10, edital 14/2025, gabarito definitivo; 59 questões válidas de TI, 1 anulada). Qualquer conta que dependa da letra certa (viés de tamanho, posição) usa só essas 59. As demais provas baixadas não trazem gabarito; nessas eu não afirmo qual alternativa é a certa.
- **Assunto por palavra-chave:** a classificação por assunto é automática (regras de palavras-chave sobre o enunciado), com conferência visual de duas amostras de 60 questões cada: errou em torno de 12 a 15 por cento (ex.: refatoração caiu em "SO", LAN em "engenharia"). Trate as contagens por assunto como ordem de grandeza (+/- 4 pontos), não como número exato. A PGE 2021 foi conferida à mão (seção 3).
- **Formato** também é heurístico (regex sobre "Relacione a Coluna", "assinale V", "I. II.", "NÃO/EXCETO/INCORRETA", lacuna "____", trecho de código/comando). "Situação-problema" = enunciado longo (>230 caracteres) que abre com cenário (Um/Uma/Em um/Durante/Após...), sem assertivas.
- Provas **cargo-específicas** (PROCERGS Java, Microsoft, Segurança, Gerência de Projetos; BRDE DBA; UFRGS Infraestrutura) puxam o assunto do cargo (ex.: DBA = 27 de 30 em BD). Para "o que cai de TI geral" use a coluna "generalistas" (14 provas, 321 questões).
- Esta pasta não tem prova do cargo "Analista de Informática" da PGE depois de 2021, nem do TCE/DPE/SPGG/Banrisul: não achei esses arquivos em fonte aberta (ver `LEIAME.md`).

## 1. Estrutura da prova e do enunciado

- Prova PGE 2021: 50 questões objetivas; Português 1 a 16, Constitucional/Administrativo/legislação estadual 17 a 24, TI 25 a 50 (26 questões de TI) + prova discursiva ao final. Cada questão: "QUESTÃO NN – enunciado" e 5 alternativas A) a E), uma correta (instrução 4 das provas BRDE 2025: "5 alternativas... apenas 1 correta").
- Provas de 2025 em diante de cargo de TI: 40 a 60 questões, com TI ocupando de 10 (UFCSPA, CRA, Novo Hamburgo) a 40 (PROCERGS) delas (ex.: PROCERGS 2025, 60 questões, TI da 21 à 60; BRDE 2025, 56 questões, TI da 27 à 56). Há 1 a 3 blocos antes do TI (Português; Inglês nas provas do BRDE; raciocínio lógico/matemática; legislação).
- **Mudança em 2026:** nas 3 provas de 2026 baixadas (CRA-RS, IPAM Caxias do Sul, Prefeitura de Novo Hamburgo) **todas as questões têm 4 alternativas (A a D)**, inclusive as de TI (45 de 45). Em todas as 2021 a 2025 baixadas, 5 alternativas (499 de 500; a exceção é uma questão da GHC-RS 2025 em que o parser não achou as 5, provavelmente alternativa em imagem; não verifiquei). Isto é um ponto de atenção: o concurso novo da PGE pode vir com 4 ou 5.
- Enunciado típico: uma frase de contextualização, às vezes com "Segundo [fonte/versão]", e **uma pergunta fechada** ("Qual...", "Assinale a alternativa que...", "Quais estão corretas?"). Fontes são citadas com versão no enunciado: "Segundo o Guia PMBOK 5ª edição" (CREMERS 2024 Q26), "ITIL v.3" (CREMERS 2024 Q21), "O Guia do Scrum, versão 2020, em português" (BRDE 2025 C.08 Q35 e Q36), "PostgreSQL 9" (PGE 2021 Q26), "Python 3.7" (PGE 2021 Q37), "Linux Ubuntu 18 Desktop" (PGE 2021 Q33), "SQL ANSI" (BRDE 2025 C.08 Q43 e Q44).
- Rodapé de cada página traz "Execução: Fundatec / NÍVEL SUPERIOR" e código/data de geração; não faz parte da questão.

## 2. Tamanho (caracteres, texto extraído; n = 545)

| Medida | Valor |
|---|---|
| Enunciado: média / mediana / percentil 90 | 318 / 262 / 639 |
| Alternativa: média / mediana | 51 / 28 |
| Enunciado, questão direta (n=320) | média 211 |
| Enunciado, situação-problema (n=65) | média 380 |
| Enunciado, assertivas I-IV (n=63) | média 529 (inclui as assertivas) |
| Enunciado, com código/comando (n=54) | média 427 |
| PGE 2021 (26 questões TI): enunciado / alternativa | 353 / 46 |
| 2022 / 2023 / 2024 (enunciado) | 222 / 230 / 230 |
| 2025 / 2026 (enunciado) | 353 / 345 |

Leitura: o enunciado cresceu de ~230 (2022 a 2024) para ~350 caracteres em 2025/2026, porque 2025 tem muito cenário ("Um DBA precisa...", "Uma startup..."). A alternativa é curta: 283 das 545 questões têm alternativa média abaixo de 30 caracteres (termo, sigla, par "Apenas I e III", sequência "F – V – V"). A PGE 2021 já tinha enunciado longo (353), por causa do código embutido.

## 3. Assuntos (programa PGE) e frequência

Contagem automática; PGE 2021 conferida à mão. "Generalistas" exclui PROCERGS (4 provas), BRDE DBA e UFRGS Infra.

| Assunto | Todas (545) | Generalistas (321) | PGE 2021 (26, à mão) |
|---|---|---|---|
| Desenvolvimento de software (linguagens, OO, web, API, código, git) | 117 | 66 | 7 (Q37, Q40 git, Q41, Q47, Q48, Q49, Q50) |
| Banco de dados | 108 | 52 | 7 (Q25, Q26, Q27, Q28, Q34, Q36, Q38) |
| Engenharia de software (requisitos, ágil, testes, UML, padrões, DevOps) | 99 | 69 | 3 (Q35, Q39, Q45) |
| Sistemas operacionais (Linux, Windows, virtualização, shell) | 66 | 40 | 3 (Q33, Q42, Q43) |
| Segurança da informação | 61 | 26 | 3 (Q31, Q32, Q44) |
| Redes | 42 | 26 | 2 (Q29 DHCP, Q46 RDP) |
| Governança e gestão (ITIL, COBIT, PMBOK, BPM, pontos de função) | 33 | 26 | 1 (Q30) |
| Sistemas de computação (CPU, binário, hardware) | 8 | 6 | 0 |
| Outros (acessibilidade e governo digital: eMAG, ePING, Lei 14.129) | 11 | 10 | 0 |

Observações com citação:
- **Os assuntos que mais repetem entre órgãos diferentes** (generalistas, contando provas em que aparecem): Scrum/Guia do Scrum em 8 questões de 6 provas (BRDE 2023 Q46 e Q47; CREMERS 2024 Q27; Londrina 2024 Q38; BRDE 2025 C.08 Q35 e Q36; IPAM 2026 Q35; Novo Hamburgo 2026 Q35); ITIL em 11 questões de 8 provas (PGE 2021 Q30; IFC-SC 2023 Q22 e Q25; Macambará 2023 Q16 e Q17; CREMERS 2024 Q21 e Q40; Londrina 2024 Q36; UFCSPA 2025 Q35; IPAM 2026 Q41; Novo Hamburgo 2026 Q39); PMBOK em 8 (IF-RS 2022 Q33; Macambará 2023 Q18; CREMERS 2024 Q26; Londrina 2024 Q39; PROCERGS 2025 Q21; UFCSPA 2025 Q36; UFRGS 2025 Q58; IPAM 2026 Q42); COBIT em 2 (CREMERS 2024 Q22; Londrina 2024 Q37). SQL aparece em quase toda prova (ex.: BRDE 2023 Q27 a Q31; PGE 2021 Q26 a Q28 e Q34; Londrina 2024 Q43 e Q44; Novo Hamburgo 2026 Q37).
- **Versões antigas continuam valendo:** PMBOK 5ª edição em 2022 a 2026 (CREMERS 2024 Q26, Londrina 2024 Q39), ITIL v3 em 2021 a 2026, COBIT 4.1 (CREMERS 2024 Q22). Na IF-RS 2022 Q33 o texto extraído da edição do PMBOK saiu corrompido ("PMBOK 56!fR$r$67 Edição"); a edição não foi confirmada.
- Cargos de desenvolvimento cobram **código e web** (PROCERGS Java: 24 de 40 em desenvolvimento; BRDE C.08: C#, JSON, OAuth, Git Flow, DDD, Clean Architecture, code smell). Cargos de TI geral cobram o conjunto dos oito assuntos, com BD, desenvolvimento e engenharia na frente.
- A PGE 2021 é **mais "mão na massa"** que a média: 8 das 26 questões de TI têm código/comando (31%) contra 8% no conjunto (44 de 545 como formato principal): Q28 (SQL drop), Q33 (shell), Q37 (Python), Q40 (git), Q41 (UNIT.JS), Q47 (PHP), Q49 e Q50 (Java com `final`/`abstract`).
- CMMI e MPS.BR (programa 2.6) quase não aparecem: a busca por "CMMI", "MPS.BR" e "ISO 15504" no enunciado ou nas alternativas achou só 1 questão (Londrina 2024 Q37); a PGE 2021 Q35 cita a ISO/IEC 15.504 como alternativa errada. Não afirmo que o assunto "não cai", só que não achei nesta amostra.

## 4. Formatos e proporção

Formato principal por questão (um rótulo por questão; "NÃO/EXCETO/INCORRETA" é sobreposto aos outros e conta à parte).

| Formato | Todas (545) | % | Generalistas (321) | PGE 2021 (26) |
|---|---|---|---|---|
| Direta (conceito, "Qual...", "O que é...") | 320 | 58,7 | 215 (67%) | 13 (50%) |
| Situação-problema (cenário + pergunta) | 65 | 11,9 | 24 | 2 |
| Assertivas I a IV ("Quais estão corretas?", "Apenas I e III") | 63 | 11,6 | 26 | 2 |
| Código, comando ou saída ("Analise o código/comando abaixo") | 44 | 8,1 | 23 | 8 |
| Lacuna ("________ ... preenche a lacuna") | 23 | 4,2 | 17 | 0 |
| V ou F em sequência ("assinale V... ou F...") | 22 | 4,0 | 11 | 1 |
| Associação de colunas ("Relacione a Coluna 1 à Coluna 2") | 8 | 1,5 | 5 | 0 |
| Com negação (NÃO / EXCETO / INCORRETA), sobreposto | 46 | 8,4 | - | 2 (Q32 e Q44) |

- **Alternativas combinadas** ("Apenas I e III", "I, II e III"): 37 questões abrem com "Apenas I..."; a sequência V/F ("F – V – V") em 22.
- **"Todas as anteriores" / "Nenhuma das anteriores"**: só 2 questões em 545 (0,4%). A Fundatec praticamente não usa. (Já no `SKILL.md` está proibido; a prova confirma.)
- **Formato "partes" (novo em 2025/2026):** o enunciado traz uma sentença dividida em "(1ª parte)", "(2ª parte)", "(3ª parte)" e as alternativas são "Apenas a 1ª e a 3ª partes", "Todas as partes": BRDE 2025 C.08 Q28 e Q46; IF Sertão-PE 2025 Q44 e Q58; IPAM 2026 Q28 e Q45; Novo Hamburgo 2026 Q40. Sete questões, nenhuma antes de 2025 nas provas baixadas.
- **Associação de colunas é rara em TI** (8 de 545): ex. Macambará 2023 Q38, BRDE 2025 C.08 Q35, Novo Hamburgo 2026 Q37; as alternativas são sequências numéricas ("2 – 1 – 3").
- **Lacuna** já aparece pronta com o comando padrão: "Assinale a alternativa que preenche corretamente a lacuna do trecho acima." (IF-RS 2022 Q24, CREMERS 2024 Q24, BRDE 2025 C.08 Q34).
- Evolução: até 2024 a prova de TI é de 71 a 78% pergunta direta; em 2025 sobe a situação-problema (59 de 325 = 18%), mas 38 dessas 59 vêm de BRDE DBA (19) e PROCERGS (19), provas cargo-específicas; GHC-RS 10 e IF Sertão-PE 7 completam. Nos generalistas a direta continua em 2 de cada 3.
- Viés de resposta (somente BRDE 2025 C.08 e C.10, n=59): letras certas A=10, B=13, C=13, D=13, E=10 (sem concentração); a alternativa certa é a **mais longa em 9 de 59 (15%)**, e a razão do tamanho da certa para a média das 5 é 1,01. Conclusão para essas duas provas: **não há viés de tamanho nem de letra**; a certa tem tamanho comum. Isto sustenta a regra do `SKILL.md` (certa mais longa em no máximo 30% das questões; alternativas de tamanho parecido). Não dá para generalizar além de n=59.

## 5. Tipos de distrator (com a questão que sustenta)

Todos os exemplos abaixo são do BRDE 2025 (gabarito conferido), salvo indicação.

1. **Mesma família, troca de sigla/termo:** C.10 Q36 (certa: "DDL e DML"; erradas "DCL e DTL", "DQL e DDL", "DML e DCL", "TCL e DQL"); C.10 Q33 (certa "Atomicidade"; erradas "Consistência", "Isolamento", "Durabilidade", "Concorrência"); PGE 2021 Q35 (ISO/IEC 9.126 contra 12.207, 15.504, 20.000, 27.001).
2. **Conceito vizinho quase igual:** C.10 Q43 (backup diferencial é a certa; "Backup incremental" está na lista; o enunciado descreve "blocos modificados desde o último backup completo"); C.10 Q35 (ROLLFORWARD certo; ROLLBACK e COMMIT forçado como isca); C.08 Q44 (INNER JOIN contra LEFT, RIGHT, FULL, CROSS).
3. **Termo inventado ou "quase certo":** C.08 Q29 (product backlog; erradas "product build-up", "product pending", "product planner", "product guide"); C.08 Q38 (Git Flow: certa "Feature, Hotfix e Release"; erradas "Increase, Master e Release", "Adjustment, Develop e Renew", "Hotfix, Main e Statement").
4. **Palavra absoluta ou inversão de papel:** C.08 Q56 (a errada: "os tokens de acesso nunca expiram"); C.10 Q50 ("junções são sempre mais rápidas que subconsultas", "desempenho idêntico"); C.08 Q46 (herança: "a superclasse consegue reaproveitar os atributos e métodos da subclasse", invertido); C.10 Q32 ("Custo zero", "Velocidade absoluta", "Eliminação completa da necessidade de um DBA").
5. **Opção correta em outro contexto (plausível):** C.10 Q27 (VIEW, TRIGGER, FUNCTION armazenada, MATERIALIZED VIEW diante de "Bloco anônimo"); C.10 Q48 (índices Único, Funcional, Textual, Clusterizado diante de Bitmap).
6. **Combinação parcial:** assertivas com "Apenas I e II", "I, II e III" (IF-RS 2022 Q21 e Q34); partes (BRDE C.08 Q28 e Q46); sequências V/F que diferem em uma posição (BRDE C.08 Q30: "F – V – V", "F – V – F", "F – F – V", "V – F – F", "V – F – V").
7. **Código/comando com saída plausível diferente:** PGE 2021 Q37 (`json.loads` e `type`; erradas com nomes de outras linguagens: `Object`, `Array`, `hashtable`, `vector`); PGE 2021 Q41 (`v//2`, `v/2`, `v\\2`, `v\2`, `v%2`); PGE 2021 Q33 (`./.script.sh`, `.script.sh`, `../script.sh`).
8. Não vi alternativa-piada nem "nenhuma das anteriores". Os distratores são **todos do mesmo tipo gramatical** da certa (só termos, só frases, só siglas).

## 6. Número, sigla e versão decorada

- **Norma com número:** 10 questões citam ISO/IEC ou NBR: PGE 2021 Q35 (9.126, 12.207, 15.504, 20.000, 27.001); IFC-SC 2023 Q22 e Q25; Macambará 2023 Q40 (NBR/ISO 27002:2013); CREMERS 2024 Q28; Londrina 2024 Q37; GHC 2025 Q48; PROCERGS 2025 Q31; UFRGS 2025 Q60 (27001:2022, item "Operação"); CRA 2026 Q37 (SGSI); IPAM 2026 Q45.
- **Versão de guia ou framework no enunciado:** 23 questões associam PMBOK/ITIL/COBIT/Scrum Guide/CMMI a edição, versão ou ano (lista na seção 3).
- **Porta, RFC, status HTTP, tamanho em bits:** raros. Porta: PGE 2021 Q46 (3389/TCP e RDP). RFC: IPAM 2026 Q33 (RFC 8259, JSON). Status HTTP: PROCERGS 2025 (Microsoft) Q36. Chave de RC4 de "64 ou 128 bits": UFCSPA 2025 Q39. Em geral a Fundatec pede o **conceito pelo nome**, não o número isolado.
- **Lei:** nas provas de TI, lei (LGPD 13.709, Lei 14.129/2021 Governo Digital, 14.133) aparece principalmente no bloco de legislação, não em TI; em TI só PROCERGS 2025 Segurança Q32 (LGPD) e CRA 2026 Q39 (Lei 14.129/2021).
- Conclusão prática: decorar **nomes e siglas dos processos/papéis/artefatos** (ITIL, Scrum, PMBOK, normas ISO pelo número da série) e a **versão** que a banca cita; não decorar prazos, portas ou RFC, exceto os clássicos (3389 RDP; DHCP com broadcast na PGE 2021 Q29).

## 7. Padrões úteis para escrever questão no estilo (cada um com a questão)

1. **Pergunta única e fechada, sem rodeio:** "Qual das alternativas abaixo apresenta um comando SQL capaz de copiar todas as colunas de uma tabela..." (BRDE 2023 C.08 Q30).
2. **Termo + definição como enunciado, o aluno nomeia:** PROCERGS 2025 Java Q50 ("Não é sincronizada. Não permite chaves nulas. Permite valores nulos. A qual classe o enunciado refere-se?"); PGE 2021 Q46 (três características de protocolo; "dizem respeito ao:").
3. **Cenário curto e uma decisão técnica:** "Um DBA precisa identificar o gargalo de uma query complexa... Qual ferramenta ou comando nativo... fornece uma descrição detalhada do plano de execução" (BRDE C.10 Q52; certa EXPLAIN).
4. **Código embutido no enunciado, pergunta de saída:** PGE 2021 Q37 e BRDE C.08 Q43.
5. **Pergunta negativa em maiúscula:** "NÃO", "EXCETO", "INCORRETA" sempre em caixa alta (CREMERS 2024 Q39; BRDE C.08 Q36 e Q56).
6. **Fonte e versão no enunciado** (seção 1).
7. **Alternativas curtas e de mesma classe gramatical** (seção 5, item 8).

## 8. Quinze (e mais) exemplos reais

Texto copiado das provas, abreviado onde indicado por "..." (nada reescrito). Quando há gabarito, indico a letra e a fonte; quando não há, não afirmo a resposta.

1. **Direta, termo.** BRDE 2025, C.08 Analista de Sistemas (Desenvolvimento), Q29, gabarito C: "Na construção de um produto de software, a lista priorizada e dinâmica de tarefas e pendências é conhecida como:" A) product build-up B) product pending C) product backlog D) product planner E) product guide.
2. **NÃO, classificação.** CREMERS 2024, Analista de TI, Q39 (sem gabarito): "Assinale a alternativa que NÃO corresponde a um protocolo de rede da camada de aplicação do modelo de referência TCP/IP." A) POP3 B) HTTP C) IPv4 D) FTP E) DNS.
3. **INCORRETA, segurança.** BRDE 2025 C.08 Q56, gabarito D: "Sobre o protocolo de autorização OAuth 2.0, assinale a alternativa INCORRETA." Certa (a incorreta): "Uma vez criados, os tokens de acesso nunca expiram, mas podem ser trocados utilizando tokens de atualização."
4. **Assertivas I a III, hardware.** IF-RS 2022, Analista de TI, Q21 (sem gabarito): "Sobre os componentes da Unidade Central de Processamento (CPU) de um computador, analise as assertivas abaixo: I. A unidade de controle é responsável pela execução de instruções. ... III. Os registradores oferecem armazenamento interno à CPU." Alternativas: Apenas I / Apenas II / Apenas III / Apenas I e II / I, II e III.
5. **Assertivas, "quantas".** BRDE 2023 C.08 Q42 (sem gabarito): "Avalie as assertivas abaixo: I. Melhoria do design interno (arquitetura) do software. II. Código mais legível. III. Localização de bugs. IV. Mudança do comportamento externo do software. Quantas podem vir a ser benefícios do processo de refatoração de código?" Alternativas 0, 1, 2, 3, 4.
6. **V/F em sequência.** BRDE 2025 C.08 Q30, gabarito A (F – V – V): "Sobre tipos de testes de software, analise as assertivas abaixo, assinalando V, se verdadeiras, ou F, se falsas. ( ) Nos testes de integração descendente (top-down), os testes são iniciados pelos componentes nos níveis mais baixos... ( ) Testes de unidade realizam a verificação em blocos menores de código... ( ) Os testes de desempenho podem ser realizados em todas..." (itens truncados no texto).
7. **Associação numérica de colunas.** Macambará 2023, Analista de TIC, Q38 (sem gabarito): "Relacione a Coluna 1 à Coluna 2, associando as camadas da arquitetura TCP/IP aos protocolos de rede. 1. Aplicação. 2. Transporte. 3. Rede. 4. Enlace. ( ) Ethernet ( ) SMTP e POP3 ( ) IPv4 e IPv6 ( ) TCP e UDP". Alternativas: 1 – 4 – 2 – 3 / 2 – 3 – 1 – 4 / 3 – 1 – 4 – 2 / 4 – 3 – 2 – 1 / 4 – 1 – 3 – 2.
8. **Associação, papéis do Scrum.** BRDE 2025 C.08 Q35, gabarito B: "Relacione a Coluna 1 à Coluna 2, associando os papéis às responsabilidades no Scrum, de acordo com 'O Guia do Scrum', versão 2020, em português. 1. Developers. 2. Product Owner. 3. Scrum Master. ( ) Gerenciamento do Product Backlog. ( ) Criação de plano para a Sprint... ( ) Remoção de impedimentos..." Certa: 2 – 1 – 3.
9. **Situação, desempenho de BD.** BRDE 2025 C.10 Q56, gabarito C: "Uma query que junta as tabelas Vendas (10.000 linhas) e Clientes (1.000 linhas) está performando mal. Ambas as tabelas têm índices nas colunas de junção (cliente_id). Analisando o plano de execução, o DBA verifica que o otimizador escolheu um Nested Loops Join. Em qual cenário essa escolha é a mais adequada?"
10. **Situação com par de conceitos vizinhos.** BRDE 2025 C.10 Q43, gabarito B: backup "completo semanal com backups diários que armazenam apenas os blocos de dados modificados desde o último backup completo" (certa: Backup diferencial; "Backup incremental" entre as erradas).
11. **Comando SQL, o que retorna.** BRDE 2025 C.08 Q43, gabarito D: "Analise o comando abaixo, escrito em linguagem SQL ANSI. SELECT COUNT(IP_USUARIO) FROM TB_HISTORICO O que será retornado...?" Certa: "A quantidade de linhas da tabela TB_HISTORICO onde a coluna IP_USUARIO não for nula."
12. **Código Python, saída.** PGE/RS 2021, Analista de Informática, Q37 (sem gabarito na pasta): "Analise o código abaixo, escrito em Python 3.7, que transforma uma string contendo um documento JSON em um objeto Python: ... print(type(to_python)) print(type(to_python["livros"])) print(type(to_python["livros"][0]["preco"])) Qual a saída correta após a execução desse programa?"
13. **Git, sequência de comandos.** PGE/RS 2021 Q40: "Você está trabalhando em um repositório git e precisa incorporar no branch chamado de 'principal' algumas correções feitas no branch nomeado como 'bugfix123'. Analise os comandos abaixo: 1. git checkout principal 2. git clone principal 3. git integrate principal bugfix123 4. git merge principal bugfix 5. git merge bugfix123 Qual a sequência correta de comandos...?" Alternativas "1 e 5.", "1 e 3.", "2 e 4.", "2 e 5.", "Somente 4.".
14. **Lacuna.** IF-RS 2022 Q24 (sem gabarito): "A função ________________ do Windows Server 2016 permite a criação de um ambiente de computação virtualizado no qual é possível criar e gerenciar máquinas virtuais. Assinale a alternativa que preenche corretamente a lacuna do trecho acima." Citrix Hypervisor / VirtualBox / Hyper-V / VMware Workstation / Xen Project.
15. **Número de norma.** PGE/RS 2021 Q35: "Em uma situação em que se pretende avaliar o software desenvolvido em relação às suas características de qualidade, antes da sua entrega, qual norma pode ser útil?" ISO/IEC 9.126 / 12.207 / 15.504 / 20.000 / 27.001.
16. **Sigla e porta.** PGE/RS 2021 Q46: três marcadores ("canais virtuais ... atividade de mouse e teclado"; "extensão da família de padrões de protocolo T-120"; "acesso remoto pela porta 3389/TCP"); alternativas H.323 / RDP / VNC / X11 / TeamViewer.
17. **Versão no enunciado.** CREMERS 2024 Q26 (sem gabarito): "Segundo o Guia PMBOK 5ª edição, qual das alternativas abaixo define o grupo de processos de planejamento?" As cinco alternativas são definições longas dos cinco grupos (aqui a alternativa tem ~100+ caracteres; é exceção à regra de alternativa curta).
18. **Formato "partes".** BRDE 2025 C.08 Q46, gabarito D (Apenas a 1ª e a 3ª): "Sobre a programação orientada a objetos, analise a sentença abaixo: Herança é o relacionamento entre classes em que uma classe chamada de subclasse é uma extensão de outra classe chamada de superclasse (1ª parte), sendo que a superclasse consegue reaproveitar os atributos e métodos da subclasse (2ª parte) e a subclasse pode definir seus próprios atributos e métodos (3ª parte). Quais partes estão corretas?"
19. **Quatro alternativas (2026).** IPAM Caxias do Sul 2026, Analista de Sistemas, Q30: "Sobre o PowerShell versão 7, analise as assertivas a seguir: I. Consiste em um shell de linha de comando, uma linguagem de script e uma estrutura de gerenciamento de configuração. II. Pode ser executado em ambientes Windows, mas não em ambientes Linux. III. Os comandos nativos são conhecidos como cmdlets... Quais estão corretas?" Alternativas só A a D (Apenas I / Apenas II / Apenas I e II / Apenas I e III).
20. **Descrição de classe, Java.** PROCERGS 2025 (Java) Q50: "Na linguagem Java 8, há uma classe que mapeia chaves para valores e tem as seguintes características: Não é sincronizada. Não permite chaves nulas. Permite valores nulos. A qual classe o enunciado refere-se?" HashMap / HashTable / LinkedHashMap / LinkedHashTable / TreeMap.

## 9. Fronteira de TI usada (primeira questão de TI de cada prova)

PGE 2021: 25 · IF-RS 2022: 21 · BRDE 2023 C.08: 27 · IFC-SC 2023: 21 (a Q37 não foi lida pelo extrator; 39 de 40) · Macambará 2023: 16 · CREMERS 2024: 21 · Londrina 2024: 36 · BRDE 2025 C.08 e C.10: 27 · GHC-RS 2025: 21 · IF Sertão-PE 2025: 31 (o arquivo traz dois cadernos com a mesma parte de TI; contei uma vez, 31 questões) · PROCERGS 2025 (4 cargos): 21 · UFCSPA 2025: 31 · UFRGS 2025 Infra: 27 · CRA-RS 2026: 31 · IPAM 2026: 26 (as Q17 a Q20, Word/Excel/Windows/malware, ficaram de fora como informática básica) · Novo Hamburgo 2026: 31.
Provas de 2026 (CRA, IPAM, Novo Hamburgo) são de cargos "analista" mais gerais: TI pesa menos (10 a 25 questões) e mistura informática básica.

## 10. O que isto muda no `professor-fundatec` (sugestões, nada aplicado)

- Manter 5 alternativas, mas **avisar que 2026 usou 4** nas 3 provas baixadas; conferir no edital novo da PGE.
- Aumentar a parcela de **questão direta curta** (~60% generalistas 67%) e de **código/comando** para o programa da PGE (2021 teve 31% de código; o programa 3.3, 3.7 e 3.8 pede PHP, Java, Python, Git, pipeline).
- Incluir o formato **"(1ª parte)... (3ª parte)"** e a lacuna com o comando padrão.
- Citar **versão** no enunciado ("Guia do Scrum 2020", "PMBOK 5", "ITIL v3", "SQL ANSI", "Python 3.7") como a banca faz.
- Distratores: mesma classe gramatical; incluir 1 termo inventado plausível, 1 conceito vizinho e 1 absoluto ("sempre", "nunca", "somente") por questão, nunca "todas as anteriores".
