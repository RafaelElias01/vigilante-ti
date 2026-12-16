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
- **Pendente:** revisão cega dos capítulos 13 a 15 antes de publicar.


## Revisão cega das questões novas — 16/12/2026

Escopo: 27 questões dos capítulos 13 a 15 (N121–N147). Um revisor que não escreveu as questões resolveu às cegas, gravou as respostas antes de abrir o gabarito e conferiu na fonte cada divergência e cada questão de confiança baixa.

Resultado: 0 divergências. Nenhum gabarito mudou e nenhuma alternativa mudou de posição.

Correções:
- Nenhuma.
