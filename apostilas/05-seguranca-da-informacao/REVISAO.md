# Revisão independente da Apostila 05 (Segurança da Informação)

Data: 15/12/2026. Escrita por quatro escritores (Opus, 3 capítulos cada) e revista por dois revisores (Opus) que não
escreveram o material, cada um com metade da apostila.

Resultado geral: **0 divergências** nas 120 questões resolvidas às cegas; **18 correções** (6 na primeira metade,
12 na segunda). Depois da revisão, a posição da resposta certa foi sorteada de novo (2 de cada posição por capítulo,
sem sequência no banco inteiro).


## Revisão independente da Apostila 05 (Segurança da Informação), capítulos 01 a 06

Data: 15/12/2026. Revisor: agente revisor R1 (Opus), que não escreveu o material.
Escopo: capítulos 01-conceitos-e-principios, 02-codigos-maliciosos, 03-ataques-e-golpes, 04-criptografia,
05-hash-e-assinatura-digital, 06-certificado-digital-e-icp-brasil; questões S001 a S060 (`questoes-W1.json`,
`questoes-W2.json`); fontes `fontes-W1.md` e `fontes-W2.md`.

### Como foi feita

1. **Questões resolvidas às cegas.** Abri só `rev-R1/cegas.json` (sem gabarito), resolvi as 60 questões e gravei
   `rev-R1/minhas-respostas.json` (com notas nas questões em que a resposta dependia de fonte a conferir: S003, S005,
   S027, S047, S054, S056, S060) antes de abrir os `questoes-W*.json`. Contas refeitas em `python3 -I`
   (S030: 2 × 556,9 = 1113,8; S039: 2^66/2^64 = 4).
   Resultado: **0 divergências** (60 de 60 iguais ao gabarito).
2. **Questões.** Li os 60 comentários. Para cada questão conferi que as outras quatro alternativas são falsas, que o
   comentário explica cada uma pelo conteúdo, que o fato cobrado está ensinado no capítulo e que nada cita letra ou
   posição. Nenhuma questão com duas leituras. Um fato cobrado só pela metade no capítulo (S010: a quem a LAI libera a
   informação pessoal) foi completado no capítulo, não na questão.
3. **Capítulos.** Li os 6 capítulos inteiros e conferi números, prazos, artigos, tamanhos de chave e versões contra as
   fontes anotadas. Refiz a consulta (WebFetch/WebSearch) em todos os pontos de risco do R1: Res. CG ICP-Brasil
   211/2024, prazos A1/A3, Lei 14.063/2020 art. 5º, 3DES (NIST), SHA-1 até 2030, OWASP Top 10:2025, LAI arts. 24, 27,
   31 e 35, ISO/IEC 27002:2022 (controle 5.1 e atributo "tipo de controle").
   Contas reconferidas em `python3 -I`: SHA-256 de "Prefeitura" e "prefeitura" (iguais ao capítulo, 145 bits
   diferentes); 62^8/10^9 = 60,65 h; 2^56/10^12 = 20,02 h; 2^128/10^12 = 1,08 × 10^19 anos.
4. **Figuras.** Extraí os 19 SVG (`rev-R1/scripts/extrai.py`, saída em `rev-R1/svg/`), converti para PNG com
   `soffice --headless` (perfil `perfil-temporario`) e olhei cada imagem. Nenhum texto vaza nem se sobrepõe. Uma figura
   ajustada por coerência (cap. 03, ver item 4) e renderizada de novo.
5. **Validador.** `node checar.mjs todos` → "ok (12 capítulos, 120 questões)".

### Resultado às cegas

**0 divergências** em 60 questões. Gabarito errado: **0**. Questão com duas respostas: **0**.

### Correções (6)

1. **`04-criptografia.html`, tabela de algoritmos (3DES).** Estava: "o NIST proíbe usá-lo para cifrar desde
   31/12/2023". Ficou: "o NIST proíbe usá-lo para cifrar depois de 31/12/2023 (a partir de 2024)". Em 31/12/2023 ainda
   era permitido. Fonte: https://csrc.nist.gov/news/2023/nist-to-withdraw-sp-800-67-rev-2 — "disallowed after December 31, 2023".
2. **`06-certificado-digital-e-icp-brasil.html`, caixa de atenção (Res. 211/2024).** Estava: AE-S e AE-H "para
   equipamentos e servidores", sem dizer a quem vão agora A3/A4. Ficou: AE-S e AE-H "para equipamentos, servidores,
   aplicações e dispositivos IoT"; "pela norma nova, A3 e A4 são de assinatura e só para pessoa física". Fonte oficial:
   DOC-ICP-04 v8.3 (ITI), https://www.gov.br/iti/pt-br/assuntos/legislacao/resolucoes/resolucoes-old/Resolucao179_DOCICP04_8.3_compilada.pdf —
   "Certificados do tipo A3 e A4 são certificados de assinatura e devem ser emitidos exclusivamente para pessoas físicas."
   A afirmação central do capítulo (Res. 211 extinguiu A1, A2 e S1–S4 e criou SE e AE) ficou **confirmada**: a lista
   oficial do ITI traz a Res. 211 ("Dispõe sobre os tipos de certificados digitais emitidos no âmbito da ICP-Brasil") e
   o DOC-ICP-04 oficial, com "Redação dada pela Resolução CG ICP-Brasil nº 211, de 2024", lista 10 tipos sem A1, A2 e
   S1–S4. Nada suavizado.
3. **`01-conceitos-e-principios.html`, caixa de atenção (LAI, art. 31).** Estava: "Informação pessoal tem acesso
   restrito por até 100 anos, independentemente de classificação de sigilo". Ficou: informação pessoal "(intimidade,
   vida privada, honra e imagem)" restrita "por até 100 anos da produção ... só a agentes públicos autorizados e à
   própria pessoa". A S010 cobra esse detalhe (a alternativa certa fala em "agentes autorizados e à própria pessoa") e
   ele não estava ensinado. Fonte: Lei 12.527, art. 31 — "a agentes públicos legalmente autorizados e à pessoa a que elas se referirem."
4. **`03-ataques-e-golpes.html`, texto e figura de phishing.** Estava: as variações mudam "o alvo ou o canal", e a
   figura punha o pharming sob "Pelo canal", mas pharming não é canal (é desvio pelo DNS). Ficou: "o canal (meio)",
   rótulo "Pelo canal ou meio" e, no `<title>`, "pharming, que não usa mensagem". Coerência; sem fonte nova.
5. **`fontes-W1.md`, fonte da ISO/IEC 27002:2022.** Estava: URL de um PDF com o texto integral da norma (paga) hospedado
   em site da Secretaria de Educação do PR. Ficou: URL retirada; página oficial da ISO (https://www.iso.org/standard/75652.html)
   e duas fontes abertas secundárias para os pontos usados (DQS: atributo "tipo de controle", valores preventivo,
   detetive e corretivo, 93 controles; ISMS.online: "Top management approves the top-level policy"). Os trechos em
   inglês já anotados ficam como leitura da norma, sem URL.
6. **`fontes-W2.md`, "Não confirmado" da Res. 211.** Acrescentada a confirmação oficial (DOC-ICP-04 v8.3) e a segunda
   fonte secundária do artigo de extinção; só as datas de transição continuam sem fonte oficial (e o capítulo não as ensina).

Questões: nenhuma alteração (gabarito, posições e comentários conferidos; validador ok).

### Fontes novas consultadas

- Lista oficial de resoluções do ITI — https://www.gov.br/iti/pt-br/assuntos/legislacao/resolucoes —
  Res. 211: "Dispõe sobre os tipos de certificados digitais emitidos no âmbito da Infraestrutura de Chaves Públicas Brasileira".
- DOC-ICP-04 v8.3 (ITI) — URL no item 2 — "São 10 (dez) os tipos de certificados digitais para usuários finais da
  ICP-Brasil:"; "Certificados do tipo SE-S e SE-H são certificados de selo eletrônico"; "devem ser emitidos apenas para pessoas jurídicas."
- Tecnospeed (secundária) — https://blog.tecnospeed.com.br/resolucao-cg-icp-brasil-no-211-novos-certificados-digitais-e-extincao-dos-modelos-a1-e-a2/ —
  "Ficam extintos os seguintes tipos de certificado digital no âmbito da ICP-Brasil:"; "certificado de sigilo dos tipos S1, S2, S3 e S4."
- Ata do Comitê Gestor de 31/10/2024 (ITI) — https://www.gov.br/iti/pt-br/assuntos/comite-gestor/Ata_da_Reuniao_Ordinaria_do_Comite_Gestor_311024_assinado.pdf —
  "Pauta 1 - Modernização da ICP-Brasil: adequação dos tipos de certificados digitais e dos seus perfis aos padrões internacionais."; "PAUTA 1 APROVADA POR UNANIMIDADE."
- Lei 14.063/2020 (Planalto) — https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm —
  "§ 2º É obrigatório o uso de assinatura eletrônica qualificada:"; "IV - nos atos de transferência e de registro de bens imóveis" (sem nota de redação posterior).
- Lei 12.527/2011 (Planalto) — https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm —
  "O prazo referido no inciso III é limitado a uma única renovação."; "a agentes públicos legalmente autorizados e à pessoa a que elas se referirem."
- OWASP Top 10:2025 — https://top10.owasp.org/2025/A05_2025-Injection/ — "Injection falls two spots from #3 to #5 in the ranking";
  https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/ — "CWE-352 Cross-Site Request Forgery (CSRF)".
- NIST, SHA-1 — https://www.nist.gov/news-events/news/2022/12/nist-retires-sha-1-cryptographic-algorithm — "SHA-1 should be phased out by Dec. 31, 2030."
- DQS (secundária) — https://www.dqsglobal.com/pt-br/blog/revisao-da-iso-27002-estas-sao-as-alteracoes — "compreende agora 93 controles".
- ISMS.online (secundária) — https://isms.online/iso-27002/control-5-1-policies-for-information-security — "Top management approves the top-level policy".
- Fortinet (fabricante, secundária) — https://www.fortinet.com/resources/cyberglossary/remote-access-trojan —
  "A Remote Access Trojan (RAT) is malware that gives attackers hidden administrative control of an infected device,".

Todas acrescentadas em `fontes-W1.md` / `fontes-W2.md`, seção "Revisão R1".

### O que ficou sem confirmação

- **Datas de transição da Res. 211/2024** (V10 até 31/12/2026, V5 até 02/03/2029): só em fontes secundárias
  (normasbrasil, tecnospeed); o texto oficial no repositório do ITI/DOU não abriu. O capítulo só diz "com período de
  transição", sem datas. A legisweb (outra reprodução) não abriu por limite do serviço de leitura.
- **ISO/IEC 27002:2022**: o texto da norma não tem fonte aberta legítima; os trechos literais (5.1, 5.12, 5.13, atributo
  "Control type" com as definições de cada tipo) vêm da leitura feita pelo escritor numa cópia cuja URL foi retirada.
  As fontes abertas novas confirmam o atributo e a aprovação pela alta direção, mas são secundárias.
- Continuam como estavam no "Não confirmado" dos escritores (conhecimento geral de prova, sem trecho literal oficial):
  ciclo de vida em 4 momentos (Sêmola, via slides), divisão física/lógica/administrativa, "irretratabilidade" como
  sinônimo, definição de impacto, verbetes do GSI de S a Z (glossário 2019), fatores de amplificação (CERT.br 2017), e,
  no cap. 06, o que o navegador confere no HTTPS e "assinatura digitalizada ≠ digital".
- Lei 14.063, art. 5º, § 2º, IV (imóveis): o Planalto não mostra alteração; não pesquisei se lei posterior (por exemplo, a
  do registro eletrônico) admite assinatura avançada em atos de registro por outra via. O capítulo cita o texto da Lei 14.063.

# Revisão independente da Apostila 05 (Segurança da Informação), capítulos 07 a 12

Data: 15/12/2026. Revisor: agente revisor R2 (Opus), que não escreveu o material.
Escopo: capítulos 07-autenticacao-e-controle-de-acesso, 08-seguranca-de-redes, 09-backup-e-continuidade,
10-normas-iso-27001-e-27002, 11-gestao-de-riscos-e-incidentes, 12-lgpd-e-legislacao e questões S061 a S120
(`questoes-W3.json` e `questoes-W4.json`; fontes em `fontes-W3.md` e `fontes-W4.md`).

## Como foi feita

1. **Questões resolvidas às cegas.** Abri só `rev-R2/cegas.json` (sem gabarito), resolvi as 60 questões e
   gravei `rev-R2/minhas-respostas.json` (com notas nas questões de conta e nas de segunda leitura possível)
   antes de abrir os `questoes-W*.json`. Contas refeitas em `python3 -I`: FAR 8/40.000 = 0,02% e FRR
   60/2.000 = 3% (S064); ALE 80.000 × 0,4 × 3 = 96.000 (S101); perda 15h30 − 12h00 = 3h30 > RPO de 3 h (S087);
   3 × 4 = 12, faixa alta (S106).
   Resultado: **0 divergências** (60 de 60 iguais ao gabarito).
2. **Questões, uma a uma.** Conferi que as outras quatro alternativas são falsas, que o comentário explica
   cada uma pelo conteúdo, que o fato cobrado está ensinado no capítulo e que nada cita posição ou letra
   (busca por script de "a última", "a primeira", "letra", "alternativa", "anterior" etc., lida à mão).
   Achei uma citação de posição (S108) e frases confusas em três comentários I/II/III.
3. **Capítulos.** Li os 6 capítulos inteiros e conferi números, prazos, artigos, versões de norma e nomes
   contra `fontes-W3.md` e `fontes-W4.md`. Refiz pela web (WebFetch/WebSearch) todos os pontos de risco da
   lista do REVISOR.md e o que estava em "Não confirmado" ou marcado como fonte secundária (lista abaixo).
4. **Figuras.** Extraí os 18 SVG (`R2scripts/extrai.py`) para `rev-R2/svg/`, converti para PNG com
   `soffice --headless` (perfil `perfil-temporario`) e olhei cada imagem. Nenhum texto vaza nem se sobrepõe; um
   rótulo ambíguo foi corrigido (item 9) e a figura renderizada de novo.
5. **Validador.** `node checar.mjs todos` → "ok (12 capítulos, 120 questões)" antes e
   depois das correções (W3 e W4 também ok isoladamente). Posição da certa e regra da "mais longa" não
   mudaram (nenhuma alternativa foi alterada).

## Resultado às cegas

| Item | Resultado |
|---|---|
| Questões resolvidas | 60 (S061 a S120) |
| Divergências com o gabarito | **0** |
| Gabarito errado | 0 |
| Questão com duas respostas | 0 (a II da S088 usa para RTO a definição do NIST SP 800-34, "maximum amount of time that a system resource can remain unavailable"; mantida) |

## Correções (10 no material, 2 nas fontes)

### Questões

1. **S079 (médio, recomendação mal atribuída)** — `questoes-W3.json`. Estava: "o CERT/CC recomenda desativar o
   WPS". Ficou: "o CERT/CC recomenda desativar o registrador externo do WPS, o recurso que aceita o PIN".
   Fonte: https://www.kb.cert.org/vuls/id/723755 — "disable the external registrar feature of WiFi Protected
   Setup (WPS)."
2. **S108 (médio, cita posição)** — `questoes-W4.json`. Estava: "a última junta a faixa crítica errada com o
   papel certo do CVE" (o simulado embaralha). Ficou: "crítica com identificador único acerta o papel do CVE,
   mas erra a faixa, porque 7,5 fica abaixo de 9,0". Fonte: CVSS v4.0, tabela 22 (High 7.0 - 8.9).
3. **S067, S076 e S088 (baixo, clareza)** — `questoes-W3.json`. Estava: "só a III é a única falsa" (frase
   truncada que parece dizer o contrário). Ficou: "a que marca só a III escolhe justamente a afirmação falsa".
4. **S077 (baixo, afirmação sem fonte)** — `questoes-W3.json`. Estava: "rlogin é um protocolo antigo e
   inseguro, como o Telnet" (os próprios escritores anotaram rlogin em texto claro como não confirmado).
   Ficou: "o rlogin é um dos protocolos antigos de login remoto que o SSH veio substituir, e a porta 22 é a do
   próprio SSH". Fonte: RFC 4251, seção 4.1 (já em `fontes-W3.md`).
5. **S107 (baixo, fonte)** — `questoes-W4.json`. Estava: "o risco residual nunca chega a zero". Ficou: "eliminar
   todo o risco é, em geral, impraticável (NIST SP 800-30), e o residual não chega a zero". Fonte: NIST SP
   800-30 — "the elimination of all risk is usually impractical or close to impossible".
6. **S063, S070, S079 e S083 (baixo, digitação)** — `questoes-W3.json`. Minúscula depois de "esta é a afirmação
   incorreta." corrigida para maiúscula.

### Capítulos

7. **Cap. 08 (médio, recomendação mal atribuída)** — `08-seguranca-de-redes.html`. Estava: "O CERT/CC recomenda
   desativar o WPS." e, no resumo, "Desative o WPS". Ficou: "O CERT/CC recomenda desativar o registrador
   externo do WPS, o recurso que aceita o PIN." e "Desative o PIN do WPS (11.000 tentativas)". Fonte: CERT/CC
   VU#723755 (acima).
8. **Cap. 09 (médio, prática de mercado apresentada como regra)** — `09-backup-e-continuidade.html`. Estava:
   "3-2-1-1-0 (variação criada por profissionais de backup)". Ficou: "3-2-1-1-0 (prática de mercado criada por
   profissionais de backup, não é norma nem regra da CISA)". A única fonte é secundária (TechTarget); a CISA só
   traz a 3-2-1.
9. **Cap. 09 (baixo, figura)** — gráfico de backup. O rótulo "(completo + seg + ter + qua + qui × completo +
   qui)" usava "×", que se lê como multiplicação. Ficou "(completo + seg + ter + qua + qui, contra completo +
   qui)". PNG refeito e conferido.
10. **Cap. 11 (médio, afirmação sem fonte)** — `11-gestao-de-riscos-e-incidentes.html`. Estava: "Risco
    residual: o que sobra depois dos controles. Nunca chega a zero." (o Guia do MGI citado não diz isso).
    Ficou: "Na prática não chega a zero: o NIST lembra que eliminar todo o risco é, em geral, impraticável."
    Fonte: NIST SP 800-30 (abaixo).

### Fontes

11. **`fontes-W4.md`** — a Resolução CD/ANPD nº 15/2024 estava conferida só em site privado de legislação
    (normasbrasil) e estava em "Não confirmado". Reconferida no texto do DOU de 26/04/2024 (arts. 5º, 6º,
    6º § 1º, 6º § 8º, 9º e 10); o item de "Não confirmado" foi marcado como resolvido. Acrescentada a seção
    "Revisão R2" com todas as fontes novas.
12. **`fontes-W3.md`** — acrescentada a seção "Revisão R2" (WPS, 3-2-1-1-0, sensor passivo).

Nenhuma fonte usada é cópia de norma paga: para a ISO há só páginas da iso.org, a prévia oficial da IEC
(VDE Verlag), resumos de certificadoras (DQS, SGS, Advisera) e a Open Security Architecture, que descreve os
controles com palavras próprias. Nada a retirar.

## Pontos de risco conferidos (sem erro no material)

- **Decreto 12.572/2025** (4/8/2025): institui a PNSI, art. 12, I, revoga o Decreto 9.637/2018; art. 6º: o GSI
  institui o Comitê Gestor. **Decreto 12.573/2025** (4/8/2025): E-Ciber. Planalto.
- **Lei 15.352, de 25/02/2026**: art. 55-A, ANPD = Agência Nacional de Proteção de Dados, autarquia de natureza
  especial vinculada ao MJSP. Não altera os arts. 48 e 52. Planalto.
- **Resolução CD/ANPD 15/2024**: 3 dias úteis do conhecimento de que o incidente afetou dados pessoais; dobro
  para pequeno porte (art. 6º, § 8º); registro por no mínimo 5 anos (art. 10); critérios do art. 5º. DOU.
- **LGPD art. 52**: 2%, limite de R$ 50 milhões por infração; § 3º (I, IV, V, VI, X, XI, XII a órgãos
  públicos, sem multa). Arts. 5º II, 47 e 50 ("poderão"). Planalto.
- **Marco Civil**: art. 13 (conexão, 1 ano) e art. 15 (aplicações, 6 meses). Planalto.
- **CP art. 154-A** (Lei 14.155/2021): reclusão de 1 a 4 anos e multa; § 2º de 1/3 a 2/3; § 3º reclusão de 2 a
  5 anos e multa. Planalto.
- **ISO/IEC 27001:2022 Amd 1:2024** (iso.org, já anotada) e **fim da transição em 31/10/2025** (INAB, que segue
  o IAF MD 26).
- **ISO/IEC 27701:2025**: edição 2, "independent management system standard" (iso.org).
- **93 controles = 37/8/14/34 e os 11 novos** com números: só fontes secundárias (DQS, SGS, Advisera, ISACA),
  coerentes entre si; procurei fonte de órgão público e não achei.
- **NIST SP 800-61 rev. 3** (abril de 2025, substitui a rev. 2 de 06/08/2012) e **CSF 2.0** (26/02/2024).
- **CVSS 4.0**: faixas 0,0 / 0,1–3,9 / 4,0–6,9 / 7,0–8,9 / 9,0–10,0 (FIRST, tabela 22).
- **WPS 11.000 tentativas** (CERT/CC). **RAID** mínimos (5 com 3; 10 com 4; RAID 6 sem mínimo citado).
- **Tipos de backup e atributo de arquivamento** (Microsoft) e **RPO/RTO/MTD** (NIST SP 800-34 rev. 1): batem.
- **CTIR Gov**: nome em português conferido no RFC 2350 do próprio CTIR.

## Fontes novas consultadas

- https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12572.htm — "DECRETO Nº 12.572, DE 4 DE
  AGOSTO DE 2025"; "I - o Decreto nº 9.637, de 26 de dezembro de 2018"
- https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2025/Decreto/D12573.htm — "Fica instituída a Estratégia
  Nacional de Cibersegurança – E-Ciber"
- https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15352.htm — "Fica criada a Agência Nacional de
  Proteção de Dados (ANPD), autarquia de natureza especial"
- https://sintse.tse.jus.br/documentos/2024/Abr/26/diario-oficial-da-uniao-secao-1/autoridade-nacional-de-protecao-de-dados-resolucao-no-15-de-24-de-abril-de-2024-aprova-o-regulamento
  — "Os prazos constantes no caput e no § 3º deste artigo são contados em dobro para os agentes de pequeno
  porte"; "pelo prazo mínimo de cinco anos, contado a partir da data do registro,"
- https://www.inab.ie/inab-documents/notifications/transition-requirements-for-iso-27001-2022.pdf — "CBs must have
  completed transitioning their clients by 31st October 2025."
- https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30.pdf — "Because the elimination of all
  risk is usually impractical or close to impossible, it is the"
- https://www.gov.br/ctir/pt-br/assuntos/rfc-2350/rfc2350-ctirgov.txt — "CTIR Gov - Centro de Prevenção,
  Tratamento e Resposta a Incidentes Cibernéticos de Governo"
- Reconferidas (mesma URL já anotada): kb.cert.org/vuls/id/723755, first.org/cvss/v4.0/specification-document,
  csrc.nist.gov/pubs/sp/800/61/r3/final, iso.org/standard/27701, Planalto (LGPD, Marco Civil, Lei 14.155).

## Ficou sem confirmação

- **Contagem 37/8/14/34 e lista numerada dos 11 controles novos**: só fontes secundárias (certificadoras e
  ISACA); a norma é paga. Mantido no texto porque as fontes concordam entre si.
- **IDS como sensor passivo que recebe cópia do tráfego**: a frase do NIST SP 800-94 não apareceu no texto
  extraído e a página do glossário do NIST não abriu; continua com a fonte secundária (Netscout). É
  conteúdo clássico e não muda gabarito.
- **3-2-1-1-0**: só fonte secundária; agora marcado no capítulo como prática de mercado.
- Os demais itens de "Não confirmado" dos escritores (fatores "onde está/como se comporta", TOTP sem internet,
  VLAN e roteamento, ordem de custo dos sites, PDCA × cláusulas, nome "Apoio (suporte)" da ABNT) já estão no
  texto como raciocínio, prática ou leitura didática, sem virar regra; mantidos.

## Capítulos 13 a 15 (edital PGE-RS 2021, itens 4.1 e 4.3) — 15/12/2026

- Escritos para cobrir ISO/IEC 27011, fatores críticos de sucesso, seleção de controles e plano de contingência (4.1), e furto de identidade, antecipação de recursos, golpes de comércio eletrônico, boato, exploração de vulnerabilidades, códigos móveis, plug-ins, links patrocinados, P2P, compartilhamento de recursos e quadro de mecanismos de segurança (4.3). 27 questões novas (S121 a S147).
- (Resolvido em 16/12/2026, ver abaixo: a revisão cega das 27 questões foi feita. Em 22/12/2026 as sete etapas do NIST SP 800-34 e o P2P foram conferidos na fonte; a lista de fatores críticos de sucesso continua de fonte secundária, marcada como Doutrina.)


## Revisão cega das questões novas — 16/12/2026

Escopo: 27 questões dos capítulos 13 a 15 (S121–S147). Um revisor que não escreveu as questões resolveu às cegas, gravou as respostas antes de abrir o gabarito e conferiu na fonte cada divergência e cada questão de confiança baixa.

Resultado: 0 divergências. Nenhum gabarito mudou e nenhuma alternativa mudou de posição.

Correções:
- S127, comentário: o site frio tem espaço e infraestrutura (energia, comunicação e climatização), sem os equipamentos (NIST SP 800-34 Rev. 1, 3.4.3).

## Revisão Opus 2026-12-22 (passo 2)

(relatório parcial; em andamento)

- Lidos os 15 capítulos. Corrigidos até aqui: cap. 13 e 09 (sites alternativos pelo NIST SP 800-34), cap. 10 (27701:2025 também certifica), cap. 13 (27011:2024), cap. 04 (seção pós-quântica nova).

## Revisão 2026-12-22 (passo 2, Sonnet)

Revisor: Sonnet, depois do relatório parcial do Opus acima (que já tinha lido os 15 capítulos e corrigido os caps. 04, 09, 10 e 13). Não refiz o que ele fez. Fontes, URLs e trechos literais: seção "Revisão 2026-12-22" no fim do FONTES.md.

### O que conferi
- Os 15 capítulos e as 147 questões, uma a uma (gabarito, outra resposta defensável, comentário que explica cada errada).
- Contas em node: SHA-256 de "Prefeitura" e "prefeitura" (4634e3d9… × c542ab3e…, 145 bits diferentes); 62^8/10^9 = 60,65 h; 2^56/10^12 = 20,02 h; 2^128/10^12 = 1,08 × 10^19 anos; FAR 8/40.000 = 0,02% e FRR 60/2.000 = 3%; ALE 80.000 × 0,4 × 3 = 96.000; cifra de César (CASA→FDVD, PROVA→SURYD); transposição SEGREDO→SGEOERD; WPS 10^4+10^3 = 11.000; contagem 37+8+14+34 = 93 e os 11 novos. Tudo igual ao texto.
- Fontes oficiais abertas de novo: Res. CG ICP-Brasil 211 (compilada) e 221, DOC-ICP-04 v8.3, Lei 14.063 art. 5º, LGPD art. 52 e 55-A (Planalto), OWASP Top 10:2025 A05, NIST IR 8547 final, NIST SP 800-61 rev. 3, SP 800-34 rev. 1, SP 800-83 (2005), CVSS (FIRST), Cartilha do CERT.br (livro 4.0 e fascículo Computadores: todas as citações entre aspas dos caps. 14 e 15 conferidas por script).
- Validações: conferirCapitulo nos 15 capítulos (sem erro; todos com SVG com título; o cap. 15 passou de 1 para 2); contagem de "certa é a mais longa" por capítulo; teste apostilas/test/apostila.test.mjs.

### Corrigido (antes → depois)
1. **Cap. 06 e S054, validade do A3.** "de 1 a 5 anos" → "até 5 anos" (DOC-ICP-04 v8.3, Tabela 6: A3 "5"; o mínimo de 1 ano não está na norma). A1 passou a "1 ano (regra anterior à Res. 211)".
2. **Cap. 06, transição da Res. 211 (antes "sem datas", pendente).** Acrescentado, com o texto oficial: cadeia V5 até 02/03/2029 (art. 13); cadeia V10, A1 e A3 só emitidos até **31/03/2027** (art. 14, redação da **Res. 221, de 11/12/2026**; a data antiga, 31/12/2026, está superada). Resumo do capítulo atualizado.
3. **Cap. 04, pós-quântica.** "NIST IR 8547 ainda em rascunho; só RSA/ECDSA de 112 bits depreciados em 2030" → o IR 8547 foi publicado **final em outubro de 2026**: todos os algoritmos de chave pública vulneráveis ao quântico depreciados depois de 2030 e proibidos depois de 2035; ML-KEM-768 como padrão; HQC e assinatura derivada do FALCON em padronização; simétrica e hash não serão abandonados.
4. **Cap. 15, lacuna do edital.** O item 4.3 do edital da PGE-RS lista "Outros riscos: Cookies, Códigos móveis, ..."; o capítulo não tinha **cookies**. Acrescentada seção (texto da Cartilha 6.1, conferido) e esquema SVG colorido novo; atualizados a introdução, a caixa de atenção e o resumo. Ainda sem questão de cookies (ver "Falta" abaixo).
5. **Cap. 15, tabela de mecanismos.** "Política de segurança: Capítulo 10" → "Capítulo 1" (a política é tratada no cap. 01; o cap. 10 só cita o controle 5.1).
6. **Cap. 13, caixa contra o corpo.** A caixa dizia "Plano de contingência começa pela BIA", mas a figura e a questão S126 (NIST SP 800-34) começam pela política de contingência → "parte da política e da BIA e só vale se for testado".
7. **Cap. 13, tabela de planos.** PRD "Instalações e infraestrutura" → "Sistemas de informação, em local alternativo" (NIST SP 800-34, 2.2.6: "an information system-focused plan designed to restore operability of the target system, application, or computer facility infrastructure at an alternate site"). Agora concorda com o cap. 09.
8. **Cap. 10, edital × norma.** O edital pede "organização da segurança, gestão de ativos, segurança em recursos humanos, segurança física, controle de acesso, incidentes e continuidade" (nomes da 27002 antiga) e o capítulo não listava os 14 capítulos de 2013. Acrescentada tabela "capítulo de 2013 → onde está em 2022" (correspondência aproximada, marcada assim; fonte dos nomes: Wikipedia e isms.online, secundárias).
9. **Cap. 10 e cap. 09, edições.** Nota sobre a ISO/IEC 27000:2026 (julho de 2026, segundo a AFNOR; a página da ISO bloqueou o acesso) e sobre a ISO 22301:2019 + Amd 1:2024 (nova edição em elaboração; não conferi se já saiu).
10. **Cap. 02.** O guia do NIST para os subtipos de vírus passou a "SP 800-83, edição de 2005" (os trechos de polimórfico/metamórfico/stealth não existem na Rev. 1 de 2013: busca por "polymorph" deu zero).
11. **S127 (cap. 13).** O enunciado dizia que o site quente tem "dados atualizados" e o comentário dizia que o morno "precisa de dados ou ajustes": nenhuma das duas coisas está no NIST SP 800-34. → enunciado: "já dimensionado e configurado com hardware, infraestrutura e pessoal de apoio"; comentário: o morno "é parcialmente equipado, com parte ou todo o hardware".
12. **S100 e S091.** "ISO/IEC 27000 apresenta a visão geral e o vocabulário" → "27000:2018", porque a edição de 2026 mudou o foco (visão geral); gabarito não muda.
13. **Padrão de tamanho da alternativa certa.** Contagem por script (certa estritamente mais longa): cap. 13 = 5 de 9 e cap. 15 = 5 de 9 (limite 3). Reescritas as alternativas de S123, S125, S129 (cap. 13) e S140, S144, S146 (cap. 15); depois: cap. 13 = 2 de 9 e cap. 15 = 2 de 9. Gabarito e posição da certa não mudaram; comentários conferidos com as novas alternativas.

### Contagem final de "certa é a mais longa" (estrito / com empates)
01: 2/2 · 02: 0/2 · 03: 1/1 · 04: 2/3 · 05: 2/3 · 06: 2/3 · 07: 3/4 · 08: 3/3 · 09: 3/6 · 10: 3/7 · 11: 2/2 · 12: 2/2 · 13: 2/2 · 14: 3/3 · 15: 2/2. Os "empates" dos caps. 09 e 10 são alternativas curtas de mesmo tamanho (ex.: "diferencial" × "incremental", 11 caracteres), que não dão pista.
Sequência das corretas nas 147 questões: sem padrão (a tabela de posição por capítulo não mudou).

### Pendências antigas resolvidas
- "Datas de transição da Res. 211 só em fonte secundária" → resolvido com o texto oficial (ver item 2).
- "Seção 6.7 (P2P), logs e filtro antispam como doutrina" → conferidos no livro da Cartilha (FONTES.md).
- "Sete etapas do NIST SP 800-34 como doutrina" → conferidas no guia.
- O trecho "PENDENTE" do cap. 13 a 15 (revisão cega) já estava feito em 16/12/2026; a linha antiga foi marcada como resolvida.

### Continua NÃO verificado (e por quê)
- ISO/IEC 27000:2026, 27005, 22301 (nova edição) e 27011:2024: a página da ISO devolve bloqueio (Cloudflare) e não foi contornada; só catálogos (AFNOR, ITU) e buscas.
- Texto das ISO/IEC 27001/27002 (normas pagas): a contagem 37/8/14/34 e os 11 novos agora batem com a lista de nomes e números do isms.online (secundária), mas não com a norma. A correspondência 2013→2022 da tabela do cap. 10 é aproximada, feita pelo revisor.
- Lista de fatores críticos de sucesso (cap. 13): fonte secundária (artigo de 2007 sobre a ISO 17799/27002:2005), mantida como Doutrina.
- Ano da tradução ABNT NBR ISO/IEC 27001 (não citado no capítulo).
- Validade "1 ano" do A1 (regra anterior à Res. 211): não reaberta.
- Não renderizei o PDF completo; olhei só os SVG do cap. 15 (Edge headless): sem texto cortado.

### Falta (não alterei, por regra)
- Cookies não têm questão: criar uma ou duas exige novos ids (S148 em diante) e classificação em `banco/pge-rs/classificacao.json`. Sugestão: 2 questões do tipo "cookie de sessão × persistente" e "cookie de terceiros e hábitos de navegação" (texto da Cartilha 6.1).
- S054 e o cap. 06 ensinam A1 × A3 como "classificação tradicional"; a prova de 2026 em diante pode cobrar a Res. 211 (A3/A4 só pessoa física, SE e AE): há S060 e a caixa do cap. 06; uma questão sobre a Res. 221 (prazo de 31/03/2027) seria nova.

## Pendência de questões atendida (22/12/2026)

Criadas e classificadas em `banco/pge-rs/classificacao.json`: cookies: S148 a S152. As notas anteriores sobre falta de questões desses temas ficam superadas.

## Correções da auditoria de 22/12/2026

Base: `docs/auditorias/auditoria-05.md`. Feito: selo "cai / fora" e ordem de estudo; frases de frequência sem contagem
retiradas; caixas "errado → certo" e Q31/Q32 explicadas; prevenção (caps. 2 e 3), spam e treino discursivo; áreas da
27002 (cap. 10); Serviços de Segurança, PKIX e homem no meio no Diffie-Hellman; figura da família 27000; exemplos nos
caps. 2, 8, 12, 13 e 14; 47 questões reescritas (20 nos caps. 1 a 11 e 27 nos caps. 13 a 15). Testes:
`apostilas/test/apostila05.test.mjs`.

Limite: as 47 questões foram relidas sem a marca da certa **por quem as escreveu**; não houve revisor independente.

## Revisão do PR 81 (22/12/2026)

Em 16 de 18 questões com afirmativas I a IV a certa era a única alternativa "Apenas" com três itens. As 18 foram
refeitas: 1, 2, 3 ou 4 verdadeiras, falsas mais plausíveis e distratores do mesmo tamanho da certa; o teste
`apostilas/test/apostila05.test.mjs` falha se o padrão voltar. Entraram desenhos nos blocos Serviços de segurança,
Prevenção (caps. 2 e 3) e Treino discursivo, e o comentário da S143 foi reescrito. Sem resolução por revisor
independente depois desta mudança.

## 26/12/2026: resolução às cegas

- As 152 questões foram resolvidas sem ver o gabarito por quem não as escreveu (Sonnet, uma rodada): 152 iguais ao gabarito. Fecha a ressalva das 47 questões reescritas em 22/12 e das 18 do PR 81. Não houve nova conferência das fontes.
- Cap. 12: quadro "errado → certo" com o que o próprio capítulo já ensina.
