# Revisão da apostila 15

Rascunho de 17/12/2026, escrito por Claude Sonnet (o CLAUDE.md pede Opus; o dono pediu sem Opus neste dia).

## Pendências antes de publicar
- Aprovação do dono do texto e das questões.
- Revisão com Opus.
- Nenhum comando foi executado (sem Windows Server nem host XCP-ng).
- Ver os esquemas desenhados no PDF.
- Registrar em gerar.mjs, config/concursos.json e test/apostila.test.mjs, numa branch apostila/...

## Revisão Opus de 2026-12-22

Revisão somente de leitura (nenhum texto da apostila foi alterado). Cada fato foi conferido nas páginas oficiais, lidas em 22/12/2026 com WebFetch. Fato sem fonte encontrada = PENDENTE.

Fontes abertas nesta revisão:
- [MS-TOP] https://learn.microsoft.com/en-us/windows-server/networking/technologies/nps/nps-top (atualizada em 22/09/2025)
- [MS-NP] .../nps/nps-np-overview (16/02/2026)
- [MS-CRP] .../nps/nps-crp-crpolicies (08/08/2025)
- [MS-CLI] .../nps/nps-radius-clients (16/02/2026)
- [MS-PLS] .../nps/nps-plan-server (22/09/2025)
- [MS-PLP] .../nps/nps-plan-proxy (16/02/2026)
- [RFC2865] https://www.rfc-editor.org/rfc/rfc2865.txt e [RFC2866] .../rfc2866.txt

### Parte 1: capítulo 01 (NPS e RADIUS) e questões N001 a N012

**Conferido e correto (com a fonte):**
1. NPS é a implementação Microsoft do RADIUS (RFC 2865 e 2866). [MS-TOP] "NPS is the Microsoft implementation of the RADIUS standard ... RFCs 2865 and 2866".
2. Cliente RADIUS é o equipamento de acesso, não o computador do usuário (cap. 01, N001). [MS-CLI] "Client computers, such as laptop computers ... are not RADIUS clients. RADIUS clients are network access servers - such as wireless access points, 802.1X authenticating switches, virtual private network (VPN) servers, and dial-up servers".
3. Dados do cadastro do cliente: nome amigável, IPv4 ou nome DNS, fabricante, segredo compartilhado. [MS-CLI] "Client name ... IP address ... Client-Vendor ... Shared secret".
4. NPS só é cliente quando atua como proxy (comentário de N001, alternativa D). [MS-CLI] "NPS acts as a RADIUS client when you configure it as a RADIUS proxy".
5. Códigos 1, 2, 3, 4, 5 e 11 (tabela do cap. 01, N003). [RFC2865] seção 3: "1 Access-Request, 2 Access-Accept, 3 Access-Reject, 4 Accounting-Request, 5 Accounting-Response, 11 Access-Challenge".
6. Access-Challenge pede resposta adicional do usuário (N003). [RFC2865] seção 4.4: o cliente "MAY display the text message ... and then prompt the user for a response"; menciona "smart cards or software" (token).
7. Accounting-Request vem do cliente, Accounting-Response do servidor. [RFC2866] "The client transmits a RADIUS packet with the Code field set to 4" / "the RADIUS accounting server MUST transmit ... Code field set to 5".
8. UDP; 1812 autenticação; 1813 contabilização; 1645 e 1646 antigas e escutadas por padrão no NPS (cap. 01, N002). [RFC2865] "UDP Destination Port field indicates 1812"; [RFC2866] "officially assigned port number for RADIUS Accounting is 1813"; [MS-PLS] "The default ports are UDP ports 1812 and 1645 for RADIUS authentication messages and ports 1813 and 1646 for RADIUS accounting messages".
9. Ocultação do User-Password com MD5 sobre o segredo + Request Authenticator; o segredo nunca trafega (cap. 01, N004). [RFC2865] 5.2: "MD5 hash ... shared secret ... Request Authenticator ... XORed"; seção 3: segredo "never sent over the network".
10. Message-Authenticator obrigatório com EAP. [MS-CLI] "The Message Authenticator attribute is required and enabled by default when you use Extensible Authentication Protocol (EAP) authentication."
11. Papéis do NPS (servidor, proxy, contabilização) e destino dos registros: arquivo de texto local ou SQL Server local ou remoto (cap. 01, N010). [MS-TOP] "Text log files stored on the local computer / A SQL Server database on either the local computer or a remote computer".
12. Usos do proxy: realm, domínios sem confiança, balanceamento (cap. 01, N005). [MS-TOP] "Based on the realm portion of the user name ..."; "accounts in untrusted domains"; "dynamically balances the load".
13. Proxy não precisa de política de rede nem de registro no AD (cap. 01, N012). [MS-PLP] "The proxy does not need to be registered in Active Directory Domain Services (AD DS) ... you do not need to configure network policies on an NPS proxy because the proxy does not perform authorization". Os pontos de acesso continuam cadastrados como clientes no proxy (comentário de N012, alt. E): [MS-CLI] "The NPS proxy is configured by adding each network access server as a RADIUS client".
14. Função NPAS, edições Standard e Datacenter com Desktop Experience, indisponível no Server Core (cap. 01, N009). [MS-TOP] "When you use the Server with Desktop Experience installation option, the NPAS role is available ... Standard and Datacenter editions. When you use the Server Core installation option, the NPAS role isn't available."
15. Política de solicitação de conexão: padrão processa localmente; sem correspondência = Access-Reject (cap. 01, N011). [MS-CRP] "Forwarding Request is configured so that connection requests are authenticated and authorized on the local NPS"; "If the settings of an incoming RADIUS Access-Request message do not match at least one of the connection request policies, an Access-Reject message is sent to the RADIUS client". (Ver ressalva no achado 1-B.)
16. Políticas de rede: lista ordenada, primeira que corresponde; desativada não é avaliada; quatro grupos (Visão geral, Condições, Restrições, Configurações) (cap. 01, N007). [MS-NP] "NPS checks each connection request against the first rule in the list, then the second, and so on, until a match is found"; "When you disable a network policy, NPS does not evaluate the policy"; "There are four categories of properties".
17. Restrição não atendida = nega sem avaliar as demais; condição não atendida = próxima política (cap. 01, exemplo, N006). [MS-NP] "if a constraint is not matched, NPS denies the connection request without evaluating additional network policies".
18. Propriedades de discagem (dial-in) consultadas, salvo se a política mandar ignorar. [MS-NP] "Overview properties also allow you to specify whether the dial-in properties of user accounts in AD DS are ignored".
19. PEAP-MS-CHAP v2 = certificado só no servidor + senha; EAP-TLS = certificado nos dois lados, exige PKI, certificado do cliente pode ficar em cartão inteligente; cliente precisa confiar na AC (cap. 01, N008). [MS-PLS] "EAP-TLS uses certificates for both client and server authentication, and requires that you deploy a public key infrastructure"; "PEAP-MS-CHAP v2 uses a certificate for server authentication and password-based credentials for user authentication"; "can be stored ... on a smart card".
20. Gabaritos N001 a N012: todos conferem com as fontes acima (B, D, A, E, C, D, A, E, B, E, C, A).

**Achados (capítulo 01 e N001–N012):**

- **1-A (médio) · cap. 01, "O que o segredo compartilhado protege" + N004 · risco de pegadinha da banca.** Trecho atual: "Erro comum: achar que o RADIUS cifra a mensagem inteira." O texto está certo pela RFC, mas a própria página da Microsoft diz o contrário: [MS-CLI] "When the Message Authenticator attribute is used, the shared secret is also used as the key to encrypt RADIUS messages." Uma banca que copie a página da Microsoft pode dar como certa a frase "o segredo é usado para cifrar as mensagens". Correção proposta: acrescentar um aviso curto: "A página da Microsoft afirma que, com Message-Authenticator, o segredo 'cifra' as mensagens. Tecnicamente é um resumo (hash) de integridade, não cifragem; se a questão copiar a frase da Microsoft, ela pode ser dada como certa." (O FONTES.md já registra essa divergência, mas o aluno não a vê no capítulo.)
- **1-B (médio) · cap. 01, parágrafo "As políticas formam uma lista ordenada..." + N011 · fonte oficial se contradiz.** Trecho atual: "Se o pedido não corresponder a nenhuma política de solicitação de conexão, a resposta é Access-Reject." Confere com a regra geral de [MS-CRP], mas o exemplo da mesma página e de [MS-TOP] diz: "If the connection request does not match either policy, it is discarded." (descartado, sem resposta). Correção proposta: manter o gabarito de N011 (a alternativa "descartado" não aparece) e acrescentar no capítulo: "Atenção: em um exemplo, a própria Microsoft diz que o pedido é 'descartado'. A regra geral escrita é Access-Reject; se aparecer 'descartado', leia com cuidado."
- **1-C (baixo) · cap. 01, mesmo trecho do segredo.** Trecho atual: "No RADIUS clássico, só o atributo da senha (User-Password) é ocultado". Vale para a RFC 2865 (o CHAP-Password é um hash, não é ocultado com o segredo), mas outras RFCs do RADIUS também ocultam atributos (ex.: Tunnel-Password, RFC 2868 — não aberta nesta revisão, PENDENTE de conferência). Correção proposta: "Na RFC 2865, só o atributo User-Password é ocultado...". O enunciado de N004 já diz "RADIUS definido pela RFC 2865": está correto.
- **1-D (baixo) · cap. 01, "Métodos de autenticação".** Trecho atual: "O EAP-TLS é o mais forte". A fonte diz "strong security" [MS-PLS], sem comparar como "o mais forte". Correção proposta: "O EAP-TLS oferece segurança forte (a Microsoft o indica para VPN)". O comentário de N008 alt. B ("PAP ... é o mais fraco") também não foi achado nas fontes listadas: PENDENTE (sugestão: "PAP envia a senha sem proteção forte e sem certificado").
- **1-E (baixo) · N007, alternativa D.** Trecho atual: "da mais restritiva para a menos restritiva, automaticamente." Está errada só pela palavra "automaticamente": a Microsoft recomenda essa ordem ao administrador ([MS-PLS] "plan to place your most restrictive policies first"). Correção proposta no comentário: "O NPS não reordena sozinho; colocar as mais restritivas primeiro é recomendação ao administrador." Assim o aluno não grava a ideia errada de que essa ordem é falsa.

### Parte 2: capítulo 02 (XCP-ng) e questões N013 a N024

Fontes abertas:
- [XO-IDX] https://docs.xcp-ng.org/
- [XO-ARQ] https://docs.xcp-ng.org/project/architecture/
- [XO-GER] https://docs.xcp-ng.org/management/
- [XO-LITE] https://docs.xcp-ng.org/management/manage-locally/xo-lite/
- [XO-POOL] https://docs.xcp-ng.org/management/hosts-pools/ (não estava no FONTES.md; é onde estão o limite de 64 hosts e a regra Intel/AMD)
- [XO-HA] https://docs.xcp-ng.org/management/ha/
- [XO-UPD] https://docs.xcp-ng.org/management/updates/
- [XO-BKP] https://docs.xcp-ng.org/management/backup/
- [XO-STO] https://docs.xcp-ng.org/storage/
- [XO-REQ] https://docs.xcp-ng.org/installation/requirements/
- [XEN] https://xenbits.xen.org/docs/latest/admin-guide/introduction.html (guia oficial do Xen)

**Conferido e correto (com a fonte):**
1. Código aberto, construído sobre o Xen, apoiado pela Vates, criado como versão aberta do Citrix XenServer, sucessor do XCP; distribuído em ISO para instalar no hardware. [XO-IDX] "community-driven Open Source project, backed by Vates"; "built around the Xen Hypervisor"; "initially created as an Open Source version of Citrix XenServer"; "ISO file you can download here and install on the hardware of your choice".
2. Xen roda direto no hardware (tipo 1 / bare metal). [XEN] "Xen is an open source, bare metal hypervisor." (A palavra "tipo 1" não aparece nessa página; "bare metal" é o mesmo conceito.)
3. dom0 = domínio de controle, privilegiado, cuida do hardware e da E/S; domU = VMs (cap. 02, N014). [XEN] dom0 é o "control domain, responsible for creating and managing other virtual machines" e o "hardware domain, responsible for hardware and marshalling guest I/O"; "by default, has full permissions". [XO-ARQ] "Guest VM (domU)"; XAPI roda no dom0.
4. Drivers PV em duas metades, frontend no domU e backend no dom0. [XO-ARQ] "Generally the communication is made between a front and back driver" (modelo split-driver).
5. XAPI é a interface usada por todos os clientes. [XO-ARQ] "XCP-ng uses XAPI as main API. This API is used by all clients."
6. Ferramentas: xe e XO Lite para um host ou pool pequeno; Xen Orchestra para vários pools e backup; XCP-ng Center descontinuado (cap. 02, N015). [XO-GER] "If you have one host or a small pool"; XCP-ng Center "deprecated and not supported". [XO-LITE] "XO Lite is embedded in XCP-ng"; backup está entre as funções que exigem o Xen Orchestra.
7. Pool de até 64 hosts; o coordenador (pool master) expõe a XAPI; banco replicado em todos os membros (cap. 02, N016). [XO-POOL] "a group of up to 64 XCP-ng hosts managed as a single entity"; o coordenador "exposes the XAPI endpoint for the whole pool"; "All members keep a replicated copy of that database".
8. CPUs do mesmo fabricante entram no pool com nivelamento; Intel + AMD só forçando, sem migração ao vivo entre eles (cap. 02, N018). [XO-POOL] XAPI "automatically masks the pool's CPU features down to the subset common to all hosts"; "is refused unless you force it"; "live migration between hosts of different vendors is never possible". (Ver achado 2-A.)
9. Atualizar o master primeiro; membro nunca em versão maior (cap. 02, N017). [XO-UPD] "Always update the pool master first. Other pool members must never run a higher version than the master."; quem é atualizado antes "will lose the ability to connect to the pool master".
10. Migração ao vivo com poucos segundos de interrupção. [XO-UPD] "live migration only causes a few seconds of downtime per VM".
11. SR, VDI e PBD (cap. 02, N019). [XO-STO] "Storage Repository, the place for your VM disks"; "The link between a host and an SR is called the PBD".
12. Local EXT fino; NFS compartilhado e fino, recomendado; iSCSI e HBA compartilhados e espessos; XOSTOR compartilhado e fino; NFS com suporte oficial; SR de ISO é tipo à parte (cap. 02, N022). [XO-STO] NFS "Efficient, recommended for ease of maintenance and space savings"; iSCSI e HBA "Shared, thick-provisioned storage"; XOSTOR "Shared, thin-provisioned storage". Local LVM não está marcado como "thin" na tabela, logo é espesso (dedução da tabela).
13. Espesso pesa com snapshots. [XO-STO] "Cost of thick provisioning is relatively high when you do snapshots (used for backup)".
14. HA: exige armazenamento compartilhado; SR de heartbeat de no mínimo 4 GiB; 3 hosts ou mais recomendados; heartbeat por rede e por armazenamento; host isolado faz desligamento forçado e reinício (fencing) para não gravar ao mesmo tempo no disco (cap. 02, N020, N021). [XO-HA] "You must have shared storage available"; "minimum size of 4 GiB for the heartbeat Storage Repository (SR)"; "we strongly recommend doing it with 3 at the minimum"; "UDP packets are exchanged over the network management interface" e "each host regularly writes some blocks in a dedicated VDI"; "hard power off and restart"; "how to ensure you will not write simultaneously on the storage and corrupt all your data".
15. VM protegida desligada por dentro do convidado volta a ser ligada; XAPI 25.16.0 e o parâmetro ha-reboot-vm-on-internal-shutdown (cap. 02, exemplo, N024). [XO-HA] "the VM will be started automatically!"; "Starting with XAPI 25.16.0, VM restart behavior can be changed on a pool-wide basis"; com false a VM fica desligada.
16. Modo de manutenção antes de manutenção planejada. [XO-HA] "ALWAYS put your host in maintenance mode".
17. SR local não serve para HA (quadro "atenção"). [XO-HA] os discos das VMs protegidas devem "reside on shared storage" (dedução direta).
18. Backup do Xen Orchestra sem agente; snapshots rotativos, completo, incremental, replicação, restauração de arquivos; destinos NFS, SMB e S3; xe pool-dump-database (cap. 02, N023). [XO-BKP] "advanced, agentless"; "Automated rolling snapshots", "Full Backup", "Incremental Backup", "Full Replication", "Incremental Replication"; "NFS, SMB, S3 compatible backup repositories"; "xe pool-dump-database file-name=pool-backup.db".
19. Gabaritos N013 a N024: todos conferem (D, A, E, B, C, A, D, B, B, C, E, A).

**Achados (capítulo 02 e N013–N024):**

- **2-A (médio) · cap. 02, lista do pool, 1º item + N018 · documentação oficial se contradiz.** Trecho atual: "CPUs diferentes do mesmo fabricante podem compor o pool: o XAPI expõe só os recursos comuns a todos." Confere com [XO-POOL], mas a página de requisitos diz o oposto: [XO-REQ] "Servers in a homogeneous pool must have identical CPUs, including vendor, model, and features." (texto herdado da documentação da Citrix). Uma questão copiada dessa frase pode dar como certa "as CPUs devem ser idênticas". Correção proposta: acrescentar: "Pela página de requisitos, um pool homogêneo tem CPUs idênticas (fabricante, modelo e recursos); a página de pools explica que CPUs diferentes do mesmo fabricante também entram, com os recursos nivelados. Se a questão falar em 'pool homogêneo', a resposta é 'CPUs idênticas'." Gabarito de N018 não muda.
- **2-B (baixo) · cap. 02, "Pool: o cluster do XCP-ng".** Trecho atual: "Um deles é o pool master (coordenador)". A documentação atual usa "pool coordinator" e diz que é o antigo nome: [XO-POOL] "the pool coordinator, previously called the pool master". Correção proposta: "o coordenador do pool (pool coordinator; nome antigo: pool master)". As questões N016 e N017 podem manter "pool master" (a banca pode usar qualquer dos dois).
- **2-C (baixo) · cap. 02, tabela de SRs, linha "iSCSI, HBA, Fibre Channel: espesso".** iSCSI e HBA estão confirmados; para Fibre Channel a página só diz "managed as a block storage type via hardware Host Bus Adapters (HBAs)", sem dizer fino ou espesso. É coerente (o FC usa o SR do tipo HBA), mas está **PENDENTE** de texto literal. Correção proposta: escrever "iSCSI e HBA (inclui Fibre Channel)".

**Itens PENDENTES (não achei na fonte oficial; não quer dizer que estejam errados):**
- P1 · cap. 02, "Drivers paravirtualizados": as definições de PV ("o convidado sabe que é virtualizado") e de HVM ("hardware virtualizado com ajuda do processador"). O próprio FONTES.md diz que não foram relidas; o wiki do Xen (wiki.xenproject.org) bloqueou a leitura automática nesta revisão. Detalhe que vale saber: [XO-ARQ] diz "whether it is a HVM or a PV guest, it is always started as a HVM" — o texto do capítulo não contradiz, mas não fala disso.
- P2 · cap. 01, "só o User-Password é ocultado" fora da RFC 2865 (Tunnel-Password, RFC 2868): não aberta (ver achado 1-C).
- P3 · N008, comentário da alt. B: "PAP ... é o mais fraco": não achado nas páginas listadas.
- P4 · N023, comentário da alt. D: "Usa snapshots, com a VM em funcionamento": [XO-BKP] não diz se a VM segue ligada durante o backup.
- P5 · N016, comentário da alt. C: "Ele também pode hospedar VMs": não achado nas páginas lidas.
- P6 · N013, comentário da alt. C: "ESXi é proprietário": fora das fontes listadas (fato de mercado, sem página oficial aberta).
- P7 · cap. 02, tabela de SRs, Fibre Channel espesso (achado 2-C).

### Parte 3: o conjunto das 24 questões

Medição feita com script (node) sobre questoes.json, contando caracteres de cada alternativa.

- **Q-1 (médio) · certa = mais longa em 7 de 24 estritamente (29%), mais 1 empate (N015), 8 no total (33%)**; as revisões 14 e 16 contam só a estritamente mais longa, então compare 29% com 30% e 28%; no sorteio puro seria perto de 20% (1 em 5). Casos: N004 (105 contra 95), N010 (54 contra 46), N012 (64 contra 62), N013 (57 contra 56), N015 (empate 14/14), N021 (81 contra 59), N023 (69 contra 54), N024 (65 contra 53). Os que dão pista visível são **N021, N023, N024 e N004** (diferença de 10 ou mais caracteres). Correção proposta: alongar um distrator em cada um (ex.: N023 alt. A "exige um agente instalado em cada sistema convidado, configurado pelo pool master."; N021 alt. A "cifrar o tráfego de heartbeat entre os hosts do pool, para impedir que um host falso entre no pool."; N024 alt. B "mantenha a VM desligada e a remova da proteção de HA até nova ordem do administrador.") ou encurtar a certa.
- **Q-2 (baixo) · sequência de gabaritos**: B D A E C D A E B E C A D A E B C A D B B C E A. Distribuição equilibrada (A 6, B 5, C 4, D 4, E 5). O trio "D A E" aparece 3 vezes (questões 2–4, 6–8, 13–15); não chega a ser padrão que se decore, mas dá para trocar a ordem das alternativas de N006 ou N007. Em simulado com alternativas embaralhadas isso some.
- **Ambiguidade**: nenhuma alternativa errada depende de leitura dupla. Os dois pontos de atenção são de origem na própria fonte (achados 1-B e 2-A), e nas duas questões afetadas (N011 e N018) a alternativa que causaria dúvida não aparece.

### Resumo da revisão Opus (22/12/2026)

- **Gabaritos**: 24 conferidos, **24 corretos**, 0 errados.
- **Afirmações técnicas do texto e dos comentários**: 37 conferidas na fonte e corretas (19 da parte 1 + 18 da parte 2, contando os grupos acima, sem contar a linha de gabaritos).
- **Problemas**: 10 — nenhum crítico ou alto; 4 médios (1-A, 1-B, 2-A, Q-1) e 6 baixos (1-C, 1-D, 1-E, 2-B, 2-C, Q-2). Nenhum exige trocar gabarito; são acréscimos de aviso, troca de palavra e ajuste de tamanho de distrator.
- **PENDENTES**: 7 (P1 a P7).
- Fonte nova sugerida para o FONTES.md: https://docs.xcp-ng.org/management/hosts-pools/ e https://docs.xcp-ng.org/management/manage-locally/xo-lite/ (são onde estão os fatos de pool e XO Lite).
- Não verificado: nenhum comando foi executado (sem Windows Server nem XCP-ng); os esquemas SVG não foram vistos renderizados; o PDF não foi gerado.

## Correções aplicadas em 22/12/2026

Aplicadas por Opus. Regra usada: só entrou o que o revisor citou com URL e trecho, e cada trecho foi relido com WebFetch em 22/12/2026 antes de mexer. Nenhum gabarito mudou de conteúdo (só de letra, pela troca de posição). Nada foi publicado nem registrado em gerar.mjs.

**Capítulo 01 e N001–N012**
- **1-A · aplicado.** Novo parágrafo "Duas redações oficiais" em "O que o segredo compartilhado protege": a frase da Microsoft ("the shared secret is also used as the key to encrypt RADIUS messages") e a definição da mesma página ("a Message Digest 5 (MD5) hash of the entire RADIUS message"), com o aviso de que a banca pode copiar a frase da Microsoft. Fonte relida: [MS-CLI] nps-radius-clients (atualizada em 16/02/2026).
- **1-B · aplicado.** Novo parágrafo "Atenção: a Microsoft usa duas redações" após a regra do Access-Reject. Fontes relidas: [MS-CRP] "If the settings of an incoming RADIUS Access-Request message do not match at least one of the connection request policies, an Access-Reject message is sent to the RADIUS client" e, no exemplo da mesma página, "If the connection request does not match either policy, it is discarded."; [MS-TOP] "If the connection request doesn't match either policy, it's discarded." Gabarito de N011 mantido ("descartado" não é alternativa).
- **1-C · aplicado.** "No RADIUS clássico" virou "Na RFC 2865". Fonte relida: [RFC2865] seção 5.2 ("On transmission, the password is hidden", MD5 do segredo + Request Authenticator, XOR); o texto inteiro da RFC foi lido em duas partes e nenhum outro atributo é ocultado com o segredo (CHAP-Password é a resposta do CHAP, sem ocultação). Tunnel-Password (RFC 2868) continua PENDENTE (P2), mas o texto agora não fala de outras RFCs.
- **1-D · aplicado (parte do texto).** "O EAP-TLS é o mais forte" virou "O EAP-TLS oferece segurança forte (a Microsoft o indica para VPN)". Fonte relida: [MS-PLS] "EAP-TLS for VPN connections, due to the strong security that EAP with Transport Layer Security (EAP-TLS) provides". **Não aplicado** o comentário de N008 sobre PAP ("é o mais fraco"): fica como PENDENTE P3 (o revisor não citou fonte; [MS-PLS] só cita PAP para teste de interoperabilidade).
- **1-E · aplicado.** Comentário de N007 sobre "da mais restritiva para a menos restritiva, automaticamente." agora diz: "O NPS não reordena sozinho; colocar as mais restritivas primeiro é recomendação ao administrador." Fonte relida: [MS-PLS] "plan to place your most restrictive policies first in the list of policies".

**Capítulo 02 e N013–N024**
- **2-A · aplicado.** Novo item "Duas redações oficiais" na lista do pool. Fontes relidas: [XO-REQ] "Servers in a homogeneous pool must have identical CPUs, including vendor, model, and features." e também "All servers must have compatible CPUs (same vendor: Intel or AMD)." (esta segunda frase o revisor não citou; entrou porque está no mesmo trecho relido e também contradiz a mistura forçada Intel/AMD); [XO-POOL] "XAPI automatically masks the pool's CPU features down to the subset common to all hosts" e "Joining a host with a CPU from a different vendor (Intel and AMD) is refused unless you force it". Gabarito de N018 não muda.
- **2-B · aplicado.** "pool master (coordenador)" virou "coordenador do pool (pool coordinator; nome antigo: pool master)", com aviso de que a banca pode usar os dois nomes. Fonte relida: [XO-POOL] "One host is the pool coordinator (formerly called "pool master")" (a página hoje diz "formerly"; o revisor citou "previously"; mesmo sentido). Questões, esquema e restante do texto continuam com "master".
- **2-C · aplicado.** Linha da tabela virou "iSCSI e HBA (inclui Fibre Channel)". Fonte relida: [XO-STO] Fibre Channel "is managed as a block storage type via hardware Host Bus Adapters (HBAs)" e HBA "Shared, thick-provisioned storage". Continua **PENDENTE (P7)** um texto literal dizendo que o Fibre Channel é espesso; a ligação é por dedução (FC usa o SR do tipo HBA).

**PENDENTES do revisor, mantidos como estavam (nada afirmado de novo):** P1 (definições de PV e HVM), P2 (Tunnel-Password), P3 (PAP "o mais fraco" em N008), P4 (VM ligada durante o backup, N023), P5 (master hospeda VMs, N016), P6 (ESXi proprietário, N013), P7 (Fibre Channel espesso).

**Conjunto das questões**
- **Q-1 · aplicado.** Distratores alongados ou certa encurtada nos quatro casos com pista visível (diferença de 10 ou mais caracteres), sem mudar o sentido; os comentários foram atualizados para citar o texto novo:
  - N004: certa encurtada para "Apenas a senha do usuário é ocultada, com uso do segredo compartilhado; o resto segue legível." (94 contra 95).
  - N021: distrator "cifrar o tráfego de heartbeat entre os hosts do pool, para impedir que um host falso entre no pool."
  - N023: distrator "exige um agente instalado em cada sistema convidado, configurado pelo pool master."
  - N024: distrator "mantenha a VM desligada e a remova da proteção de HA até nova ordem do administrador."
  - N010, N012 e N013 ficaram com a certa mais longa por 8, 2 e 1 caractere (3 de 24 = 12,5%, perto do sorteio puro de 20%); não foram mexidas de propósito, para a regra "a mais longa nunca é a certa" também não virar pista.
- **Q-2 · aplicado.** Certa trocada de lugar com uma errada em três questões (busca automática da menor troca que cumpre os critérios): N008 de E para B, N013 de D para C, N018 de A para D. Nenhum enunciado, alternativa ou comentário cita letra, "todas as anteriores" ou "nenhuma das anteriores" (conferido pelo script).

Resultado do script (node, mesma conta de apostilas/test/apostila.test.mjs, bloco "o banco real não entrega a resposta", mais as metas do pedido), rodado sobre o questoes.json final:

```
Sequência do gabarito: BDAECDABBECACAEBCDDBBCEA
Contagem por letra: {"A":5,"B":6,"C":5,"D":4,"E":4}
Repetição a cada N (limite < 0,5):
  N=1: 3/23 = 0.130
  N=2: 2/22 = 0.091
  N=3: 0/21 = 0.000
  N=4: 4/20 = 0.200
  N=5: 4/19 = 0.211
  N=6: 3/18 = 0.167
  N=7: 3/17 = 0.176
  N=8: 4/16 = 0.250
  N=9: 2/15 = 0.133
  N=10: 1/14 = 0.071
Giro máximo: 6/23 = 0.261 (limite < 0,4)
Certa estritamente mais longa: 3/24 = 12.5% (limite < 45%; meta < 25%) -> N010, N012, N013
Mesma letra 3 vezes seguidas: 0 | trios de letras repetidos na sequência: nenhum
  N003: certa 17, maior errada 20
  N004: certa 94, maior errada 95
  N010: certa 54, maior errada 46
  N012: certa 64, maior errada 62
  N013: certa 57, maior errada 56
  N015: certa 14, maior errada 14
Citação de letra/"todas as anteriores": nenhuma
```

- Todos os critérios do teste passam (repetição máxima 0,250 < 0,5; giro 0,261 < 0,4; mais longa 12,5% < 45%) e as metas também (< 25%; letras entre 4 e 6; sem trio repetido; sem a mesma letra três vezes seguidas).
- Atenção: a apostila 15 ainda não está na lista de pastas do teste (é prévia). A conta foi refeita fora do teste.
- FONTES.md: acrescentadas as duas páginas sugeridas (hosts-pools e xo-lite, ambas relidas em 22/12/2026) e as três divergências entre páginas oficiais.
- Não verificado: o HTML não foi renderizado nem o PDF gerado depois das mudanças; nenhum comando foi executado em Windows Server ou XCP-ng.

## Revisão Opus 2026-12-22 (apostila 15, passo 2)

Revisão independente, capítulo por capítulo e questão por questão. Todas as fontes foram baixadas com curl em 22/12/2026 e lidas em texto bruto (não resumo); trechos literais em FONTES.md, seção "Acrescentadas na revisão Opus de 22/12/2026 (passo 2)". Versões: Microsoft = Windows Server 2016 a 2025; XCP-ng = 8.3 LTS.

**Conferido e correto (refeito na fonte):** as 37 afirmações da revisão anterior foram relidas; todas continuam valendo nas páginas atuais (Microsoft: nps-top 22/09/2025, nps-np-overview e nps-radius-clients 16/02/2026, nps-crp-crpolicies 08/08/2025, nps-plan-server 22/09/2025, nps-plan-proxy 16/02/2026; XCP-ng: páginas de 11/10/2026 a 09/12/2026). Gabaritos N001–N024 conferidos de novo: 24 corretos, nenhum com duas respostas defensáveis. Edital 2022 do Analista (Grep em concursos/camara-porto-alegre-2026/editais/2022-analista.txt): "3. Virtualização: conceitos. Hypervisors XCP-NG, VMWARE e Virtual Box. 4. Protocolos de comunicação: LDAP, TCP/IP, FTP, NPS, ...".

**Pendentes da revisão anterior: todos resolvidos**
- P1 (PV e HVM) · resolvido com fonte. Antes: "No PV, o convidado sabe que é virtualizado e usa drivers próprios. No HVM, o hardware é virtualizado com ajuda do processador." Depois: PV = convidado "Xen-aware"; HVM = computador inteiro com BIOS, disco e rede emulados, e o XCP-ng exige Intel VT-x ou AMD-V; no XCP-ng toda VM arranca como HVM e os drivers PV das guest tools substituem os emulados (xl.cfg do Xen; /installation/requirements/; /project/architecture/; /vms/).
- P2 (Tunnel-Password) · resolvido por remoção na correção anterior: o texto fala só da RFC 2865. Nada novo afirmado.
- P3 (N008, "PAP ... é o mais fraco") · reescrito com fonte. Depois: "PAP envia a senha em texto claro e sem certificado; a RFC 1334 diz que não é um método forte."
- P4 (N023, VM ligada no backup) · resolvido com fonte (Xen Orchestra: "All backup types rely on snapshots"; opção de copiar "only running VMs"). Antes: "Usa snapshots, com a VM em funcionamento." Depois: "Todo backup do XO parte de um snapshot, e a VM pode seguir ligada; desligar antes (backup offline) é só uma opção." O capítulo ganhou a mesma frase.
- P5 (N016, "Ele também pode hospedar VMs") · sem frase literal; afirmação REMOVIDA. Depois: "O papel dele é coordenar o pool; o backup é feito pelo Xen Orchestra."
- P6 (N013, "ESXi é proprietário") · sem fonte oficial aberta; afirmação REMOVIDA. A alternativa "ESXi, de tipo 1, mantido como código aberto pela VMware." virou "ESXi, de tipo 1, desenvolvido pela VMware e instalado no servidor." e o comentário diz só que a base do XCP-ng é o Xen. Efeito colateral bom: N013 deixou de ter a certa como a mais longa.
- P7 (Fibre Channel espesso) · resolvido: a tabela de /storage/, lida célula a célula no HTML, marca Fibre Channel como compartilhado, com suporte oficial e sem "Thin Provisioned". Tabela do capítulo: "iSCSI e HBA (inclui Fibre Channel)" → "iSCSI, HBA e Fibre Channel".

**Correções no capítulo 01**
1. Message-Authenticator. Antes: "acrescenta a verificação de integridade da mensagem e é obrigatório quando se usa EAP." Depois: HMAC-MD5 do pacote inteiro com o segredo como chave (RFC 3579), garante integridade e origem, não esconde o conteúdo; obrigatório nos pacotes com EAP. O parágrafo "Duas redações oficiais" agora explica de onde vem a palavra "chave" da Microsoft.
2. Portas: acrescentado que as próprias RFCs contam o uso inicial de 1645/1646 e que RADIUS sobre TCP/TLS existe só em RFCs experimentais de 2012 (6613, 6614).
3. Falta no texto: o que acontece quando nenhuma POLÍTICA DE REDE corresponde (só havia o caso da política de solicitação de conexão). Acrescentado: pedido rejeitado; ordem definida pelo administrador; recomendação de pôr as mais restritivas primeiro (nps-plan-server).
4. PEAP-MS-CHAP v2: acrescentados "não exige PKI para os clientes" e a reconexão rápida (fast reconnect), com o porquê de a Microsoft sugerir PEAP para Wi-Fi e EAP-TLS para VPN.
5. Completude (protocolos de autenticação): seção nova "Outros protocolos que caem junto: PAP, CHAP e TACACS+", com esquema SVG RADIUS x TACACS+ e tabela de 3 colunas (RFC 1334, 1994, 8907, 2865). Nenhuma outra apostila do projeto trata TACACS+ (Grep em apostilas/**/*.html).
6. Caixas: "atenção" ganhou "RADIUS: UDP e só a senha oculta. TACACS+: TCP 49 e corpo inteiro ofuscado."; "resumo" ganhou o caso "nenhuma corresponde, acesso negado" e a linha PAP/CHAP. Cada frase das duas caixas foi comparada com o corpo e com as questões: nenhuma contradição.

**Correções no capítulo 02**
1. Origem. Antes: "Nasceu como sucessora aberta do XCP, derivado do Citrix XenServer". Depois: "sucessora moderna do XCP, e sua origem é uma versão de código aberto do Citrix XenServer" (a frase oficial é ambígua sobre quem foi criado em 2010; o ano ficou de fora). Caixa "resumo" ajustada do mesmo jeito.
2. Versão: parágrafo novo dizendo que o capítulo segue o XCP-ng 8.3 LTS (suporte até 30/11/2028) e que a 9.0 é só alfa (18/12/2026).
3. Tipo 1: acrescentado que a própria documentação do XCP-ng desenha o Xen como "type-1" e que o Xen não tem drivers de disco e rede (ficam no dom0).
4. Pool, item "Duas redações oficiais" → REESCRITO. A página de requisitos foi atualizada em 09/12/2026 e não contradiz mais a página de pools: define pool homogêneo (CPUs idênticas) e heterogêneo (masking) e diz que misturar Intel e AMD exige entrada forçada. O item agora ensina homogêneo x heterogêneo; a dica "pool homogêneo = CPUs idênticas" ficou.
5. Pool: acrescentados modo de manutenção (evacua as VMs por migração ao vivo) e "um host sozinho é um pool de um".
6. SRs: regra prática da tabela oficial (arquivo = fino; bloco = espesso, exceto XOSTOR) e o SR de ISO, só leitura (antes aparecia só no comentário de N022).
7. HA: heartbeat em iSCSI, NFS, XOSTOR ou Fibre Channel; funciona com 2 hosts, recomendados 3 ou mais (antes só "recomendados três ou mais").
8. Backup: frase do snapshot com VM ligada e do backup offline.

**Questões**
- 4 comentários/alternativas corrigidos (N008, N013, N016, N023, ver pendentes acima).
- 2 questões novas do conteúdo novo: N025 (RADIUS x TACACS+, certa D) e N026 (PAP x CHAP, certa B); comentários explicam a certa e cada errada, com a RFC.
- Conjunto final (26): sequência BDAECDABBECACAEBCDDBBCEADB; A 5, B 7, C 5, D 5, E 4; certa estritamente mais longa em 2 de 26 (7,7%: N010 e N012); giro máximo 8/25 = 0,32 (limite 0,4); sem a mesma letra três vezes seguidas; nenhuma alternativa cita outra nem "todas as anteriores".

**Testes rodados em 22/12/2026**
- `node --test test/previas.test.mjs`: 5 testes, 5 passam (inclui a apostila 15).
- `node --test apostilas/test/apostila.test.mjs`: 22 passam, 0 falham.
- conferirCapitulo (importado de apostilas/gerar.mjs): 0 erros nos dois capítulos; cap. 01 com 4 SVG, cap. 02 com 3, todos com <title>; CRLF mantido (0 LF solto).
- `npm test`: 78 passam, 3 falham, nenhum por conteúdo desta apostila: "o que está publicado corresponde ao conteúdo atual" e "o banco publicado está cifrado, em dia" pedem `node apostilas/gerar.mjs --publicar` (o workflow apostilas.yml faz isso na branch); "concurso só cita apostila que existe" acusa a apostila 14 no concurso camara-porto-alegre-2026 (registro do concurso, fora desta revisão).

**Continua NÃO verificado (e por quê)**
- Nenhum comando executado em Windows Server ou XCP-ng (não há esses ambientes; não instalei nada).
- Esquemas SVG não vistos renderizados nem PDF gerado (sem Chromium na máquina); o SVG novo foi conferido só pelo tamanho do texto frente à caixa.
- A frase oficial "XCP ... initially created ... back in 2010" é ambígua; por isso o ano não entrou.
- Nenhuma prova real da FCC sobre NPS, RADIUS ou XCP-ng foi consultada: sem ranking de frequência; a ênfase segue só o programa do edital 2022.
- Wiki do Xen (wiki.xenproject.org) bloqueou leitura automática (página anti-robô); usei o manual xl.cfg e o guia do administrador do Xen no lugar.

## Pendente: revisão dos capítulos de aprofundamento (22/12/2026)

Os capítulos 03 e 04 e questões N027 a N046 foram escritos por Claude Sonnet 5.6 e passaram só pelas conferências automáticas (formato, equilíbrio do gabarito e test/previas.test.mjs). Falta revisão independente de fatos.

## Auditoria de 24/12/2026

Cobre o que faltava revisar (capítulos 03 e 04, N027 a N046) e reconfere os pontos sensíveis dos capítulos 01 e 02. Fontes lidas em 24/12/2026 com a ferramenta de leitura de páginas (trechos curtos, não o texto inteiro).

**Resultado:** 46 respostas às cegas iguais ao gabarito. Nenhum gabarito errado.

**Corrigido**
- Cap. 03 e N030 (médio): a restrição "só Datacenter" à faixa de endereços está documentada para o Windows Server 2016; o texto e o enunciado agora dizem a versão. A visão geral atual do NPS fala em faixa de endereços sem citar edição.
- Cap. 04 (médio): faltava dizer que `vm-clone` e `vm-copy` partem de VM desligada (ou de um snapshot).

**Conferido e mantido:** Server Core sem NPAS; instalação e portas; `sc sidtype IAS unrestricted`; registro no AD; quatro opções de contabilização e a parada quando o log falha; exportação (leva a configuração, não leva o log SQL, XML sem cifra, importação sobrescreve); `New-NpsRadiusClient`; atributos de VLAN (RFC 3580); HA e desligamento por dentro do convidado; instalação, redes, migração e Rolling Pool Update do XCP-ng.

**Continua aberto**
- Nenhuma questão de afirmativas I, II e III (formato comum em banca) nas 46.
- Capítulos 02 a 04 sem caixas "errado → certo" ligadas à banca; o cap. 04 quase não traz exemplos resolvidos.
- Limite antigo da edição Standard (número máximo de clientes) não aparece na documentação atual: não incluído.
- Nenhum comando executado; esquemas não vistos renderizados.


## Estilo da banca, 24/12/2026

- 16 questões novas, N047 a N062 (por capítulo: 2 de nível fácil e 2 de afirmativas I, II e III).
- Um quadro "errado → certo" em cada um dos 4 capítulos. Nenhuma frequência de cobrança pela banca foi contada ou afirmada.
- Cap. 04: exemplo resolvido de manutenção de host, com desenho de 4 passos.
- Fica resolvido o que a auditoria deixou aberto sobre afirmativas, quadros e exemplo resolvido.
- Sem revisão independente das novidades; comandos não executados; desenho não visto renderizado.
