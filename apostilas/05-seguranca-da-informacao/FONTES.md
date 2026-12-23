# Fontes da Apostila 05 — Segurança da Informação

Cada fato que não é conhecimento elementar (números, prazos, artigos de lei, tamanhos de chave, versões de norma,
nomes de controles, portas) traz a URL e um trecho curto da página. Leis lidas no Planalto; resoluções no site oficial
do órgão ou no Diário Oficial quando abriram. Normas ISO são pagas: usamos a página oficial da ISO e fontes públicas
secundárias (organismos certificadores, ISACA), marcadas como secundárias. O que não pôde ser confirmado está em
"Não confirmado" de cada grupo. As contas (força bruta, combinações de senha, SLE/ARO/ALE, volumes de backup) foram
feitas em `python3 -I`. Exemplos com cidades, órgãos e pessoas são inventados para ensinar.

Grupos: W1 = capítulos 01 a 03 (S001–S030); W2 = 04 a 06 (S031–S060); W3 = 07 a 09 (S061–S090); W4 = 10 a 12 (S091–S120).
Revisões R1 (capítulos 01–06) e R2 (07–12) acrescentaram fontes no fim de cada grupo.


---

# Grupo W1


Cada item traz a URL aberta e um trecho literal curto da página (copiado do retorno da ferramenta de leitura,
em dez/2026). Quando a fonte não é oficial, isso está anotado. Contas conferidas em `python3 -I`.

## Fontes usadas em mais de um capítulo

- Glossário de Segurança da Informação do GSI/PR (Portaria GSI/PR nº 93/2021), cópia do DOU no TSE —
  https://sintse.tse.jus.br/documentos/2021/Out/19/diario-oficial-da-uniao-secao-1/gabinete-de-seguranca-institucional-portaria-no-93-de-18-de-outubro-de-2021-aprova-o-glossario-de-se
  (a cópia termina no verbete "SOC 2"; os verbetes de S a Z vieram do glossário de 2019, abaixo)
- Glossário do GSI de 2019 (Portaria GSI nº 93/2019), cópia em site privado (fonte secundária) —
  https://legismap.com.br/conteudos/artigos-e-noticias/portaria-gsi-no-093-de-26-09-2019
- Cartilha de Segurança para Internet (CERT.br), livro — https://cartilha.cert.br/livro/cartilha-seguranca-internet.pdf
- Lei 12.527/2011 (LAI) — https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm
- ISO/IEC 27002:2022 — página oficial da norma: https://www.iso.org/standard/75652.html (norma paga). Na revisão R1
  (15/12/2026) a URL de uma cópia integral da norma hospedada num site estadual foi retirada daqui, por ser cópia de norma
  paga sem autorização evidente; os trechos em inglês marcados "ISO 27002:2022" abaixo foram lidos nessa cópia e não têm
  mais URL. Fontes abertas que confirmam os mesmos pontos (secundárias):
  - DQS (organismo certificador), revisão da ISO 27002 — https://www.dqsglobal.com/pt-br/blog/revisao-da-iso-27002-estas-sao-as-alteracoes —
    "O tipo de controle" é um atributo "para a visualização de controles do ponto de vista de quando e como"; valores #preventivo, #detetive e #corretivo; "compreende agora 93 controles"
  - ISMS.online, controle 5.1 — https://isms.online/iso-27002/control-5-1-policies-for-information-security — "Top management approves the top-level policy"

## 01 — Conceitos e princípios

- Informação (LAI, art. 4º, I) — LAI — "informação: dados, processados ou não, que podem ser utilizados para produção e transmissão de conhecimento,"
- Tratamento da informação — glossário 2019 (legismap) — "conjunto de ações referentes à produção, recepção, classificação, utilização, acesso, reprodução, transporte"
- Ciclo de vida em 4 momentos (manuseio, armazenamento, transporte, descarte) — slides de Igor Machado Coelho (UFF, CC-BY), fonte secundária que cita Marcos Sêmola —
  https://igormcoelho.github.io/curso-seguranca-informacao/slides/1-principios-basicos/1-principios.pdf —
  "Momento em que a informação é criada e manipulada"; "Momento em que a informação é armazenada"; "Momento em que a informação é transportada"; "Momento em que a informação é descartada"
- Legalidade — mesmos slides — "Caraterística das informações que possuem valor legal dentro de um processo de comunicação"
- Confidencialidade — GSI 2021 — "a informação não esteja disponível ou não seja revelada"
- Integridade (inclui acidental) — GSI 2021 — "a informação não foi modificada ou destruída de maneira não autorizada ou acidental"
- Disponibilidade — GSI 2021 — "a informação esteja acessível e utilizável, sob demanda"
- Autenticidade — GSI 2021 — "a informação foi produzida, expedida, modificada ou destruída por uma determinada pessoa física"
- Conformidade — GSI 2021 — "cumprimento das legislações, normas e procedimentos relacionados à segurança da informação"
- Não repúdio — GSI 2019, verbete assinatura digital — "não repúdio (não deixa dúvidas quanto ao seu remetente)";
  ISO 27002:2022, termo 3 — "ability to prove the occurrence of a claimed event or action and its originating entities (3.1.11)"
- LAI, art. 4º — integridade "VIII - integridade: qualidade da informação não modificada, inclusive quanto à origem, trânsito e destino;";
  autenticidade "VII - autenticidade: qualidade da informação que tenha sido produzida, expedida, recebida ou modificada";
  disponibilidade "disponibilidade: qualidade da informação que pode ser conhecida e utilizada por indivíduos,";
  primariedade "primariedade: qualidade da informação coletada na fonte, com o máximo de detalhamento possível, sem modificações."
- Ativo — GSI 2021 — "ATIVO - tudo que tenha valor para a organização, material ou não;"
- Ameaça (fatores externos) — GSI 2021 — "AMEAÇA - conjunto de fatores externos com o potencial de causar em dano para um sistema ou organização;"
- Vulnerabilidade (fatores internos) — GSI 2019 (legismap) — "conjunto de fatores internos ou causa potencial de um incidente indesejado"
- Risco de SI — GSI 2021 — "risco potencial associado à exploração de uma ou mais vulnerabilidades de um ou mais ativos de informação,"; "por parte de uma ou mais ameaças, com impacto negativo no negócio da organização;"
- Risco medido por impacto e probabilidade — GSI 2019 (legismap) — "sendo mensurado em termos de impacto e de probabilidade"
- Evento de segurança — GSI 2021 — "EVENTO DE SEGURANÇA - qualquer ocorrência identificada em um sistema, serviço ou rede, que indique uma"
- Incidente de segurança — GSI 2021 — "INCIDENTE DE SEGURANÇA - qualquer evento adverso, confirmado ou sob suspeita, relacionado à segurança dos sistemas"
- Preventivo / detectivo / corretivo — ISO 27002:2022, atributo "Control type" — "Preventive (the control that is intended to prevent the occurrence of an information security incident)";
  "Detective (the control acts when an information security incident occurs)"; "Corrective (the control acts after an information security incident occurs)"
- Defesa em profundidade — NIST CSRC glossary — https://csrc.nist.gov/glossary/term/defense_in_depth —
  "Information security strategy integrating people, technology, and operations capabilities"; "to establish variable barriers across multiple layers and missions of the organization."
- Menor privilégio — https://csrc.nist.gov/glossary/term/least_privilege — "A security principle that a system should restrict the access privileges of users (or processes acting on behalf of users)"
- Necessidade de conhecer — GSI 2021 — "condição segundo a qual o conhecimento da informação classificada é indispensável"
- Política (POSIN) aprovada pela autoridade do órgão — GSI 2021 — "documento aprovado pela autoridade responsável pelo órgão ou entidade"
- Política aprovada pela alta direção; por tema, nível gerencial — ISO 27002:2022, 5.1 —
  "At the highest level, the organization should define an "information security policy" which is approved by top management";
  "Appropriate level of management" (tabela 1, políticas por tema)
- Divulgada e revista — ISO 27002:2022, 5.1 — "published, communicated to and acknowledged by relevant personnel and relevant interested parties,"; "and reviewed at planned intervals and if significant changes occur."
- Classificação conforme CID; proprietário responde — ISO 27002:2022, 5.12 — "Information should be classified according to the information security needs of the organization"; "Owners of information should be accountable for their classification."
- Rotulagem — ISO 27002:2022, 5.13 — "An appropriate set of procedures for information labelling should be developed and implemented"
- Exemplo de níveis por dano — ISO 27002:2022, 5.12 — "disclosure causes no harm;"; "disclosure has a serious impact on long term business objectives or puts the survival of the organization at risk."
- Graus e prazos da LAI — art. 24 — "ultrassecreta, secreta ou reservada"; "I - ultrassecreta: 25 (vinte e cinco) anos;"; "II - secreta: 15 (quinze) anos; e"; "III - reservada: 5 (cinco) anos."
- Acesso público automático — art. 24, §4º — "a informação tornar-se-á, automaticamente, de acesso público."
- Segurança do Presidente — art. 24, §2º — "ficarão sob sigilo até o término do mandato em exercício ou do último mandato"
- Quem classifica — art. 27 — "I - no grau de ultrassecreto, das seguintes autoridades:" (lista: Presidente, Vice-Presidente, Ministros e equiparados, Comandantes das Forças, chefes de missões no exterior — conferida no mesmo artigo, lida em paráfrase)
- Renovação única só da ultrassecreta — art. 35, §2º — "O prazo referido no inciso III é limitado a uma única renovação."
- Informação pessoal, 100 anos — art. 31, §1º, I — "terão seu acesso restrito, independentemente de classificação de sigilo e pelo prazo máximo de 100 (cem) anos"

## 02 — Códigos maliciosos

- Cinco vias de infecção — Cartilha, cap. 4 — "pela exploração de vulnerabilidades existentes nos programas instalados;"; "pela auto-execução de mídias removíveis infectadas, como pen-drives;";
  "pelo acesso a páginas Web maliciosas, utilizando navegadores vulneráveis;"; "pela ação direta de atacantes que, após invadirem o computador, incluem arquivos contendo códigos maliciosos;"; "pela execução de arquivos previamente infectados, obtidos em anexos de mensagens eletrônicas"
- Vírus e hospedeiro — Cartilha — "se tornando parte de outros programas e arquivos"; NIST SP 800-83r1 — https://nvlpubs.nist.gov/nistpubs/specialpublications/nist.sp.800-83r1.pdf — "A virus self-replicates by inserting copies of itself into host programs or data files."
- Vírus de boot (MBR) — NIST SP 800-83 (2005) — https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-83.pdf — "A boot sector virus infects the master boot record (MBR) of a hard drive"
- Vírus de macro — Cartilha — "tipo específico de vírus de script, escrito em linguagem de macro, que tenta infectar arquivos manipulados por aplicativos"; "os que compõe o Microsoft Office (Excel, Word e PowerPoint, entre outros)"
- Vírus de script — Cartilha — "escrito em linguagem de script, como VBScript e JavaScript, e recebido ao acessar uma página Web"; "Pode ser automaticamente executado, dependendo da configuração do navegador Web e do programa leitor de e-mails do usuário."
- Vírus por e-mail — Cartilha — "recebido como um arquivo anexo a um e-mail cujo conteúdo tenta induzir o usuário a clicar sobre este arquivo"; "envia cópias de si mesmo para os e-mails encontrados nas listas de contatos gravadas no computador"
- Vírus de celular — Cartilha — "vírus que se propaga de celular para celular por meio da tecnologia bluetooth ou de mensagens MMS"
- Polimórfico, metamórfico, stealth — NIST SP 800-83 (2005) — "Polymorphism is a particularly robust form of self-encryption."; "The idea behind metamorphism is to alter the content of the virus itself"; "A stealth virus uses various techniques to conceal the characteristics of an infection."
- Worm — GSI 2019 (legismap) — "programa capaz de se propagar automaticamente pelas redes, enviando cópias de si mesmo de computador para computador";
  NIST SP 800-83r1 — "A worm is a self-replicating, self-contained program that usually executes itself without user intervention."; Cartilha — "Worms são notadamente responsáveis por consumir muitos recursos"
- Tipos de worm — NIST SP 800-83 (2005) — "Network service worms spread by exploiting a vulnerability in a network service associated with an OS or an application.";
  "A mass mailing worm is similar to an e-mailñborne virus but is self-contained, rather than infecting an existing file." (o "ñ" é defeito de codificação do PDF)
- Bot, IRC, zumbi, botnet — Cartilha — "A comunicação entre o invasor e o computador infectado pelo bot pode ocorrer via canais de IRC"; "pode ser controlado remotamente, sem o conhecimento do seu dono";
  "ataques de negação de serviço, propagação de códigos maliciosos (inclusive do próprio bot), coleta de informações"; GSI 2021 — "rede formada por diversos computadores zumbis (infectados com bots)"
- Cavalo de troia — GSI 2021 — "tipo de malware que, além de executar funções para as quais foi aparentemente projetado"; NIST SP 800-83r1 — "A Trojan horse is a self-contained, nonreplicating program that, while appearing to be benign,"
- Tipos de trojan — Cartilha — nomes: "Trojan Downloader", "Trojan Dropper", "Trojan Backdoor", "Trojan DoS", "Trojan Destrutivo", "Trojan Clicker", "Trojan Proxy", "Trojan Spy", "Trojan Banker ou Bancos";
  "instala outros códigos maliciosos, obtidos de sites na Internet."; "instala outros códigos maliciosos, embutidos no próprio código do trojan.";
  "inclui backdoors, possibilitando o acesso remoto do atacante ao computador."; "coleta dados bancários do usuário, através da instalação de programas spyware"; "que são ativados quando sites de Internet Banking são acessados"
- RAT (ferramenta de administração remota) — NIST SP 800-83r1 — "installed on a host to enable a remote attacker to gain access to the host's functions and data as needed."
- Ransomware locker × crypto — https://cartilha.cert.br/ransomware/ — "impede que você acesse o equipamento infectado."; "impede que você acesse aos dados armazenados no equipamento infectado"; "O pagamento do resgate geralmente é feito via *bitcoins*."
- Ransomware (GSI) — GSI 2021 — "tipo de malware, que, por meio de criptografia, impede o acesso a dados computacionais."
- Dupla extorsão, site de vazamento, backup offline e imutável — CISA, #StopRansomware: BlackSuit — https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-061a —
  "BlackSuit conducts data exfiltration and extortion prior to encryption"; "BlackSuit uses a leak site to publish victim data based on non-payment.";
  "Maintain offline backups of data, and regularly maintain backup and restoration [CPG 2.R]."; "Ensure all backup data is encrypted, immutable (i.e., cannot be altered or deleted)"
- Spyware — GSI 2019 (legismap) — "programa projetado para monitorar as atividades de um sistema e enviar as informações coletadas para terceiros"; Cartilha — "Pode ser usado tanto de forma legítima quanto maliciosa"; "Alguns tipos específicos de programas spyware são:"
- Keylogger — GSI 2021 — "tipo específico de spyware, com a capacidade de capturar e de armazenar as teclas digitadas"
- Screenlogger — GSI 2021 — "tipo específico de spyware. Programa similar ao keylogger, capaz de armazenar a posição do cursor"; "digitadas pelos usuários em teclados virtuais, disponíveis principalmente em sites de Internet banking;"
- Adware — Cartilha — "Adware: projetado especificamente para apresentar propagandas."
- Backdoor — GSI 2021 — "qualquer mecanismo inserido no sistema, intencionalmente ou acidentalmente"; NIST SP 800-83r1 — "A backdoor is a malicious program that listens for commands on a certain TCP or UDP port."
- Rootkit esconde e mantém, não obtém — GSI 2021 — "conjunto de programas e de técnicas que permitem esconder e assegurar a presença de um invasor"; "para manter o acesso privilegiado em um computador previamente comprometido;"
- Bomba lógica — https://csrc.nist.gov/glossary/term/logic_bomb — "A piece of code intentionally inserted into a software system that will set off a malicious function when specified"
- Fileless — Microsoft Security Blog — https://www.microsoft.com/en-us/security/blog/2018/01/24/now-you-see-me-exposing-fileless-malware/ — "The idea behind fileless malware is simple: If tools already exist on a device" (o texto segue citando PowerShell e wmic.exe); "Common file scanning techniques could not detect it"
- Fileless em memória; comportamento contra fileless — https://www.microsoft.com/en-us/security/blog/2018/09/27/out-of-sight-but-not-invisible-defeating-fileless-malware-with-behavior-monitoring-amsi-and-next-gen-av/ —
  "A completely fileless malware can be considered one that never requires writing a file on the disk."; "Behavior monitoring is particularly useful against fileless attacks that live off the land."
- Assinatura — NIST SP 800-83r1 — "looking for certain characteristics of known instances of malware."
- Heurística (conhecido e desconhecido) e dia zero sem assinatura — https://learn.microsoft.com/en-us/defender-office-365/anti-malware-protection-faq — "Yes. Heuristic scanning scans for both known (signature match) and unknown (suspicious) malware."; "When a definition or signature exists for the malware, it's no longer considered zero-day."
- Heurística e falso positivo; sandbox — Kaspersky (fabricante, fonte secundária) — https://usa.kaspersky.com/resource-center/definitions/heuristic-analysis — "It was designed to spot unknown new viruses and modified versions of existing threats."; "...without generating false positives on perfectly innocent code."; "It isolates the suspicious program or piece of code inside a specialized virtual machine — or sandbox —"
- Comportamento esperado — NIST SP 800-83r1 — "knowledge of expected or typical behavior to identify known and unknown attacks on hosts."
- Sandbox — NIST SP 800-83r1 — "Sandboxing refers to a security model where applications are run within a sandbox."
- EDR e XDR — ESET (fabricante, fonte secundária) — https://help.eset.com/glossary/en-US/edr_xdr.html — "Endpoint detection and response (EDR) is a security capability that monitors activity on endpoints";
  "Extended detection and response (XDR) extends this approach across endpoints and other security data sources"

## 03 — Ataques e golpes

- Engenharia social — GSI 2021 — "técnica por meio da qual uma pessoa procura persuadir outra a executar determinadas ações"
- Pretexting, baiting, quid pro quo, tailgating, dumpster diving, vishing, smishing, spear phishing — TCC da Fatec São José do Rio Preto, 2024 (fonte secundária, acadêmica) —
  https://ric.cps.sp.gov.br/bitstream/123456789/33550/1/informaticanegocios_2024_2_marianamellodesouza_engenhariasocialmetodosdeprevencaomitigacaoeex.pdf —
  "A criação de uma situação fictícia para enganar a vítima"; "Um método de isca, onde a vítima é atraída por ofertas ou recompensas atraentes";
  "o golpista tenta convencer a vítima que ele está fazendo um favor a ela"; "acaba tendo acesso a áreas restritas, ao seguir uma pessoa autorizada";
  "Vasculhar o lixo de uma empresa para coletar informações, como documentos, notas etc."; "Também conhecido como Voice Phishing, é feito por meio de ligação"; "Um tipo de phishing que utiliza SMS."
- Dumpster diving (o que se busca no lixo) — apresentação FISSEA no site do NIST — https://csrc.nist.gov/CSRC/media/Presentations/FISSEA-Conference-2011-Presentation-Securing-the/images-media/March17_FISSEA-Securing-Weakest-Link-JFerron.pdf — "Organizational charts, passwords, access codes, and log files."
- Shoulder surfing — NIST IR 8040 — https://nvlpubs.nist.gov/nistpubs/ir/2016/nist.ir.8040.pdf — "Shoulder surfing occurs when an attacker is physically present can view a user's keyboard"
- Phishing — Cartilha — "é o tipo de fraude por meio da qual um golpista tenta obter dados pessoais e financeiros de um usuário"
- Spear phishing — NIST Small Business Cybersecurity Corner, glossário — https://www.nist.gov/itl/smallbusinesscyber/training/glossary — "A highly targeted phishing attack, usually to a specific individual or department within an organization."
- Whaling — https://csrc.nist.gov/glossary/term/whaling — "A specific kind of phishing that targets high-ranking members of organizations."
- Pharming — Cartilha — "é um tipo específico de phishing que envolve a redireção da navegação do usuário para sites falsos"
- Spoofing (definição) — GSI 2019 (legismap) — "a prática de disfarçar uma comunicação de uma fonte desconhecida como se fosse de uma fonte conhecida e confiável"
- E-mail spoofing — Cartilha — "é uma técnica que consiste em alterar campos do cabeçalho de um e-mail"
- IP spoofing e filtragem de entrada — BCP 38 / RFC 2827 — https://datatracker.ietf.org/doc/bcp38/ — "Network Ingress Filtering: Defeating Denial of Service Attacks which employ IP Source Address Spoofing"
- ARP spoofing — MITRE ATT&CK T1557.002 — https://attack.mitre.org/techniques/T1557/002/ — "The adversary may reply with their MAC address, thus deceiving the victim"; "The ARP protocol is stateless and does not require authentication."
- DNS cache poisoning — ICANN — https://www.icann.org/en/icann-acronyms-and-terms/cache-poisoning-attack-en — "An attack that inserts fraudulent data into the cache of a Domain Name System (DNS) resolver."; "to a malware-hosting or phishing website."
- Sniffing — Cartilha — "por administradores de redes, para detectar problemas, analisar desempenho e monitorar"; "para capturar informações sensíveis, como senhas, números de cartão de crédito e o conteúdo de arquivos confidenciais"
- MITM — OWASP — https://community.owasp.org/attacks/Manipulator-in-the-middle_attack — "The Manipulator-in the Middle attack (MITM) intercepts a communication between two systems."; "Enforce HTTPS and HSTS"; "Proper certificate validation"
- Sequestro de sessão — OWASP — https://community.owasp.org/attacks/Session_hijacking_attack — "The Session Hijacking attack consists of the exploitation of the web session control mechanism"; "Predictable session token"; "Session Sniffing"; "Client-side attacks (XSS, malicious JavaScript Codes, Trojans, etc)"; "Man-in-the-middle attack"
- DoS/DDoS — Cartilha — "é uma técnica pela qual um atacante utiliza um computador para tirar de operação um serviço"; "O objetivo destes ataques não é invadir e nem coletar informações"; GSI 2021 — "bloqueio de acesso devidamente autorizado a um recurso ou a geração de atraso nas operações"
- SYN flood e SYN cookies — RFC 4987 — https://www.rfc-editor.org/rfc/rfc4987.html — "By keeping the backlog full of bogus half-opened connections, legitimate requests will be rejected."; "SYN cookies go a step further and allocate no state at all for connections in SYN-RECEIVED."
- Amplificação (DRDoS), IP da vítima forjado, protocolos e fatores — CERT.br, tutorial BCOP 2017 — https://www.cert.br/palestras/certbr-tutorial-bcop2017.pdf —
  "forjando o IP da vítima"; "DRDoS - Distributed Reflective Denial of Service"; "UDP: DNS, NTP, SSDP, SNMP, Chargen, Netbios, Quotd, mDNS, LDAP";
  tabela: "DNS 28 a 54"; "NTP 556.9"; "SNMPv2 6.3"; "SSDP 30.8"
- Força bruta — Cartilha — "Um ataque de força bruta, ou brute force, consiste em adivinhar, por tentativa e erro, um nome de usuário e senha"
- Dicionário — OWASP — https://community.owasp.org/attacks/Brute_force_attack — "an attacker may use a dictionary attack (with or without mutations)"
- Credential stuffing e MFA — OWASP — https://community.owasp.org/attacks/Credential_stuffing — "Credential stuffing is the automated injection of stolen username and password pairs"; "Since many users will re-use the same password and username/email"; "Multi-Factor Authentication being a primary counter-measure"
- Password spraying — MITRE ATT&CK T1110.003 — https://attack.mitre.org/techniques/T1110/003/ — "Password spraying uses one password (e.g. 'Password01'), or a small list of commonly used passwords";
  "to avoid account lockouts that would normally occur when brute forcing a single account with many passwords"
- Bloqueio e MFA contra ataques automatizados — OWASP Top 10:2025 A07 — https://top10.owasp.org/2025/A07_2025-Authentication_Failures/ — "Permits brute force or other automated, scripted attacks that are not quickly blocked."; "Where possible, implement and enforce use of multi-factor authentication to prevent automated credential stuffing..."
- OWASP Top 10:2025 (lista e edição) — https://top10.owasp.org/2025/0x00_2025-Introduction/ — "Welcome to the 8th installment of the OWASP Top Ten!"; "A01:2025 - Broken Access Control"; "A05:2025 - Injection";
  https://top10.owasp.org/2025/ — "Welcome to the OWASP Top 10:2025 Release."
- Injeção: definição, XSS e SQLi dentro, queda de 3º para 5º — https://top10.owasp.org/2025/A05_2025-Injection/ — "An injection vulnerability is an application flaw that allows untrusted user input to be sent to an interpreter";
  "Injection includes Cross-site Scripting (high frequency/low impact) with more than 30k CVEs and SQL Injection (low frequency/high impact) with more than 14k CVEs."; "Injection falls two spots from #3 to #5 in the ranking"
- CSRF mapeado em A01 — https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/ — "CWE-352: Cross-Site Request Forgery (CSRF)"
- Consulta parametrizada — https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html — opção primária 1: "Parameterized Queries" (explicação lida em paráfrase: a estrutura SQL fica separada dos dados)
- XSS: definição e tipos — https://community.owasp.org/attacks/xss/ — "malicious scripts are injected into otherwise benign and trusted websites"; "Stored attacks are those where the injected script is permanently stored on the target servers";
  "Reflected attacks are those where the injected script is reflected off the web server"; "There is a third, much less well-known type of XSS attack called DOM Based XSS"
- Defesa contra XSS — https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html — "Output Encoding, and HTML Sanitization will provide the best protection for your application."; "Input validation can enforce expected formats, but it does not replace these protections."
- CSRF — https://community.owasp.org/attacks/csrf — "forces an end user to execute unwanted actions on a web application in which they’re currently authenticated"; "With a little help of social engineering (such as sending a link via email or chat)"; "Add a per-request nonce to the URL and all forms in addition to the standard session."
- Dia zero — https://csrc.nist.gov/glossary/term/zero_day_attack — "An attack that exploits a previously unknown hardware, firmware, or software vulnerability."
- APT — https://csrc.nist.gov/glossary/term/advanced_persistent_threat — "An adversary with sophisticated levels of expertise and significant resources, allowing it through the use of multiple"; "pursues its objectives repeatedly over an extended period"; GSI 2021 — "operações de longo prazo, projetadas para infiltrar ou exfiltrar o máximo possível de dados"
- Defacement — Cartilha — "é uma técnica que consiste em alterar o conteúdo da página Web de um site"
- Varredura (scan) — Cartilha — "é uma técnica que consiste em efetuar buscas minuciosas em redes"; "com o objetivo de identificar computadores ativos e coletar informações sobre eles como, por exemplo,"; "serviços disponibilizados e programas instalados";
  "por pessoas devidamente autorizadas, para verificar a segurança de computadores e redes"; "por atacantes, para explorar as vulnerabilidades encontradas nos serviços disponibilizados"

## Contas conferidas (python3 -I)

- 10**4 = 10000; 62**8 = 218340105584896 ≈ 2,183 × 10^14; 62**8 / 1e9 / 3600 = 60,65 h (texto: "cerca de 60,7 horas").
- Amplificação: 1 × 556,9 = 556,9 Mbit/s; 1 × 50 = 50 Mbit/s (exemplo do capítulo).
- S030: 2 × 556,9 = 1113,8; distratores 556,9 / 2 = 278,45 e 556,9 + 2 = 558,9.

## Não confirmado

- Escala "pública, interna, restrita e confidencial": é prática de mercado; a ISO 27002:2022 só dá um exemplo de quatro níveis pelo dano do vazamento, sem esses nomes. O capítulo diz que a norma não impõe nomes.
- Definição de "impacto" como tamanho do prejuízo: não achei verbete próprio no glossário do GSI (o GSI só diz que o risco é medido por impacto e probabilidade). Escrito como conhecimento geral.
- Classificação dos controles em físico, lógico (técnico) e administrativo: conhecimento geral de prova, sem fonte literal anotada (a ISO 27002:2022 usa outra divisão, em temas, que é assunto do capítulo 10).
- Ciclo de vida em quatro momentos: só em fonte secundária (slides universitários que citam Marcos Sêmola); não é norma nem lei.
- Verbetes do GSI de 2021 de "S" em diante (spoofing, spyware, vírus, vulnerabilidade, worm): a cópia do TSE termina em "SOC 2"; usei a redação do glossário de 2019, lida em cópia de site privado (legismap). A redação de 2021 pode ter mudado.
- "Irretratabilidade" como sinônimo de não repúdio: não há verbete com essa palavra no trecho lido do GSI; é uso consagrado nas provas. A ISO 27002 define "non-repudiation".
- Lista de autoridades do art. 27, I, da LAI: conferida no artigo, mas o retorno veio em paráfrase; só o caput do inciso tem trecho literal.
- Vírus de boot "roda antes do sistema operacional": dedução de infectar o MBR; sem trecho literal.
- Sigla RAT como "Remote Access Trojan": o NIST fala em "remote administration tools"; a expansão em inglês não foi conferida em fonte literal. Exemplos (ver a tela, copiar arquivos) são ilustrativos.
- Defesas "proibir senhas comuns" e "monitorar logins" contra password spraying: boa prática, sem trecho literal anotado (a MFA tem fonte).
- Tradução das categorias da OWASP ("Quebra de Controle de Acesso", "Injeção"): tradução nossa. A página não diz se 2025 é "versão final"; diz "OWASP Top 10:2025 Release" e não fala em candidata.
- Fatores de amplificação: são os de uma tabela do CERT.br (2017), que remete a alertas antigos do US-CERT; as páginas da CISA não abriram (erro do site), então os números não foram conferidos na origem.
- Exemplos com nomes de cidades e órgãos (Canoinhas, Erechim, Passo Fundo etc.) e casos ilustrativos (bomba lógica do programador, pendrive "Salários 2026", senha "Verao2026!") são inventados para ensinar, não fatos.

## Revisão R1 (15/12/2026): fontes novas ou reconferidas

- LAI, art. 31 (informação pessoal: alcance e quem acessa) — https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2011/lei/l12527.htm —
  "com respeito à intimidade, vida privada, honra e imagem das pessoas"; "a agentes públicos legalmente autorizados e à pessoa a que elas se referirem."
- LAI, art. 27, I (lista de autoridades, agora com trecho literal) — mesma página — "Presidente da República;"; "Vice-Presidente da República;";
  "Ministros de Estado e autoridades com as mesmas prerrogativas;"; "Comandantes da Marinha, do Exército e da Aeronáutica; e"; "Chefes de Missões Diplomáticas e Consulares permanentes no exterior;"
- LAI, art. 35, §1º, III e §2º (reconferido) — "prorrogar o prazo de sigilo de informação classificada como ultrassecreta, sempre por prazo determinado"; "O prazo referido no inciso III é limitado a uma única renovação."
- OWASP Top 10:2025 (reconferido) — https://top10.owasp.org/2025/A05_2025-Injection/ — "Injection falls two spots from #3 to #5 in the ranking";
  https://top10.owasp.org/2025/A01_2025-Broken_Access_Control/ — "Maintaining its position at #1 in the Top Ten"; "CWE-352 Cross-Site Request Forgery (CSRF)"
- RAT como "Remote Access Trojan" (fabricante, secundária) — https://www.fortinet.com/resources/cyberglossary/remote-access-trojan —
  "A Remote Access Trojan (RAT) is malware that gives attackers hidden administrative control of an infected device,"; "enabling data theft, keystroke logging, and webcam hijacking"

---

# Grupo W2


Conferidas em 15/12/2026 com WebFetch/WebSearch (o `curl` para rfc-editor.org foi recusado pelo proxy).
Trechos entre aspas são literais da página indicada. Fonte secundária está marcada como tal.
Contas conferidas em `python3 -I` (resultados abaixo). Todos os SVG foram convertidos em PNG pelo
LibreOffice headless e conferidos visualmente (9 esquemas, 3 por capítulo).

## 04-criptografia

- Princípio de Kerckhoffs — https://blog.cloudflare.com/a-note-about-kerckhoffs-principle (secundária)
  - "a cryptosystem should be secure even if everything about the system, except the key, is public knowledge"
- Criptoanálise — NIST CSRC Glossary — https://csrc.nist.gov/glossary/term/cryptanalysis
  - "Operations performed in defeating cryptographic protection without an initial knowledge of the key"
  - "This includes the process of looking for errors or weaknesses in the implementation of an algorithm"
- Cifra de substituição e de transposição — slides UFPR — https://www.inf.ufpr.br/elias/topredes/Sec2TopRedes23.pdf
  - "Consiste em substituir cada letra ou grupo de letras por outra letra ou grupo"
  - "Neste método, as letras são reordenadas, trocadas de lugar, mas não são substituídas"
- Cifra de César (deslocamento de 3) — apostila FC-Univ. Porto — https://www.dcc.fc.up.pt/~rvr/resources/Files/Cap-Cripto.pdf
  - "O alfabeto cifrado é o resultado da aplicação de um deslocamento de três letras"
- Cifra de bloco (simétrica, blocos de tamanho fixo) — https://csrc.nist.gov/glossary/term/block_cipher
  - "An invertible symmetric-key cryptographic algorithm that operates on fixed-length blocks of input using a secret key"
- Cifra de fluxo; bloco × fluxo — https://csrc.nist.gov/glossary/term/stream_cipher
  - "to combine with plain text to produce cipher text"; "Common types of ciphers are stream and block ciphers"
- DES: chave efetiva 56, bloco 64, EFF 1998 — https://www.techtarget.com/searchsecurity/definition/Data-Encryption-Standard (secundária)
  - "DES uses a 64-bit key, but because eight of those bits are used for parity checks, the effective key length is only 56 bits."
  - "DES groups it into 64-bit blocks."
  - "in 1998, a computer built by the Electronic Frontier Foundation (EFF) decrypted a DES-encoded message in 56 hours."
- FIPS 46-3 (DES) retirada — https://csrc.nist.gov/pubs/fips/46-3/final — "Withdrawn on May 19, 2005."
- 3DES (TDEA): três vezes, 168 bits, segurança efetiva 112, bloco 64 — https://www.techtarget.com/cybersecurity/tip/What-is-Triple-DES-and-why-is-it-disallowed (secundária)
  - "It applies the DES cipher algorithm three times to each data block"
  - "it has a key length of 168 bits." / "the effective security 3TDEA provides is only 112 bits."
  - "the small block size of 64 bits"
- 3DES proibido para cifrar após 31/12/2023 — https://csrc.nist.gov/news/2023/nist-to-withdraw-sp-800-67-rev-2
  - "disallowed after December 31, 2023."
  - "TDEA will continue to be allowed for the decryption, key unwrapping, and verification of MACs of already-protected data."
- AES (FIPS 197): bloco 128, chaves 128/192/256 — https://csrc.nist.gov/pubs/fips/197/final
  - "Three members of the Rijndael family are specified in this Standard: AES-128, AES-192, and AES-256."
  - "Each of them transforms data in blocks of 128 bits"
  - "the numerical suffix indicates the bit length of the associated cryptographic keys."
- RC4 é de fluxo e proibido no TLS — RFC 7465 — https://www.rfc-editor.org/rfc/rfc7465
  - "RC4 is a stream cipher"; "requires that Transport Layer Security (TLS) clients and servers never negotiate the use of RC4 cipher suites"
- ChaCha20 — RFC 8439 — https://www.rfc-editor.org/rfc/rfc8439
  - "This document defines the ChaCha20 stream cipher"; "it uses a 256-bit key"; "A 96-bit nonce"
  - "Poly1305 is a one-time authenticator designed by D. J. Bernstein."
- Simétrica: chave trocada antes; assimétrica mais lenta; RSA fatoração; ECC chaves menores; DH troca de chaves; híbrida — IBM (pt-BR) — https://www.ibm.com/br-pt/think/topics/public-key-encryption (secundária)
  - "Essa abordagem exige que a chave seja trocada com segurança antecipadamente."
  - "A criptografia de chave simétrica, também conhecida como criptografia simétrica, é mais eficiente para dados em massa."
  - "Baseia-se na dificuldade de fatorar grandes números e suporta criptografia e assinaturas digitais."
  - "possibilitam criptografia forte com chaves menores e carga computacional reduzida."
  - "a criptografia de chave pública estabelece um segredo compartilhado usado para criptografia simétrica mais rápida dos dados reais."
- Carga computacional — DigiCert (pt) — https://www.digicert.com/pt/faq/cryptography/what-is-ssl-cryptography (secundária)
  - "Chaves simétricas são menores do que as assimétricas, e por isso exigem menor carga computacional."
- Diffie-Hellman e efêmero — https://csrc.nist.gov/glossary/term/diffie_hellman
  - "A method used to securely exchange or establish secret keys across an insecure network."
  - "Ephemeral Diffie-Hellman is used to create temporary or single-use secret keys."
- Equivalência NIST (AES-128 = RSA 3072 = ECC 256) — https://keylength.com/en/4 (reprodução da tabela do NIST SP 800-57)
  - "≤ 2035 (5) | 128 | AES-128<br>Ascon-AEAD128 | 3072 | 256 | 3072 | 256"
- Uso da chave pública para estabelecer chave simétrica — NIST SP 800-57 Pt1 Rev5 — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-57pt1r5.pdf
  - "Key-transport keys are usually used to establish symmetric keys"
- TLS 1.3 — RFC 8446 — https://www.rfc-editor.org/rfc/rfc8446
  - Ordem: Key Exchange ("Establish shared keying material and select the cryptographic parameters."), depois "Finally, the client and server exchange Authentication messages."
  - "Static RSA and Diffie-Hellman cipher suites have been removed;"
  - "Authentication: The server side of the channel is always authenticated; the client side is optionally authenticated."
  - "Authentication can happen via asymmetric cryptography" (RSA, ECDSA, EdDSA) "or a symmetric pre-shared key (PSK)."
  - "Those that remain are all Authenticated Encryption with Associated Data" (AEAD)
- Nomes das suítes TLS 1.3 (AES-GCM, ChaCha20-Poly1305) — OpenSSL — https://docs.openssl.org/3.5/man1/openssl-ciphers/ (secundária; o apêndice B.4 da RFC não veio no WebFetch)
  - "TLS_AES_128_GCM_SHA256"; "TLS_CHACHA20_POLY1305_SHA256"
- Esteganografia — https://csrc.nist.gov/glossary/term/steganography
  - "The art and science of communicating in a way that hides the existence of the communication."
  - "Embedding data within other data to conceal it."
- Força bruta — IBM — https://www.ibm.com/content/adobe-cms/language-masters/en/think/topics/brute-force-attack (secundária)
  - "attempting several login credentials or encryption keys until they find the correct password"
- Contas (python3 -I): 2^56 = 72.057.594.037.927.936 ≈ 7,206e16; 2^128 ≈ 3,403e38; a 10^12 chaves/s: DES total 72.057,6 s = 20,02 h, média 10,01 h; AES-128 ≈ 1,079e19 anos; 2^41/2^40 = 2; 2^66/2^64 = 4 (S039). César desloca 3: CASA → FDVD; PROVA → SURYD. Transposição SEGREDO → SGEOERD (ímpares S,G,E,O + pares E,R,D); PROVA → AVORP (inversão).

## 05-hash-e-assinatura-digital

- Hash: tamanho fixo, mão única, resistência a colisão — https://csrc.nist.gov/glossary/term/hash_function
  - "A function on bit strings in which the length of the output is fixed."
  - "(One-way) It is computationally infeasible to find any input that maps to any new pre-specified output"
  - "(Collision-resistant) It is computationally infeasible to find any two distinct inputs that map to the same output."
  - "A function that maps a bit string of arbitrary length to a fixed-length bit string."
- FIPS 180-4 (SHA-1, SHA-2; tamanhos) — https://csrc.nist.gov/files/pubs/fips/180-4/final/docs/fips180-4.pdf
  - "This Standard specifies secure hash algorithms, SHA-1, SHA-224, SHA-256, SHA-384, SHA-512, SHA-512/224 and SHA-512/256."
  - Figura 1, Message Digest Size: SHA-1 "160", SHA-256 "256", SHA-512 "512" (SHA-224: 224; SHA-384: 384)
  - "Any change to a message will, with a very high probability, result in a different message digest."
  - "iterative, one-way hash functions"
- Detectar alteração — https://csrc.nist.gov/pubs/fips/180-4/upd1/final
  - "The digests are used to detect whether messages have been changed since the digests were generated."
- SHA-3 (Keccak) — FIPS 202 — https://csrc.nist.gov/pubs/fips/202/final
  - "Each of the SHA-3 functions is based on an instance of the KECCAK algorithm"
  - "The SHA-3 family consists of four cryptographic hash functions, called SHA3-224, SHA3-256, SHA3-384, and SHA3-512"
- MD5 = 128 bits — RFC 1321 — https://www.rfc-editor.org/rfc/rfc1321 — "produces as output a 128-bit "fingerprint" or "message digest" of the input."
- MD5 quebrado para colisão — RFC 6151 — https://www.rfc-editor.org/rfc/rfc6151
  - "MD5 is no longer acceptable where collision resistance is required such as digital signatures."
- SHA-1: abandonar até 31/12/2030; colisões — https://www.nist.gov/news-events/news/2022/12/nist-retires-sha-1-cryptographic-algorithm
  - "SHA-1 should be phased out by Dec. 31, 2030, in favor of the more secure SHA-2 and SHA-3 groups of algorithms."
  - "These “collision” attacks have been used to undermine SHA-1 in recent years."
- Efeito avalanche — https://ar5iv.arxiv.org/html/1609.00616 (artigo acadêmico, secundária)
  - "The avalanche effect explains how a small change in the input data can result in a large change in the output hash."
- Exemplo avalanche (python3 -I, hashlib): SHA-256("Prefeitura") = 4634e3d90f237b43…6f3db9e8; SHA-256("prefeitura") = c542ab3ea02705f3…de60a695; bits diferentes = 145 de 256; hex de SHA-256 = 64 dígitos (256 bits); MD5 32 hex, SHA-1 40 hex, SHA-512 128 hex.
- Senhas: hash × cifra, sal, rainbow tables, algoritmos, bcrypt 72 bytes — OWASP — https://cheatsheetseries.owasp.org/cheatsheets/Password_Storage_Cheat_Sheet.html
  - "A salt is a unique, randomly generated string that is added to each password as part of the hashing process."
  - "Salting also protects against an attacker's pre-computing hashes using rainbow tables"
  - "strong, slow hashing algorithms such as Argon2id, bcrypt, or PBKDF2"
  - "bcrypt has a maximum length input length of 72 bytes"
- Sal não é segredo — https://csrc.nist.gov/glossary/term/salt — "A non-secret value used in a cryptographic process"
- Argon2 — RFC 9106 — https://www.rfc-editor.org/rfc/rfc9106
  - "This document describes the Argon2 memory-hard function for password hashing and proof-of-work applications."
  - "Argon2id MUST be supported by any implementation of this document"
- HMAC — RFC 2104 — https://www.rfc-editor.org/rfc/rfc2104
  - "a mechanism for message authentication using cryptographic hash functions"; "between two parties that share a secret key"
- MAC: chave simétrica, autenticidade e integridade, sem não repúdio — https://csrc.nist.gov/glossary/term/message_authentication_code
  - "A cryptographic checksum on data that uses a symmetric key to detect both accidental and intentional modifications of data."
  - "MACs provide authenticity and integrity protection but not non-repudiation protection."
- Assinatura digital: detecta alteração, autentica, não repúdio — FIPS 186-5 — https://csrc.nist.gov/pubs/fips/186-5/final
  - "Digital signatures are used to detect unauthorized modifications to data and to authenticate the identity of the signatory."
  - "This is known as non-repudiation since the signatory cannot easily repudiate the signature at a later time."
- Passo a passo (hash cifrado com a privada; verificação com a pública e comparação) — material sobre certificação digital publicado no site do TJSP — https://dje.tjsp.jus.br/WebHelp/documentos/iticertificacao_digital.pdf
  - "o hash cifrado com a chave privada é anexado ao documento"
  - "calcular o resumo criptográfico do documento e decifrar a assinatura com a chave pública do signatário"
  - "Se forem iguais, a assinatura está correta"; "o documento não sofre qualquer alteração"
- Carimbo do tempo — Glossário ITI — https://www.gov.br/iti/pt-br/centrais-de-conteudo/glossario
  - "Documento eletrônico emitido pela ACT, que serve como evidência de que uma informação digital existia"
- ACT recebe só o hash e não o examina — RFC 3161 — https://www.rfc-editor.org/rfc/rfc3161
  - "The TSA is a TTP that creates time-stamp tokens in order to indicate that a datum existed at a particular point in time."
  - "to only time-stamp a hash representation of the datum"; "not to examine the imprint being time-stamped in any way"

## 06-certificado-digital-e-icp-brasil

- Certificado digital — Glossário ITI — https://www.gov.br/iti/pt-br/centrais-de-conteudo/glossario
  - "Registro eletrônico assinado, gerado por meio de um procedimento de certificação digital"
  - AC: "Entidade que emite, renova ou revoga certificados digitais de outras ACs ou de titulares finais."
  - AR: "Entidade responsável pela interface entre o usuário e a Autoridade Certificadora."
  - AC Raiz: "Entidade que credencia, audita e fiscaliza as demais entidades da ICP-Brasil."
  - Cadeia: "Série hierárquica de certificados assinados por sucessivas autoridades certificadoras."
  - LCR: "Lista assinada digitalmente por uma Autoridade Certificadora, publicada periodicamente,"
  - Chave privada: "Chave secreta do par de chaves criptográficas (a outra é uma chave pública)"
- X.509 — RFC 5280 — https://www.rfc-editor.org/rfc/rfc5280
  - Campos do TBSCertificate: "version", "serialNumber", "signature", "issuer", "validity", "subject", "subjectPublicKeyInfo" (e extensões)
  - "It MUST be unique for each certificate issued by a given CA."
  - "The validity period for a certificate is the period of time from notBefore through notAfter, inclusive."
  - "The issuer field identifies the entity that has signed and issued the certificate."
  - "The subject field identifies the entity associated with the public key stored in the subject public key field."
  - "The signatureValue field contains a digital signature computed upon the ASN.1 DER encoded tbsCertificate."
  - "Self-signed certificates are self-issued certificates where the digital signature may be verified" (autoassinado)
  - "A CRL is a time-stamped list identifying revoked certificates that is signed by a CA or CRL issuer."
- OCSP — RFC 6960 — https://www.rfc-editor.org/rfc/rfc6960
  - "determining the current status of a digital certificate without requiring Certificate Revocation Lists (CRLs)."
  - Respostas: "good", "revoked" e "unknown"
- MP 2.200-2/2001 — https://www.planalto.gov.br/ccivil_03/mpv/antigas_2001/2200-2.htm
  - Art. 1º: "para garantir a autenticidade, a integridade e a validade jurídica de documentos em forma eletrônica"
  - Art. 2º: "será composta por uma autoridade gestora de políticas e pela cadeia de autoridades certificadoras"
  - Art. 5º: "primeira autoridade da cadeia de certificação"; parágrafo único veda "emitir certificados para o usuário final"
  - Art. 6º: "emitir, expedir, distribuir, revogar e gerenciar os certificados"; "colocar à disposição dos usuários listas de certificados revogados"
  - Art. 7º (redação da Lei 14.063): "identificar e cadastrar usuários, encaminhar solicitações de certificados às AC"
  - Art. 10, § 1º: "presumem-se verdadeiros em relação aos signatários"; § 2º: "não obsta a utilização de outro meio de comprovação da autoria e integridade de documentos"
  - Art. 12: ITI "autarquia federal"; Art. 13: "O ITI é a Autoridade Certificadora Raiz da Infra-Estrutura de Chaves Públicas Brasileira."
- Validade jurídica igual ao papel — FAQ ITI — https://www.gov.br/iti/pt-br/acesso-a-informacao/perguntas-frequentes/certificacao-digital
  - "Os documentos eletrônicos assinados digitalmente com o certificado ICP-Brasil têm a mesma validade jurídica"
- A1 × A3 (armazenamento e validade) — mesma FAQ do ITI
  - A1: "Armazenado no computador ou dispositivo móvel (smartphone ou tablet)."; "Validade: 1 ano"
  - A3: "Emitido e armazenado em cartão, token criptográfico ou diretamente na nuvem (em HSM remoto)."; "Validade: 1 a 5 anos"
  - e-CNPJ como rótulo comercial: "rótulos comerciais denominados e-CNPJ, NF-e, CT-e, e-PJ"
- A1 copiável (arquivo) e A3 em token/cartão — gov.br (Serpro) — https://www.gov.br/pt-br/servicos/obter-certificacao-digital
  - "Certificado tipo A1 tem validade de 1 (um) ano"; A3 "com validade de até 5 anos"; "mídia criptográfica (token ou cartão USB)"
- Certificados de sigilo S1 a S4 para cifrar (regra antiga) — DOC-ICP-04 v7.1 — https://mailman.iti.gov.br/images/repositorio/legislacao/documentos-principais/04/DOC-ICP-04_-_v.7.1_-_REQUISITOS_MINIMOS_PARA_PC.pdf
  - "sendo 8 (oito) relacionados com assinatura digital e 4 (quatro) com sigilo"
  - "Certificados de tipos S1, S2, S3 e S4 serão utilizados em aplicações como cifração de documentos"
- Tipos atuais (10 tipos; sem A1 e sem sigilo; SE-S/SE-H só PJ; AE-S/AE-H; T3/T4 para ACT; A3 até 5 anos) — DOC-ICP-04 v8.3 (Res. 212/2025), ITI — https://www.gov.br/iti/pt-br/assuntos/legislacao/resolucoes/resolucoes-old/Resolucao179_DOCICP04_8.3_compilada.pdf
  - "São 10 (dez) os tipos de certificados digitais para usuários finais da ICP-Brasil"
  - Tabela 6: A3 "5 anos"; T3/T4 emitidos para equipamentos de Autoridades de Carimbo do Tempo (item 1.1.8)
- Resolução CG ICP-Brasil nº 211/2024 (extinção de A1, A2, S1–S4; criação de SE e AE; transição) — https://www.normasbrasil.com.br/norma/resolucao-211-2024_468443.html (secundária: o repositório do ITI e o DOU recusaram o acesso automático; o título da resolução foi conferido na lista oficial https://www.gov.br/iti/pt-br/assuntos/legislacao/resolucoes — "Dispõe sobre os tipos de certificados digitais emitidos no âmbito da Infraestrutura de Chaves Públicas Brasileira")
  - Art. 3º: "certificado de assinatura dos tipos A1 e A2"; "certificado de sigilo dos tipos S1, S2, S3 e S4."
  - Art. 13 (cadeia V5): "durante toda a sua vigência, até 02 de março de 2029."
  - Art. 14 (V10, A1 e A3): "até 31 de dezembro de 2026 para uso restrito em aplicações específicas." (redação ORIGINAL de 2024; substituída em 11/12/2026, ver "Revisão 2026-12-22" no fim: agora 31/03/2027)
  - Art. 4º veda "o uso de certificado digital de selo eletrônico com propósito de assinatura"
- TLS: servidor sempre autenticado — RFC 8446 (ver capítulo 04).
- Cadeado e HTTPS — fascículo da Cartilha (cópia ANAC) — https://manuaisti.anac.gov.br/seguranca/img/fasciculo-7-comercio-eletronico.pdf
  - "o desenho de um “cadeado fechado” é mostrado na barra de endereço"; "são exibidos detalhes sobre a conexão/certificado digital em uso"
- Cadeado não prova legitimidade — ESET — https://www.eset.com/blog/pt/casa/seguranca-digital/sites-falsos-nao-tem-cadeados-de-seguranca-sera/ (secundária)
  - "não garante que o site não seja malicioso"; "O uso de HTTPS é um indício de que o site pode ser legítimo, mas não é por si só conclusivo."
- Phishing com cadeado — Canaltech — https://canaltech.com.br/seguranca/todo-site-com-cadeado-e-seguro-entenda-por-ele-nao-garante-protecao/ (secundária)
  - "mais de 80% dos sites de phishing também trazem o tal cadeado"
- Lei 14.063/2020 — https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm
  - Art. 1º: "Esta Lei dispõe sobre o uso de assinaturas eletrônicas em interações com entes públicos,"; "em atos de pessoas jurídicas e em questões de saúde"
  - Art. 4º, I: "a que permite identificar o seu signatário"
  - Art. 4º, II: "a que utiliza certificados não emitidos pela ICP-Brasil"; "outro meio de comprovação da autoria e da integridade"; "está associada ao signatário de maneira unívoca"; "operar sob o seu controle exclusivo"; "qualquer modificação posterior é detectável"
  - Art. 4º, III: "a que utiliza certificado digital, nos termos do § 1º do art. 10 da Medida Provisória nº 2.200-2"
  - Art. 4º, § 1º: "nível mais elevado de confiabilidade"
  - Art. 5º, § 1º, I: "interações com ente público de menor impacto"; "não envolvam informações protegidas por grau de sigilo"
  - Art. 5º, § 1º, III: "a assinatura eletrônica qualificada será admitida em qualquer interação eletrônica com ente público"
  - Art. 5º, § 2º: "nos atos assinados por chefes de Poder, por Ministros de Estado ou por titulares de Poder"; "pessoas físicas ou Microempreendedores Individuais (MEIs)" (facultativa na NF-e); "nos atos de transferência e de registro de bens imóveis"
- gov.br é assinatura avançada e exige conta prata ou ouro — ITI, página "Assinatura Eletrônica Avançada" — https://www.gov.br/iti/pt-br/assuntos/assinatura-eletronica-avancada
  - "É a assinatura eletrônica provida por meio do portal Gov.br, conforme a Lei nº 14.063/2020"
  - "Quando a conta possui nível de segurança prata ou ouro, é possível acessar o Portal de Assinatura Eletrônica."
- Mesma exigência de conta — https://www.gov.br/governodigital/pt-br/identidade/assinatura-eletronica — "**prata** ou **ouro**"

## Não confirmado

- Linha do tempo da Resolução 211/2024: o texto oficial (repositorio.iti.gov.br e in.gov.br) não abriu por WebFetch; artigos conferidos só em reprodução da normasbrasil.com.br. O DOC-ICP-04 v8.3 oficial do ITI confirma os 10 tipos atuais (sem A1 e sem sigilo). O capítulo cita só a extinção e "período de transição", sem ensinar as datas de transição. (Revisão R1: o resultado, 10 tipos sem A1, A2 e S1–S4, está no DOC-ICP-04 v8.3 oficial com nota de redação dada pela Res. 211; o artigo de extinção foi lido também na tecnospeed. As datas de transição continuam só em fonte secundária e não são ensinadas.)
- A FAQ do ITI ainda lista A1 (1 ano) e A3 (1 a 5 anos) ao lado da norma nova; o capítulo ensina A1 × A3 como classificação tradicional e avisa a mudança.
- Motivos de revogação: o capítulo cita só "chave privada comprometida (token perdido ou furtado)" e "pedido do responsável"; o pedido está na FAQ do ITI ("solicitação do responsável pelo certificado"), mas não abri trecho literal sobre comprometimento da chave (é o motivo keyCompromise do RFC 5280, não citado literalmente).
- O que o navegador confere no HTTPS (cadeia, validade, revogação, nome do site): escrito como conhecimento geral; não abri trecho literal da RFC 6125/9525 sobre a conferência do nome.
- "Assinatura digitalizada (imagem escaneada) ≠ assinatura digital": conhecimento geral, sem trecho anotado.
- "Assina-se o resumo por ser menor e mais rápido": consequência didática da descrição do TJSP/ITI, sem trecho literal sobre a rapidez.
- e-CPF como nome comercial de certificado de pessoa física: só o e-CNPJ aparece literalmente como "rótulo comercial" na FAQ do ITI; a página do gov.br (Serpro) cita "e-CPF" no título do serviço, sem definição.
- Tabela do NIST SP 800-57 (equivalência AES-128 = RSA 3072 = ECC 256): o PDF oficial veio truncado antes da Tabela 2; a linha foi lida em keylength.com, que reproduz a recomendação do NIST.
- A ordem do handshake do TLS 1.3 (troca de chaves antes da autenticação) foi conferida na RFC 8446; a apostila 04 descreve a ideia geral sem ordem, sem conflito.

## Revisão R1 (15/12/2026): fontes novas ou reconferidas

- Resolução CG ICP-Brasil nº 211/2024 — lista oficial do ITI — https://www.gov.br/iti/pt-br/assuntos/legislacao/resolucoes —
  Res. 211: "Dispõe sobre os tipos de certificados digitais emitidos no âmbito da Infraestrutura de Chaves Públicas Brasileira" (publicada no DOU de 4/11/2024, republicada em 7/11/2024, conforme a página)
- DOC-ICP-04 v8.3 (oficial, ITI), com as notas "(Redação dada pela Resolução CG ICP-Brasil nº 211, de 2024)" — https://www.gov.br/iti/pt-br/assuntos/legislacao/resolucoes/resolucoes-old/Resolucao179_DOCICP04_8.3_compilada.pdf —
  "São 10 (dez) os tipos de certificados digitais para usuários finais da ICP-Brasil:" (A3, A4, SE-S, SE-H, T3, T4, AE-S, AE-H, A CF-e-SAT, OM-BR; sem A1, A2 e S1–S4);
  "Certificados do tipo A3 e A4 são certificados de assinatura e devem ser emitidos exclusivamente para pessoas físicas.";
  "Certificados do tipo SE-S e SE-H são certificados de selo eletrônico"; "devem ser emitidos apenas para pessoas jurídicas.";
  "e devem ser emitidos pelas ACs para equipamentos, servidores, aplicações e dispositivos IOT." (AE-S e AE-H)
- Extinção e transição da Res. 211 (segunda fonte secundária, além da normasbrasil) — https://blog.tecnospeed.com.br/resolucao-cg-icp-brasil-no-211-novos-certificados-digitais-e-extincao-dos-modelos-a1-e-a2/ —
  "Ficam extintos os seguintes tipos de certificado digital no âmbito da ICP-Brasil:"; "certificado de sigilo dos tipos S1, S2, S3 e S4."
- 3DES (reconferido) — https://csrc.nist.gov/news/2023/nist-to-withdraw-sp-800-67-rev-2 — "disallowed after December 31, 2023" (o capítulo passou a dizer "depois de 31/12/2023 (a partir de 2024)")
- SHA-1 (reconferido) — https://www.nist.gov/news-events/news/2022/12/nist-retires-sha-1-cryptographic-algorithm — "SHA-1 should be phased out by Dec. 31, 2030."
- Lei 14.063/2020, art. 5º (reconferido no Planalto, sem nota de redação posterior) — https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm —
  "§ 2º É obrigatório o uso de assinatura eletrônica qualificada:"; "IV - nos atos de transferência e de registro de bens imóveis, ressalvado o disposto na alínea “c” do inciso II";
  "c) no registro de atos perante as juntas comerciais;" (a avançada é admitida aí); "VI - nas demais hipóteses previstas em lei."
- Contas (python3 -I, revisor): SHA-256("Prefeitura") e ("prefeitura") batem com o capítulo, 145 bits diferentes; 2^56/10^12 s = 20,02 h; 2^128/10^12 = 1,08 × 10^19 anos; 2^66/2^64 = 4.

---

# Grupo W3


Conferido em 2026-12-15 com WebFetch/WebSearch (o proxy bloqueia curl para rfc-editor.org e sites .gov).
Os trechos entre aspas são literais da página citada. Fontes secundárias estão marcadas.

## 07 — Autenticação e controle de acesso

- Autenticação — https://csrc.nist.gov/glossary/term/authentication
  - "Verifying the identity of a user, process, or device, often as a prerequisite to allowing access to resources"
- Autorização — https://csrc.nist.gov/glossary/term/authorization
  - "The decision to permit or deny a subject access to system objects (network, data, application, service, etc.)" (NIST SP 800-162)
- Identificação — https://csrc.nist.gov/glossary/term/identification
  - "The process of discovering the identity (i.e., origin or initial history) of a person or item from the entire collection"
- Responsabilização (accountability) — https://csrc.nist.gov/glossary/term/accountability
  - "Property that ensures that the actions of an entity may be traced uniquely to the entity."
- MFA = fatores diferentes — https://csrc.nist.gov/glossary/term/multi_factor_authentication
  - "Authentication using two or more different factors to achieve authentication."
- Fatores sabe/tem/é e biometria só com autenticador físico — https://pages.nist.gov/800-63-4/sp800-63b/authenticators
  - "A password is “something you know.”"
  - "A single-factor OTP authenticator is “something you have.”"
  - "The multi-factor OTP authenticator is “something you have” activated by either “something you know” or “something you are.”"
  - "Biometrics SHALL only be used as part of multi-factor authentication with a physical authenticator"
- Verificação em duas etapas, mecanismos e SMS (CERT.br)
  - https://cartilha.cert.br/guardiao/fasciculo-verificacao-duas-etapas-egc-saida-grafica.pdf — "A verificação em duas etapas é um recurso opcional oferecido por diversos serviços de Internet" (o fascículo também a chama de "two-factor authentication")
  - https://cartilha.cert.br/guardiao/fasciculo-autenticacao-egc.pdf — "use SMS apenas se não houver outras opções"; "usar um aplicativo de celular para gerar códigos de verificação"
- HOTP — https://datatracker.ietf.org/doc/html/rfc4226
  - "The algorithm MUST be sequence- or counter-based"; "Implementations MUST extract a 6-digit code at a minimum and possibly 7 and 8-digit code."
- TOTP — https://rfc-editor.org/rfc/rfc6238.html
  - "We RECOMMEND a default time-step size of 30 seconds."; "the HOTP algorithm is based on the HMAC-SHA-1 algorithm"; HOTP "applied to an increasing counter value"
- FAR — https://csrc.nist.gov/glossary/term/false_accept_rate
  - "Proportion of verification transactions with wrongful claims of identity that are incorrectly confirmed."
- FRR — https://csrc.nist.gov/glossary/term/false_reject_rate
  - "Proportion of verification transactions with truthful claims of identity that are incorrectly denied."
- Troca entre FAR e FRR — https://www.ncsc.gov.uk/collection/biometrics/measuring-performance (NCSC do Reino Unido)
  - "If the false match rate goes down, the false non-match rate goes up."
  - "authorised persons are more likely to experience a false rejection"
- EER — https://learn.idtechwire.com/glossary/eer (fonte secundária; usa FMR/FNMR, termos próximos de FAR/FRR)
  - "A single operating point where the false match rate equals the false non‑match rate."
- SSO — https://csrc.nist.gov/glossary/term/single_sign_on
  - "An authentication process by which one account and its authenticators are used to access multiple applications in a seamless" / "manner, generally implemented with a federation protocol."
- SAML 2.0 — https://docs.oasis-open.org/security/saml/Post2.0/sstc-saml-tech-overview-2.0.html
  - "defines an XML-based framework for describing and exchanging security information between on-line business partners"
  - "SAML defines the roles called identity provider (IdP) and service provider (SP)"
  - "Multi-domain web single sign-on is arguably the most important use case for which SAML is applied"
- OAuth 2.0 — https://rfc-editor.org/rfc/rfc6749.html
  - "The OAuth 2.0 authorization framework enables a third-party application to obtain limited access to an HTTP service,"
  - servidor de autorização: "The server issuing access tokens to the client after successfully authenticating the resource owner"
- OpenID Connect — https://openid.net/specs/openid-connect-core-1_0-final.html
  - "OpenID Connect 1.0 is a simple identity layer on top of the OAuth 2.0 protocol."; ID Token: "JSON Web Token (JWT) that contains Claims about the Authentication event."
- Kerberos — https://datatracker.ietf.org/doc/html/rfc4120
  - "trusted third-party authentication service"; KDC: "A network service that supplies tickets and temporary session keys."
  - "Each host on the network MUST have a clock which is "loosely synchronized" to the time of the other hosts."
- RADIUS — https://datatracker.ietf.org/doc/html/rfc2865
  - "This document describes a protocol for carrying authentication, authorization, and configuration information"; "The officially assigned port number for RADIUS is 1812."
- DAC — https://csrc.nist.gov/glossary/term/discretionary_access_control
  - "leaves a certain amount of access control to the discretion of the object's owner, or anyone else who is authorized"
- MAC — https://csrc.nist.gov/glossary/term/mandatory_access_control
  - "means that access control policy decisions are made by a central authority, not by the individual owner of an object."; "User cannot change access rights."; "An example of MAC occurs in military security,"
  - "A means of restricting access to system resources based on the sensitivity (as represented by a label)"
- RBAC — https://csrc.nist.gov/glossary/term/role_based_access_control
  - "Access control based on user roles (i.e., a collection of access authorizations that a user receives"
- ABAC — https://csrc.nist.gov/glossary/term/abac
  - "an access control paradigm whereby access rights are granted to users through the use of" / "policies which combine attributes together."
  - "The policies can use any type of attributes (user attributes, resource attributes, environment attribute etc."
- Menor privilégio — https://csrc.nist.gov/glossary/term/least_privilege?91ec3696_page=1
  - "A security principle that a system should restrict the access privileges of users" (o restante, parafraseado: limitar ao necessário para as tarefas atribuídas)
- Segregação de funções — https://csrc.nist.gov/glossary/term/separation_of_duty
  - "refers to the principle that no user should be given enough privileges to misuse the system on their own."
  - "For example, the person authorizing a paycheck should not also be the one who can prepare them."
- Need-to-know — https://csrc.nist.gov/glossary/term/need_to_know (definição voltada a informação classificada)
  - "that a prospective recipient requires access to specific classified information in order to perform or assist in a lawful"
- Ciclo de vida da conta e revisão de acessos — https://www.tamucc.edu/information-technology/security/controls/ac/ac-2.php (norma universitária baseada no controle AC-2 do NIST SP 800-53; fonte secundária)
  - "Creates, enables, modifies, disables, and removes information system accounts."
  - "Reviews accounts for compliance with account management requirements annually."
  - "when individuals are transferred or terminated."
- Contas conferidas em python3 -I: FAR 4/20.000 = 0,02%; FRR 150/5.000 = 3%; S064: 8/40.000 = 0,02%, 60/2.000 = 3%; TOTP 3600/30 = 120 códigos por hora.

## 08 — Segurança de redes

- Tipos de firewall e política padrão — https://csrc.nist.gov/files/pubs/shared/itlb/itlbul2009-10.pdf (boletim ITL de out/2009 que resume o NIST SP 800-41 Rev. 1)
  - "Packet filters operate at the network layer, and can filter both inbound and outbound traffic."
  - "Unlike more advanced filters, packet filters do not analyze the content of packets."
  - "by tracking the state of connections and by blocking packets that deviate from the expected state."
  - "These firewalls can allow or deny access based on how an application is running over the network."
  - "The proxy agent never allows a direct connection between the hosts."
  - "Generally, all inbound and outbound traffic not expressly permitted by the firewall policy should be blocked"
  - "Web application firewalls are installed in front of the Web server"
- Ordem das regras — https://www.govinfo.gov/content/pkg/GOVPUB-C13-PURL-LPS70004/pdf/GOVPUB-C13-PURL-LPS70004.pdf (NIST SP 800-41, edição de 2002)
  - "start at the top of the ruleset and work down through the rules."; "The final rule, a very important one, blocks any other packets from the outside."
- Filtro de pacotes (glossário) — https://csrc.nist.gov/glossary/term/packet_filter — "A routing device that provides access control functionality for host addresses and communication sessions."
- NGFW — https://www.cisco.com/c/en/us/products/security/firewalls/what-is-a-next-generation-firewall.html (fabricante; fonte secundária)
  - "A next-generation firewall (NGFW) is a network security device that combines traditional stateful firewall functions" / "with application awareness and control, integrated intrusion prevention, advanced threat detection," / "and user identity awareness."
- WAF — https://community.owasp.org/Web_Application_Firewall
  - "A web application firewall (WAF) is an application firewall for HTTP applications."; "Generally, these rules cover common attacks such as Cross-site Scripting (XSS) and SQL Injection."
- DMZ — https://csrc.nist.gov/glossary/term/demilitarized_zone — "Perimeter network segment that is logically between internal and external networks."
- IDS/IPS — https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf (NIST SP 800-94)
  - "IPS technologies can respond to a detected threat by attempting to prevent it from succeeding."
  - "When an IDPS incorrectly identifies benign activity as being malicious, a false positive has occurred."
  - "When an IDPS fails to identify malicious activity, a false negative has occurred."
  - "Signature-based detection is the process of comparing signatures against observed events to identify possible incidents."; "largely ineffective at detecting previously unknown threats"
  - anomalia: "can be very effective at detecting previously unknown threats"; "Anomaly-based IDPS products often produce many false positives because of benign activity"
  - rede: "monitors network traffic for particular network segments or devices"; host: "monitors the characteristics of a single host and the events occurring within that host"
  - "An inline sensor is deployed so that the network traffic it is monitoring must pass through it"; "The primary motivation for deploying IDPS sensors inline is to enable them to stop attacks by blocking network traffic."
- Sensor passivo — https://www.netscout.com/what-is/Passive-Sensor (fonte secundária, mesma redação do glossário NIST) — "A sensor that is deployed so that it monitors a copy of the actual network traffic."
- Honeypot — https://csrc.nist.gov/glossary/term/honeypot — "A system (e.g., a web server) or system resource (e.g., a file on a server) that is designed to be attractive" (a definição compara com o mel para os ursos)
- VPN e IPsec — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-77r1.pdf (NIST SP 800-77 Rev. 1)
  - "ESP protects the confidentiality and integrity of data packets."
  - "An older method for IPsec transport of non-encrypted data involves the use of the Authentication Header (AH) protocol."; "this method is no longer recommended by this guidance."
  - "This architecture protects communications between two specific networks." (gateway a gateway); "Also known as host-to-gateway." (acesso remoto); "A host-to-host architecture protects communication between two specific computers."
  - "Internet Key Exchange (IKE) is the protocol used by IPsec to negotiate IPsec connection settings."
  - VPN TLS "commonly called Secure Sockets Layer (SSL) VPNs."
- AH/ESP e modos — https://datatracker.ietf.org/doc/html/rfc4301
  - AH "offers integrity and data origin authentication"; ESP "offers the same set of services, and also offers confidentiality"
  - "In transport mode, AH and ESP provide protection primarily for next layer protocols"; "in tunnel mode, AH and ESP are applied to tunneled IP packets"
  - "A transport mode SA is an SA typically employed between a pair of hosts to provide end-to-end security services."
- TLS 1.3 — https://datatracker.ietf.org/doc/html/rfc8446.html — "designed to prevent eavesdropping, tampering, and message forgery."; "obsoletes RFCs 5077, 5246, and 6961."
- TLS 1.0/1.1 descontinuados (março de 2021) — https://datatracker.ietf.org/doc/html/rfc8996 — "This document formally deprecates Transport Layer Security (TLS) versions 1.0 (RFC 2246) and 1.1 (RFC 4346)."
- SSL 3.0 — https://datatracker.ietf.org/doc/html/rfc7568 — "is not sufficiently secure."; "SSLv3 MUST NOT be used."
- SSH — https://datatracker.ietf.org/doc/html/rfc4251 — "The Secure Shell (SSH) Protocol is a protocol for secure remote login and other secure network services"; "It performs server host authentication, key exchange, encryption, and integrity protection."; seção 4.1 compara com telnet e rlogin ("a much higher level of security than that offered by older solutions")
- Telnet em claro — https://tenable.com/plugins/nessus/42263 (fonte secundária) — "logins, passwords, and commands are transferred in cleartext."
- Portas (IANA) — https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml?search=telnet — telnet "23" tcp "Telnet"; e ?search=ftps — ftps "990" "ftp protocol, control, over TLS/SSL"; ftps-data "989" "ftp protocol, data, over TLS/SSL". SSH 22, FTP 20/21, HTTP 80, HTTPS 443: já conferidas na FONTES.md da apostila 04 (registro IANA).
- SFTP — https://datatracker.ietf.org/doc/html/draft-ietf-secsh-filexfer-13 — "The SSH File Transfer Protocol provides secure file transfer functionality over any reliable, bidirectional octect stream."; "This protocol assumes that it runs over a secure channel, such as a channel in" [SSH]
- FTPS — https://datatracker.ietf.org/doc/html/rfc4217 — "This document describes a mechanism that can be used by FTP clients and servers to implement security and authentication" (com TLS)
- Wi-Fi — https://www.intel.com/content/dam/support/us/en/documents/wireless/intel-whitepaper-wifi-security-through-wpa3-verification.pdf (fabricante; fonte secundária)
  - "The original Wired Equivalent Privacy (WEP) standard was ratified as a Wi-Fi security standard in 1999."; WEP's "serious cryptographic weaknesses made it easy to exploit"
  - "In 2003, a new standard called Wi-Fi Protected Access (WPA) emerged"; "Temporal Key Integrity Protocol (TKIP)"
  - "the Wi-Fi Alliance announced the WPA2 program for Wi-Fi product certification" (2004); "Advanced Encryption Standard (AES)"; "(CCMP)"
  - WPA3 "announced by the Wi-Fi Alliance® in 2018"; SAE "replacing PSK"; "resistant to offline dictionary attacks"; "forward secrecy"; "a 192-bit security mode"
- WPS — https://www.kb.cert.org/vuls/id/723755 (CERT/CC)
  - "The number of attempts goes from 10^8 to 10^4 + 10^3 which is 11,000 attempts in total."; recomenda "disable the external registrar feature of WiFi Protected Setup (WPS)."
- 802.1X — https://1.ieee802.org/security/802-1x/ — "Port-based network access control regulates access to the network."; "specifying the use of the Extensible Authentication Protocol (EAP, RFC 3748)."
- VLAN — https://grouper.ieee.org/groups/802/1/pages/802.1Q.html — "802.1Q historically has been the standard specifying Virtual LANs and VLAN Bridges."
- Zero trust — https://nvlpubs.nist.gov/nistpubs/specialpublications/NIST.SP.800-207.pdf (NIST SP 800-207, ago/2020)
  - "there is no implicit trust granted to assets or user accounts based solely on their physical or network location."
  - "Authentication and authorization (both subject and device) are discrete functions performed before a session"
  - "trust is never granted implicitly but must be continually evaluated."; "policy decision point (PDP)"; "policy enforcement point (PEP)"
- Conta em python3 -I: 10^4 + 10^3 = 11.000; 10^8 = 100.000.000.

## 09 — Backup e continuidade

- Tipos de backup e atributo de arquivamento — https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2003/cc784306(v=ws.10)
  - "A normal backup copies all the files you select and marks each file as having been backed up (in other words, the archive attribute is cleared)."
  - "A copy backup copies all the files you select, but does not mark each file as having been backed up"
  - diferencial: "It does not mark files as having been backed up (in other words, the archive attribute is not cleared)."
  - incremental: "It marks files as having been backed up (in other words, the archive attribute is cleared)."
  - "A daily backup copies all the files that you select that have been modified on the day the daily backup is performed."
  - "restoring files and folders requires that you have the last normal as well as the last differential backup."
  - "you will need to have the last normal backup set as well as all incremental backup sets to restore your data."
- Incremental cumulativo — https://snia.org/education/online-dictionary/term/cumulative-incremental-backup
  - "A backup in which all data objects modified since the last full backup are retained as the backup."
- RAID não é backup — https://www.nmr.mgh.harvard.edu/martinos/userInfo/computer/backups-indepth.php (Martinos Center/Harvard)
  - "RAID IS NOT A REPLACEMENT FOR BACKUP!"; "It does not protect against multi-disk failures or any of the other failure modes listed." (a lista inclui "Accidental file deletion")
- RAID 0 e 1 — https://docs.oracle.com/cd/E19474-01/820-4933-15/RAID_glossary.html
  - "RAID 0 uses data striping on two or more disk drives ... that requires no data redundancy."
  - "RAID 1 uses data mirroring on a pair of disk drives so that data written to one physical disk is simultaneously written to the other"
- RAID 5 — https://docs.oracle.com/cd/E19168-01/817-3711-18/appg_glossary.html
  - "offers redundancy with the parity information distributed across all disks in the logical drive."; "In the event that a disk fails, the original data can be reconstructed using the parity information"
- RAID 5 e 10 (mínimos) — https://kb.promise.com/thread/raid-info/ (fabricante; fonte secundária)
  - "RAID Level 5 requires a minimum of 3 drives to implement"; "RAID 10 is implemented as a striped array whose segments are RAID 1 arrays."; "RAID Level 10 requires a minimum of 4 drives to implement."; "Under certain circumstances, RAID 10 array can sustain multiple simultaneous drive failures."
- RAID 6 — https://snia.org/education/online-dictionary/term/raid-6
  - "A data placement policy using parity-based protection that allows stored data to survive any two storage device failures" / "without data loss."
- 3-2-1 e testes — https://www.cisa.gov/back-business-data
  - "3 copies of important files"; "2 different types of storage media (like a hard drive and the cloud)"; "1 copy stored off-site, away from your business location"
  - "Test backup procedure to make sure your team can rapidly restore data both fully and partially"
- 3-2-1-1-0 — https://www.techtarget.com/searchDataBackup/tip/How-the-3-2-1-1-0-backup-rule-reflects-modern-needs (fonte secundária)
  - "backup professionals have created a modernized variation of the 3-2-1 rule."
  - "at least one backup copy needs to be kept offline."; "This final step directs organizations to verify that the backup contains zero errors."
- Ransomware: offline, cifrado, imutável, testes — https://www.cisa.gov/stopransomware/ransomware-guide
  - "Maintain offline, encrypted backups of critical data"; "regularly test the availability and integrity of backups"; "immutable storage solutions that can protect stored data"
- RPO — https://csrc.nist.gov/glossary/term/recovery_point_objective — "The point in time to which data must be recovered after an outage."
- RTO, MTD, BIA, DRP, BCP e sites — https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-34r1.pdf (NIST SP 800-34 Rev. 1, maio/2010)
  - "RTO defines the maximum amount of time that a system resource can remain unavailable"
  - "The MTD represents the total amount of time the system owner/authorizing official is willing to accept"
  - "Because the RTO must ensure that the MTD is not exceeded, the RTO must normally be shorter than the MTD."
  - "The BIA purpose is to correlate the system with the critical mission/business processes and services provided"
  - "A DRP is an information system-focused plan designed to restore operability of the target system," / "application, or computer facility infrastructure at an alternate site after an emergency."
  - "The BCP focuses on sustaining an organization's mission/business processes during and after a disruption."
  - "Cold Sites are typically facilities with adequate space and infrastructure"
  - "Warm Sites are partially equipped office spaces that contain some or all of the system hardware"
  - "Hot Sites are facilities appropriately sized to support system requirements and configured with" / "the necessary system hardware, supporting infrastructure, and support personnel."
  - "Mirrored Sites are fully redundant facilities with automated real-time information mirroring."
- ISO 22301 — https://iso.org/standard/75106.html
  - "ISO 22301:2019 Security and resilience — Business continuity management systems — Requirements"; "ISO 22301 is the international standard for Business Continuity Management Systems (BCMS)." (edição 2, out/2019; emenda Amd 1:2024)
- Contas conferidas em python3 -I: incrementais 4 × 5 = 20 GB; diferenciais 5+10+15+20 = 50 GB; volume restaurado 100 + 20 = 120 GB nas duas rotinas; perda 17h50 − 12h00 = 5h50; parada 23h50 − 17h50 = 6 h; S087: 15h30 − 12h00 = 3h30 (> RPO de 3 h).

## Não confirmado

- Fatores "onde você está" e "como você se comporta": não achei fonte oficial que os chame de fatores de autenticação. O capítulo 07 os apresenta só como "alguns autores e bancas somam fatores de contexto", sem afirmar como regra, e nenhuma questão os cobra.
- "Taxa de erro cruzado (CER)": não confirmado; o capítulo cita só EER (fonte secundária idtechwire, que fala em FMR/FNMR).
- "SSO costuma vir com MFA" e o exemplo "Entrar com a conta Google = OAuth": são raciocínios a partir das definições (SSO = uma conta para várias aplicações; OAuth = acesso delegado e limitado), sem página que diga isso com essas palavras.
- TOTP "funciona sem internet": dedução da RFC 6238 (código depende só do segredo e do relógio); não há frase literal.
- Firewall de filtro de pacotes "sem estado" / "avalia cada pacote isoladamente": deduzido do contraste com o stateful no boletim ITL de 2009; a página não usa a palavra "stateless".
- IDS "recebe cópia do tráfego e só alerta": a definição de sensor passivo veio de fonte secundária (Netscout), não do PDF do SP 800-94 (o trecho sobre sensores passivos ficou fora do texto lido).
- "Comunicação entre VLANs passa por roteador ou firewall" e "segmentar limita até onde o invasor se espalha": conhecimento geral de redes, sem fonte aberta conferida.
- rlogin em texto claro: não confirmado; o capítulo só diz que o SSH é muito mais seguro que Telnet e rlogin (RFC 4251) e que o Telnet trafega em claro (Tenable).
- WPS "PIN numérico": o CERT/CC só dá o número de tentativas (10^8 → 11.000); não citei o número de dígitos.
- RAID 6: número mínimo de discos não confirmado (não citado). "RAID 1 de dois discos aguenta a perda de um" deduzido da definição de espelhamento num par (Oracle).
- Espelhamento e sincronização "replicam exclusões": raciocínio a partir da definição; as páginas da Microsoft sobre OneDrive abertas não dizem isso de forma literal (mesma situação registrada na FONTES.md da apostila 04).
- Ordem "frio → morno → quente → espelhado = mais caro e mais rápido": deduzida das descrições do NIST SP 800-34 (nível de equipamento de cada site); não abri a tabela comparativa de custo e tempo.
- ISO 22301 certificável: a página da ISO não diz; tirei a afirmação do capítulo.
- 3-2-1-1-0 como "cópia imutável": a fonte (TechTarget) fala só em cópia offline; o capítulo usa "offline" e cita o imutável apenas pela CISA.

## Revisão R2 (2026-12-15) — fontes reconferidas

- WPS — https://www.kb.cert.org/vuls/id/723755 (reconferido): "The number of attempts goes from 10^8 to 10^4 + 10^3 which is 11,000 attempts in total."; recomendação literal: "disable the external registrar feature of WiFi Protected Setup (WPS)." O capítulo 08 e o comentário da S079 diziam "desativar o WPS"; passaram a dizer "desativar o registrador externo do WPS, o recurso que aceita o PIN".
- 3-2-1-1-0: continua só com fonte secundária (TechTarget); o capítulo 09 agora diz que é prática de mercado, não norma nem regra da CISA.
- Sensor passivo de IDS: tentei achar a frase no PDF do NIST SP 800-94 (o texto extraído para no trecho "Sensors can also be plac") e no glossário do NIST (página não abriu); continua com a fonte secundária Netscout.

---

# Grupo W4


Conferência feita em 15/12/2026 com WebFetch. Cada item traz a URL e um trecho literal curto da página.
Leis e decretos foram conferidos no Planalto (texto em vigor, sem o riscado); a Resolução CD/ANPD nº 15/2024
foi conferida na página da ANPD (gov.br/anpd) e, para os artigos, no texto publicado em normasbrasil.com.br
(o PDF oficial da ANPD não foi lido). Normas ISO são pagas: títulos, anos e status vêm das páginas oficiais da
ISO; contagens de controles e lista dos novos vêm de fontes secundárias (marcadas como tal).
Contas em `python3 -I` (resultados no fim).

## 10-normas-iso-27001-e-27002

- ISO/IEC 27001:2022, título, data (2022-10), emenda e certificação — https://www.iso.org/standard/82875.html
  - "Information security, cybersecurity and privacy protection — Information security management systems — Requirements"
  - "It defines requirements an ISMS must meet."
  - Emenda listada: "ISO/IEC 27001:2022/Amd 1:2024" — "Climate action changes"
  - "Certification to ISO/IEC 27001 is one way to demonstrate to stakeholders and customers"
  - "certified to ISO/IEC 27001:2022"
- Certificação possível e não obrigatória; família 27000 — https://www.iso.org/isoiec-27001-information-security.html
  - "Like other ISO management system standards, certification to ISO/IEC 27001 is possible but not obligatory."
- ISO/IEC 27002:2022, título, data (2022-02), não certificável — https://www.iso.org/standard/75652.html
  - "ISO/IEC 27002:2022 - Information security, cybersecurity and privacy protection — Information security controls"
  - "ISO/IEC 27002 provides best practice recommendations and cannot be certified to."
  - "But organizations can get certified to ISO/IEC 27001 which references ISO/IEC 27002 guidance."
  - "ISO/IEC 27002 provides the detailed best practices and controls that can be applied within the ISMS."
- ISO/IEC 27000:2018 (em vigor, revisão prevista) — https://www.iso.org/standard/73906.html
  - "ISO/IEC 27000:2018 provides the overview of information security management systems (ISMS)."
- ISO/IEC 27005:2022 — https://www.iso.org/standard/80585.html
  - "ISO/IEC 27005 provides guidance on managing information security risks."
- ISO/IEC 27701:2025 (edição 2, 2025-10, norma independente) — https://www.iso.org/standard/27701
  - "Privacy information management systems — Requirements and guidance"
  - "Yes, as it is an independent management system standard (MSS)."
- ISO/IEC 27035-1:2023 — https://www.iso.org/standard/78973.html
  - "Information technology — Information security incident management — Part 1: Principles and process"
  - "preparing for, detecting, reporting, assessing, and responding to incidents, and applying lessons learned"
- Cláusulas 4 a 10, subcláusulas 6.1.2, 6.1.3, 8.2, 8.3, 9.2, 9.3, 10.1, 10.2, Anexo A e ordem dos requisitos —
  prévia oficial da IEC (VDE Verlag): https://assets.vde-verlag.de/iec-normen/preview-pdf/info_isoiec27001%7Bed3.0%7Den.pdf
  - "4 Context of the organization" / "5 Leadership" / "6 Planning" / "7 Support" / "8 Operation" / "9 Performance evaluation" / "10 Improvement"
  - "9.2 Internal audit" / "9.3 Management review" / "10.2 Nonconformity and corrective action"
  - "Annex A" "Information security controls reference"
  - "The order in which requirements are presented in this document does not reflect their importance"
- Seções 4 a 10 obrigatórias para certificação; PDCA como ideia (fonte secundária, blog de cursinho) —
  https://blog.grancursosonline.com.br/entendendo-a-norma-iso-iec-270012022/amp/
  - "as seções de 4 a 10 são obrigatórias para a certificação"
  - "O SGSI é um processo cíclico baseado no PDCA (Plan-Do-Check-Act)"
- 6.3 planejamento de mudanças; Anexo A com 93 controles idênticos à 27002; transição até 31/10/2025 (fonte secundária, certificadora DQS) —
  https://www.dqsglobal.com/pt/explore/blog/nova-iso-27001-2022-alteracoes-chave
  - "O requisito 6.3 exige que as alterações ao SGSI sejam implementadas de uma forma planejada."
  - "inclui agora um total de 93 controles" / "deriva de forma idêntica da ISO/IEC 27002:2022"
  - "são válidos até 31 de outubro de 2025, o mais tardar"
- 93 controles; 37/8/14/34; 114 em 14 seções (2013); 11 novos; cinco atributos (fonte secundária, DQS) —
  https://www.dqsglobal.com/pt-br/blog/revisao-da-iso-27002-estas-sao-as-alteracoes
  - "37 medidas de segurança na seção "Controles organizacionais"."
  - "8 medidas de segurança na área do "Controle de pessoas"."
  - "14 medidas de segurança no domínio dos "Controles físicos"."
  - "34 medidas de segurança na área dos "Controles tecnológicos"."
  - "o conjunto de referência da versão atualizada da ISO 27002 compreende agora 93 controles"
  - "114 medidas de segurança (controles) em 14 seções"
  - "a ISO 27002 foi ampliada por 11 medidas de segurança adicionais na nova versão."
  - atributos: "cinco atributos com valores de atributos associados para cada medida"
- 93 × 114 e nomes dos 11 novos (fonte secundária, certificadora SGS) — https://www.sgs.com/en-et/news/2022/07/key-changes-in-iso-iec-27002-2022
  - "There are 93 controls in the 2022 edition versus 114 in the 2013 edition."
  - "Threat intelligence" / "Information security for use of cloud services" / "ICT readiness for business continuity" / "Physical security monitoring" / "Configuration management" / "Information deletion" / "Data masking" / "Data leakage prevention" / "Monitoring activities" / "Web filtering" / "Secure coding"
- Números dos 11 novos (fonte secundária, Advisera) — https://info.advisera.com/hubfs/27001Academy/27001Academy_FreeDownloads/Overview_of_New_Security_Controls_in_ISO_27002_EN.pdf
  - "5.7 Threat intelligence" / "5.23 Information security for use of cloud services" / "5.30 ICT readiness for business continuity"
  - "7.4 Physical security monitoring" / "8.9 Configuration management" / "8.10 Information deletion" / "8.11 Data masking"
  - "8.12 Data leakage prevention" / "8.16 Monitoring activities" / "8.23 Web filtering" / "8.28 Secure coding"
- Confirmação de 5.7, 5.23, 5.30, 7.4, 8.9 e "11 new controls" (ISACA) —
  https://www.isaca.org/resources/news-and-trends/newsletters/atisaca/2023/volume-7/a-guide-to-the-updated-iso-iec-27002-2022-standard-part-1
  - "include the addition and introduction of 11 new controls"
- Números dos controles de exemplo (5.1, 5.15, 5.24, 6.1, 6.3, 6.7, 7.1, 7.7, 7.14, 8.5, 8.7, 8.8, 8.13, 8.24) — fonte secundária
  (Open Security Architecture, que descreve cada controle com palavras próprias): https://www.opensecurityarchitecture.org/frameworks/iso-27002-2022
  - "7.7" "Rules for a clear desk and a clear screen" / "6.1" "Background screening before joining and during employment"
  - "8.24" "Using cryptography, including encryption and key management" / "8.13" "Information backup with regular restore tests"
  - "8.7" "Malware protection backed by user awareness" / "8.8" "Technical vulnerability management, including patching"
  - "5.15" "Access control policy and rules" / "7.14" "Removing data and software before equipment disposal or reuse"
- Declaração de Aplicabilidade: conteúdo (governo australiano, DEWR) —
  https://dewr.gov.au/download/13645/importance-your-statement-applicability-when-implementing-iso-27001/27361/document/pdf
  - "provide a rationale for the security controls that they have selected for implementation"
  - "justify their decision for candidate controls that have not been selected for implementation"
  - "will use your SoA when it comes time to be certified"
- ABNT NBR ISO/IEC 27002:2022 publicada no Brasil — https://convergenciadigital.com.br/seguranca/abnt-lana-nova-norma-tcnica-para-segurana-ciberntica-e-privacidade/
  - "foi concebida para ser usada por organizações de todos os tipos e tamanhos" (matéria de 04/10/2022 sobre a ABNT NBR ISO/IEC 27002:2022)
  - Título em português (catálogo normas.com.br, resultado de busca): "abnt nbriso iec27002 seguranca da informacao seguranca cibernetica e protecao a privacidade controles de seguranca da informacao"

## 11-gestao-de-riscos-e-incidentes

- ISO 31000:2018 — https://www.iso.org/standard/65694.html
  - "ISO 31000:2018 - Risk management — Guidelines"
  - "ISO 31000 is an international standard that provides principles and guidelines for risk management."
- Etapas do processo, P × I, faixas da matriz, respostas ao risco, residual e apetite (Guia de Gestão de Riscos do MGI) —
  https://www.gov.br/gestao/pt-br/acesso-a-informacao/estrategia-e-governanca/estrutura-de-governanca/citarc/guia_gr_mgi.pdf
  - "Processo de Gestão de Riscos (ISO 31000:2018 – Adaptado)"
  - "estabelecimento do contexto, identificação, análise, avaliação, tratamento de riscos"
  - "NÍVEL DE RISCO (NR) = Probabilidade (P) X Impacto (I)"
  - "Pequeno Moderado Alto Crítico" — "1 – 3 4 - 6 8 - 12 15 - 25"
  - "Assumir o risco, não adotar qualquer medida" / "Descontinuar a atividade que gera o risco"
  - "Adotar medidas para mitigar ou reduzir a probabilidade ou impacto"
  - "Compartilhar (ou transferir) parte do risco com outros atores (terceiros)"
  - "riscos sem controles internos aplicados" (inerente)
  - "riscos residuais, que expressam a situação real ao que o gestor está exposto"
  - "Apetite a Risco: nível de exposição a riscos considerado aceitável."
- SLE, ARO, ALE, EF, AV (Cedarville University, livro aberto) — https://publications.cedarville.edu/cedrus_press/invitation_to_cybersecurity/109/
  - "SLE = Asset Value x Exposure Factor"
  - "ALE = Single Loss Expectancy x Annualized Rate of Occurrence"
  - "The ARO is the expected annual frequency of the incident occurring."
  - "The exposure factor (EF) is the percentage of the asset’s value that will be compromised if the risk is realized."
- NIST SP 800-61 rev. 2 (2012), quatro fases — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r2.pdf
  - "preparation, detection and analysis, containment, eradication and recovery, and post-incident activity"
- NIST SP 800-61 rev. 3 (abril de 2025), substitui a rev. 2 — https://csrc.nist.gov/pubs/sp/800/61/r3/final
  - "Incident Response Recommendations and Considerations for Cybersecurity Risk Management: A CSF 2.0 Community Profile"
  - "April 2025" / "Supersedes: SP 800-61 Rev. 2 (08/06/2012)"
- Rev. 3: preparação × resposta — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf
  - "This publication supersedes SP 800-61r2 (Revision 2), Computer Security Incident Handling Guide"
  - "Fig. 2 shows a high-level incident response life cycle model based on the six CSF 2.0 Functions,"
  - "the preparation activities of Govern, Identify, and Protect are not part of the incident response itself"
  - "Incident response is shown in the top level of the figure: Detect, Respond, and Recover."
- NIST CSF 2.0 (26/02/2024), seis funções — https://nvlpubs.nist.gov/nistpubs/CSWP/NIST.CSWP.29.pdf
  - "February 26, 2024"
  - "The CSF Core Functions — GOVERN, IDENTIFY, PROTECT, DETECT, RESPOND, and RECOVER"
  - "GOVERN is in the center of the wheel because it informs how an organization will implement the other five Functions."
  - "The organization’s current cybersecurity risks are understood" (ID) / "Actions regarding a detected cybersecurity incident are taken" (RS)
  - "Assets and operations affected by a cybersecurity incident are restored" (RC)
- Governar é a função nova — https://www.nist.gov/news-events/news/2024/02/nist-releases-version-20-landmark-cybersecurity-framework
  - "along with CSF 2.0’s newly added Govern function."
- CTIR Gov (GSI) — https://www.gov.br/ctir/pt-br/assuntos/rfc-2350-1/rfc-2350
  - "CTIR Gov - Cyber Incident Prevention, Handling and Response Center of Brazilian Government."
  - "Networks belonging to the Brazilian Federal Public Administration." / "coordinates responses to cyber security incidents"
  - Ligação ao GSI: "Institutional Security Office (GSI)"
- ETIR — https://www.gov.br/cisc/pt-br/etir-as-a-service/implantacao-de-etir
  - "prestar serviços relacionados à segurança cibernética para o órgão ou a entidade da administração pública federal"
  - "deverão criar uma Equipe de Prevenção, Tratamento e Resposta a Incidentes Cibernéticos"
- Cadeia de custódia (CPP, art. 158-A, incluído pela Lei 13.964/2019) — https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2019/lei/l13964.htm
  - "Considera-se cadeia de custódia o conjunto de todos os procedimentos utilizados para manter e documentar a história"
- ISO/IEC 27037:2012 (confirmada em 2018) — https://www.iso.org/standard/44381.html
  - "which are identification, collection, acquisition and preservation of potential digital evidence"
- CVE — https://csrc.nist.gov/glossary/term/common_vulnerabilities_and_exposures
  - "A list of entries, each containing a unique identification number, a description, and at least one public reference"
  - "This list feeds the National Vulnerability Database (NVD)."
- CVSS v4.0 (novembro de 2023) — https://www.first.org/cvss/
  - "CVSS provides a way to capture the principal characteristics of a vulnerability"
  - "the initial release in November 2023"
- Faixas do CVSS v4.0 — https://www.first.org/cvss/v4.0/specification-document
  - "None 0.0" / "Low 0.1 - 3.9" / "Medium 4.0 - 6.9" / "High 7.0 - 8.9" / "Critical 9.0 - 10.0"
- Controle 8.8 da 27002 (gestão de vulnerabilidades técnicas): ver Open Security Architecture no capítulo 10.

## 12-lgpd-e-legislacao

LGPD, Lei 13.709/2018 — https://www.planalto.gov.br/ccivil%5F03/%5Fato2015-2018/2018/lei/L13709.htm
- Art. 5º, I: "informação relacionada a pessoa natural identificada ou identificável"
- Art. 5º, II: "convicção religiosa, opinião política, filiação a sindicato ou a organização de caráter religioso, filosófico ou político,"
  e "dado referente à saúde ou à vida sexual, dado genético ou biométrico, quando vinculado a uma pessoa natural;"
- Art. 5º, III: "dado anonimizado: dado relativo a titular que não possa ser identificado," "considerando a utilização de meios técnicos razoáveis e disponíveis na ocasião de seu tratamento;"
- Art. 5º, VI: "a quem competem as decisões referentes ao tratamento de dados pessoais"
- Art. 5º, VII: "que realiza o tratamento de dados pessoais em nome do controlador"
- Art. 5º, VIII (redação da Lei 15.352/2026): "encarregado: pessoa indicada pelo controlador e operador para atuar como canal de comunicação entre o controlador," "os titulares dos dados e a Agência Nacional de Proteção de Dados (ANPD);"
- Art. 5º, IX: "agentes de tratamento: o controlador e o operador;"
- Art. 6º, VII: "proteger os dados pessoais de acessos não autorizados" "e de situações acidentais ou ilícitas de destruição, perda, alteração, comunicação ou difusão;"
- Art. 6º, VIII: "adoção de medidas para prevenir a ocorrência de danos em virtude do tratamento de dados pessoais"
- Art. 6º, X: "demonstração, pelo agente, da adoção de medidas eficazes e capazes de comprovar a observância"
- Art. 12: "Os dados anonimizados não serão considerados dados pessoais para os fins desta Lei, salvo quando"
- Art. 41, § 2º, I: "aceitar reclamações e comunicações dos titulares, prestar esclarecimentos e adotar providências;"
- Art. 46: "Os agentes de tratamento devem adotar medidas de segurança, técnicas e administrativas aptas a proteger os dados pessoais"
- Art. 46, § 1º: "A autoridade nacional poderá dispor sobre padrões técnicos mínimos para tornar aplicável"
- Art. 46, § 2º: "As medidas de que trata o caput deste artigo deverão ser observadas desde a fase de concepção do produto"
- Art. 47 (resumo da página): segurança garantida por quem intervém em qualquer fase, inclusive após o término do tratamento.
- Art. 48: "O controlador deverá comunicar à autoridade nacional e ao titular a ocorrência de incidente de segurança"
- Art. 48, § 1º: "a descrição da natureza dos dados pessoais afetados;" / "as informações sobre os titulares envolvidos;" / "os riscos relacionados ao incidente;" / "os motivos da demora, no caso de a comunicação não ter sido imediata; e"
- Art. 48, § 2º, I: "ampla divulgação do fato em meios de comunicação; e"
- Art. 50: "regras de boas práticas e de governança que estabeleçam as condições de organização" (o caput usa "poderão")
- Art. 52, I: "advertência, com indicação de prazo para adoção de medidas corretivas"
- Art. 52, II: "II - multa simples, de até 2% (dois por cento) do faturamento da pessoa jurídica de direito privado, grupo ou conglomerado" … "limitada, no total, a R$ 50.000.000,00 (cinquenta milhões de reais) por infração;"
- Art. 52, III: "multa diária, observado o limite total a que se refere o inciso II"
- Art. 52, IV: "publicização da infração após devidamente apurada e confirmada a sua ocorrência"
- Art. 52, V e VI: "bloqueio dos dados pessoais a que se refere a infração até a sua regularização" / "eliminação dos dados pessoais a que se refere a infração"
- Art. 52, X a XII: "suspensão parcial do funcionamento do banco de dados a que se refere a infração" / "suspensão do exercício da atividade de tratamento dos dados pessoais a que se refere a infração" / "proibição parcial ou total do exercício de atividades relacionadas a tratamento de dados"
- Art. 52, § 3º: "O disposto nos incisos I, IV, V, VI, X, XI e XII do caput deste artigo poderá ser aplicado às entidades e aos órgãos públicos"
- Art. 55-A: "Art. 55-A. Fica criada a Agência Nacional de Proteção de Dados (ANPD), autarquia de natureza especial vinculada" (… "ao Ministério da Justiça e Segurança Pública")
  - Observação: na página da LGPD, a nota do art. 55-A diz "(Redação dada pela Lei nº 15.452, de 2026)", mas o link aponta para a L15352; a própria Lei 15.352 (abaixo) confirma que é ela que dá essa redação. Deve ser erro de digitação do Planalto.

Lei 15.352/2026 — https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15352.htm
- "25 de fevereiro de 2026"
- "Transforma cargos no âmbito do Poder Executivo federal; altera a Lei nº 13.709, de 14 de agosto de 2018"
- "Fica criada a Agência Nacional de Proteção de Dados (ANPD), autarquia de natureza especial vinculada ao Ministério" (art. 55-A, marcado "(NR)")

Resolução CD/ANPD nº 15/2024
- Página da ANPD — https://www.gov.br/anpd/pt-br/canais_atendimento/agente-de-tratamento/comunicado-de-incidente-de-seguranca-cis
  - "a comunicação à ANPD e ao(s) titular(es) deverá ser realizada pelo controlador no prazo de três (3) dias úteis"
  - "Resolução CD/ANPD nº 15, de 24 de abril de 2024 que Aprova o Regulamento de Comunicação de Incidente de Segurança"
  - "especialmente se envolverem dados em larga escala, sensíveis e de grupos vulneráveis" (crianças, adolescentes e idosos citados na página)
- Texto dos artigos — https://www.normasbrasil.com.br/norma/resolucao-15-2024_458235.html
  - Art. 6º: "A comunicação de incidente de segurança à ANPD deverá ser realizada pelo controlador no prazo de três dias úteis"
  - Art. 6º, § 1º: "O prazo a que se refere o caput será contado do conhecimento pelo controlador de que o incidente afetou dados pessoais."
  - Art. 6º, § 8º: "Os prazos constantes no caput e no § 3º deste artigo são contados em dobro para os agentes de pequeno porte"
  - Art. 9º: "A comunicação de incidente de segurança ao titular deverá ser realizada pelo controlador no prazo de três dias úteis"
  - Art. 10: "O controlador deverá manter o registro do incidente de segurança, inclusive daquele não comunicado à ANPD e aos titulares," "pelo prazo mínimo de cinco anos, contado a partir da data do registro,"

Marco Civil da Internet, Lei 12.965/2014 — https://planalto.gov.br/ccivil_03/_ato2011-2014/2014/lei/l12965.htm
- Art. 5º, VI: "o conjunto de informações referentes à data e hora de início e término de uma conexão à internet" … "sua duração e o endereço IP utilizado pelo terminal"
- Art. 5º, VIII: "o conjunto de informações referentes à data e hora de uso de uma determinada aplicação de internet" … "a partir de um determinado endereço IP."
- Art. 13: "Na provisão de conexão à internet, cabe ao administrador de sistema autônomo respectivo o dever de manter os" … "pelo prazo de 1 (um) ano, nos termos do regulamento."
- Art. 14: "Na provisão de conexão, onerosa ou gratuita, é vedado guardar os registros de acesso a aplicações de internet."
- Art. 15: "O provedor de aplicações de internet constituído na forma de pessoa jurídica e que exerça essa atividade de forma" … "pelo prazo de 6 (seis) meses, nos termos do regulamento."

Código Penal, art. 154-A e 154-B
- Lei 12.737/2012 (texto original) — https://www.planalto.gov.br/ccivil_03/_ato2011-2014/2012/lei/l12737.htm
  - "Dispõe sobre a tipificação criminal de delitos informáticos"
  - pena original: "detenção, de 3 (três) meses a 1 (um) ano, e multa."
  - § 1º: "Na mesma pena incorre quem produz, oferece, distribui, vende ou difunde dispositivo ou programa de computador com o intuito d"
  - § 3º: "Se da invasão resultar a obtenção de conteúdo de comunicações eletrônicas privadas, segredos comerciais ou industriais, informa"
  - Art. 154-B: "Nos crimes definidos no art. 154-A, somente se procede mediante representação, salvo se o crime é cometido c" … "contra a administração pública direta ou indireta de qualquer dos Poderes da União," "Estados, Distrito Federal ou Municípios ou contra empresas concessionárias de serviços públicos."
- Lei 14.155/2021 (redação atual) — https://planalto.gov.br/ccivil_03/_ato2019-2022/2021/lei/l14155.htm
  - "Invadir dispositivo informático de uso alheio, conectado ou não à rede de computadores,"
  - "Pena – reclusão, de 1 (um) a 4 (quatro) anos, e multa."
  - § 2º: "Aumenta-se a pena de 1/3 (um terço) a 2/3 (dois terços) se da invasão resulta prejuízo econômico."
  - § 3º: "Pena – reclusão, de 2 (dois) a 5 (cinco) anos, e multa."

Política Nacional de Segurança da Informação
- Decreto 9.637/2018 (revogado) — https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/decreto/d9637.htm
  - "Fica instituída a Política Nacional de Segurança da Informação - PNSI, no âmbito da administração pública federal,"
  - A página indica revogação pelo Decreto nº 12.572, de 2025.
- Decreto 12.572/2025 — https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12572.htm
  - "Institui a Política Nacional de Segurança da Informação e dispõe sobre a governança da segurança da informação"
  - "Fica instituída a Política Nacional de Segurança da Informação, no âmbito da administração pública federal"
  - "assegurar a disponibilidade, a integridade, a confidencialidade e a autenticidade da informação"
  - Art. 2º: "dos dados, dos ativos de informação e dos processos organizacionais" / "do ambiente físico e eletrônico que contenha ativos de informação" / "do pessoal envolvido no ciclo de vida da informação"
  - Art. 12, I, revoga "o Decreto nº 9.637, de 26 de dezembro de 2018"
  - Art. 6º: "o Comitê Gestor da Segurança da Informação" (instituído pelo GSI)
- Decreto 12.573/2025 — https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2025/Decreto/D12573.htm
  - "Institui a Estratégia Nacional de Cibersegurança."
  - "Fica instituída a Estratégia Nacional de Cibersegurança – E-Ciber, estruturada nos seguintes eixos temáticos:"
  - Data (4 de agosto de 2025) vista no título do resultado de busca do TSE: https://sintse.tse.jus.br/documentos/2025/Ago/5/diario-oficial-da-uniao-secao-1/decreto-no-12-573-de-4-de-agosto-de-2025-institui-a-estrategia-nacional-de-ciberseguranca

## Contas (python3 -I)

- Exemplo do capítulo 11: SLE = 200.000 × 0,25 = 50.000; ALE = 50.000 × 0,5 = 25.000; com ARO 0,1: ALE = 5.000; ganho = 25.000 − 5.000 − 10.000 = 10.000.
- S101: SLE = 80.000 × 0,4 = 32.000; ALE = 32.000 × 3 = 96.000; distratores 32.000 / 3 = 10.666,67; 80.000 × 3 = 240.000; 32.000 × 0,4 = 12.800.
- Matriz: 4 × 5 = 20 (crítico); S106: 3 × 4 = 12 (alto); 3 + 4 = 7 (distrator).
- Capítulo 10: 37 + 8 + 14 + 34 = 93; novos 3 + 1 + 7 = 11.

## Não confirmado

- Nome em português da cláusula 7 da 27001 na tradução ABNT: o capítulo diz "Apoio (suporte)". O texto da ABNT não foi lido (norma paga); o blog consultado usa "Suporte". As outras cláusulas seguem a tradução comum.
- Ano da tradução ABNT NBR ISO/IEC 27001 correspondente à 2022: não conferido (a página do catálogo não abriu). O capítulo só cita a ABNT NBR ISO/IEC 27002:2022.
- Ligação PDCA × cláusulas 4 a 10: é didática (não é texto da norma); o capítulo avisa isso.
- Coluna "Ideia" da tabela dos 11 controles novos e os exemplos (CFTV, CPF mascarado): explicação própria, não trecho da norma.
- Ciclo de gestão de vulnerabilidades em 5 passos (inventariar, varrer, priorizar, corrigir, verificar) e "testar o patch antes": organização didática do escritor, sem fonte única; nenhum número ou prazo envolvido.
- (Resolvido na revisão R2) Resolução CD/ANPD nº 15/2024: os artigos 5º, 6º, 9º e 10 foram reconferidos na reprodução do DOU de 26/04/2024 (ver "Revisão R2" abaixo).
- Nota do Planalto no art. 55-A da LGPD cita "Lei nº 15.452, de 2026"; o texto da Lei 15.352/2026 confirma a mesma redação. Tratado como erro de digitação.

## Revisão R2 (2026-12-15) — fontes novas e reconferidas

- Resolução CD/ANPD nº 15/2024, texto do DOU (seção 1, 26/04/2024, reproduzido pelo TSE) —
  https://sintse.tse.jus.br/documentos/2024/Abr/26/diario-oficial-da-uniao-secao-1/autoridade-nacional-de-protecao-de-dados-resolucao-no-15-de-24-de-abril-de-2024-aprova-o-regulamento
  - Art. 6º: "A comunicação de incidente de segurança à ANPD deverá ser realizada pelo controlador no prazo de três dias úteis"
  - Art. 6º, § 1º: "O prazo a que se refere o caput será contado do conhecimento pelo controlador de que o incidente afetou dados pessoais."
  - Art. 6º, § 8º: "Os prazos constantes no caput e no § 3º deste artigo são contados em dobro para os agentes de pequeno porte"
  - Art. 10: "à ANPD e aos titulares, pelo prazo mínimo de cinco anos, contado a partir da data do registro,"
  - Art. 5º: "I - dados pessoais sensíveis;" / "II - dados de crianças, de adolescentes ou de idosos;" / "VI - dados em larga escala."
- Lei 15.352/2026 (reconferida) — https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2026/Lei/L15352.htm
  - "LEI Nº 15.352, DE 25 DE FEVEREIRO DE 2026"; art. 55-A: "Fica criada a Agência Nacional de Proteção de Dados (ANPD), autarquia de natureza especial"
  - A lei altera os arts. 5º (VIII e XIX), 55-A e 55-C e o título do capítulo IX da LGPD; não mexe nos arts. 48 e 52.
- Decretos 12.572 e 12.573 (reconferidos) — https://www.planalto.gov.br/ccivil_03/_ato2023-2026/2025/decreto/d12572.htm e https://www.planalto.gov.br/ccivil_03/_Ato2023-2026/2025/Decreto/D12573.htm
  - "DECRETO Nº 12.572, DE 4 DE AGOSTO DE 2025"; art. 12: "Ficam revogados:" / "I - o Decreto nº 9.637, de 26 de dezembro de 2018"
  - art. 6º: "O Gabinete de Segurança Institucional instituirá," … "o Comitê Gestor da Segurança da Informação"
  - "DECRETO Nº 12.573, DE 4 DE AGOSTO DE 2025"; "Fica instituída a Estratégia Nacional de Cibersegurança – E-Ciber"
- LGPD, Marco Civil e Lei 14.155/2021 (reconferidos no Planalto): art. 52, II e § 3º; arts. 13 e 15 da Lei 12.965 ("pelo prazo de 1 (um) ano" / "pelo prazo de 6 (seis) meses"); art. 154-A: "Pena – reclusão, de 1 (um) a 4 (quatro) anos, e multa." e § 3º "Pena – reclusão, de 2 (dois) a 5 (cinco) anos, e multa."
- Fim da transição da ISO/IEC 27001:2013 (órgão de acreditação irlandês INAB, que segue o IAF MD 26) —
  https://www.inab.ie/inab-documents/notifications/transition-requirements-for-iso-27001-2022.pdf
  - "CBs must have completed transitioning their clients by 31st October 2025."
  - "As INAB intends to follow exactly the transition arrangements as outlined in IAF MD 26"
- ISO/IEC 27701:2025 (reconferida) — https://www.iso.org/standard/27701 — "Edition 2, 2025"; "Yes, as it is an independent management system standard (MSS)."
- NIST SP 800-61 rev. 3 (reconferida) — https://csrc.nist.gov/pubs/sp/800/61/r3/final — "Date Published: April 2025"; "Supersedes: SP 800-61 Rev. 2 (08/06/2012)"
- CVSS v4.0, faixas (reconferidas) — https://www.first.org/cvss/v4.0/specification-document — Tabela 22: "High 7.0 - 8.9" / "Critical 9.0 - 10.0"
- Risco residual não chega a zero — https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-30.pdf (NIST SP 800-30, edição de 2002)
  - "Because the elimination of all risk is usually impractical or close to impossible, it is the"
  - "the implemented controls may lower the risk level but not eliminate the risk."
  - O Guia do MGI (já citado) não traz essa frase; o capítulo 11 passou a dizer "na prática não chega a zero" e a citar o NIST.
- Nome do CTIR Gov em português — https://www.gov.br/ctir/pt-br/assuntos/rfc-2350/rfc2350-ctirgov.txt
  - "CTIR Gov - Centro de Prevenção, Tratamento e Resposta a Incidentes Cibernéticos de Governo"
- Contagem 37/8/14/34: procurei fonte oficial ou pública de órgão (gov.br, TCU) e não achei; continua com as fontes secundárias DQS e SGS (certificadoras). A norma é paga.

## 13 — Implantação: fatores de sucesso, seleção de controles, contingência e ISO 27011 (edital 4.1)

Conferido em 15/12/2026.

- ISO/IEC 27011 = ITU-T X.1051, baseada na 27002, para organizações de telecomunicações — página da recomendação na UIT — https://www.itu.int/ITU-T/recommendations/rec.aspx?lang=en&rec=12845 — "Code of practice for Information security controls based on ISO/IEC 27002 for telecommunications organizations"; "provides an implementation baseline of information security controls within telecommunications organizations"; equivalente "ISO/IEC 27011:2016 (Common)"; edição de 06/2023 "In force".
- Fatores críticos de sucesso (lista da ISO 17799/27002:2005) — Foster, Lazarenko, Hawking e Stein, ICEIS 2007 — https://www.scitepress.org/PublishedPapers/2007/23800/23800.pdf — "establishing information security policies and clear objectives"; "a good understanding of the information security requirements, risk assessment, and risk management"; "providing appropriate awareness, training, and education for staff"; "provision to adequately fund information security management activities"; "implementation of a measurement system". Fonte secundária: a norma é paga. O comprometimento visível da direção e a compatibilidade com a cultura vêm do mesmo trecho da norma, que não li na íntegra (Doutrina).
- Seleção de controles: três fontes de requisitos (riscos; legais, regulatórios e contratuais; princípios e objetivos do negócio), Anexo A como conferência e Declaração de Aplicabilidade — Doutrina, com base na estrutura da ISO/IEC 27001 já descrita no capítulo 10 (cláusula 6.1.3). Sem trecho literal novo.
- Plano de contingência, NIST SP 800-34 Rev. 1 — https://csrc.nist.gov/pubs/sp/800/34/r1/upd1/final — "This publication assists organizations in understanding the purpose, process, and format of information system" (contingency plans). As sete etapas e os tipos de site (quente, morno, frio) são Doutrina: o resumo do NIST não lista as etapas, e o texto integral não foi lido nesta sessão.
- Glossário do GSI (URL em "Fontes usadas em mais de um capítulo") — "PLANO DE CONTINUIDADE DE NEGÓCIOS EM SEGURANÇA DA INFORMAÇÃO"; "PLANO DE GESTÃO DE INCIDENTES": "plano de ação claramente definido e documentado, para ser usado em caso de incidente". Não há verbete "plano de contingência".

## 14 — Golpes na internet (edital 4.3)

- Cartilha de Segurança para Internet, livro, cap. 2 e 3 (URL em "Fontes usadas em mais de um capítulo"):
  - Furto de identidade (p. 6) — "O furto de identidade, ou identity theft, é o ato pelo qual uma pessoa tenta se passar por outra,"; "A melhor forma de impedir que sua identidade seja furtada é evitar que o impostor tenha acesso aos seus dados"
  - Antecipação de recursos (p. 7) — "é aquela na qual um golpista procura induzir uma pessoa a fornecer informações confidenciais ou a realizar um pagamento adiantado,"; "O Golpe da Nigéria (Nigerian 4-1-9 Scam) é um dos tipos de fraude de antecipação de recursos mais conhecidos"
  - Comércio eletrônico (p. 12 a 14) — "Golpes de comércio eletrônico são aqueles nos quais golpistas, com o objetivo de obter vantagens financeiras,"; "o golpista cria um site fraudulento, com o objetivo específico de enganar os possíveis clientes"; "Golpistas criam sites fraudulentos e os utilizam para anunciar produtos nos sites de compras coletivas"; "um comprador ou vendedor age de má-fé"
  - Boato (p. 15) — "Um boato, ou hoax, é uma mensagem que possui conteúdo alarmante ou falso"; danos: "comprometer a credibilidade e a reputação de pessoas ou entidades referenciadas na mensagem;"; "conter códigos maliciosos;"
  - Exploração de vulnerabilidades (p. 18) — "Um ataque de exploração de vulnerabilidades ocorre quando um atacante, utilizando-se de uma vulnerabilidade,"
- Definição de vulnerabilidade — fascículo Computadores — https://cartilha.cert.br/guardiao/fasciculo-computadores-egc.pdf — "Vulnerabilidade é uma falha no projeto, na implementação ou na configuração de programas, serviços ou dispositivos."; "Configure atualizações automáticas"
- Exploit e dia zero — Glossário do GSI — "técnicas, programas ou parte de programas maliciosos, projetados para explorar uma vulnerabilidade"; "EXPLORAÇÃO DE DIA ZERO"
- Doutrina, sem trecho literal: sinais de furto de identidade, variações da antecipação de recursos (loteria, herança, emprego), coluna "como se proteger" da tabela de comércio eletrônico, outros danos do boato (sobrecarga e descrédito de avisos verdadeiros).

## 15 — Outros riscos e mecanismos de segurança (edital 4.3)

- Cartilha, livro, cap. 6 "Outros riscos":
  - Códigos móveis (6.2) — "Códigos móveis são utilizados por desenvolvedores para incorporar maior funcionalidade"; Java: "podem conter falhas de implementação e permitir que um programa Java hostil viole a segurança do computador."; JavaScript: "assim como outros scripts Web, podem ser usados para causar violações de segurança em computadores."; ActiveX: "Ao aceitar o certificado, o componente é executado e pode efetuar qualquer tipo de ação"
  - Pop-up (6.3) — "Janelas de pop-up são aquelas que aparecem automaticamente e sem permissão"
  - Plug-ins (6.4) — "Plug-ins, complementos e extensões são programas geralmente desenvolvidos por terceiros"
  - Links patrocinados (6.5) — "Um anunciante que queira fazer propaganda de um produto ou site paga para o site de busca"
  - Banners (6.6) — "podem obter rendimentos extras alugando espaço em suas páginas para serviços de publicidade"; malvertising
  - Compartilhamento de recursos — "o compartilhamento de recursos também pode representar riscos e necessitar de alguns cuidados especiais"
- Compartilhamento, firewall, antimalware — fascículo Computadores (URL acima) — "Desabilite opções de compartilhamento, caso não as use"; "compartilhe pelo tempo mínimo necessário"; "não aceite pedidos de compartilhamento ou conexões de estranhos"; "O firewall protege seu computador contra ataques vindos pela rede."; "Ferramentas antivírus (antimalware) podem ajudar a detectar uma infecção, preveni-la e/ou remover malware do computador."
- Mecanismos de segurança: os nomes das seções do cap. 7 da Cartilha (política de segurança, notificação de incidentes e abusos, contas e senhas, criptografia, cópias de segurança, registro de eventos, ferramentas antimalware, firewall pessoal, filtro antispam) vieram do sumário do livro; o corpo do capítulo 7 não veio no texto extraído.
- RESOLVIDO em 22/12/2026: a seção 6.7 (P2P), 7.6 (logs) e 7.9 (filtro antispam) foram conferidas no livro da Cartilha 4.0 (2012); trechos na seção "Revisão 2026-12-22" no fim deste arquivo.

## Revisão 2026-12-22 (passo 2, Sonnet)

Tudo abaixo foi aberto em 22/12/2026 (curl; texto integral extraído com pdftotext ou limpeza do HTML). O que não abriu está marcado.

### Capítulo 06 — Resolução CG ICP-Brasil 211/2024 e 221/2026 (fonte OFICIAL do ITI)
- Texto compilado da Res. 211 — https://repositorio.iti.gov.br/resolucoes/Resolucao211_pauta_modernizante_compilada.htm (a lista oficial https://www.gov.br/iti/pt-br/assuntos/legislacao/resolucoes aponta para ele, marca "Em vigor" e "Alterada por: Resolução nº 221").
  - Art. 3º: "Ficam extintos os seguintes tipos de certificado digital no âmbito da ICP-Brasil: I – certificado de assinatura dos tipos A1 e A2; e II – certificado de sigilo dos tipos S1, S2, S3 e S4."
  - Art. 13: "Os certificados digitais dos tipos A1, A2, A3, A4, S1, S2, S3, S4, T3 e T4 [...] poderão ser emitidos e utilizados na cadeia de certificação V5 durante toda a sua vigência, até 02 de março de 2029."
  - Art. 14 (redação da Res. 221): "Poderão ser emitidos certificados digitais dos tipos A1 e A3 na cadeia V10 da AC Raiz da ICP-Brasil até 31 de março de 2027 para uso restrito em aplicações específicas."
  - Art. 10 (DOC-ICP-04, item 1.1.5 a 1.1.9): 10 tipos (A3, A4, SE-S, SE-H, T3, T4, AE-S, AE-H, A CF-e-SAT, OM-BR); "Certificados do tipo A3 e A4 são certificados de assinatura e devem ser emitidos exclusivamente para pessoas físicas."; SE-S e SE-H "apenas para pessoas jurídicas"; T3 e T4 "somente devem ser emitidos para equipamentos das Autoridades de Carimbo do Tempo"; AE-S e AE-H "para equipamentos, servidores, aplicações e dispositivos IOT".
- Res. CG 221, de 11/12/2026 — https://repositorio.iti.gov.br/resolucoes/Resolucao221_altera_Resolucao_211.htm — "Art. 14. Poderão ser emitidos certificados digitais dos tipos A1 e A3 na cadeia V10 da AC Raiz da ICP-Brasil até 31 de março de 2027 para uso restrito em aplicações específicas." NR; "Esta Resolução entra em vigor na data de sua publicação." (a página da lista oficial informa publicação no D.O.U. de 11/12/2026). Isso RESOLVE a pendência "datas de transição da Res. 211" (antes só em fonte secundária) e corrige a data antiga (31/12/2026).
- DOC-ICP-04 v8.3 (texto oficial, ITI) — https://www.gov.br/iti/pt-br/assuntos/legislacao/resolucoes/resolucoes-old/Resolucao179_DOCICP04_8.3_compilada.pdf — Tabela 6 (redação da Res. 212/2025): "A3, SE-H, AE-H e T3 | 5"; "SE-S e AE-S | 1". Por isso o capítulo diz "A3: até 5 anos". O "A1: 1 ano" é regra anterior à Res. 211 (A1 não está mais na tabela).
- Lei 14.063/2020, art. 5º (Planalto, texto integral baixado) — https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm — § 2º: "É obrigatório o uso de assinatura eletrônica qualificada: I - nos atos assinados por chefes de Poder, por Ministros de Estado ou por titulares de Poder ou de órgão constitucionalmente autônomo de ente federativo; [...] III - nas emissões de notas fiscais eletrônicas, com exceção daquelas cujos emitentes sejam pessoas físicas ou Microempreendedores Individuais (MEIs), situações em que o uso torna-se facultativo; IV - nos atos de transferência e de registro de bens imóveis, ressalvado o disposto na alínea "c" do inciso II do § 1º deste artigo". Sem nota de alteração posterior no texto compilado.

### Capítulo 04 — Criptografia pós-quântica (NIST IR 8547 FINAL)
- NIST IR 8547, Transition to Post-Quantum Cryptography Standards, versão final de outubro de 2026 — https://nvlpubs.nist.gov/nistpubs/ir/2026/NIST.IR.8547.pdf (página: https://csrc.nist.gov/pubs/ir/8547/final; histórico: "11/12/24: IR 8547 (Draft)"; "10/27/26: IR 8547 (Final)"). Trechos: "NIST will deprecate quantum-vulnerable public-key cryptography after 2030 and disallow its use under NIST standards and guidelines after 2035."; "NIST will instead deprecate all quantum-vulnerable digital signature algorithms after 2030 and disallow their use [...] after 2035."; "NIST recommends using ML-KEM-768 as the default parameter set"; "the algorithm HQC was selected for standardization"; "NIST is developing a FIPS that specifies a digital signature algorithm derived from FALCON"; "NIST does not expect to need to transition away from these standards [symmetric] as part of the PQC migration."; nota 4: "The SHA-1 hash function is currently deprecated for all remaining technical applications and will be disallowed for use in FIPS-validated cryptographic modules after 2030." A versão anterior do capítulo dizia "rascunho; 112 bits depreciados em 2030"; o final trata TODOS como depreciados em 2030 e proibidos em 2035.
- FIPS 203, 204 e 205 (13/08/2024) e níveis ML-KEM-512/768/1024: conferidos na Tabela 5 do IR 8547 final.

### Capítulo 10 — normas
- ISO/IEC 27000:2026 — https://www.boutique.afnor.org/en-gb/standard/iso-iec-270002026/information-security-cybersecurity-and-privacy-protection-information-secur/xs147630/601691 (FONTE SECUNDÁRIA, catálogo da AFNOR): título "Information security, cybersecurity and privacy protection — Information security management systems — Overview", publicação em julho de 2026, lista a ISO/IEC 27000:2018 como "Replaced standards". A página da ISO (iso.org/standard/73906.html) devolveu bloqueio do Cloudflare e não foi aberta (NÃO contornado). Por isso o capítulo diz "nova edição em julho de 2026, segundo a AFNOR" e as questões falam em "27000:2018".
- ISO/IEC 27005: continua a 4ª edição de 2022 (busca em 22/12/2026: nenhum registro de edição nova publicada; projeto de revisão proposto em jul/2026). Fonte secundária (catálogos); página da ISO não abriu.
- ISO 22301:2019 + Amd 1:2024 (mudança climática) segue a edição em uso; há rascunho de comitê para nova edição (iso.org/standard/93606.html, aparece só em busca, não abri); NÃO conferi se a nova edição já foi publicada.
- ISO/IEC 27011:2024 = ITU-T X.1051 (texto idêntico), 3ª edição, março de 2024, substitui a 27011:2016 — ITU, https://www.itu.int/ITU-T/recommendations/rec.aspx?lang=en&rec=15559 (resultado de busca; página do ITU não aberta por mim).
- 27002:2013, 14 capítulos — Wikipedia (SECUNDÁRIA) https://en.wikipedia.org/wiki/ISO/IEC_27002 : "These are followed by 14 main chapters: Information Security Policies; Organization of Information Security; Human Resource Security; Asset Management; Access Control; Cryptography; Physical and environmental security; Operation Security [...]; Communication security [...]; System acquisition, development and maintenance [...]; Supplier relationships [...]; Information security incident management [...]; Information security aspects of business continuity management [...]; Compliance". A coluna "onde está em 2022" da tabela do capítulo é correspondência APROXIMADA feita pelo revisor com os nomes dos controles de 2022 (DOUTRINA); a correspondência oficial está na própria norma (paga, não consultada).
- Lista dos 93 controles de 2022 (nomes e numeração 5.1–5.37, 6.1–6.8, 7.1–7.14, 8.1–8.34 = 37+8+14+34 = 93) — isms.online (SECUNDÁRIA), https://www.isms.online/iso-27001/annex-a-2013 (os links internos annex-a-2022/5-9-inventory-of-information-other-associated-assets-2022 … 8-34-protection-information-systems-during-audit-testing-2022). Conferem com os exemplos do capítulo (5.15, 5.24, 6.1, 6.3, 6.7, 7.1, 7.7, 7.14, 8.5, 8.7, 8.8, 8.13, 8.24) e com os 11 novos (5.7, 5.23, 5.30, 7.4, 8.9, 8.10, 8.11, 8.12, 8.16, 8.23, 8.28).

### Capítulos 02, 13 — NIST
- NIST SP 800-83 (2005), "Guide to Malware Incident Prevention and Handling" — https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-83.pdf — "Polymorphism is a particularly robust form of self-encryption."; "The idea behind metamorphism is to alter the content of the virus itself"; "A stealth virus uses various techniques to conceal the characteristics of an infection." (a Rev. 1 de 2013 NÃO tem esses trechos: a busca por "polymorph" nela deu vazio; por isso o capítulo cita a edição de 2005).
- NIST SP 800-34 Rev. 1 — https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-34r1.pdf — sete etapas conferidas (lista numerada de 1 a 7 no resumo executivo do guia): "Develop the contingency planning policy statement"; "Conduct the business impact analysis (BIA)"; "Identify preventive controls"; "Create contingency strategies"; "Develop an information system contingency plan"; "Ensure plan testing, training, and exercises"; "Ensure plan maintenance". DRP (2.2.6): "A DRP is an information system-focused plan designed to restore operability of the target system, application, or computer facility infrastructure at an alternate site after an emergency." Sites (3.4.3): "Cold Sites are typically facilities with adequate space and infrastructure (electric power, telecommunications connections, and environmental controls) to support information system recovery activities."; "Warm Sites are partially equipped office spaces that contain some or all of the system hardware, software, telecommunications, and power sources."; "Hot Sites are facilities appropriately sized to support system requirements and configured with the necessary system hardware, supporting infrastructure, and support personnel."; espelhado = variação (mirrored site).
- NIST SP 800-61 Rev. 3 (abril de 2025) — https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-61r3.pdf — "Supersedes NIST SP 800-61r2 (August 2012)"; "Govern, Identify, and Protect help organizations prevent some incidents, prepare to handle incidents [...]"; "Detect, Respond, and Recover help organizations discover, manage, prioritize, contain, eradicate, and recover from cybersecurity incidents". Conferido de novo.

### Capítulos 14 e 15 — Cartilha do CERT.br, livro versão 4.0 (2012)
- https://cartilha.cert.br/livro/cartilha-seguranca-internet.pdf (texto integral extraído; citações dos capítulos 14 e 15 conferidas por script, normalizadas sem acento: todas presentes, exceto as do fascículo Computadores, conferidas no PDF do fascículo https://cartilha.cert.br/guardiao/fasciculo-computadores-egc.pdf).
- 6.1 Cookies: "Cookies são pequenos arquivos que são gravados em seu computador quando você acessa sites na Internet e que são reenviados a estes mesmos sites quando novamente visitados."; "Um cookie pode ser temporário (de sessão) [...] ou permanente (persistente)"; "primário (first-party) [...] ou de terceiros (third-party)"; riscos "Compartilhamento de informações", "Exploração de vulnerabilidades", "Autenticação automática", "Coleta de informações pessoais", "Coleta de hábitos de navegação"; prevenção: "Não é indicado bloquear totalmente o recebimento de cookies"; "configure para que os cookies sejam apagados assim que o navegador for fechado"; "configure para não aceitar cookies de terceiros"; "utilize opções de navegar anonimamente, quando usar computadores de terceiros". (Cookies faltavam no capítulo 15 e estão no item 4.3 do edital da PGE-RS: "Outros riscos: Cookies, Códigos móveis, ...".)
- 6.7 P2P: riscos "Acesso indevido", "Obtenção de arquivos maliciosos", "Violação de direitos autorais"; exemplos "Kazaa, Gnutella e BitTorrent". "Consumir banda" (alternativa da S143) NÃO está na Cartilha: é doutrina e só aparece como alternativa que NÃO é a resposta.
- 7.6 Logs: "Log é o registro de atividade gerado por programas e serviços de um computador"; "detectar o uso indevido do seu computador". 7.9 Filtro antispam: "Os filtros antispam já vêm integrado à maioria dos Webmails e programas leitores de e-mails e permite separar os e-mails desejados dos indesejados (spams)." (concordância como está no livro)

### Capítulos 03, 12 — conferidos de novo
- OWASP Top 10:2025, A05 Injection — https://top10.owasp.org/2025/A05_2025-Injection/ — "Injection falls two spots from #3 to #5 in the ranking"; "Injection includes Cross-site Scripting (high frequency/low impact) with more than 30k CVEs and SQL Injection"; CWE-79 listado na categoria.
- LGPD compilada (Planalto, texto integral baixado) — https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm — art. 52 conferido (incisos I a XII, § 3º "I, IV, V, VI, X, XI e XII"); única lei de 2026 citada no compilado: Lei 15.352/2026.
- CVSS: https://www.first.org/cvss/ diz "CVSS is currently at version 4.0" (22/12/2026); faixas na tabela 22 da especificação v4.0 (https://www.first.org/cvss/v4.0/specification-document).

### Ainda NÃO verificado nesta revisão
- ISO/IEC 27000:2026, 27005, 22301 (nova edição) e 27011:2024: página da própria ISO bloqueada (Cloudflare); só catálogos e buscas.
- Texto da ISO/IEC 27002:2013/2022 e a tabela oficial de correspondência 2013 → 2022 (norma paga).
- Ano da tradução ABNT NBR ISO/IEC 27001 correspondente à 2022: continua não conferido (o capítulo só cita a ABNT NBR ISO/IEC 27002:2022).
- Nome comercial/ano de WPA3 (2018): só fonte anterior; não reaberto. (A validade do A1 foi confirmada depois, no DOC-ICP-04.)

## Questões novas e complemento (22/12/2026)

- S148 a S152 (cookies, cap. 15): só o texto da Cartilha do CERT.br 6.1, já registrado acima. Capítulo não alterado.

## Correções da auditoria de 22/12/2026 (acesso em 22/12/2026)

- **Prova do cargo** (PGE-RS 2021, Analista de Informática, Fundatec), Q31, Q32 e Q35, e discursiva (Scrum) —
  https://arquivos.qconcursos.com/prova/arquivo_prova/86091/fundatec-2021-pge-rs-analista-de-informatica-prova.pdf
- **Gabarito definitivo** (Q31 E, Q32 C, Q35 A; Analista Jurídico Q17 anulada; Técnico Administrativo Q36 D; Técnico
  em Informática Q24 B e Q36 C) — https://www.pge.rs.gov.br/upload/arquivos/202202/17085257-626-edital-02-2022-gabaritos-definitivos.pdf
- **Provas dos outros cargos** (só formato e tema; nada copiado) — https://eticaconcursos.com.br/provas/arquivos/prova/
  (`fundatec-2021-pge-rs-tecnico-em-informatica-prova.pdf`, `...-tecnico-administrativo-...`, `...-analista-juridico-...`).
  A discursiva do Técnico em Informática pede definição e prevenção de golpes, entre eles phishing e boato.
- **Edital 01/2021**, item 4 (programa de Segurança) e item 1.17 do Analista Jurídico (LAI) — cópia do Diário Oficial de
  15/10/2021 — https://dhg1h5j42swfq.cloudfront.net/2021/10/15085228/doe_2021-10-15-paginas-7-47-2.pdf
- **Áreas da ISO/IEC 27002:2005 (cap. 10, questões S091, S094, S099)** — TCU, "Boas Práticas em Segurança da
  Informação", 4ª ed., 2012, itens 4.4 a 4.14 (publicação oficial do TCU, reprodução permitida com a fonte; cópia no
  portal do TCE-TO) — https://www.tceto.tc.br/profissaogestor/images/governancaTI/2511466.pdf — "A NBR ISO/IEC 27002,
  versão 2005, está dividida em 11 seções"; 4.8 "funcionários, fornecedores e terceiros compreendam suas
  responsabilidades"; 4.9 "áreas seguras" e "segurança de equipamentos". É resumo de órgão público, não a norma (paga).
- **Serviços de segurança e Diffie-Hellman** — RFC 4949 — https://www.rfc-editor.org/rfc/rfc4949.txt — "security
  service: A processing or communication service that is provided by a system to give a specific kind of protection to
  system resources"; "without additional mechanisms to authenticate each party to the other, a protocol based on the
  algorithm may be vulnerable to a man-in-the-middle attack". A coluna "mecanismo típico" da tabela do cap. 1 é
  didática, não vem da RFC.
- **PKIX** — RFC 5280 — https://www.rfc-editor.org/rfc/rfc5280.txt — "the Public-Key Infrastructure using X.509 (PKIX)
  specifications".
- **SPF e DKIM** — https://www.rfc-editor.org/rfc/rfc7208.txt e https://www.rfc-editor.org/rfc/rfc6376.txt
- **Spam, prevenção de phishing (2.3), pharming (2.3.1), malware (4.8), ataques (3.2 a 3.8)** — Cartilha do CERT.br,
  livro — https://cartilha.cert.br/livro/cartilha-seguranca-internet.pdf — a linha "como prevenir" de cada ataque junta a
  prevenção geral (3.8) e os mecanismos; para scan, desfiguração e falsificação de e-mail ela é dedução didática das
  causas que a Cartilha descreve, não lista literal dela.
- **Validade do A1 (até 1 ano) e do A3 (até 5 anos) antes da Res. 211** — DOC-ICP-04 v8.1, Tabela 6 (ITI) —
  https://www.gov.br/iti/pt-br/assuntos/legislacao/resolucoes/resolucoes-old/resolucao179_doc-icp-04_compilada.pdf
- **Doutrina / fonte secundária**, marcada no texto: ciclo de vida em quatro momentos, controles físicos, lógicos e
  administrativos, escala pública a confidencial (cap. 1) e fatores críticos de sucesso (cap. 13, artigo de 2007).
