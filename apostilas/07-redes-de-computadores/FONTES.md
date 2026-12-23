# Fontes da Apostila 07 — Redes de Computadores

Padrões, campos, portas, números e definições foram conferidos em fonte aberta sempre que ela abriu
(RFCs, registro de portas da IANA, IEEE e Wi-Fi Alliance, Cisco, Microsoft Learn, páginas man7.org,
manuais do tcpdump e do Wireshark, NIST, material de universidades brasileiras). Cada item traz a URL e um
trecho curto da página, como ela foi entregue em 15/12/2026. O que não pôde ser conferido está anotado em
cada grupo como "NÃO CONFERIDO" e, quando era duvidoso, ficou fora do texto.
Todas as contas (atrasos, Nyquist e Shannon, sub-redes, VLSM, IPv6, TTL, números de sequência, janelas,
PRI do syslog, DSCP) foram feitas em Python (`python3 -I`, módulo `ipaddress`) pelos autores e de novo pelos
revisores. Os scripts ficaram na pasta de trabalho (`work07/`), fora do repositório.

## Pontos em que as fontes divergem (e o que a apostila faz)

- Camadas do TCP/IP: 4 na RFC 1122 (Aplicação, Transporte, Internet, Enlace); 5 no modelo híbrido de livros.
  O texto e as questões sempre dizem de qual modelo falam.
- Sub-rede zero e "tudo 1": a RFC 950 (1985) mandava não usar; a RFC 1878 e a prática com CIDR usam todas.
  A apostila ensina 2^s sub-redes e avisa da regra antiga.
- Quadro Ethernet de 64 a 1518 bytes: conta sem preâmbulo e SFD; o texto diz qual conta usa.
- Janela inicial do TCP: livros e provas começam em 1 MSS; a RFC 5681 permite 2 a 4 segmentos. O texto usa
  1 MSS e avisa.
- Distância administrativa (0, 1, 20, 90, 110, 120, 200): padrão Cisco, não norma IETF; dito no texto.
- traceroute do Linux usa UDP; tracert do Windows usa ICMP Echo.
- EUI-64: formato da RFC 4291, mas a RFC 8064 recomenda não pôr o MAC no identificador; o texto diz as duas.
- Wi-Fi 7 (802.11be): 6 GHz é opcional.


## Fontes do grupo A (capítulos 01 a 03 da Apostila 07)

Todas abertas com WebFetch em 15/12/2026. Trechos curtos, literais, como a página entregou.

### 01-conceitos-e-topologias

- Topologia física × lógica — https://docente.ifrn.edu.br/tadeuferreira/disciplinas/2012.1/redes-i-eja/AULA02.pdf — "Topologia física, que é o layout efetivo dos fios ou meios físicos"; lógica: "que define como os meios físicos são acessados pelos hosts para o envio de dados"
- Barramento, anel, estrela, malha, hierárquica — mesma URL (IFRN AULA03) — "Uma topologia em barramento (bus) usa um único cabo backbone que é terminado em ambas as extremidades."; "Uma topologia em anel (ring) conecta um host ao próximo e o último host ao primeiro."; "Uma topologia em estrela (star) conecta todos os cabos a um ponto central de concentração."; "Uma topologia em malha (mesh) é implementada para prover a maior proteção possível contra interrupções de serviço."
- Estrela estendida — https://docente.ifrn.edu.br/tadeuferreira/disciplinas/2012.1/redes-i-eja/AULA02.pdf — "Uma topologia em estrela estendida (extended star) une estrelas individuais ao conectar os hubs ou switches."
- Hub: estrela física, barramento lógico; árvore; falha do centro da estrela — https://hmateriais.imd.ufrn.br/materialV2/assets/download/sistemas-de-conectividade/03-componentes-de-uma-rede-parte-2-SISTEMAS-DE-CONECTIVIDADE-IMD.pdf — "Um hub, por exemplo, faz com que uma rede tenha uma topologia física em estrela, mas funcione como uma barra."; "Nessa topologia (chamada de estrela estendida ou topologia em árvore)"; "se o equipamento central apresentar problema toda a rede deixa de funcionar"
- Falhas por topologia — https://hmateriais.imd.ufrn.br/materialV2/assets/download/sistemas-de-conectividade/03-componentes-de-uma-rede-parte-2-SISTEMAS-DE-CONECTIVIDADE-IMD.pdf — barramento: "quando ocorre um problema em algum trecho do cabo, toda a rede para de funcionar."; anel: "problemas em algum trecho do cabo parem toda a rede."; estrela: "apenas a máquina ligada por ele é que para de funcionar." (Árvore: "o que está abaixo fica isolado" é dedução da regra da estrela aplicada a cada nível; sem trecho literal.)
- Número de enlaces da malha completa n(n−1)/2 — fato de combinatória (pares de nós), conferido em work07/A/contas.py; sem trecho de fonte.
- Comutação de circuitos, datagrama, circuito virtual — https://paginas.fe.up.pt/~mricardo/02_03/rcd/teoricas/cp_v4.pdf — "Durante o estabelecimento de uma chamada é definido o percurso da informação"; "Os datagramas podem chegar ao nó de destino por uma ordem diferente"; "Um Circuito Virtual é estabelecido previamente ao envio de pacotes de dados"; "Pacotes transmitidos num Circuito Virtual mantêm-se ordenados durante o transporte na rede"
- Exemplos: rede telefônica (circuitos); X.25, Frame Relay, ATM (circuito virtual) — https://paginas.fe.up.pt/~mricardo/02_03/rcd/teoricas/cp_v4.pdf — "Este modelo de gestão de recursos é adoptado na rede telefónica"; "X.25 baseia-se na comutação de pacotes (de comprimento variável)"; "ATM baseia-se na comutação de células (de comprimento fixo)"
- IP é serviço de datagrama — https://www.rfc-editor.org/rfc/rfc1122.html — "IP is a connectionless or datagram internetwork service,"
- Comutação de circuitos (USP) — https://www.lsi.usp.br/~volnys/courses/tecredes/pdf/02INTRO-pb.pdf — "Um circuito dedicado é alocado para a comunicação entre duas entidades"
- FDM/TDM e store-and-forward, vazão — https://docente.ifrn.edu.br/rodrigotertulino/disciplinas/2016.2/arquitetura-de-redes-de-computadores/slides/ifrn-capitulo-1-redes-de-computadores-e-a-internet — "Com FDM, cada circuito dispõe continuamente de uma fração da largura de banda."; "deve receber o pacote inteiro antes de poder começar a transmitir o primeiro bit"; "A vazão instantânea a qualquer momento é a taxa (em bits/s) em que o hospedeiro B está recebendo o arquivo."
- Simplex, half, full-duplex — https://www.lsi.usp.br/~volnys/courses/tecredes/pdf/02INTRO-pb.pdf — "O enlace é utilizado apenas em um dos sentidos de transmissão"; "O enlace é utilizado nos dois sentidos de transmissão, porém apenas um por vez"
- Unicast, anycast, multicast; IPv6 sem broadcast — https://www.rfc-editor.org/rfc/rfc4291.html — "A packet sent to an anycast address is delivered to one of the interfaces identified by that address"; "(the "nearest" one, according to the routing protocols' measure of distance)"; "There are no broadcast addresses in IPv6, their function being superseded by multicast addresses."
- Broadcast = todos os elementos — https://www.lsi.usp.br/~volnys/courses/tecredes/pdf/02INTRO-pb.pdf — "Uma comunicação é chamada de broadcast quando a mensagem que é enviada para todos os elementos" (obs.: o PDF usa por engano a palavra "broadcast" também nas definições de unicast e multicast; usei a RFC 4291 para essas)
- Cliente-servidor × P2P — https://www.cin.ufpe.br/~pasg/if678/modulo-2.pdf — "Host sempre “on-line”"; "Não se comunicam diretamente entre eles"; "Nenhum servidor sempre “on-line”"; "Altamente escalável mas difícil de gerenciar"
- Atrasos (transmissão L/R, propagação d/s, s = 2×10^8 m/s, fila, processamento, soma) — https://www.tlm.unavarra.es/~daniel/docencia/arss/arss06_07/slides/5-Retardos.pdf — "Tiempo de transmisión = L/R"; "Retardo de propagación = d/s"; "Velocidad de propagación en el medio s = 200.000 Km/seg"; "dnodo = dproc + dcola + dtrans + dprop"; "Depende de la congestión."
- Quatro atrasos (em português) — IFRN cap. 1 (URL acima) — "juntos, eles se acumulam para formar o atraso nodal total."
- Jitter — https://www.rfc-editor.org/rfc/rfc3393.html — "The variation in packet delay is sometimes called "jitter"."

### 02-modelos-osi-e-tcp-ip

- Sete camadas do OSI — https://www.itu.int/dms_pubrec/itu-t/rec/x/T-REC-X.200-199407-I!!TOC-HTM-E.htm — sumário: "7.1 Application Layer" ... "7.7 Physical Layer"
- Sete camadas (ISO/IEC 7498-1) — https://cwe.ccsds.org/sea/docs/SEA-SA/Draft%20Documents/RASDS%20-%20Systems%20Architecture%20Background%20Materials/ISO_IEC_7498-1_BRM_PC.pdf — "The Reference Model contains seven layers:"
- PDU, SDU, serviço, SAP (ISO/IEC 7498-1, mesma URL) — "A unit of data specified in an (N)-protocol and consisting of (N)-protocol-control-information and possibly (N)-user-data."; "The point at which (N)-services are provided by an (N)-entity to an (N+l)-entity."
- Serviço = o que; protocolo = como; SAP nas interfaces — https://www.inf.ufes.br/~zegonc/material/Redes_de_Computadores/O%20Modelo%20OSI.pdf — "Serviço = o que"; "protocolo = como"; "localizados nas interfaces entre as camadas"; encapsulamento: "Protocolos da camada N adicionam informações às unidades de dados recebidas da camada (N+1)"; transporte: "Provê comunicação fim-a-fim entre aplicações."
- Funções das camadas OSI — https://www.cin.ufpe.br/~if738/arquivos/aulas/PDF/Modelo_OSI_TCP_IP.pdf — "Transmite uma sequência de bits"; "É a primeira camada fim-a-fim"; "Realiza transformações adequadas nos dados"; "Cada nível adiciona sua informação aos dados da camada superior."
- PDUs por camada e equipamentos — https://hmateriais.imd.ufrn.br/materialV2/assets/download/sistemas-de-conectividade/05-modelos-de-comunicacao-em-redes-rm-osi-e-tcp-ip-parte-1-SISTEMAS-DE-CONECTIVIDADE-IMD.pdf — Quadro 1: Bit (física), Quadro (enlace), Pacote (rede), Segmento (transporte), Mensagem (5 a 7); "Os roteadores são equipamentos da camada de rede."; "As bridges e os switches, equipamentos que vocês estudaram na Aula 3, são equipamentos da camada de enlace."; "(até porque o hub é um repetidor multiporta)"
- Sessão e apresentação; ausentes no TCP/IP — https://hmateriais.imd.ufrn.br/materialV2/assets/download/sistemas-de-conectividade/06-modelos-de-comunicacao-em-redes-rm-osi-e-tcp-ip-parte-2-SISTEMAS-DE-CONECTIVIDADE-IMD.pdf — "não existem no TCP/IP as camadas de Sessão e Apresentação."; "realizar a compressão dos dados de modo a gastar menos banda de rede"; "a sincronização de seus diálogos e gerenciar a troca de informações"; "a PDU da camada de transporte se chama segmento"
- TCP/IP com 4 camadas (RFC 1122) — https://www.rfc-editor.org/rfc/rfc1122.html — "The protocol layers used in the Internet architecture are as follows" (seguem Application, Transport, Internet, Link); "We call this a link layer or media-access layer protocol."; "IP is a connectionless or datagram internetwork service,"
- Modelo de 5 camadas (Kurose) e PDUs mensagem/segmento/datagrama/quadro — IFRN cap. 1 (URL acima) — "pacotes da camada de rede, conhecidos como datagramas"; "A tarefa da camada física é movimentar os bits individuais"; "que encapsula a mensagem da camada de aplicação"; "roteadores e comutadores de camada de enlace"
- UDP é datagrama — https://www.rfc-editor.org/rfc/rfc768.html — "This User Datagram Protocol (UDP) is defined to make available a datagram mode of packet-switched computer communication"
- TCP: segmento, orientado à conexão — https://www.rfc-editor.org/rfc/rfc9293.html — "with each TCP segment sent as an Internet Protocol (IP) datagram."; "TCP is connection oriented"

### 03-camada-fisica-e-cabeamento

- Nyquist e Shannon, dB — https://www.gta.ufrj.br/~miguel/docs/redes/aula2.pdf — "Até mesmo um canal perfeito tem capacidade de transmissão finita"; "Não, pois taxa máxima de dados = 2.3k.log22 = 6k bits/s"; "Relação S/N é dada normalmente em decibéis"; "Taxa máxima de dados = 106.log2(1+104) ~13Mb/s"
- Categorias (5e 100 MHz, 6 250 MHz, 6A 500 MHz), blindagem U/F, fibra 50 µm e 8–10 µm, coaxial, meios não guiados — https://www.gta.ufrj.br/~rodrigo/coe728dir/aula02.pdf — "Cat6 pode chegar a 10.000 Mbps, mas com cabos de apenas 55 metros"; "É possível blindar os cabos para reduzir interferências"; "Tem melhor blindagem e, consequentemente, maior imunidade ao ruído"; "Ondas trafegam praticamente em linha reta"; "Não atravessa objetos sólidos"
- Por que trançar; fibra imune a interferência eletromagnética — https://www.gta.ufrj.br/~rodrigo/coe728dir/aula02.pdf — "Em paralelo, eles formariam uma antena, o que geraria interferência."; "Não é afetada por picos de tensão ou interferências eletromagnéticas."
- Categorias × Ethernet — https://www.intel.com/content/www/us/en/support/articles/000007404.html — tabela "Cable, speed, distance": 1000BASE-T Cat 5e/6/6A "100 meters"; 10GBASE-T Cat 6A "100 meters", Cat 6 "55 meters", Cat 5e "Not Supported"
- Cat 6A 500 MHz, 10GBASE-T a 100 m — https://www.commscope.com/insights/the-enterprise-source/cat6a-the-fact-file/ — "Category 6A’s support of 10GBASE-T to 100 meters ensures it can support the fastest Ethernet applications"; "define the maximum frequency for a Cat 6A component out to 500 MHz."
- PoE: perda no cabo, 802.3at 30 W, 802.3bt 90 W — https://www.cisco.com/c/en/us/solutions/enterprise-networks/what-is-power-over-ethernet.html — "This minimum requirement accounts for power loss over the length of the cable, with a maximum length set at 100m."; "IEEE 802.3at, known as PoE+ or Type 2, was ratified in 2009 and increased power to 30W."
- Enlace acrescenta cabeçalho e cauda (cap. 02) — https://www.cin.ufpe.br/~kld/slides/cap5-br.pdf — "encapsula datagrama num quadro adicionando cabeçalho e cauda (trailer)"
- Cat 8: 2 GHz, 30 m — https://www.flukenetworks.com/cat8 — "Characterized to 2 GHz and specified for 30-meter, 2-connector channels"
- 100 m = 90 m permanentes + 10 m de cordões; MM 62,5/125 e 50/125; SM para backbone longo — https://thefoa.org/tech/ref/premises/design.html — "allowed 100 meters total length, comprised of 90m of permanently installed cable"; "up to 10m of patchcords used to interconnect cabling or connect active networking equipment"; "TIA 568 specifies two multimode fibers, 62.5/125 (OM1),"
- Seis subsistemas TIA-568-B, horizontal 90 m — https://www.csd.uoc.gr/~hy435/material/ANSI-TIA-EIA-568-B.pdf — "The Six Subsystems of a Structured Cabling System"; "Entrance Facilities (EF)"; "each extending a maximum distance of 90 m."
- Subsistemas em português e NBR 14565 — https://www.caism.unicamp.br/download/ti/cabeamento_estruturado/05-Subsistemas%20de%20Cabeamento%20Estruturado.pdf — "A distância máxima do cabeamento horizontal é de 90 m."; "abriga os elementos de interconexão entre o cabeamento de backbone e o cabeamento horizontal."; "A NBR 14565:2013 especifica os seguintes elementos funcionais do cabeamento para edifícios comerciais"
- Multimodo × monomodo (núcleo) — https://thefoa.org/tech/ref/premises/jargon.html — "larger core fiber used for short, relatively low speed links (~<10G)"; "small core fiber used for longer distance linkes with almost unlimited bandwidth"
- Fontes de luz — https://www.thefoa.org/tech/ref/appln/LEDs-lasers.html — "Generally LEDs and VCSELs are used with multimode fiber."; lasers "easily coupled to singlemode fibers"
- Cores T568A/T568B — https://docente.ifrn.edu.br/tadeuferreira/disciplinas/2012.1/redes-i-eja/Aula10.pdf — "branco-verde, verde, branco-laranja, azul, branco-azul, laranja, branco-marrom, marrom."; "branco-laranja, laranja, branco-verde, azul, branco-azul, verde, branco-marrom, marrom."
- Cabo direto e cruzado — https://www.hms-networks.com/support/tech-support/kb-articles/27220872183954-Cat5e-Cable-Wiring-Schemes — "Using the same color scheme (568A or 568B) at both ends will create a standard patch cable."; "A crossover cable can be easily created by using the 568A scheme at one end and the 568B scheme at the other end."; "The orange and green pairs are interchanged as shown here."
- Usos históricos do cabo cruzado — https://www.inf.ufes.br/~zegonc/material/Redes_de_Computadores/Lab1%20-%20Confeccao%20de%20Cabos%20UTP.pdf — "Usado para ligar um computador a outro."
- Auto-MDIX — https://docs.manage.security.cisco.com/cdfmc/c_auto-mdi_mdix_feature_2.html — "eliminates the need for crossover cabling"; "performing an internal crossover when a straight cable is detected during the auto-negotiation phase."
- PoE — https://www.cisco.com/c/en/us/support/docs/switches/catalyst-9300-series-switches/220318-verify-differences-between-poe-802-3at-8.html — "Maximum power per interface" 15.4W (802.3af); "PoE+ standard increases maximum power that can be drawn by a powered device from 15.4 to 30W per port"; "the IEEE 802.3bt standard defines 4PPoE Type 3 (UPOE) and let us provide up to 60W"; "allows us to increase the maximum power to 90W"
- Hub = repetidor multiporta, camada física — UFRN parte 1 (URL do cap. 02) — "(até porque o hub é um repetidor multiporta)"

### NÃO CONFERIDO (fora do texto ou citado sem número)

- NÃO CONFERIDO: potência que chega ao dispositivo alimentado (12,95 / 25,5 / 51 / 71,3 W). Não achei fonte aberta; o texto só dá a potência no equipamento fornecedor (PSE).
- NÃO CONFERIDO: frequência da Cat 5e como "100 MHz" vem do slide da UFRJ (tabela), não da norma TIA; a norma (paga) não foi aberta.
- NÃO CONFERIDO: texto literal da cláusula 7 da X.200 / ISO 7498-1 (o PDF é longo e a ferramenta só leu o começo). As funções das camadas vêm do material da UFPE e da UFRN.
- NÃO CONFERIDO: pinagem 1-2 transmite / 3-6 recebe no 10/100BASE-T. Não usado no texto.

## Fontes do Grupo B (Apostila 07: capítulos 04, 05 e 06)

Todas conferidas com WebFetch em 15/12/2026. Formato: item conferido — URL — trecho curto literal.

### 04-enlace-e-ethernet

- ARP traduz endereço de protocolo em endereço Ethernet de 48 bits — https://www.rfc-editor.org/rfc/rfc826.html — "translate an address A in protocol P's address space into a 48.bit Ethernet address"
- Pedido ARP vai em broadcast — https://www.rfc-editor.org/rfc/rfc826.html — "It then causes this packet to be broadcast to all stations on the Ethernet cable"
- Resposta ARP vai direto (unicast) — https://www.rfc-editor.org/rfc/rfc826.html — "sends the packet directly (not broadcast) to EA(X)"
- Opcodes do ARP: 1 pedido, 2 resposta — https://www.rfc-editor.org/rfc/rfc826.html — "ares_op$REQUEST (= 1, high byte transmitted first)" / "ares_op$REPLY   (= 2)"
- MAC de 48 bits; OUI de 24 bits dado pela IEEE RA — https://www.rfc-editor.org/rfc/rfc9542.html — "48-bit MAC "addresses" are the most commonly used Ethernet interface identifiers" / "the 24-bit OUI or CID"
- Bit de grupo (I/G) é o bit 0x01 do primeiro octeto — https://www.rfc-editor.org/rfc/rfc9542.html — "the M bit (0x01) on in the first octet indicates a group identifier"
- Bit U/L (universal/local) — https://www.rfc-editor.org/rfc/rfc9542.html — "This bit is also called the "universal/local" bit"
- Multicast IPv4 em MAC 01-00-5E — https://www.rfc-editor.org/rfc/rfc9542.html — "2**23 addresses assigned for IPv4 multicast" (faixa 01-00-5E-00-00-00 a 01-00-5E-7F-FF-FF)
- EtherType ≥ 0x0600; comprimento menor — https://www.rfc-editor.org/rfc/rfc9542.html — "equal to or larger than 0x0600"
- Broadcast MAC = todos os bits 1 — https://pld.cs.luc.edu/networks/ethernet — "All Ethernet devices also agree on a broadcast address of all 1's"
- EtherTypes 0800 IPv4, 0806 ARP, 8100 C-Tag (802.1Q), 86DD IPv6 — https://www.iana.org/assignments/ieee-802-numbers/ieee-802-numbers.xhtml — "Address Resolution Protocol (ARP)" (0806) / "Customer VLAN Tag Type (C-Tag, formerly called the Q-Tag)" (8100) / "Internet Protocol version 6 (IPv6)" (86DD)
- Entradas dinâmicas da tabela MAC expiram (aging) — https://www.juniper.net/documentation/us/en/software/junos/bridging-learning/topics/task/layer-2-services-address-learning-and-forwarding-configuring-table-timeout-interval.html — "By default, the timeout interval for all entries in the MAC table is 300 seconds."
- Tipo 0x0800 para IP; dados mínimos 46 e IP máximo 1500 — https://www.rfc-editor.org/rfc/rfc894.html — "The type field of the Ethernet frame must contain the value hexadecimal 0800." / "The minimum length of the data field of a packet sent over an Ethernet is 46 octets" / "the maximum length of an IP datagram sent over an Ethernet is 1500 octets"
- Campos do quadro (preâmbulo 7 + SFD 1, MACs 6+6, tipo 2, dados 46-1500, FCS 4) e quadro de 64 a 1518 bytes — https://web.eece.maine.edu/~vweaver/classes/ece435_2022s/ece435_lec20.pdf — "Often first two fields are excluded and said that Ethernet frames are between 64 and 1518 bytes long"
- MTU 1500, quadro 1518, com 802.1Q 1522 — https://www.cisco.com/c/en/us/support/docs/switches/catalyst-4000-series-switches/29805-175.html — "Standard Ethernet frame MTU is 1500 bytes." / "1500 + 4 + 18 = 1522"
- Mínimo de 64 bytes = slot time de 512 bits; CSMA/CD; jam; CRC de 32 bits — https://pld.cs.luc.edu/networks/ethernet — "The Ethernet minimum packet size is 64 bytes, or one slot time" / "gives 512 bits (64 bytes) as the slot time" / "Ethernet packets contain a 32-bit CRC error-detecting code"
- Ponte aprende e inunda destino desconhecido ou broadcast — https://pld.cs.luc.edu/networks/ethernet — "Only if D is not found at all (or if D is the broadcast address!) must the bridge forward the packet on all interfaces"
- Paridade simples detecta 1 erro; CRC detecta rajadas — https://www.cs.princeton.edu/courses/archive/spring18/cos463/lectures/L08-error-control.pdf — "All burst errors of length ≤ g − 1" (paridade: d_min = 2, detecta erro de 1 bit; número par de bits trocados passa)
- LLC é a subcamada de cima do enlace; MAC abaixo — https://standards.ieee.org/ieee/802.2/1048 — "the logical link control (LLC) sublayer, which constitutes the top sublayer in the data link layer"
- LLC multiplexa protocolos sobre a MAC (apoio) — https://en.wikipedia.org/wiki/Logical_link_control — "is primarily concerned with multiplexing protocols transmitted over the MAC layer"
- Domínio de colisão, hub, switch, broadcast, roteador, VLAN, tabela MAC, inundação, full-duplex — https://www.inf.ufes.br/~zegonc/material/S.O.%20II/Switching.pdf — "Todos as portas de um hub compartilham o mesmo segmento" / "Propagam broadcasts para todas as suas portas." / "um switch aprende quais são os endereços MAC associados a cada uma das suas interfaces" / "a estação pode enviar e receber dados ao mesmo tempo"
- Cada porta do switch é um domínio de colisão (apoio) — https://www.ionos.com/pt-br/digitalguide/servidor/conhecimento/dominio-de-colisao/ — "cria seus próprios domínios de colisão"
- Tag 802.1Q: 4 bytes, TPID 0x8100, prioridade 3 bits, VID 12 bits, 4094 utilizáveis — https://erg.abdn.ac.uk/users/gorry/course/lan-pages/vlan-advanced.html — "TPID has a defined value of 0x8100." / "It has 12 bits allowing identification of 4096 (2^12) VLANs."
- Tronco leva várias VLANs num enlace; modo acesso é não-tronco — https://www.cisco.com/en/US/docs/general/Test/dwerblo/broken_guide/layer2.html — "carry the traffic of multiple VLANs over a single link" / "Puts the LAN port into permanent nontrunking mode."
- Quadro sem tag no tronco vai para a VLAN nativa; padrão VLAN 1 (material Cisco Networking Academy hospedado na Univ. de Tartu) — https://courses.cs.ut.ee/all/MTAT.08.003/mat/2mrs/course/module3/3.1.2.4/3.1.2.4.html — "forwards those frames to the native VLAN" / "The default native VLAN is VLAN 1."
- STP evita laços; raiz = menor Bridge ID; prioridade padrão 32768 — https://documentation.meraki.com/Switching/MS_-_Switches/Design_and_Configure/Configuration_Guides/Port_and_VLAN_Configuration/Spanning_Tree_Protocol_(STP)_Overview — "The switch with the lowest BID will become the root bridge."
- RSTP: estados descarte/aprendizado/encaminhamento; papéis alternate e backup; hello 2 s — https://www.cisco.com/c/en/us/support/docs/lan-switching/spanning-tree-protocol/24062-146.html — "The 802.1D disabled, blocking, and listening states are merged into a unique 802.1w discarding state." / "every <hello-time> seconds (2 by default)"
- NÃO CONFERIDO: o tempo "30 a 50 s" de convergência do 802.1D (a Cisco dá o exemplo de 30 s); por isso o texto diz só "dezenas de segundos".

### 05-redes-sem-fio

- Gerações Wi-Fi 4/5/6/6E/7 e faixas — https://arubanetworking.hpe.com/techdocs/aos/wifi-design-deploy/generations/overview/ — Wi-Fi 4 "2.4 GHz, 5 GHz"; Wi-Fi 5 "5 GHz"; Wi-Fi 6E "6 GHz"; Wi-Fi 7 "2.4 GHz, 5 GHz, 6 GHz (opt.)"
- Wi-Fi 7 e as faixas — https://www.wi-fi.org/discover-wi-fi/wi-fi-certified-7 (lido em 22/12/2026) — "enhances performance across the 2.4 GHz, 5 GHz, and 6 GHz bands"; a página não diz se o 6 GHz é obrigatório. O texto da apostila diz "2,4, 5 e 6 GHz (o 6 GHz pode faltar no equipamento)", com base na tabela da HPE Aruba acima ("6 GHz (opt.)"). O guia em PDF da Wi-Fi Alliance continua NÃO CONFERIDO (pede login).
- Anúncio dos nomes de geração em 03/10/2018; Wi-Fi 6 = 802.11ax, Wi-Fi 5 = ac, Wi-Fi 4 = n; marca Wi-Fi® — https://www.wi-fi.org/node/35672 — "October 3, 2018" / "easily differentiate between Wi-Fi® technologies"
- Limite de RTS (RTS threshold) — https://www.cisco.com/c/dam/assets/sol/sb/isa500_emulator/help/guide/ae1269129.html — "The RTS threshold determines the packet size that requires a Request To Send (RTS)/Clear To Send (CTS) handshake before sending"
- 802.11b 11 Mbps; 802.11g 54 Mbps em 2,4 GHz; 802.11a 54 Mbps em 5 GHz; canais 1, 6, 11; CSMA/CA — https://www3-realm.cisco.com/en/US/docs/solutions/Enterprise/Mobility/vowlan/41dg/vowlan_ch3.html — "IEEE 802.11b provides rates of 1, 2, 5.5, and 11 Mbps." / "only three non-overlapping (and thus, non-interfering) channels: 1, 6, and 11" / "The IEEE 802.11 MAC is a Carrier Sense Multiple Access-Collision Avoidance (CSMA-CA) algorithm"
- Canais de 20 MHz; 5 GHz tem mais canais sem sobreposição — https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Channel_Planning_Best_Practices — "three non-overlapping channels 1, 6 and 11" / "20MHz wide channels"
- BSS, ESS, SSID, ad hoc, terminal oculto, RTS/CTS, ACK, SIFS/DIFS, NAV — https://www.cs.utexas.edu/~mhan/courses/cs356r/sp23/lecture_notes/CS356R-05-03-LINK-802.11.pdf — "802.11: no collision detection!" / "A and C cannot hear each other" / "NAV = remaining duration to keep quiet" / "ACK needed due to hidden terminal problem"
- BSSID é um endereço MAC por SSID no AP — https://documentation.meraki.com/Wireless/Design_and_Configure/Architecture_and_Best_Practices/Calculating_Cisco_Meraki_BSSID_MAC_Addresses — "Each SSID on a Cisco Meraki access point is represented as a unique MAC address known as a BSSID."
- WEP fraco; WPA usa TKIP; WPA2 usa AES-CCMP (802.11i); Enterprise com RADIUS/802.1X; Personal com chave comum — https://cisco.com/en/US/docs/solutions/Enterprise/Mobility/emob30dg/WSecure.html — "WPA uses Temporal Key Integrity Protocol (TKIP) for encryption" / "Enterprise requires support for RADIUS/802.1x-based authentication"
- WEP usa RC4; IV de 24 bits; CCMP é o único com AES; 802.1X bloqueia até autenticar; PSK — https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-97.pdf — "uses the RC4 stream cipher algorithm to encrypt wireless communications" / "The IEEE 802.1X framework provides the means to block user access until authentication is successful." (documento retirado pelo NIST em 31/12/2025; usado só para fatos históricos de WEP/TKIP/CCMP)
- Papéis do 802.1X (suplicante, autenticador = AP, servidor de autenticação); WPA como solução provisória no hardware antigo — https://nvlpubs.nist.gov/nistpubs/legacy/sp/nistspecialpublication800-97.pdf — "The supplicant is the entity being authenticated." / "the AP in Figure 3-2 serves as an authenticator." / "created an interim solution that could be deployed using existing IEEE 802.11 hardware"
- WPA3-Personal com SAE, resistente a dicionário offline, sigilo futuro; Enterprise 192 bits; Enhanced Open — https://www.wi-fi.org/node/7323 — "This capability is enabled through Simultaneous Authentication of Equals (SAE)." / "The technology is resistant to offline dictionary attacks."
- 802.15.1 derivado do Bluetooth (WPAN) — https://grouper.ieee.org/groups/802/15/pub/TG1.html — "Wireless Personal Area Network standard based on the Bluetooth™ v1.1 Foundation Specifications"
- 5G NR e LTE (4G) definidos pelo 3GPP — https://www.3gpp.org/technologies/5g-system-overview — "5G's radio technology is called NR (for New Radio)." / "with LTE (4G) delivered by over 800 operators"
- NÃO CONFERIDO: taxas máximas teóricas de 802.11n/ac/ax/be; ficaram fora do texto.

### 06-enderecamento-ipv4-e-sub-redes

- Cabeçalho IPv4: IHL em palavras de 32 bits (mínimo 5), Total Length até 65.535, Identification, flags DF/MF, offset em 8 octetos, TTL, Protocol, checksum só do cabeçalho, endereços de 32 bits, 576 — https://www.rfc-editor.org/rfc/rfc791.html — "Internet Header Length is the length of the internet header in 32 bit words" / "The fragment offset is measured in units of 8 octets (64 bits)." / "If this field contains the value zero, then the datagram must be destroyed." / "A checksum on the header only."
- Checksum refeito a cada salto (TTL muda); remontagem no destino; cabeçalho máximo de 60 octetos — https://www.rfc-editor.org/rfc/rfc791.html — "Since some header fields change (e.g., time to live), this is recomputed and verified" / "with reassembly taking place at the destination internet protocol module in the destination host" / "The maximal internet header is 60 octets."
- Números de protocolo 1 ICMP, 6 TCP, 17 UDP — https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml — "1 | ICMP | Internet Control Message" / "6 | TCP | Transmission Control" / "17 | UDP | User Datagram"
- APIPA (Windows) usa 169.254/16 quando não alcança DHCP — https://support.microsoft.com/kb/220874 — "169.254.0.0-169.254.255.255 for Automatic Private IP Addressing"
- Classes A (0), B (10), C (110) — https://www.rfc-editor.org/rfc/rfc791.html — Class A "zero", B "10", C "110"
- Classe D (1110, 224-239) e E (1111, reservada) — https://www.rfc-editor.org/rfc/rfc1112.html — "1110" / "reserved for future addressing modes"
- CIDR: prefixo/tamanho, fim das classes, agregação, /32 rota de host — https://www.rfc-editor.org/rfc/rfc4632.html — "a decimal value between 0 and 32 that describes the number of significant bits" / "deprecate the Class A/B/C network address assignment system"
- Privados — https://www.rfc-editor.org/rfc/rfc1918.html — "10.0.0.0        -   10.255.255.255  (10/8 prefix)" / "172.16.0.0      -   172.31.255.255  (172.16/12 prefix)" / "192.168.0.0     -   192.168.255.255 (192.168/16 prefix)"
- 100.64.0.0/10 para CGN — https://www.rfc-editor.org/rfc/rfc6598.html — "The Shared Address Space address range is 100.64.0.0/10."
- 169.254/16 link-local, usáveis 169.254.1.0 a 169.254.254.255, não roteado — https://www.rfc-editor.org/rfc/rfc3927.html — "in the range from 169.254.1.0 to 169.254.254.255 inclusive"
- 0.0.0.0 só como origem na inicialização; 255.255.255.255 não sai da rede; 127/8 nunca fora do host; broadcast dirigido — https://www.rfc-editor.org/rfc/rfc1122.html — "MUST NOT be sent, except as a source address as part of an initialization procedure" / "Addresses of this form MUST NOT appear outside a host."
- Registro IANA de faixas especiais (0/8, 127/8, 169.254/16, 192.0.2.0/24, 240/4, 255.255.255.255/32) — https://www.iana.org/assignments/iana-ipv4-special-registry/iana-ipv4-special-registry.xhtml — "Loopback" / "Link Local" / "Documentation (TEST-NET-1)" / "Limited Broadcast"
- /31 em enlace ponto a ponto — https://www.rfc-editor.org/rfc/rfc3021.html — "MUST be interpreted as host addresses"
- Sub-rede vem da parte de host; máscara; sub-redes tudo 0 / tudo 1 não usadas (regra antiga) — https://www.rfc-editor.org/rfc/rfc950.html — "the values of all zeros and all ones in the subnet field should not be assigned to actual (physical) subnets"
- Prática moderna usa todas as sub-redes — https://www.rfc-editor.org/rfc/rfc1878.html — "Modern software will be able to utilize all definable networks."
- Todas as contas do capítulo e das questões N051-N060 conferidas com o módulo ipaddress (python3 -I): work07/B/contas06.py.

### Divergências registradas

- Sub-rede zero e sub-rede "tudo 1": RFC 950 (1985) mandava não usar; RFC 1878 e a prática com CIDR usam todas. O capítulo ensina 2^n sub-redes e avisa da regra antiga.
- Tamanho do quadro Ethernet: 64 a 1518 bytes sem preâmbulo/SFD (Cisco, UMaine); com preâmbulo e SFD somam-se 8 bytes. O capítulo diz qual conta usa.
- Wi-Fi 7 em 6 GHz: a HPE Aruba marca 6 GHz como opcional no Wi-Fi 7.

## Fontes do Grupo C (capítulos 07, 08 e 09) — conferidas com WebFetch em 2026-12-15

### 07-ipv6

- "::" representa um ou mais grupos de zeros, só uma vez — https://www.rfc-editor.org/rfc/rfc4291.html — "The use of "::" indicates one or more groups of 16 bits of zeros." / "The "::" can only appear once in an address."
- Notação de prefixo — https://www.rfc-editor.org/rfc/rfc4291.html — "An IPv6 address prefix is represented by the notation: ipv6-address/prefix-length"
- Tipos: ::/128, ::1/128, FF00::/8, FE80::/10, resto global — https://www.rfc-editor.org/rfc/rfc4291.html — tabela: "Unspecified ::/128", "Loopback ::1/128", "Multicast FF00::/8", "Link-Local unicast FE80::/10", "Global Unicast (everything else)"
- Sem broadcast — https://www.rfc-editor.org/rfc/rfc4291.html — "There are no broadcast addresses in IPv6, their function being superseded by multicast addresses."
- Anycast — https://www.rfc-editor.org/rfc/rfc4291.html — "An IPv6 anycast address is an address that is assigned to more than one interface"
- EUI-64 modificado (inverte bit u, insere FF FE) — https://www.rfc-editor.org/rfc/rfc4291.html — "Modified EUI-64 format interface identifiers are formed by inverting the "u" bit" / "insert two octets, with hexadecimal values of 0xFF and 0xFE"
- IID de 64 bits — https://www.rfc-editor.org/rfc/rfc4291.html — "Interface IDs are required to be 64 bits long and to be constructed in Modified EUI-64 format."
- ff02::1 e ff02::2; solicited-node — https://www.rfc-editor.org/rfc/rfc4291.html — "FF02:0:0:0:0:0:0:1" / "FF02:0:0:0:0:0:0:2" / "taking the low-order 24 bits of an address (unicast or anycast) and appending those bits to the prefix FF02:0:0:0:0:1:FF00::/104"
- Exemplo de abreviação — https://www.rfc-editor.org/rfc/rfc4291.html — "2001:DB8:0:0:8:800:200C:417A" ... "2001:DB8::8:800:200C:417A"
- Loopback não vai em interface física — https://www.rfc-editor.org/rfc/rfc4291.html — "It must not be assigned to any physical interface."
- Endereço é da interface; link-local obrigatório — https://www.rfc-editor.org/rfc/rfc4291.html — "IPv6 addresses of all types are assigned to interfaces, not nodes." / "All interfaces are required to have at least one Link-Local unicast address"
- Regras de abreviação (RFC 5952) — https://www.rfc-editor.org/rfc/rfc5952.html — "Leading zeros MUST be suppressed." / "The use of the symbol "::" MUST be used to its maximum capability." / "The symbol "::" MUST NOT be used to shorten just one 16-bit 0 field." / "the longest run of consecutive 16-bit 0 fields MUST be shortened" / "the first sequence of zero bits MUST be shortened." / "MUST be represented in lowercase."
- 2000::/3, fc00::/7, fe80::/10, ff00::/8 no registro IANA — https://www.iana.org/assignments/ipv6-address-space/ipv6-address-space.xhtml — "IANA unicast address assignments are currently limited to the IPv6 unicast address range of 2000::/3."
- ULA fc00::/7, bit L, Global ID 40 bits, não roteável na internet — https://www.rfc-editor.org/rfc/rfc4193.html — "FC00::/7 prefix to identify Local IPv6 unicast addresses." / "Set to 1 if the prefix is locally assigned." / "40-bit global identifier" / "They are not expected to be routable on the global Internet." (fd00::/8 = fc00::/7 com L=1: dedução do formato, conferida em Python)
- Prefixo de documentação — https://www.rfc-editor.org/rfc/rfc3849.html — "The prefix allocated for documentation purposes is 2001:DB8::/32"
- Cabeçalho IPv6: campos, Flow Label 20 bits, Payload Length 16 bits, Hop Limit 8 bits — https://www.rfc-editor.org/rfc/rfc8200.html — "The 20-bit Flow Label field" / "16-bit unsigned integer. Length of the IPv6 payload" / "Decremented by 1 by each node that forwards the packet."
- 40 bytes: diagrama da RFC 8200 tem 10 linhas de 32 bits (conta 4+8+20+16+8+8+128+128 = 320 bits = 40 bytes conferida em Python, contas07.py) — https://www.rfc-editor.org/rfc/rfc8200.html — seção 3, figura do cabeçalho
- Extensões contam no Payload Length; Next Header usa valores do Protocol do IPv4 — https://www.rfc-editor.org/rfc/rfc8200.html — "any extension headers (see Section 4) present are considered part of the payload" / "Uses the same values as the IPv4 Protocol field [IANA-PN]."
- Ordem recomendada das extensões e Hop-by-Hop logo após o cabeçalho — https://www.rfc-editor.org/rfc/rfc8200.html — "it is recommended that those headers appear in the following order:" / "must immediately follow the IPv6 header"
- Fragmentação só na origem; MTU mínima 1280 — https://www.rfc-editor.org/rfc/rfc8200.html — "fragmentation in IPv6 is performed only by source nodes, not by routers along a packet's delivery path" / "IPv6 requires that every link in the Internet have an MTU of 1280 octets or greater."
- Sem checksum no cabeçalho — https://www.rfc-editor.org/rfc/rfc8200.html — "Some IPv4 header fields have been dropped or made optional" (ausência do campo checksum: conferida pela figura do cabeçalho)
- ICMPv6: Next Header 58, tipos 1, 2, 3, 4, 128, 129; erro 0-127 — https://www.rfc-editor.org/rfc/rfc4443.html — "identified by a Next Header value of 58" / "error messages have message types from 0 to 127; informational messages have message types from 128 to 255."
- NDP: 5 mensagens, tipos 133-137, equivale a ARP + Router Discovery + Redirect, Hop Limit 255, flags M e O — https://www.rfc-editor.org/rfc/rfc4861.html — "Neighbor Discovery defines five different ICMP packet types" / "corresponds to a combination of the IPv4 protocols" / "By setting the Hop Limit to 255, Neighbor Discovery is immune to" / "Managed address configuration" / "Other configuration"
- SLAAC, link-local com prefixo FE80::0, DAD com NS/NA, endereço tentativo, SLAAC + DHCPv6 juntos — https://www.rfc-editor.org/rfc/rfc4862.html — "requires no manual configuration of hosts" / "appending an identifier of the interface to the well-known link-local prefix" / "uses Neighbor Solicitation and Advertisement messages" / "Both stateless address autoconfiguration and DHCPv6 may be used simultaneously"
- DHCPv6: portas 546/547, ff02::1:2, com ou sem estado — https://www.rfc-editor.org/rfc/rfc8415.html — "Clients listen for DHCP messages on UDP port 546." / "listen for DHCP messages on UDP port 547." / "can operate either in place of or in addition to stateless address autoconfiguration (SLAAC)."
- Evitar IID com MAC (privacidade) — https://www.rfc-editor.org/rfc/rfc8064.html — "By default, nodes SHOULD NOT employ IPv6 address generation schemes that embed a stable link-layer address in the IID."
- Pilha dupla e túnel IPv6 em IPv4, protocolo 41 — https://www.rfc-editor.org/rfc/rfc4213.html — "IPv6 nodes that provide complete IPv4 and IPv6 implementations are called "IPv6/IPv4 nodes"." / "encapsulating IPv6 packets within IPv4 headers" / "the value of the protocol field is 41"
- NAT64 + DNS64 — https://www.rfc-editor.org/rfc/rfc6146.html — "allows IPv6-only clients to contact IPv4 servers using unicast UDP, TCP, or ICMP." / "allow an IPv6-only client to initiate communications to an IPv4-only server."
- Números de protocolo 41 e 58 — https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml — "41 | IPv6 | IPv6 encapsulation" / "58 | IPv6-ICMP | ICMP for IPv6"
- Contas (abreviação, expansão, EUI-64, solicited-node, /48 em /64, faixas) — work07/C/contas07.py (python3 -I, módulo ipaddress)

### 08-roteamento-e-icmp

- Maior prefixo (longest match) — https://www.rfc-editor.org/rfc/rfc1812.html — "Routers must use the most specific matching route (the longest matching network prefix) when forwarding traffic."
- Roteador descarta TTL zero e gera ICMP — https://www.rfc-editor.org/rfc/rfc1812.html — "Drops datagrams whose time-to-live fields have reached zero."
- Distância administrativa: definição, menor vence, valores 0/1/20/90/110/115/120/170/200/255 — https://www.cisco.com/c/en/us/support/docs/ip/border-gateway-protocol-bgp/15986-admin-distance.html — "AD is a value used to rank the trustworthiness of routing information sources." / "Lower values are preferred over higher ones." (valores são padrão Cisco; outros fabricantes usam outros números)
- RIP: 15 saltos, 16 = infinito, contagem ao infinito, split horizon, poisoned reverse, 30 s, UDP 520, Bellman-Ford, 224.0.0.9 — https://www.rfc-editor.org/rfc/rfc2453.html — "limited to networks whose longest path (the network's diameter) is 15 hops." / "the value 16 (infinity)" / "depends upon "counting to infinity"" / "Every 30 seconds" / "UDP port number 520" / "based on the Bellman-Ford (or distance vector) algorithm." / "The IP multicast address is 224.0.0.9."
- OSPF: estado de enlace, dentro de um AS, base idêntica, árvore de caminhos mínimos, área 0 backbone, custo na saída da interface, protocolo IP 89 — https://www.rfc-editor.org/rfc/rfc2328.html — "a link-state routing protocol" / "designed to be run internal to a single Autonomous System" / "maintains an identical database" / "constructs a tree of shortest paths with itself as root" / "The OSPF backbone is the special OSPF Area 0" / "A cost is associated with the output side of each router interface" / "using IP protocol 89."
- OSPF usa Dijkstra; toda área ligada ao backbone — https://www.iol.unh.edu/sites/default/files/knowledgebase/routing/Routing_OSPF_Guide.pdf — "To do this they use what's called Dijkstra's algorithm." / "Every area must have a connection, whether physical or virtual, to the backbone."
- BGP: entre sistemas autônomos, AS, TCP 179, AS_PATH, IBGP × EBGP — https://www.rfc-editor.org/rfc/rfc4271.html — "an inter-Autonomous System routing protocol." / "a set of routers under a single technical administration" / "BGP listens on TCP port 179." / "identifies the autonomous systems through which routing information"
- BGP é vetor de caminho — https://rfc-editor.org/rfc/rfc4274 — "it uses a modified distance vector algorithm, referred to as a "Path Vector" algorithm." / "uses path information to avoid traditional distance vector problems."
- ICMP: parte integrante do IP; tipo 3 códigos 0-4; tipo 11 códigos 0 e 1; eco 8 e resposta 0; redirect 5; source quench 4; sem ICMP sobre ICMP; não torna o IP confiável — https://www.rfc-editor.org/rfc/rfc792.html — "ICMP is actually an integral part of IP" / "3 = port unreachable; 4 = fragmentation needed and DF set;" / "0 = time to live exceeded in transit" / "no ICMP messages are sent about ICMP messages." / "not to make IP reliable"
- ICMP é protocolo IP 1 — https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml — "1 | ICMP | Internet Control Message"
- traceroute Linux: UDP porta 33434, 3 sondas, 30 saltos, -I usa ICMP ECHO — https://www.man7.org/linux/man-pages/man8/traceroute.8.html — "attempts to elicit an ICMP TIME_EXCEEDED response from each gateway along the path to the host." / "The "unlikely" port of the first probe is 33434" / "The default is 3." / "Use ICMP ECHO for probes."
- tracert Windows: ICMP Echo Request, TTL crescente, 30 saltos — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert — "sending the first echo Request message with a TTL of 1 and incrementing the TTL by 1" / "The maximum number of hops is 30 by default"
- Contas (maior prefixo, TTL, sondas) — work07/C/contas08.py
- NÃO CONFERIDO com fonte aberta própria: "rota estática × dinâmica" e "IGP × EGP" como termos gerais (usados só de forma descritiva; RFC 4271 cita "interior gateway protocol" dentro do AS).

### 09-transporte-tcp-e-udp

- Faixas de portas 0-1023, 1024-49151, 49152-65535 — https://www.rfc-editor.org/rfc/rfc6335.html — "the System Ports, also known as the Well Known Ports, from 0-1023" / "the User Ports, also known as the Registered Ports, from 1024-49151" / "the Dynamic Ports, also known as the Private or Ephemeral Ports, from 49152-65535"
- Socket = IP + porta — https://www.rfc-editor.org/rfc/rfc793.html — "we concatenate an internet address identifying the TCP with a port identifier to create a socket" (RFC 793 está obsoleta pela 9293, mas a definição não mudou)
- Conexão = par de sockets; portas multiplexam — https://www.rfc-editor.org/rfc/rfc9293.html — "A connection is defined by a pair of sockets." / "TCP uses port numbers to identify application services and to multiplex distinct flows between hosts."
- UDP: mínimo de mecanismo, cabeçalho de 8 bytes, porta de origem opcional, protocolo 17 — https://www.rfc-editor.org/rfc/rfc768.html — "with a minimum of protocol mechanism" / "The minimum value of the length is eight." / "If not used, a value of zero is inserted." / "This is protocol 17 (21 octal)"
- TCP: serviço confiável, em ordem, fluxo de bytes; bidirecional — https://www.rfc-editor.org/rfc/rfc9293.html — "TCP provides a reliable, in-order, byte-stream service to applications." / "Data flow is supported bidirectionally over TCP connections"
- Cabeçalho: tamanhos dos campos, Data Offset em palavras de 32 bits, 20 bytes sem opções — https://www.rfc-editor.org/rfc/rfc9293.html — "Sequence Number: 32 bits" / "Window: 16 bits" / "The number of 32-bit words in the TCP header." / "This is 20 in the (rare) case that no options are present"
- Flags CWR ECE URG ACK PSH RST SYN FIN — https://www.rfc-editor.org/rfc/rfc9293.html — "The currently assigned control bits are CWR, ECE, URG, ACK, PSH, RST, SYN, and FIN."
- Handshake de 3 vias; SYN e FIN consomem número de sequência; ISN — https://www.rfc-editor.org/rfc/rfc9293.html — "The "three-way handshake" is the procedure used to establish a connection." / "The SYN and FIN are the only controls requiring this protection." / "If SYN is set, the sequence number is the initial sequence number (ISN) and the first data octet is ISN+1."
- ACK = próximo byte esperado; janela = bytes aceitos — https://www.rfc-editor.org/rfc/rfc9293.html — "the next sequence number the sender of the segment is expecting to receive." / "that the sender of this segment is willing to accept."
- Estados e TIME-WAIT 2×MSL, MSL 2 minutos — https://www.rfc-editor.org/rfc/rfc9293.html — "LISTEN, SYN-SENT, SYN-RECEIVED, ESTABLISHED, FIN-WAIT-1, FIN-WAIT-2," / "it MUST linger in the TIME-WAIT state for a time 2xMSL" / "For this specification the MSL is taken to be 2 minutes."
- Encerramento — https://www.rfc-editor.org/rfc/rfc9293.html — "it enters the FIN-WAIT-1 state." / "When the other TCP peer has both acknowledged the FIN and sent a FIN of its own, the first TCP peer can ACK this FIN."
- MSS = MTU − cabeçalhos fixos; MSS padrão 536 / 1220 — https://www.rfc-editor.org/rfc/rfc9293.html — "should be equal to the effective MTU minus the fixed IP and TCP headers." / "a default send MSS of 536 (576 - 40) for IPv4 or 1220 (1280 - 60) for IPv6."
- RFC 9293 substitui a RFC 793 — https://www.rfc-editor.org/rfc/rfc9293.html — "This document obsoletes RFC 793"
- Controle de congestionamento obrigatório — https://www.rfc-editor.org/rfc/rfc9293.html — "A TCP endpoint MUST implement the basic congestion control algorithms slow start, congestion avoidance"
- Slow start, congestion avoidance, timeout, fast retransmit/recovery, IW, min(cwnd, rwnd) — https://www.rfc-editor.org/rfc/rfc5681.html — "The slow start algorithm is used when cwnd < ssthresh." / "increments cwnd by at most SMSS bytes for each ACK received" / "incremented by roughly 1 full-sized segment per round-trip time (RTT)." / "ssthresh = max (FlightSize / 2, 2*SMSS)" / "which equals 1 full-sized segment." / "uses the arrival of 3 duplicate ACKs" / "cwnd set to ssthresh plus 3*SMSS." / "a TCP MUST set cwnd to ssthresh (the value set in step 2)." / "The minimum of cwnd and rwnd governs data transmission."
- Janela de 16 bits; escala até 30 bits, deslocamento máx. 14, só no SYN — https://www.rfc-editor.org/rfc/rfc7323.html — "The TCP header uses a 16-bit field to report the receive window" / "expands the definition of the TCP window to 30 bits" / "the shift count MUST be limited to 14" / "This option is sent only in a <SYN> segment"
- Janela inicial de 10 segmentos é experimental — https://www.rfc-editor.org/rfc/rfc6928.html — "min (10*MSS, max (2*MSS, 14600))" (Category: Experimental)
- QUIC sobre UDP, com TLS integrado, vários fluxos — https://www.rfc-editor.org/rfc/rfc9000.html — "QUIC is a secure general-purpose transport protocol." / "QUIC packets are carried in UDP datagrams." / "QUIC integrates the TLS handshake." / "A QUIC connection can carry multiple simultaneous streams."
- TCP = protocolo 6; UDP = 17 — https://www.iana.org/assignments/protocol-numbers/protocol-numbers.xhtml — "6 | TCP | Transmission Control" / "17 | UDP | User Datagram"
- Contas (handshake, ACK, MSS, janela/RTT, slow start, IW) — work07/C/contas09.py

### Pontos em que as fontes divergem ou que pedem cuidado

- Janela inicial do TCP: livros e provas começam o slow start em 1 MSS; a RFC 5681 permite IW de 2 a 4 segmentos (3 para SMSS 1460); a RFC 6928 (experimental) propõe até 10. No texto, as contas usam 1 MSS e isso está dito.
- Distância administrativa: valores são padrão Cisco (fonte Cisco), não norma IETF.
- traceroute do Linux usa UDP por padrão; tracert do Windows usa ICMP Echo.
- Ordem das extensões IPv6: a RFC 8200 recomenda Hop-by-Hop, Destination Options, Routing, Fragment, AH, ESP, Destination Options (algumas apostilas trazem ordem diferente).
- EUI-64: a RFC 4291 descreve o formato; a RFC 8064 recomenda não usar o MAC no IID por padrão (privacidade).

### Acréscimos (07-ipv6)

- Anycast: vai ao "mais próximo"; tirado do espaço unicast — https://www.rfc-editor.org/rfc/rfc4291.html — "routed to the "nearest" interface having that address, according to the routing protocols' measure of distance." / "Anycast addresses are allocated from the unicast address space"
- Site-local obsoleto — https://www.rfc-editor.org/rfc/rfc4291.html — "Site-Local addresses are now deprecated as defined in [SLDEP]." (SLDEP = RFC 3879; prefixo 1111111011 = fec0::/10)
- Gateway vem do RA; DHCPv6 sem opção de roteador padrão — https://datatracker.ietf.org/doc/html/draft-droms-dhc-dhcpv6-default-router-00 — "configuration information concerning default routers and prefixes was best learned exclusively via Router Advertisements" / "no DHCPv6 options were defined to carry such information." (é um draft, não RFC; a RFC 8415 também não define essa opção)

### Acréscimos (08-roteamento-e-icmp)

- AS_PATH detecta laços; BGP por política — https://rfc-editor.org/rfc/rfc4274 — "The path information assists BGP in detecting AS loops, thereby allowing BGP speakers to select loop-free routes." / "routing is determined using semantically rich routing policies."
- traceroute: destino responde porta inalcançável; "*" = sem resposta — https://www.man7.org/linux/man-pages/man8/traceroute.8.html — "until we get an ICMP "port unreachable" (or TCP reset)" / "If there is no response within a certain timeout, an "*" (asterisk) is printed for that probe."
- NÃO CONFERIDO (fica fora do texto): regra de custo OSPF por banda de referência; afirmação de que o OSPF converge mais rápido que o RIP.

### Acréscimos (09-transporte-tcp-e-udp)

- HTTP/3 sobre QUIC — https://www.rfc-editor.org/rfc/rfc9114.html — "This document describes a mapping of HTTP semantics over QUIC."
- HTTP/1.1 sobre TCP — https://www.rfc-editor.org/rfc/rfc9112.html — "indicates a default connection of TCP over IP, with a default TCP port of 80"
- SMTP sobre TCP — https://www.rfc-editor.org/rfc/rfc5321.html — "While this document specifically discusses transport over TCP, other transports are possible."
- SSH sobre TCP, porta 22 — https://www.rfc-editor.org/rfc/rfc4253.html — "which typically runs on top of TCP/IP." / "the server normally listens for connections on port 22."
- DNS UDP e TCP porta 53 — https://www.rfc-editor.org/rfc/rfc1035.html — "using TCP on server port 53 (decimal)" / "datagram access using UDP on UDP port 53 (decimal)."
- DHCP sobre UDP 67/68 — https://www.rfc-editor.org/rfc/rfc2131.html — "DHCP uses UDP as its transport protocol."
- NTP UDP 123 — https://www.rfc-editor.org/rfc/rfc5905.html — "ordinarily the NTP port number PORT (123) assigned by the IANA."
- NÃO CONFERIDO (fica fora ou só como uso descritivo): exemplos de portas registradas (3306, 3389) — retirados; "voz e vídeo em tempo real preferem UDP" é descrição de uso, sem fonte normativa.

## Fontes do Grupo D (capítulos 10, 11 e 12) — conferidas com WebFetch em 2026-12-15

### 10-servicos-de-aplicacao

- DNS recursivo × iterativo — https://www.rfc-editor.org/rfc/rfc1034.html — "and "iterative", in which the server refers the client to another server and lets the client pursue the query."
- DNS recursivo nunca devolve referência — RFC 1034 §4.3.1 — "returns either an error or the answer, but never referrals."
- Espaço de nomes em árvore e raiz — RFC 1034 §3.1 — "The domain name space is a tree structure."
- Zona — RFC 1034 §4.2 — "After all cuts are made, each group of connected name space is a separate zone."
- Transferência de zona AXFR — RFC 1034 §4.3.5 — "the secondary server must request a zone transfer via an AXFR request for the zone."
- CNAME sem outros dados — RFC 1034 §3.6.2 — "If a CNAME RR is present at a node, no other data should be present"
- Reverso in-addr.arpa — RFC 1034 §5.2.1 — "The octets of the IP address are reversed, used as name components, and suffixed with "IN-ADDR.ARPA"."
- Tipos de registro — https://www.rfc-editor.org/rfc/rfc1035.html — "NS 2 an authoritative name server" / "MX 15 mail exchange" / "PTR 12 a domain name pointer" / "SOA 6 marks the start of a zone of authority" / "TXT 16 text strings" / "CNAME 5 the canonical name for an alias"
- Porta 53 UDP e TCP — RFC 1035 — "Messages sent over TCP connections use server port 53 (decimal)."
- Limite UDP 512 bytes — RFC 1035 — "Messages carried by UDP are restricted to 512 bytes (not counting the IP or UDP headers)."
- MX: menor preferência vence — RFC 1035 — "Lower values are preferred."
- SOA SERIAL/REFRESH/RETRY/EXPIRE/MINIMUM — RFC 1035 — "The unsigned 32 bit version number of the original copy of the zone."
- AAAA tipo 28 — https://www.rfc-editor.org/rfc/rfc3596.html — "The AAAA resource record type is a record specific to the Internet class that stores a single IPv6 address."
- ip6.arpa — RFC 3596 §2.5 — "A special domain is defined to look up a record given an IPv6 address."
- DNS sobre TCP obrigatório; AXFR por TCP; TC → refazer por TCP — https://www.rfc-editor.org/rfc/rfc7766.html — "All general-purpose DNS implementations MUST support both UDP and TCP transport."
- DHCP mensagens — https://www.rfc-editor.org/rfc/rfc2131.html — "Client broadcast to locate available servers." (DHCPDISCOVER); "Client to server indicating network address is already in use." (DHCPDECLINE)
- DHCP portas — RFC 2131 — "DHCP messages from a client to a server are sent to the 'DHCP server' port (67)"
- DHCP relay — RFC 2131 §1.5 — "an Internet host or router that passes DHCP messages between DHCP clients and DHCP servers."
- DHCP concessão — RFC 2131 §2.2 — "the period over which a network address is allocated to a client is referred to as a "lease"."
- DHCP T1/T2 — RFC 2131 §4.4.5 — "T1 defaults to (0.5 * duration_of_lease)." / "T2 defaults to (0.875 * duration_of_lease)."
- DHCP RENEWING/REBINDING — RFC 2131 — "At time T1 the client moves to RENEWING state"
- Portas 67/68 UDP no registro — https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml?search=bootp — "bootps 67 udp Bootstrap Protocol Server"
- HTTP portas 80/443 — https://www.rfc-editor.org/rfc/rfc9110.html §4.2.1/4.2.2 — "TCP port 80 (the reserved port for WWW services) is the default." / "TCP port 443 (the reserved port for HTTP over TLS) is the default."
- Proxy e gateway (proxy reverso) — RFC 9110 §3.7 — "a message-forwarding agent that is chosen by the client, usually via local configuration rules"
- HTTP/1.1 conexões persistentes e Host — https://www.rfc-editor.org/rfc/rfc9112.html — "HTTP/1.1 defaults to the use of "persistent connections"" / "A client MUST send a Host header field"
- HTTP/2 binário — https://www.rfc-editor.org/rfc/rfc9113.html — "HTTP/2 also enables more efficient processing of messages through use of binary message framing."
- HTTP/2 multiplexação — RFC 9113 §2 — "Multiplexing of requests is achieved by having each HTTP request/response exchange associated with its own stream."
- HTTP/2 HOL do TCP — RFC 9113 §1 — "Note, however, that TCP head-of-line blocking is not addressed by this protocol."
- HTTP/2 HPACK — RFC 9113 §4.3.1 — "Each endpoint has an HPACK encoder context and an HPACK decoder context"
- HTTP/3 sobre QUIC — https://www.rfc-editor.org/rfc/rfc9114.html — "a mapping of HTTP semantics over the QUIC transport protocol"
- HTTP/3 QPACK — RFC 9114 — "HTTP/3 replaces HPACK with QPACK"
- HTTP/3 Alt-Svc — RFC 9114 — "An HTTP origin can advertise the availability of an equivalent HTTP/3 endpoint via the Alt-Svc HTTP response header field."
- HTTP/3 fluxo bloqueado não trava os outros — RFC 9114 — "one stream that is blocked or suffers packet loss does not prevent progress on other streams."
- QUIC sobre UDP e com TLS — https://www.rfc-editor.org/rfc/rfc9000.html — "QUIC packets are carried in UDP datagrams" / "QUIC integrates the TLS handshake"
- Métodos HTTP — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Methods — "The HEAD method asks for a response identical to a GET request, but without a response body."
- Idempotentes — https://developer.mozilla.org/en-US/docs/Glossary/Idempotent — "All safe methods are idempotent, as well as PUT and DELETE. The POST and PATCH methods are not guaranteed to be idempotent."
- Seguros — https://developer.mozilla.org/en-US/docs/Glossary/Safe/HTTP — "Several common HTTP methods are safe: GET, HEAD, or OPTIONS." / "PUT and DELETE are both idempotent but unsafe."
- Classes e códigos de status — https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status — "Responses are grouped in five classes"; 403: "Unlike 401 Unauthorized, the client's identity is known to the server."; 502: "while working as a gateway to get a response needed to handle the request, got an invalid response."
- TLS 1.3 objetivo — https://www.rfc-editor.org/rfc/rfc8446.html — "The primary goal of TLS is to provide a secure channel between two communicating peers."
- TLS 1.3 sigilo — RFC 8446 — "Static RSA and Diffie-Hellman cipher suites have been removed;" / "all public-key based key exchange mechanisms now provide forward secrecy."
- TLS 1.3 0-RTT — RFC 8446 — "the 0-RTT data is just added to the 1-RTT handshake in the first flight."
- SMTP objetivo — https://www.rfc-editor.org/rfc/rfc5321.html — "The objective of the Simple Mail Transfer Protocol (SMTP) is to transfer mail reliably and efficiently."
- SMTP 25 no registro — IANA ?search=smtp — "smtp 25 tcp Simple Mail Transfer"
- Submissão 587 e relay 25 — https://www.rfc-editor.org/rfc/rfc6409.html — "message submission uses the protocol specified here, normally over port 587." / "Message relay is unaffected, and continues to use SMTP over port 25."
- TLS implícito 465/993/995 — https://www.rfc-editor.org/rfc/rfc8314.html — "the "submissions" service (default port 465), a TLS handshake begins immediately." / "imaps" (default port 993) / "pop3s" (default port 995)
- IMAP 143/993 — https://www.rfc-editor.org/rfc/rfc9051.html — "an IMAP4rev2 server listens on port 143 (cleartext port) or port 993 (Implicit TLS port)."
- IMAP pastas remotas — RFC 9051 — "IMAP4rev2 permits manipulation of mailboxes (remote message folders)"
- POP3 110 — https://www.rfc-editor.org/rfc/rfc1939.html — "the server host starts the POP3 service by listening on TCP port 110."
- POP3 pouca manipulação no servidor — RFC 1939 — "POP3 is not intended to provide extensive manipulation operations of mail on the server."
- FTP controle/dados — https://www.rfc-editor.org/rfc/rfc959.html — "The server-process default data port is the port adjacent to the control connection port (i.e., L-1)."
- FTP PASV — RFC 959 — "This command requests the server-DTP to "listen" on a data port (which is not its default data port)"
- FTP 20/21 — https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml?search=ftp — "ftp 21 tcp File Transfer Protocol [Control]" / "ftp-data 20 tcp File Transfer [Default Data]"
- FTP ativo × firewall, PASV — https://www.rfc-editor.org/rfc/rfc1579.html — "this connection is set up by an active open from the FTP server to the FTP client." / "If, on the other hand, clients use the PASV command, the data channel will be an outgoing call through the firewall."
- SSH 22 — https://www.rfc-editor.org/rfc/rfc4253.html — "When used over TCP/IP, the server normally listens for connections on port 22."
- SSH × telnet — https://www.rfc-editor.org/rfc/rfc4251.html — "while still providing a much higher level of security than that offered by older solutions (e.g., telnet"
- SSH componentes — RFC 4251 — "The Connection Protocol multiplexes the encrypted tunnel into several logical channels."
- Telnet 23 — IANA ?search=telnet — "telnet 23 tcp Telnet"
- NTP 123 — https://www.rfc-editor.org/rfc/rfc5905.html §9.1 — "ordinarily the NTP port number PORT (123) assigned by the IANA."
- NTP estrato — RFC 5905 §3 — "Primary servers are assigned stratum one;" (figura 11: 16 = não sincronizado)
- LDAP — https://www.rfc-editor.org/rfc/rfc4511.html — "LDAP provides access to distributed directory services that act in accordance with X.500 data and service models."
- LDAP 389 / LDAPS 636 — IANA ?search=ldap — "ldap 389 tcp Lightweight Directory Access Protocol" / "ldaps 636 tcp ldap protocol over TLS/SSL (was sldap)"
- SNMP 161/162 — IANA ?search=snmp — "snmp 161 udp SNMP" / "snmptrap 162 udp SNMPTRAP"
- TRACE seguro — https://www.rfc-editor.org/rfc/rfc9110.txt §9.2.1 (lido em 22/12/2026) — "Of the request methods defined by this specification, the GET, HEAD, OPTIONS, and TRACE methods are defined to be safe." Tabela 7 (§9.3.8 e seguintes): TRACE seguro e idempotente; CONNECT não seguro e não idempotente. O capítulo 10 passou a citar o TRACE. PATCH — https://www.rfc-editor.org/rfc/rfc5789.txt — "PATCH is neither safe nor idempotent" (a mesma RFC diz que uma requisição PATCH pode ser emitida de modo idempotente).

### 11-ferramentas-e-gerencia

- ipconfig /all, /release, /renew, /flushdns, /displaydns — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig — "Flushes and resets the contents of the DNS client resolver cache."
- tracert TTL — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tracert — "sending the first echo Request message with a TTL of 1 and incrementing the TTL by 1 on each subsequent transmission"
- tracert /d e /h 30 — mesma página — "Stops attempts to resolve the IP addresses of intermediate routers to their names." / "The default is 30 hops."
- netstat -a -n -o -b -r -s — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netstat — "Displays active TCP connections and includes the process ID (PID) for each connection."; -r: "This is equivalent to the route print command."
- arp -a -d -s — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/arp — "Adds a static ARP entry, associating inet_addr with the physical address eth_addr."
- ping Windows — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping — "Specifies the number of echo Request messages be sent. The default is 4." / -l: "The default is 32."
- nslookup — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/nslookup — "The nslookup command-line tool has two modes: interactive and noninteractive." / "set type: Changes the resource record type for the query."
- route print/add/delete -p — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/route_ws2008 — "By default, added routes are not preserved when the TCP/IP protocol is started."
- pathping — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/pathping — "Because this command displays the degree of packet loss at any given router or link"
- ss — https://man7.org/linux/man-pages/man8/ss.8.html — "Display only listening sockets (these are omitted by default)." / -p "Show processes using sockets."
- ip — https://man7.org/linux/man-pages/man8/ip.8.html — "ip - show / manipulate routing, network devices, interfaces and tunnels" / neighbour: "manage ARP or NDISC cache entries."
- netstat obsoleto no Linux — https://man7.org/linux/man-pages/man8/netstat.8.html — "This program is mostly obsolete. Replacement for netstat is ss." / "Replacement for netstat -r is ip route."
- ifconfig → ip link — https://man7.org/linux/man-pages/man8/ifconfig.8.html — "Please use ip link command from iproute2 package to display link layer informations including the hardware address."
- ping Linux — https://man7.org/linux/man-pages/man8/ping.8.html — "ping uses the ICMP protocol's mandatory ECHO_REQUEST datagram to elicit an ICMP ECHO_RESPONSE" / -c: "Stop after sending count ECHO_REQUEST packets."
- traceroute Linux — https://man7.org/linux/man-pages/man8/traceroute.8.html — -I: "Use ICMP ECHO for probes." / -T: "Use TCP SYN for probes." / porta inicial 33434 (UDP é o padrão) / máx. saltos "The default is 30." / sondas por salto "The default is 3."
- dig — https://dyn.manpages.debian.org/testing/dnsutils/dig.1.en.html — "dig is a flexible tool for interrogating DNS name servers." / -x: "Simplified reverse lookups, for mapping addresses to names." / +trace: "Toggle tracing of the delegation path from the root name servers"
- tcpdump — https://www.tcpdump.org/manpages/tcpdump.1.html — "Write the raw packets to file rather than parsing and printing them out." / -n "Don't convert addresses (i.e., host addresses, port numbers, etc.) to names."
- Wireshark filtro de captura — https://www.wireshark.org/docs/wsug_html_chunked/ChCapCaptureFilterSection.html — "Wireshark capture filters are written in libpcap filter language." (exemplo tcp port 23 and host 10.0.0.5)
- Wireshark filtro de exibição — https://www.wireshark.org/docs/wsug_html_chunked/ChWorkBuildDisplayFilterSection.html — "precisely control which packets are displayed" (exemplos ip.addr==192.168.0.1 e tcp.port in {80, 443, 8080})
- SNMP gerente/agente/MIB — https://www.rfc-editor.org/rfc/rfc3411.html — "has traditionally been called an SNMP agent." / "termed the Management Information Base (MIB)"
- SNMPv3 segurança — RFC 3411 — "provides security services such as the authentication and privacy of messages"
- Níveis de segurança — RFC 3411 — "SYNTAX INTEGER { noAuthNoPriv(1), authNoPriv(2), authPriv(3) }"
- USM: privacidade exige autenticação — https://www.rfc-editor.org/rfc/rfc3414.html — "The User-based Security Model also prescribes that a message needs to be authenticated if privacy is in use."
- USM protocolos — RFC 3414 — "the HMAC-MD5-96 authentication protocol" / "the CBC-DES Symmetric Encryption Protocol which is the first privacy protocol"
- PDUs v2/v3 — https://www.rfc-editor.org/rfc/rfc3416.html — GetRequest-PDU, GetNextRequest-PDU, GetBulkRequest-PDU, Response-PDU, SetRequest-PDU, InformRequest-PDU, SNMPv2-Trap-PDU, Report-PDU
- GetBulk — RFC 3416 — "the efficient and rapid retrieval of large tables."
- Inform confirmado / Trap sem confirmação — RFC 3416 — "This is a confirmed notification delivery mechanism." / "There is no confirmation associated with this notification delivery mechanism."
- Portas 161/162 — https://www.rfc-editor.org/rfc/rfc3417.html — "to listen on UDP port 161" / "be configured to listen on UDP port 162"
- SNMPv1 PDUs e comunidade — https://www.rfc-editor.org/rfc/rfc1157.html — PDUs: get-request, get-next-request, get-response, set-request, trap; "Each SNMP community is named by a string of octets, that is called the community name"
- SNMPv2c comunitário — https://www.rfc-editor.org/rfc/rfc1901.html — "Use of this administrative framework with SNMP Version 2 is commonly known as "Community-based SNMPv2 (SNMPv2C).""
- OIDs 1.3.6.1 — https://www.rfc-editor.org/rfc/rfc1155.html — "internet OBJECT IDENTIFIER ::= { iso org(3) dod(6) 1 }" / "mgmt OBJECT IDENTIFIER ::= { internet 2 }" / "enterprises OBJECT IDENTIFIER ::= { private 1 }"
- mib-2 — https://www.rfc-editor.org/rfc/rfc1213.html — "mib-2 OBJECT IDENTIFIER ::= { mgmt 1 }"
- system/sysDescr/sysUpTime/sysName — https://www.rfc-editor.org/rfc/rfc3418.html — "system OBJECT IDENTIFIER ::= { mib-2 1 }"; sysDescr "::= { system 1 }"; sysUpTime "::= { system 3 }"; sysName "::= { system 5 }"
- Syslog severidades — https://www.rfc-editor.org/rfc/rfc5424.html — "0 Emergency: system is unusable" ... "7 Debug: debug-level messages"
- Syslog PRI — RFC 5424 — "The Priority value is calculated by first multiplying the Facility number by 8" "and then adding the numerical value of the Severity"
- Facilidades 4 e 16-23 — RFC 5424 — "security/authorization messages" / "local use 0 (local0)"
- Syslog UDP 514 — https://www.rfc-editor.org/rfc/rfc5426.html — "Syslog receivers MUST support accepting syslog datagrams on the well-known UDP port 514"
- Syslog TLS 6514 — IANA ?search=syslog — "syslog-tls 6514 tcp Syslog over TLS"
- IPFIX — https://www.rfc-editor.org/rfc/rfc7011.html — "A Flow is defined as a set of packets or frames passing an Observation Point in the network during a certain time interval." / versão: "incrementing by one the version used in the NetFlow services export version 9"
- FCAPS — https://www.ee.ucl.ac.uk/~gpavlou/Publications/Other/phd/04-chapter2.pdf — "The identified areas were Fault, Configuration, Accounting, Performance and Security Management" / "collectively referred to as FCAPS from their initials."
- FCAPS (ITU-T) — https://www.itu.int/en/publications/Documents/tsb/2017-IMT2020-deliverables/files/basic-html/page206.html — "ITU-T categorized management info into five board management functional areas."
- DiffServ campo DS — https://www.rfc-editor.org/rfc/rfc2474.html — "Six bits of the DS field are used as a codepoint (DSCP) to select the PHB a packet experiences at each node."
- Classe CS xxx000 e padrão 000000 — RFC 2474 — "any of the eight codepoints in the range 'xxx000'" / Default PHB '000000'
- EF 101110 — https://www.rfc-editor.org/rfc/rfc3246.html — "Codepoint 101110 is RECOMMENDED for the EF PHB." / "low loss, low delay, and low jitter services."
- AF 4 classes × 3 descartes — https://www.rfc-editor.org/rfc/rfc2597.html — "four classes (N=4) with three levels of drop precedence in each class (M=3)" / "AF11 = '001010', AF12 = '001100', AF13 = '001110'"
- IntServ estado por fluxo e RSVP — https://www.rfc-editor.org/rfc/rfc1633.html — "This in turn requires flow-specific state in the routers" / "The reservation setup protocol RSVP"
- SIP — https://www.rfc-editor.org/rfc/rfc3261.html — "an application-layer control (signaling) protocol for creating, modifying, and terminating sessions" / "the end-to-end media packets take a different path from the SIP signaling messages"
- SIP 5060/5061 — IANA ?search=sip — "sip 5060 udp SIP" / "sips 5061 tcp SIP-TLS"
- Comandos iptables -A/-P/-L conferidos no terminal: `iptables -h` (v1.8.10) — "--policy  -P chain target   Change policy on chain to target"
- RTP como protocolo de mídia: conferido em 22/12/2026 na RFC 3550 (ver o bloco da auditoria no fim deste arquivo). O capítulo 11 voltou a citar o nome.

### 12-nat-firewall-e-vpn

- Faixas privadas — https://www.rfc-editor.org/rfc/rfc1918.html — "172.16.0.0 - 172.31.255.255 (172.16/12 prefix)"
- Basic NAT — https://www.rfc-editor.org/rfc/rfc3022.html — "Basic NAT is a method by which IP addresses are mapped from one group to another"
- NAPT — RFC 3022 — "translation in NAPT is extended to include IP address and Transport identifier"
- NAT tradicional saída — RFC 3022 — "Traditional NAT would allow hosts within a private network to transparently access hosts in the external network"
- Estático e dinâmico — RFC 3022 §2.1 — "Individual local addresses may be statically mapped to specific global addresses" / "dynamically mapping the set of private addresses to a set of globally valid network addresses"
- 100.64.0.0/10 — https://www.rfc-editor.org/rfc/rfc6598.html — "The Shared Address Space address range is 100.64.0.0/10."
- CGN × CPE — RFC 6598 — "to number the interfaces that connect CGN devices to Customer Premises Equipment (CPE)" / "Shared Address Space is distinct from RFC 1918 private address space"
- iptables tabelas e cadeias — https://man7.org/linux/man-pages/man8/iptables.8.html — "FORWARD (for packets being routed through the box)" / "ACCEPT means to let the packet through. DROP means to drop the packet on the floor."
- iptables ordem — iptables(8) — "If the packet does not match, the next rule in the chain is examined;"
- iptables -P — iptables(8) — "The policy target must be either ACCEPT or DROP."
- Estados conntrack — https://man7.org/linux/man-pages/man8/iptables-extensions.8.html — "ESTABLISHED: The packet is associated with a connection which has seen packets in both directions."
- RELATED — iptables-extensions — "The packet is starting a new connection, but is associated with an existing connection"
- MASQUERADE — iptables-extensions — "This target is only valid in the nat table, in the POSTROUTING chain." / "It should only be used with dynamically assigned IP (dialup) connections."
- DNAT — iptables-extensions — "specifies that the destination address of the packet should be modified."
- SNAT — iptables-extensions — "It specifies that the source address of the packet should be modified"
- REJECT — iptables-extensions — "This is used to send back an error packet in response to the matched packet: otherwise it is equivalent to DROP"
- Tipos de firewall (NIST, boletim ITL sobre SP 800-41r1) — https://csrc.nist.gov/files/pubs/shared/itlb/itlbul2009-10.pdf — "Packet filters operate at the network layer, and can filter both inbound and outbound traffic." / "stateful inspection firewalls also keep track of each connection in a state table"
- Proxy esconde IP interno — mesmo boletim — "Because external hosts only communicate with the proxy agent, internal IP addresses are not visible to the outside world."
- Negar por padrão — mesmo boletim — "Generally, all inbound and outbound traffic not expressly permitted by the firewall policy should be blocked"
- VPN no firewall — mesmo boletim — "Gateway-to-gateway and host-to-gateway VPN functionality is often part of the firewall itself."
- DMZ — https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf — "It is common to put public-facing servers, such as web and email servers, on the DMZ."
- Regras em sequência — SP 800-41r1 — "check traffic against rules in a sequential manner until a match is found."
- UTM — SP 800-41r1 — "A typical unified threat management (UTM) system has a firewall, malware detection and eradication"
- WAF — SP 800-41r1 — "specialized application firewalls called web application firewalls that reside in front of the web server."
- NGFW — https://www.cisco.com/c/en/us/products/security/firewalls/what-is-a-next-generation-firewall.html — "A next-generation firewall (NGFW) is a network security device that combines traditional stateful firewall functions" / "integrated intrusion prevention, advanced threat detection, and user identity awareness."
- Proxy × proxy reverso — https://www.rfc-editor.org/rfc/rfc9110.html §3.7 — proxy "chosen by the client, usually via local configuration rules"; gateway ("reverse proxy") "acts as an origin server for the outbound connection"
- IDS/IPS — https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-94.pdf — "Intrusion prevention is the process of performing intrusion detection and attempting to stop detected possible incidents."
- Assinatura × anomalia — SP 800-94 — "Signature-based detection is the process of comparing signatures against observed events to identify possible incidents."
- IPsec AH/ESP — https://www.rfc-editor.org/rfc/rfc4301.html — "IPsec uses two protocols to provide traffic security services"; ESP "offers the same set of services, and also offers confidentiality."
- Modo transporte — RFC 4301 — "a transport mode SA provides security services only for these next layer protocols."
- SA simplex — RFC 4301 — "a simplex 'connection' that affords security services to the traffic carried by it."
- IKE e SAs — RFC 4301 — "a major function of IKE is the establishment and maintenance of SAs."
- AH protocolo 51 — https://www.rfc-editor.org/rfc/rfc4302.html — "SHALL contain the value 51 in its Protocol (IPv4) or Next Header (IPv6, Extension) fields"
- AH cobre o cabeçalho IP — RFC 4302 — "provides authentication for as much of the IP header as possible"
- ESP protocolo 50 e serviços — https://www.rfc-editor.org/rfc/rfc4303.html — "SHALL contain the value 50 in its Protocol (IPv4) or Next Header (IPv6, Extension) field" / "ESP can be used to provide confidentiality, data origin authentication, connectionless integrity, an anti-replay service"
- AH × NAT — https://www.rfc-editor.org/rfc/rfc3715.html — "Since the AH header incorporates the IP source and destination addresses in the keyed message integrity check"
- IKEv2 portas e trocas — https://www.rfc-editor.org/rfc/rfc7296.html — "IKE normally listens and sends on UDP port 500" / "IKE_SA_INIT exchange and the IKE_AUTH exchange"
- NAT-T 4500 — https://www.rfc-editor.org/rfc/rfc3948.html — "defines methods to encapsulate and decapsulate ESP packets inside UDP packets"
- VPN SSL — https://csrc.nist.gov/pubs/itlb/2008/07/guidelines-on-implementing-a-secure-sockets-layer/final — "An SSL VPN consists of one or more VPN devices to which users connect using their Web browsers."
- VPN de portal — https://csrc.nist.gov/glossary/term/portal_vpn — "A single standard SSL connection to a Web site (the portal)"
- SDN — https://www.rfc-editor.org/rfc/rfc7426.html — "A programmable networks approach that supports the separation of control and forwarding planes via standardized interfaces."
- OpenFlow como interface sul — RFC 7426 §3.3 — "the OpenFlow protocol"
- MPLS — https://www.rfc-editor.org/rfc/rfc3031.html — "a short, fixed length, locally significant identifier which is used to identify a FEC." / "no further header analysis is done by subsequent routers; all forwarding is driven by the labels."
- Comandos iptables do texto conferidos com `iptables -h` no terminal (só ajuda, nenhuma regra aplicada).
- NÃO CONFERIDO: que o IPS fica obrigatoriamente "em linha" (o corpo da SP 800-94 sobre isso não abriu; só o título de figura "Inline Network-Based IDPS Sensor Architecture Example"). No texto ficou como "fica no caminho do tráfego para poder bloquear", raciocínio, sem citar a norma.

### Acréscimos ao capítulo 10
- SPF em TXT — https://www.rfc-editor.org/rfc/rfc7208.html — "SPF records MUST be published as a DNS TXT (type 16) Resource Record (RR) [RFC1035] only." / "v=spf1"
- Telnet sem criptografia — https://www.rfc-editor.org/rfc/rfc2946.txt (lido em 22/12/2026) — "The Telnet protocol has no form of protection from some intervening gateway looking at IP packets as they travel through the network. This is especially dangerous when passwords are sent as clear text over the network."; porta 23 — https://www.rfc-editor.org/rfc/rfc854.txt — "this protocol is assigned server port 23 (27 octal)". RFC 4251: o SSH dá "a much higher level of security than that offered by older solutions (e.g., telnet [RFC0854]". RESOLVIDO.
- Fim da concessão DHCP — https://www.rfc-editor.org/rfc/rfc2131.txt §4.4.5 (lido em 22/12/2026) — "If the lease expires before the client receives a DHCPACK, the client moves to INIT state, MUST immediately stop any other network processing"; RENEWING: "sends (via unicast) a DHCPREQUEST"; REBINDING: "sends (via broadcast) a DHCPREQUEST". RESOLVIDO.

### Acréscimos ao capítulo 12
- VPN de túnel — https://csrc.nist.gov/glossary/term/tunnel_vpn — "An SSL connection that allows a remote user to securely access a wide variety of protocols and applications,"
- Tipos de REJECT (ICMP inalcançável) conferidos no terminal: `iptables -j REJECT --help` — "icmp-host-unreachable ICMP host unreachable"; sintaxe `--ctstate` e `--to-destination` conferidas com `iptables -m conntrack --help` e `iptables -t nat -j DNAT --help` (só ajuda).
- Contas (100.64.0.0/10: 4.194.304 endereços, último 100.127.255.255, máscara 255.192.0.0) em work07/D/contas12.py.
- Raciocínio, sem fonte literal: "regra mais específica antes da geral" (decorre da leitura em ordem); "filtro sem estado não sabe se é resposta" (decorre da definição de stateful); "proxy precisa entender cada protocolo" (decorre de ser firewall de aplicação).

### Acréscimos ao capítulo 11
- Contas (PRI e DSCP) em work07/D/contas11.py.
- Comunidade SNMP aberta — https://www.rfc-editor.org/rfc/rfc3410.txt §8.2 (lido em 22/12/2026) — "Protocol operations via SNMPv1 and SNMPv2c message wrappers support only trivial authentication based on plain-text community strings and, as a result, are fundamentally insecure." RESOLVIDO.
- Raciocínio, sem fonte literal: "IntServ escala mal" (decorre do estado por fluxo em cada roteador, RFC 1633).

### Pendências menores (resolvidas em 22/12/2026)
- Cap. 10: RENEWING por unicast e REBINDING por broadcast: RESOLVIDO (RFC 2131 §4.4.5, trechos na linha acima).
- Cap. 10: "100 Continue" — https://www.rfc-editor.org/rfc/rfc9110.txt §15.2.1 — "The 100 (Continue) status code indicates that the initial part of a request has been received and has not yet been rejected by the server." RESOLVIDO.
- Cap. 11: ping do Linux sem -c — https://man7.org/linux/man-pages/man8/ping.8.html (iputils, lido em 22/12/2026) — "-c count: Stop after sending count ECHO_REQUEST packets."; sem a opção não há contagem e o ping segue até ser interrompido ("if the program is terminated with a SIGINT, a brief summary is displayed"). Leitura do trecho, sem frase literal "roda para sempre": resolvido por dedução da opção -c.
- Cap. 11: tamanho dos capítulos fica entre 17,8 e 18,7 mil caracteres com o código dos SVG (texto sem SVG: 10 a 12 mil).

## Capítulos 13 a 15 (completar pelo edital PGE-RS 2021, Fundatec, Analista de Informática, itens 5.1 a 5.10)

Consultas em 15/12/2026. "Doutrina" marca o que está no texto como conhecimento comum da área, sem trecho literal aberto nesta sessão.

### Capítulo 13: MAN e WAN, modem, Frame Relay, Ethernet rápida e RARP
- RARP — https://www.rfc-editor.org/rfc/rfc903 (junho de 1984) — "suggests a method for workstations to dynamically find their protocol address" / "As with ARP, we assume a broadcast medium, such as Ethernet." / "RARP requires one or more server hosts to maintain a database of mappings from hardware address to protocol address." / "There are two opcodes: 3 ('request reverse') and 4 ('reply reverse')." / "RARP uses the same packet format that is used by ARP."
- Frame Relay — glossário da Cisco em português, https://www.cisco.com/c/pt_br/support/docs/wan/frame-relay/47202-87.html — DLCI: "Um número exclusivo atribuído a um ponto final PVC (Permanent Virtual Circuit) em uma rede Frame Relay." / PVC: "Um enlace lógico do Frame Relay cujos terminais e classe de serviço são definidos pelo gerenciamento de rede." / SVC: "Um circuito virtual estabelecido dinamicamente sob demanda e desligado quando a transmissão é concluída." / CIR: "A taxa na qual uma rede Frame Relay concorda em transferir informações em condições normais" / LMI: "Um conjunto de melhorias na especificação básica do Frame Relay." / DE: "Um bit do conjunto de usuários que indica que um quadro pode ser descartado" / FECN: "Um bit enviado na mesma direção do fluxo de dados." / BECN: "Um bit enviado em sentido inverso para o fluxo de dados."
- Gigabit — https://www.techtarget.com/searchnetworking/definition/1000BASE-T — "The standard uses four pairs of Category 5" / "1000BASE-T maximum cable (segment) length is 100 meters" / "Established in 1999, the IEEE standard 802.3ab defines 1000BASE-T." / 1000BASE-SX em fibra multimodo "with a maximum allowable cable length of 550 m"; LX até 10 km.
- Fast Ethernet — https://electronics-notes.com/articles/connectivity/ethernet-ieee-802-3/100-base-t-802-3u.php — "was released under IEEE 802.3u in 1995" / 100BASE-TX "uses two pairs of Category 5 UTP" / 100BASE-FX "uses two strands of multi-mode optical fibre" (2 km em full-duplex) / "limited to 100 metres".
- Doutrina: alcance de LAN, MAN e WAN; modem (expansão do nome, dial-up 56 kbps, ADSL assimétrico, modem a cabo, ONT); tipos de modulação (ASK, FSK, PSK, QAM); Frame Relay na camada de enlace e sucessor do X.25; DLCI de significado local; substituição por MPLS e Metro Ethernet; 10GBASE-T em Cat 6A; autonegociação e erro de duplex; RARP sem máscara e gateway, sem atravessar roteador, substituído por BOOTP e DHCP.

### Capítulo 14: montagem, manutenção e solução de problemas de rede
- NBR 14565 — Marcelo Barboza, O Setor Elétrico, 2015, https://www.osetoreletrico.com.br/normas-para-cabeamento-estruturado/ — "Para edifícios comerciais, a ABNT NBR 14565 define diversos elementos funcionais para o cabeamento" / CD: "Só há um CD em uma instalação, de onde se originam os cabos que serão distribuídos por todo o campus" / BD: "O BD distribui os cabos em uma única edificação, alimentando as redes dos diferentes pavimentos." / FD: "O FD distribui os cabos em um único pavimento, alimentando as tomadas de telecomunicações" / CP: "O componente opcional CP é útil em situações em que a mudança de layout é frequente." / TO: "As tomadas de telecomunicações (TO) são compostas por conectores modulares de oito posições" / "três diferentes subsistemas" / "O canal compreende até 100 metros de cabo e de duas a quatro conexões reconhecidas" / enlace permanente: "Seu limite de comprimento é de 90 metros" / CP e MUTO "devem estar a pelo menos 15 metros do distribuidor de piso" / "Após a instalação, o cabeamento horizontal deve ser testado" / "Após instalado, o cabeamento ótico deve ter sua atenuação testada".
- NBR 14565:2019 — Pessanha e Barreto, Vértices, 2023, https://www.redalyc.org/journal/6257/625774171010/625774171010.pdf — "Para edifícios comerciais, a ABNT NBR 14565:2019 define diversos elementos funcionais e subsistemas para o cabeamento" (lista CD, backbone de campus, BD, CP opcional, TO, MUTO opcional).
- Doutrina: ferramentas (alicate de crimpar, punch down, decapador, testador, qualificador, certificador); passos de montagem e medidas aproximadas (2 a 3 cm de capa, 1,3 cm de fios); trocar e não emendar cabo do lance fixo; destrançar aumenta a diafonia; método de diagnóstico por camadas; APIPA 169.254.x.x; conflito de IP; correspondência dos nomes com a ISO/IEC 11801.

### Capítulo 15: servidores de rede
- Samba — https://www.samba.org/samba/what_is_samba.html — "Samba is the most feature-rich Open Source implementation of the SMB and Active Directory protocols." / "Samba provides secure, stable and fast file and print services for all clients using SMB." / "It can function both as a Active Directory Domain Controller or as run as a member server."
- IIS — https://learn.microsoft.com/en-us/iis/get-started/introduction-to-iis/introduction-to-iis-architecture — HTTP.sys "listens for HTTP requests from the network, passes the requests onto IIS for processing" / "Application pools separate applications by process boundaries to prevent an application from affecting another application on the server." / "Windows Process Activation Service (WAS) manages application pool configuration and worker processes" / "Site configuration, such as bindings and applications".
- Squid — https://wiki.squid-cache.org/SquidFaq/AboutSquid — "a high-performance proxy caching server for web clients" / "reducing access time as well as bandwidth consumption" / "Squid supports SSL, extensive access controls, and full request logging."
- CUPS — https://www.cups.org/ — "The standards-based, open source printing system developed by Apple." / "CUPS uses IPP Everywhere™ to support printing to local and network printers."
- NÃO CONFERIDO: página da Microsoft sobre servidor de impressão no Windows Server (não abriu). O trecho sobre a função de serviços de impressão e o console de gerenciamento ficou como Doutrina.
- Doutrina: smb.conf; NFS; permissão de compartilhamento combinada com NTFS (vale a mais restritiva); spooler e fila travada; tabela de configuração de DNS, DHCP, web, e-mail e comunicação; open relay; Apache e Nginx; porta 3128 do Squid; proxy transparente e reverso; filtragem de conteúdo e inspeção TLS; passos do certificado (chaves, CSR, AC, cadeia, renovação); portas de SGBD; firewall negando por padrão; Zabbix e Nagios.


## Conferências de 22/12/2026 (passo 2, revisão Sonnet)

Textos integrais baixados com curl e pesquisados com grep em 22/12/2026. Trechos literais:
- RFC 1122 §1.1.3 (https://www.rfc-editor.org/rfc/rfc1122.txt): camadas "Application Layer", "Transport Layer", "Internet Layer", "Link Layer"; sobre a Aplicação: "essentially combines the functions of the top two layers -- Presentation and Application -- of the OSI reference model." (as duas de cima, não as três; o capítulo 2 diz as duas versões).
- RFC 8200 §4.1 (https://www.rfc-editor.org/rfc/rfc8200.txt): ordem "Hop-by-Hop Options header; Destination Options header (note 1); Routing header; Fragment header; Authentication header (note 2); Encapsulating Security Payload header (note 2); Destination Options header (note 3); Upper-Layer header"; "note 3: for options to be processed only by the final destination of the packet." Confere com o capítulo 7.
- RFC 5321 (https://www.rfc-editor.org/rfc/rfc5321.txt): comandos "MAIL FROM:<reverse-path>", "RCPT TO:<forward-path>", EHLO, DATA, QUIT; respostas "354  Start mail input; end with <CRLF>.<CRLF>", "250  Requested mail action okay, completed", "221  <domain> Service closing transmission channel", "550  Requested action not taken: mailbox unavailable"; classes "2yz Positive Completion", "3yz Positive Intermediate", "4yz Transient Negative Completion", "5yz Permanent Negative Completion". Usado no bloco "O diálogo SMTP" do capítulo 10.
- FTPS — https://www.rfc-editor.org/rfc/rfc4217.txt — título "Securing FTP with TLS". SFTP como subsistema do SSH, na porta 22 (e não FTP): fontes secundárias (documentação da Progress MOVEit, https://www.progress.com/moveit-transfer/documentation/sftp-server-configuration-reference/sshsftp-protocol-discussion, e comparativos de fornecedores); a especificação do SFTP é um rascunho do IETF, não RFC: marcado como doutrina.
- FTP, porta de dados — https://www.rfc-editor.org/rfc/rfc959.txt — o padrão do servidor é a porta L-1 (a porta de controle é L = 21, logo 20).
- NIST SP 800-41 Rev. 1 (https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-41r1.pdf, texto extraído com pdftotext) — "firewalls should block all inbound and outbound traffic that has not been expressly permitted by the firewall policy ... This practice, known as deny by default"; "some firewalls check traffic against rules in a sequential manner until a match is found" (o texto do capítulo 12 passou a dizer "em muitos firewalls").
- Portas, conferidas no registro da IANA (https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.csv, baixado em 22/12/2026): ftp-data 20, ftp 21, ssh 22, telnet 23, smtp 25, domain 53, bootps 67, bootpc 68, pop3 110, ntp 123, imap 143, snmp 161, snmptrap 162, bgp 179, ldap 389, submissions 465, syslog 514/udp, router 520/udp, submission 587, ldaps 636, imaps 993, pop3s 995, ms-sql-s 1433, mysql 3306, sip 5060, sips 5061, postgresql 5432, syslog-tls 6514, dhcpv6-client 546, dhcpv6-server 547, isakmp 500, ipsec-nat-t 4500, traceroute 33434. Atenção: 1521 está registrado na IANA como "ncube-lm" (é a porta padrão do Oracle, mas o registro não é do Oracle) e 3128 como "ndl-aas" (é a porta padrão do Squid, não o registro). O capítulo 15 passou a dizer "porta padrão" e a avisar do 1521.
- Squid, porta padrão — http://www.squid-cache.org/Doc/config/http_port/ — "Squid normally listens to port 3128".
- Samba, smb.conf — https://www.samba.org/samba/docs/current/man-html/smb.conf.5.html — "Each section in the configuration file (except for the [global] section) describes a shared resource." / "Parameters in this section apply to the server as a whole."
- Modem: ITU-T V.90 (https://www.itu.int/rec/T-REC-V.90): até 56 kbit/s no sentido do usuário e até 33,6 kbit/s no outro; ADSL, ITU-T G.992.1 (https://www.itu.int/rec/T-REC-G.992.1): assimétrico (mínimo de 6,144 Mbit/s de descida e 640 kbit/s de subida). Frame Relay: especificação cobre camadas física e de enlace e nasceu do X.25 sem a sobrecarga da camada de rede (fontes: Wikipedia e material da Washington University, lidos pelo resumo da busca; Q.922 é a versão melhorada do LAPD). "Substituído por MPLS e Metro Ethernet" continua doutrina.
- 1000BASE-LX — IEEE 802.3z: 550 m em fibra multimodo e 5 km em monomodo; 1000BASE-LX10 (IEEE 802.3ah-2004): 10 km. Fontes: resumos de busca da Cisco (a Cisco diz que o seu GBIC LX/LH chega a 10 km contra os 5 km do padrão), do kb.wisc.edu/7829 e do itwissen.info. A tabela do capítulo 13 dizia "até 10 km" (fonte TechTarget); corrigida.
- 10GBASE-T em Cat 6: o IEEE 802.3an trabalhou com "55 m a 100 m" em cabeamento Cat 6; 55 m é o valor típico de projeto e depende do ruído entre cabos vizinhos (resumo de busca; o texto do padrão é pago). O capítulo 3 passou a dizer "cerca de 55 m".
- Wi-Fi 7 — ver a linha de 22/12/2026 no grupo B (Wi-Fi Alliance: 2,4, 5 e 6 GHz).

## Correções da auditoria (22/12/2026)

Textos baixados em 22/12/2026. Contas feitas à mão e revistas.

- RTP e RTCP (caps. 11) — https://www.rfc-editor.org/rfc/rfc3550.txt — "the real-time transport protocol (RTP), to carry data that has real-time properties" / "the RTP control protocol (RTCP), to monitor the quality of service" / "RTP itself does not provide any mechanism to ensure timely delivery or provide other quality-of-service guarantees"
- DHCP sem endereço (cap. 10) — https://www.rfc-editor.org/rfc/rfc2131.txt §4.1 — "DHCP messages broadcast by a client prior to that client obtaining its IP address must have the source address field in the IP header set to 0."; destino 0xffffffff no mesmo parágrafo
- Endereço de enlace local (cap. 10) — https://www.rfc-editor.org/rfc/rfc3927.txt — autoconfiguração em 169.254/16, válida só no mesmo enlace ("APIPA" é o nome do recurso no Windows)
- netstat -l e -p (cap. 11) — https://man7.org/linux/man-pages/man8/netstat.8.html — "-l , --listening Show only listening sockets."; "-p , --program Show the PID and name of the program"; "This program is mostly obsolete."
- Lista de sufixos (cap. 10) — https://man7.org/linux/man-pages/man5/resolv.conf.5.html — "Search list for host-name lookup."; https://learn.microsoft.com/en-us/powershell/module/dnsclient/set-dnsclientglobalsetting — "These suffixes are appended in the specified order"
- Sintaxe, semântica e temporização (cap. 2) — UFRGS, A. Carissimi, http://www.inf.ufrgs.br/~asc/redes/pdf/aula02.pdf — "Estrutura ou formato dos dados e a ordem com que são apresentados"; "Como deve ser interpretado um determinado conjunto de bits"; "Determinação de quando que os dados podem ser enviados" (material universitário)
- Taxa de dados (cap. 1): aritmética (bits por amostra × amostras por segundo × fontes); sem fonte externa
- SASL (cap. 10) — https://www.rfc-editor.org/rfc/rfc4422.txt — "a framework for providing authentication and data security services in connection-oriented protocols via replaceable mechanisms"; https://www.rfc-editor.org/rfc/rfc4954.txt — extensão AUTH do SMTP
- Telnet e SSH (cap. 10) — https://www.rfc-editor.org/rfc/rfc854.txt ("Network Virtual Terminal", negociação de opções); https://www.rfc-editor.org/rfc/rfc4251.txt — "three major components: Transport Layer Protocol, User Authentication Protocol, Connection Protocol"
- SYN flood (cap. 9) — https://www.rfc-editor.org/rfc/rfc4987.txt — esgotar a fila (backlog) de conexões meio abertas; defesas SYN cache e SYN cookies
- VLAN 1 (cap. 4) — https://www.cisco.com/c/en/us/td/docs/switches/lan/c9000/lyr2-fwd/vlan/vlan-configuration-guide/configure-vlan.html — "All switch ports are initially members of VLAN 1." / "You cannot delete or rename VLAN 1."
- DNAT e MASQUERADE (cap. 12) — https://man7.org/linux/man-pages/man8/iptables-extensions.8.html — DNAT "is only valid in the nat table, in the PREROUTING and OUTPUT chains"; MASQUERADE só em POSTROUTING. O exemplo não foi executado num firewall real
- LDAP (cap. 15) — https://www.rfc-editor.org/rfc/rfc4511.txt (Bind é a operação de autenticação); https://www.openldap.org/doc/admin26/intro.html — entradas em árvore, DN e RDN
- Active Directory (cap. 15) — https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/understand-security-groups (segurança × distribuição; escopos universal, global e local de domínio); https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/get-started/virtual-dc/active-directory-domain-services-overview (controladores e replicação)
- Ordem das GPOs (cap. 15) — https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/manage/group-policy/group-policy-processing — local, site, domínio, OU
- XMPP (cap. 15) — https://www.rfc-editor.org/rfc/rfc6120.txt
- PostgreSQL (cap. 15) — https://www.postgresql.org/docs/current/runtime-config-connection.html (listen_addresses, padrão localhost; port) e https://www.postgresql.org/docs/current/auth-pg-hba-conf.html
- CSR (questão do cap. 15) — https://www.rfc-editor.org/rfc/rfc2986.txt — "A certification request consists of a distinguished name, a public key, and optionally a set of attributes, collectively signed by the entity requesting certification."
- NFS (cap. 15) — https://www.rfc-editor.org/rfc/rfc7530.txt
- O que as provas cobraram: `provas-fundatec.json` (só assunto e número da questão, levantados na auditoria)

Continuam em doutrina ou fonte secundária: tipos de modem e NBR 14565 (norma paga), ferramentas e medidas de montagem, "servidor de comunicação" como categoria, material universitário dos capítulos 1 a 3.
