# Revisão independente da Apostila 07 (Redes de Computadores)

Data: 15/12/2026. Dois revisores (Opus) que não escreveram o material, cada um com metade da apostila.

Resultado geral: **0 divergências** nas 120 questões resolvidas às cegas; **8 correções** (3 na primeira
metade, 5 na segunda). Depois da revisão, a posição da resposta certa foi sorteada de novo para não formar
sequência (2 de cada posição por capítulo), sem mudar o texto de nenhuma alternativa.


## Revisão R1 — Apostila 07 (Redes de Computadores), capítulos 01 a 06 e questões N001 a N060

Data: 15/12/2026
Revisor: R1 (independente; não escreveu o material)

### Como foi feita

1. **Questões às cegas.** Abri só `cegas.json` (sem gabarito) e resolvi as 60 questões. Refiz todas as contas em `python3 -I`, com o módulo `ipaddress` para sub-redes (script: `work07/rev-R1/py/contas.py`). Em cada questão conferi que as outras quatro alternativas são falsas e que não há segunda leitura razoável. Gravei `minhas-respostas.json` antes de abrir qualquer gabarito.
2. **Comparação** com `questoes.json` (só leitura).
3. **Comentários.** Li os 60 e conferi cada afirmação contra o capítulo e contra `fontes-A.md` / `fontes-B.md`. Nenhum cita posição ou letra.
4. **Capítulos.** Li os 6 inteiros. Refiz em Python todas as contas dos exemplos (malha de 6 nós, store-and-forward 3,6 ms, atrasos da figura, Nyquist 6 e 12 kb/s, Shannon 29,9 kb/s, encapsulamento 546 bytes, 64/1518/1522 bytes, fragmentação 0/185/370, 172.20.100.200/20, /27 da Prefeitura de Pelotas, VLSM 192.168.50.0/24, sumarização 172.16.8.0/21). Conferi números, padrões e nomes com fontes abertas via WebFetch.
5. **Esquemas.** Extraí os 16 SVG dos 6 capítulos, renderizei em PNG (`work07/rev-R1/png/`) e olhei cada imagem. Nenhum texto cortado, sobreposto ou errado. As escalas conferem: bits do cabeçalho IPv4, régua 0-255 do VLSM e espectro dos canais de 2,4 GHz.
6. **Validação.** `node work07/checar.mjs work07/rev-R1/questoes-corrigidas.json <6 capítulos>` deu: `ok (6 capítulos, 60 questões)`.

### Resultado das cegas

- **Divergências: 0 de 60.** Minhas 60 respostas batem com o gabarito.
- Todas as contas conferem em Python. Exemplos: N001 = 28; N002 = 1,2 ms; N003 = 10 ms; N010 = 16 ms; N019 = 546/46; N021 = 24 kb/s; N022 ≈ 9,97 Mb/s; N031 = 64 B; N051 = .96/.111; N052 = /23; N053 = .40.1 a .47.254; N055 = 16 × 14; N056 = /22; N057 = 370; N059 = .96/28.

### Erros achados e corrigidos

1. **Capítulo 05, tabela de padrões, linha do Wi-Fi 7.**
   - Estava: `802.11be | Wi-Fi 7 | 2,4, 5 e 6 GHz`.
   - Ficou: `802.11be | Wi-Fi 7 | 2,4 e 5 GHz; 6 GHz opcional`.
   - Por quê: a fonte do próprio grupo marca o 6 GHz como opcional. A questão N041 também fala em "faixa opcional de 6 GHz", e o capítulo ficava incoerente com ela.
   - Fonte: https://arubanetworking.hpe.com/techdocs/aos/wifi-design-deploy/generations/overview/ — "Wi-Fi 7 | 802.11be | MLO | 2.4 GHz, 5 GHz, 6 GHz (opt.)"
2. **Capítulo 04, VLAN, item "Porta tronco".**
   - Estava: "Cada quadro leva a tag de 4 bytes com o VID." Isso contradiz o item seguinte, sobre a VLAN nativa.
   - Ficou: "Os quadros levam a tag de 4 bytes com o VID (menos os da VLAN nativa, que vão sem tag)."
   - Fonte: https://courses.cs.ut.ee/all/MTAT.08.003/mat/2mrs/course/module3/3.1.2.4/3.1.2.4.html — "it forwards those frames to the native VLAN"; "do not send tagged frames on the native VLAN"
3. **Questão N023, comentário (só em `questoes-corrigidas.json`).**
   - Estava: "a última inverte o branco e a cor dentro de cada par". A alternativa inverte só os pares laranja, verde e marrom; o par azul fica como no T568B.
   - Ficou: "a última troca o fio branco com o colorido nos pares laranja, verde e marrom; só o par azul fica como no T568B."
   - Fonte: https://docente.ifrn.edu.br/tadeuferreira/disciplinas/2012.1/redes-i-eja/Aula10.pdf (T568B: "branco-laranja, laranja, branco-verde, azul, branco-azul, verde, branco-marrom, marrom.", trecho de fontes-A.md). A conferência é por comparação direta das sequências.

Nenhuma posição de resposta certa foi mudada. O `questoes-corrigidas.json` difere do original só no comentário da N023.

### Fontes novas consultadas (WebFetch nesta revisão)

- https://www.flukenetworks.com/cat8 — "Characterized to 2 GHz"; "specified for 30-meter, 2-connector channels"; "designed to support future IEEE 25GBASE-T and 40GBASE-T applications" (confirma o cap. 03 e a N027).
- https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9300-series-switches/220318-verify-differences-between-poe-802-3at-8.html — tabela "Maximum power per interface": 15.4 W, 30 W, 60 W, 90 W; pares 2/2/4/4 (confirma a tabela de PoE e a N028).
- https://www.rfc-editor.org/rfc/rfc791.html — "must decrease the TTL by at least one"; "this is recomputed and verified at each point that the internet header is processed."; "The fragment offset is measured in units of 8 octets (64 bits)." (confirma o cap. 06, a N057 e a N060).
- https://www.wi-fi.org/node/7323 — "The technology is resistant to offline dictionary attacks"; "Protects data traffic even if a password is compromised after the data was transmitted"; Enhanced Open: "provide unauthenticated data encryption to users" (confirma o cap. 05 e a N049).
- https://arubanetworking.hpe.com/techdocs/aos/wifi-design-deploy/generations/overview/ — gerações e faixas (correção 1).
- https://www.csd.uoc.gr/~hy435/material/ANSI-TIA-EIA-568-B.pdf — "The backbone cabling provides interconnection between telecommunication rooms, equipment rooms and entrance facilities." (confirma a N029).
- https://www.caism.unicamp.br/download/ti/cabeamento_estruturado/05-Subsistemas%20de%20Cabeamento%20Estruturado.pdf — a entrada de facilidades deve "conter o ponto de demarcação de rede externa provida pela operadora" (confirma a tabela de subsistemas do cap. 03 e o comentário da N029).
- https://www.blackbox.com/en-it/insights/blackbox-explains/inner/detail/copper-cable/copper-category-standards/6-things-to-consider-when-choosing-catx-ethernet-cables — "CAT5e: 100 MHz"; "CAT6: 250 MHz"; "CAT6A: 500 MHz"; "CAT8: 2000 MHz". Isso resolve o "NÃO CONFERIDO" sobre a Cat 5e em fontes-A.md, com fonte de fabricante (a norma TIA é paga).
- https://courses.cs.ut.ee/all/MTAT.08.003/mat/2mrs/course/module3/3.1.2.4/3.1.2.4.html — VLAN nativa sem tag (correção 2).

### Pendências e observações (sem correção)

- **Texto branco sobre laranja `#b5562b`.** Aparece em três esquemas: caixa "Fila" em 01-2, caixa "Lj" do T568B em 03-2 e campo do quadro em 04-2. O GUIA lista o laranja fora dos fundos escuros. Medi o contraste: 4,85:1, que passa o WCAG AA (4,5:1) e fica no nível do verde permitido (5,13:1). Está legível e mantive. Se o editor quiser seguir o GUIA à risca, basta trocar esses fundos por `#fdecd9` com texto `#b5562b`.
- **Capítulo 04 tem 22,6 mil bytes**, acima da faixa de 10 a 16 mil caracteres do GUIA. O `checar.mjs` aceitou o tamanho. Não cortei conteúdo, porque está tudo no escopo do capítulo.
- **Continuam como "NÃO CONFERIDO" dos escritores** e ficaram fora do texto: potência no dispositivo alimentado (PD) do PoE e o tempo exato de convergência do 802.1D.

## Revisão R2 da Apostila 07 (Redes de Computadores): capítulos 07 a 12 e questões N061 a N120

Data: 15/12/2026

### Como foi feita

1. **Questões às cegas.** Abri só `cegas.json` e resolvi as 60 questões. Gravei `minhas-respostas.json` antes de abrir qualquer gabarito. Refiz as contas em `python3 -I` (script `scripts/contas.py`, com `ipaddress` para IPv6 e prefixos): RFC 5952, EUI-64, solicited-node, /48 para /64, maior prefixo, TTL, faixa 100.64/10, slow start, fast recovery, MSS, janela ÷ RTT, T1/T2 do DHCP, PRI do syslog e DSCP. Em cada questão conferi se as outras quatro alternativas eram falsas e se havia uma segunda leitura razoável.
2. **Comparação.** Depois abri `questoes.json` (só para leitura) e comparei com o gabarito.
3. **Comentários.** Li os 60 comentários e conferi cada afirmação contra o capítulo e contra `fontes-C.md` e `fontes-D.md`. Nenhum comentário cita posição ou letra.
4. **Capítulos.** Li os 6 capítulos inteiros. Conferi números, campos, padrões, portas e comandos com WebFetch nas fontes abertas listadas abaixo.
5. **Esquemas.** Extraí os 18 SVG (`scripts/extrair.py` → `svg/`), renderizei em PNG com soffice (`png/`) e olhei cada imagem. Corrigi a figura que tinha problema e renderizei de novo.

### Resultado das cegas

- **Divergências: 0 de 60.** Minhas respostas batem com o gabarito em todas as questões.
- Enunciados e alternativas de `cegas.json` são idênticos aos de `questoes.json`.
- Uma ressalva de redação, sem efeito no gabarito: na afirmativa I da N068, "o host **deve** obter o endereço por DHCPv6" era mais forte que a RFC 4861. Ver o erro 2 abaixo.

### Erros achados e corrigidos

1. **07-ipv6.html, ordem dos cabeçalhos de extensão.**
   - Estava: "Hop-by-Hop, Destination Options, Routing, Fragment, Authentication (AH), ESP e, por fim, o cabeçalho da camada superior." Faltava o segundo Destination Options.
   - Ficou: "... AH, ESP, Destination Options de novo (opções só para o destino final) e, por fim, o cabeçalho da camada superior."
   - Fonte: https://www.rfc-editor.org/rfc/rfc8200.html (seção 4.1): "Destination Options header (note 3)" / "note 3: for options to be processed only by the final destination of the packet."
2. **07-ipv6.html (flag M) e questão N068 (afirmativa I).**
   - Estava no capítulo: "Flag M (Managed) = pegue o endereço no DHCPv6."
   - Estava na N068: "Se o Router Advertisement vier com a flag M ligada, o host deve obter o endereço por DHCPv6." A RFC só diz que há endereços disponíveis; não obriga o host.
   - Ficou no capítulo: "Flag M (Managed) = há endereços disponíveis no DHCPv6; o host pede o seu lá."
   - Ficou na N068: "I. A flag M ligada no Router Advertisement indica que há endereços disponíveis por DHCPv6." No comentário entrou a citação da RFC 4861. O gabarito (I e II) e as alternativas não mudaram.
   - Fonte: https://www.rfc-editor.org/rfc/rfc4861.html (seção 4.2): "When set, it indicates that addresses are available via Dynamic Host Configuration Protocol".
3. **10-servicos-de-aplicacao.html, sigilo de encaminhamento no TLS 1.3.**
   - Estava: "toda troca tem sigilo de encaminhamento" (no texto) e "sempre com sigilo de encaminhamento" (no resumo). Isso é exagerado: os dados 0-RTT e a troca só com PSK não têm esse sigilo.
   - Ficou no texto: "toda troca de chaves por chave pública tem sigilo de encaminhamento ... Exceções: os dados 0-RTT e a retomada só com PSK, sem Diffie-Hellman."
   - Ficou no resumo: "troca por chave pública sempre com sigilo de encaminhamento."
   - Fonte: https://www.rfc-editor.org/rfc/rfc8446.html: "all public-key based key exchange mechanisms now provide forward secrecy"; "at the cost of losing forward secrecy for the application data"; "This data is not forward secret".
4. **11-ferramentas-e-gerencia.html, ordem dos argumentos do tcpdump.**
   - Estava: `tcpdump -i eth0 -n -c 100 udp port 53 -w dns.pcap`, com uma opção depois da expressão de filtro.
   - Ficou: `tcpdump -i eth0 -n -c 100 -w dns.pcap udp port 53`, com o filtro no fim, como no synopsis.
   - Fonte: https://www.man7.org/linux/man-pages/man1/tcpdump.1.html: synopsis termina em "[ -- ] [ expression ]".
5. **09-transporte-tcp-e-udp.html, figura da cwnd (3º SVG).**
   - Estava: o rótulo "recomeça em 1" (x=400, y=186) ficava cortado pela linha verde do novo slow start.
   - Ficou: o rótulo foi movido para x=470, y=200. Re-renderizei a figura e não há mais sobreposição.
   - Fonte: inspeção do PNG.

Os outros 17 SVG foram renderizados e olhados. Nenhum tem texto cortado, sobreposto ou errado.

Validação: `node work07/checar.mjs questoes-corrigidas.json <6 capítulos>` deu "ok (6 capítulos, 60 questões)".

### Fontes novas consultadas (WebFetch, 15/12/2026)

- https://www.rfc-editor.org/rfc/rfc8446.html — "all public-key based key exchange mechanisms now provide forward secrecy"
- https://www.rfc-editor.org/rfc/rfc8200.html — "note 3: for options to be processed only by the final destination of the packet."
- https://www.rfc-editor.org/rfc/rfc4861.html — "When set, it indicates that other configuration information is available via DHCPv6."
- https://www.wireshark.org/docs/man-pages/wireshark-filter.html — "tcp.port in {80,443,8080}". Confirma a sintaxe com vírgula usada no capítulo 11.
- https://www.rfc-editor.org/rfc/rfc9293.html — "For this specification the MSL is taken to be 2 minutes." / "default send MSS of 536 (576 - 40) for IPv4 or 1220 (1280 - 60) for IPv6"
- https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert — "sending Internet Control Message Protocol (ICMP) echo Request ... with incrementally increasing time to live" / "The default is 30 hops."
- https://www.rfc-editor.org/rfc/rfc2131.html — "T1 defaults to (0.5 * duration_of_lease)." / "T2 defaults to (0.875 * duration_of_lease)." / "If the lease expires before the client receives a DHCPACK, the client moves to INIT state". Resolve a pendência do grupo D sobre o fim da concessão.
- https://www.man7.org/linux/man-pages/man8/netstat.8.html — "This program is mostly obsolete. Replacement for netstat is ss."
- https://www.rfc-editor.org/rfc/rfc5424.html — "multiplying the Facility number by 8 and then adding the numerical value of the Severity"; local0 = 16, local4 = 20.
- https://www.man7.org/linux/man-pages/man1/tcpdump.1.html — "[ -- ] [ expression ]"
- https://www.rfc-editor.org/rfc/rfc3246.html — "Codepoint 101110 is RECOMMENDED for the EF PHB."
- https://www.rfc-editor.org/rfc/rfc6335.html — "the Dynamic Ports, also known as the Private or Ephemeral Ports, from 49152-65535 (never assigned)"
- https://www.rfc-editor.org/rfc/rfc4301.html — "IPsec implementations MUST support ESP and MAY support AH." / "a pair of SAs (one in each direction) is required."
- https://www.rfc-editor.org/rfc/rfc3416.html — "This is a confirmed notification delivery mechanism" / "There is no confirmation associated with this notification delivery mechanism."
- https://www.rfc-editor.org/rfc/rfc7323.html — "MUST be limited to 14 (which allows windows of 2^30 = 1 GiB)" / "This option is sent only in a <SYN> segment"
- https://www.rfc-editor.org/rfc/rfc1812.html — "Routers must use the most specific matching route (the longest matching network prefix)"

### Pendências

- **Tamanho dos capítulos 10, 11 e 12.** Ficam acima de 16 mil caracteres contando o código dos SVG (cerca de 18 mil). O texto sem SVG fica dentro da faixa, segundo o grupo D. O checar.mjs aceita.
- **Pendências literais herdadas de fontes-D.md, que não reabri:**
  - "Telnet sem criptografia";
  - "comunidade vai aberta" no SNMP v1/v2c;
  - "100 Continue";
  - ping do Linux contínuo sem `-c`.
  
  São fatos corretos e de conhecimento comum, mas ainda sem trecho literal conferido.
- **Tracert do Windows: 3 sondas por salto.** A página da Microsoft não diz isso como regra; só mostra 3 colunas no exemplo. O capítulo 08 atribui as "3 sondas por salto" só ao Linux, o que está correto. Deixei como está.
- **Questões.** Fora a N068, nenhuma questão mudou de texto ou de gabarito. As posições das certas continuam as originais.

## Capítulos 13 a 15 (15/12/2026)

- Criados para cobrir os itens do edital PGE-RS 2021 que faltavam: 5.1 montagem, manutenção e solução de problemas; 5.2 Samba; 5.3 NBR 14565 e reparo de cabos; 5.5 Frame Relay e RARP; 5.6 Fast e Gigabit Ethernet, MAN e WAN; 5.7 modem; 5.8 filtragem de conteúdo; 5.9 e 5.10 servidores (impressão, arquivos, comunicação, DNS, DHCP, web, e-mail, banco de dados, proxy, certificados, IIS, firewall, monitoramento).
- Questões N121 a N147, 9 por capítulo, com as alternativas embaralhadas (semente 3; certas distribuídas 6/7/4/5/5).
- O capítulo 14 remete ao capítulo 3 para T568A e T568B, sem repetir; o capítulo 15 remete aos capítulos 10 e 11 para o funcionamento dos protocolos e os comandos.
- Revisão cega dos capítulos 13 a 15: feita em 16/12/2026 (seção abaixo); nada pendente.


## Revisão cega das questões novas — 16/12/2026

Escopo: 27 questões dos capítulos 13 a 15 (N121–N147). Um revisor que não escreveu as questões resolveu às cegas, gravou as respostas antes de abrir o gabarito e conferiu na fonte cada divergência e cada questão de confiança baixa.

Resultado: 0 divergências. Nenhum gabarito mudou e nenhuma alternativa mudou de posição.

Correções:
- Nenhuma.

## Revisão 2026-12-22 (passo 2, Sonnet)

Revisor independente, capítulo por capítulo e questão por questão (147 questões). Fontes: textos integrais das RFCs baixados com curl e pesquisados com grep; registro de portas da IANA em CSV; NIST SP 800-41 Rev. 1 (PDF, pdftotext). Detalhes e trechos literais em FONTES.md, seção "Conferências de 22/12/2026".

### O que foi conferido
- Todas as contas refeitas em node (sub-rede, máscara, broadcast, hosts, VLSM, sumarização, fragmentação, atrasos, Nyquist/Shannon, vazão janela/RTT, T1/T2 do DHCP, PRI do syslog, DSCP, EUI-64, MSS, encapsulamento, domínios de colisão): nenhuma divergência. Gabaritos de N001 a N147 conferidos um a um contra o capítulo e a fonte: nenhum gabarito errado.
- conferirCapitulo em 15 capítulos: 0 erros. Cada capítulo tem 2 ou 3 esquemas SVG, todos com <title>. Os SVG não foram renderizados de novo (sem navegador na máquina); valem as conferências visuais de 15/12.
- Caixas "atenção" e "resumo": cada frase absoluta foi comparada com o corpo e com os comentários das questões (achados abaixo).
- Contagem, com script, de quantas vezes a certa é a alternativa estritamente mais longa: máximo 3 por capítulo depois dos ajustes (antes: capítulo 14 com 6 de 9 e capítulo 15 com 4 de 9). Posições das certas: 2 de cada letra nos capítulos 1 a 12; capítulos 13 a 15 como antes.
- Apostilas 15 e 16 (RADIUS, LDAP, Telnet): sem contradição (LDAP 389/636, RADIUS UDP 1812/1813 e Telnet 23 batem com o que a 07 diz).

### Correções (antes → depois)
1. **Cap. 13, tabela, 1000BASE-LX:** "até 10 km" → "até 5 km em monomodo (802.3z); o 1000BASE-LX10 (802.3ah) chega a 10 km". O padrão 802.3z dá 5 km no monomodo e 550 m no multimodo; os 10 km são do LX10 (a Cisco vende o LX/LH com 10 km, além do padrão).
2. **Cap. 10, métodos HTTP:** o texto listava só GET, HEAD e OPTIONS como seguros e dizia que CONNECT e PATCH "não são idempotentes". RFC 9110 §9.2.1: GET, HEAD, OPTIONS e TRACE são seguros. Passou a: acrescenta o TRACE; PATCH "não é seguro nem, por definição, idempotente (RFC 5789)"; CONNECT também não. Resumo atualizado ("e TRACE").
3. **Cap. 10, caixa "atenção" do DHCP:** "DISCOVER e REQUEST são broadcast" → "DISCOVER e o REQUEST inicial são broadcast; na renovação (T1) o REQUEST vai por unicast" (o corpo do capítulo e a RFC 2131 §4.4.5 já diziam unicast na renovação; a caixa contradizia).
4. **Cap. 10, resumo do TLS 1.3:** "troca por chave pública sempre com sigilo de encaminhamento" → "... tem sigilo de encaminhamento (exceto 0-RTT e PSK sem Diffie-Hellman)", para não contradizer o corpo.
5. **Cap. 12, regras do firewall:** "As regras são lidas em ordem" → "Em muitos firewalls (o NIST SP 800-41 descreve os que conferem as regras em sequência até achar uma que case)...". O NIST diz "some firewalls", não todos.
6. **Cap. 3, tabela e caixa:** "10GBASE-T só até 55 m" no Cat 6 → "cerca de 55 m (depende do ruído entre cabos vizinhos)"; é valor típico de projeto, não limite fixo.
7. **Cap. 5, tabela, Wi-Fi 7:** "2,4 e 5 GHz; 6 GHz opcional" → "2,4, 5 e 6 GHz (o 6 GHz pode faltar no equipamento)". A Wi-Fi Alliance cita as três faixas; só a tabela da HPE Aruba marca o 6 GHz como opcional.
8. **Cap. 15, portas de banco de dados:** passou a "portas padrão" e a avisar que o 1521 não está registrado na IANA para o Oracle (registro: ncube-lm).
9. **N042 (questão):** alternativa C "4, 8 e 12" → "2, 5 e 8". Em canais de 20 MHz com centros 20 MHz distantes (4, 8, 12), a sobreposição era discutível; com 2, 5 e 8 (15 MHz entre os centros) a alternativa é claramente errada. Comentário ajustado. Gabarito e posição da certa não mudaram.
10. **Questões N132, N133, N134, N136, N141:** alternativas reescritas (sem mudar posição nem gabarito) para a certa deixar de ser a mais longa. N132 A, B e D ganharam complemento; N133 certa "Aumentar a diafonia (NEXT)."; N134 certa "Não obteve endereço do DHCP." e C alongada; N136 certa "A ferramenta punch down."; N141 A, B e E alongadas. Comentário da N133 ajustado.

### Acrescentado (completude frente ao programa da Câmara de Porto Alegre)
- **Cap. 2:** nota de que a RFC 1122 junta na Aplicação as funções de Apresentação e Aplicação (as duas de cima); livros contam três. Fonte: RFC 1122 §1.1.3.
- **Cap. 10:** bloco "O diálogo SMTP" (EHLO, MAIL FROM, RCPT TO, DATA, QUIT, códigos 2yz a 5yz, ponto final). Fonte: RFC 5321. FTPS (RFC 4217) × SFTP (subsistema do SSH, porta 22).
- Pendência: o programa da Câmara pede FTP, SMTP, SNMP, DNS, DHCP, LAN, WAN e redes sem fio; todos já tinham capítulo. Não acrescentei questões novas (ids e ordem travados pelo banco); o diálogo SMTP e o FTPS/SFTP ficam sem questão própria.

### Pendências resolvidas (eram "não conferido")
- Telnet sem criptografia (RFC 2946 e RFC 854 porta 23), comunidade SNMP aberta (RFC 3410 §8.2), fim da concessão DHCP e unicast/broadcast de RENEWING/REBINDING (RFC 2131 §4.4.5), "100 Continue" (RFC 9110 §15.2.1), TRACE seguro (RFC 9110), ping Linux sem -c (man ping), política padrão negar (NIST SP 800-41 r1), porta 3128 do Squid, smb.conf, V.90 (56 kbit/s) e ADSL assimétrico (ITU), Frame Relay em camada 2 (fontes secundárias).

### Continua não verificado
- Tempo de convergência do STP (o texto diz só "dezenas de segundos"); potência no equipamento alimentado (PoE), fora do texto; taxas máximas do Wi-Fi 4/5/6/7, fora do texto.
- Doutrina sem fonte aberta: "Frame Relay substituído por MPLS e Metro Ethernet"; medidas práticas do capítulo 14 (2 a 3 cm de capa, 1,3 cm de fio); IPS "no caminho do tráfego" (raciocínio); página da Microsoft sobre servidor de impressão; Zabbix e Nagios; NFS como o tradicional do Unix; SFTP só em fontes secundárias; limite de 55 m do Cat 6 só em resumo de busca (norma paga).
- Normas pagas (ABNT NBR 14565, TIA-568, ISO/IEC 27002 etc.) não foram abertas; o capítulo 14 se apoia em artigos que citam a norma.
- Cat 5e/6/6A/8 em MHz: fabricante (Black Box, Fluke), não a TIA.

### Riscos
- Resultados de busca resumidos (V.90, ADSL, Frame Relay, 1000BASE-LX, 10GBASE-T) vêm de resumo de ferramenta, não do texto integral da norma.
- Ranking de frequência por banca: esta apostila não tem; a priorização segue o programa dos editais (PGE-RS 2021 e Câmara de Porto Alegre 2026), sem prova da banca contada aqui.

## Correções da auditoria (22/12/2026)

- Cap. 12: o exemplo iptables ganhou o ACCEPT da LAN em FORWARD e o DNAT para a DMZ.
- Entraram: taxa de dados (1), sintaxe/semântica/temporização (2), VLAN 1 (4), SYN flood (9), DHCP 0.0.0.0, sufixos DNS, SASL, Telnet e SSH (10), netstat -lp e RTP (11), LDAP/AD/Samba, servidores de comunicação e de banco (15).
- Pegadinhas errado → certo nos 15 capítulos; saíram as frases de frequência sem contagem; resumos de 13 a 15 ampliados.
- 65 questões reescritas (inéditas), com I a IV, relacione, V/F, lacunas, INCORRETA e EXCETO; os ids foram mantidos. Capítulos 13 a 15 refeitos por inteiro.
- Testes: `apostilas/test/apostila07.test.mjs`.
- Fica de fora: questões só do banco para os blocos novos; criptografia, hash e SSL/TLS (item 5.8) seguem na apostila 05; o exemplo iptables não foi executado.
