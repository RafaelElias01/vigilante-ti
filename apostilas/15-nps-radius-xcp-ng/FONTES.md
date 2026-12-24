# Fontes da apostila 15 (NPS/RADIUS e XCP-ng)

Escrita do zero em 17/12/2026 por Claude Sonnet, a partir das páginas abaixo, lidas nesta data (trechos pertinentes). Nada veio dos rascunhos.

## NPS e RADIUS
- https://learn.microsoft.com/en-us/windows-server/networking/technologies/nps/nps-top (papéis, edições, proxy, contabilização)
- .../nps/nps-np-overview (políticas de rede) e .../nps/nps-crp-crpolicies (solicitação de conexão)
- .../nps/nps-radius-clients (clientes, segredo, Message-Authenticator)
- .../nps/nps-plan-server e .../nps/nps-plan-proxy (portas, PEAP e EAP-TLS)
- RFC 2865 e RFC 2866: https://www.rfc-editor.org/rfc/rfc2865.txt e rfc2866.txt (mensagens, códigos, User-Password). A página da Microsoft diz que o segredo "cifra mensagens"; o texto segue a RFC.

## XCP-ng
- https://docs.xcp-ng.org/ , /project/architecture/ , /management/ , /management/ha/ , /management/updates/ , /management/backup/ , /storage/ , /installation/requirements/ , /vms/
- PV e HVM (relido em 22/12/2026): manual oficial do Xen, https://xenbits.xen.org/docs/unstable/man/xl.cfg.5.html (type="pv": "suitable for hosting Xen-aware guest operating systems"; type="hvm": "a fully virtualised computer with emulated BIOS, disk and network peripherals"); /installation/requirements/ ("Hardware virtualization must be enabled (Intel VT-x or AMD-V)"); /project/architecture/ ("whether it is a HVM or a PV guest, it is always started as a HVM"; depois o driver emulado "is replaced by blkfront (a PV driver)"); /vms/ ("always install the guest tools to your VMs").
- Acrescentadas em 22/12/2026 (sugestão da revisão Opus, relidas nesta data):
  - https://docs.xcp-ng.org/management/hosts-pools/ (pool de até 64 hosts; "pool coordinator (formerly called pool master)"; nivelamento de CPU do mesmo fabricante; Intel com AMD só forçando, sem migração ao vivo entre eles)
  - https://docs.xcp-ng.org/management/manage-locally/xo-lite/ ("XO Lite is embedded in XCP-ng"; "If you want to orchestrate your VMs at scale (load balancing, backup, warm migration and so on), you MUST use Xen Orchestra!")
- Divergências entre páginas oficiais, ensinadas no capítulo como "duas redações":
  - (Resolvido em 22/12/2026: a página /installation/requirements/, atualizada em 09/12/2026, hoje define "homogeneous" = CPUs idênticas e também "heterogeneous" com masking, e diz "Mixing CPU vendors (Intel and AMD) requires a forced join and prevents live migration between them". Não há mais divergência; o capítulo ensina homogêneo x heterogêneo.)
  - NPS: nps-crp-crpolicies dá Access-Reject como regra geral, mas o exemplo da mesma página e o de nps-top dizem "discarded".
  - (Resolvido em 22/12/2026: na tabela de /storage/, lida célula a célula no HTML, a linha "Fibre Channel" tem a coluna "Thin Provisioned" vazia e "Shared Storage" e "Officially Supported" marcadas; ou seja, compartilhado e espesso, como Local LVM, iSCSI e HBA. Todos os SRs "file based" são finos; entre os "block based", só o XOSTOR é fino.)

## Acrescentadas na revisão Opus de 22/12/2026 (passo 2), todas lidas nesta data com curl (texto bruto)
- Versões: as páginas da Microsoft valem para Windows Server 2016, 2019, 2022 e 2025 ("Applies to"); a documentação do XCP-ng segue a 8.3 LTS (https://docs.xcp-ng.org/releases/: "8.3 LTS ... Full support, LTS 2028-11-30"; "9.0 Alpha 2026-12-18 Pre-release, not supported").
- RFC 3579 (RADIUS e EAP), https://www.rfc-editor.org/rfc/rfc3579.txt: "Message-Authenticator is an HMAC-MD5 [RFC2104] hash of the entire Access-Request packet ... using the shared secret as the key"; "the Message-Authenticator attribute MUST be used to protect all Access-Request, Access-Challenge, Access-Accept, and Access-Reject packets containing an EAP-Message attribute".
- RFC 6613 (RADIUS over TCP, "Category: Experimental", maio de 2012) e RFC 6614 (TLS Encryption for RADIUS, "Category: Experimental", maio de 2012).
- RFC 1334 (PAP): "Passwords are sent over the circuit 'in the clear'"; "PAP is not a strong authentication method"; "This is done only upon initial link establishment".
- RFC 1994 (CHAP): desafio, resposta por "one-way hash", "The secret is not sent over the link", algoritmo "5 CHAP with MD5", desafio repetido "at random intervals".
- RFC 8907 (TACACS+, "Category: Informational", 2020): "TCP Server port 49 is allocated by IANA"; "The separation of authentication, authorization, and accounting is a key element of the design"; "The body of packets may be obfuscated ... In 'The Draft', this process was actually referred to as Encryption, but the algorithm would not meet modern standards"; cabeçalho de 12 bytes em claro ("identical cleartext header").
- RFC 2865, seção 4.2: "Access-Accept packets ... provide specific configuration information necessary to begin delivery of service to the user" (autorização junto da resposta); "Category: Standards Track".
- Microsoft nps-plan-server (22/09/2025): "If it doesn't find a match, the connection request is rejected" (políticas de rede); fast reconnect do PEAP-MS-CHAP v2; "plan to place your most restrictive policies first".
- Microsoft nps-crp-crpolicies: MS-CHAP v2 e EAP-TLS "both of which provide mutual authentication"; NPS autentica contra domínio, AD ou "local Security Accounts Manager (SAM)"; Tunnel-Tag/VLAN; nps-np-configure: atributos de VLAN na política de rede.
- Guia oficial do Xen, https://xenbits.xen.org/docs/latest/admin-guide/introduction.html: "bare metal hypervisor"; dom0 "control domain" e "hardware domain"; "Xen is deliberately minimal, and has no device drivers".
- docs.xcp-ng.org (índice, 11/10/2026): diagrama "Xen hypervisor type-1 · boots directly on the metal"; "the modern successor to XCP, initially created as an Open Source version of Citrix XenServer back in 2010".
- /management/hosts-pools/ (30/10/2026): modo de manutenção "stops accepting new VMs and evacuates the running ones (live migrating them to the other members)"; "A standalone host is simply a pool of one".
- /management/ha/ (16/11/2026): "You can have high availability with as few as 2 hosts, but we strongly recommend doing it with 3 at the minimum"; heartbeat em "iSCSI, NFS, XOSTOR or Fibre Channel LUN".
- Xen Orchestra, https://docs.xen-orchestra.com/backups-and-dr/backup-features-and-settings: "All backup types rely on snapshots"; opção "back up all VMs, only running VMs, or only halted VMs"; "Offline snapshot or offline backup: the VM is cleanly shut down before the export".

## Capítulos de aprofundamento (22/12/2026, Claude Sonnet 5.6)

Páginas baixadas nesta data com curl e conferidas por busca no texto (trechos pertinentes, não as páginas inteiras). Nenhum comando ou código foi executado. Ainda sem revisão independente.

- Cap. 3 (NPS): Microsoft Learn, .../networking/technologies/nps/ nps-manage-install, nps-manage-register, nps-radius-clients-configure, nps-accounting-configure, nps-manage-export, nps-firewalls-configure; https://learn.microsoft.com/en-us/powershell/module/nps/new-npsradiusclient; RFC 3580 (atributos de VLAN) e RFC 2866 (Acct-Status-Type). Import-NpsConfiguration aparece na página de exportação.
- Cap. 4 (XCP-ng): https://docs.xcp-ng.org/ installation/install-xcp-ng, networking, appendix/cli_reference, storage, vms, vms/vm-migration, management/updates, management/backup; https://docs.xen-orchestra.com/backups-and-dr/backup-features-and-settings (nomes dos modos de replicação).

## Correções da auditoria (22/12/2026)

- Nomes dos modos de backup: https://docs.xen-orchestra.com/backups-and-dr/backup-features-and-settings ("Full replication" era "Disaster Recovery (DR)"; "Incremental replication" era "Continuous Replication (CR)").
- N027: https://learn.microsoft.com/en-us/windows-server/networking/core-network-guide/cncg/server-certs/install-the-certification-authority ("Install-WindowsFeature -Name ADCS-Cert-Authority -IncludeManagementTools").

## Auditoria de 24/12/2026

- https://learn.microsoft.com/en-us/windows-server/networking/technologies/nps/nps-radius-clients-configure : "You cannot configure RADIUS clients by IP address range if you are running NPS on Windows Server 2016 Standard."
- .../nps/nps-top : "You can also configure RADIUS clients by specifying an IP address range." (sem citar edição)
- https://docs.xcp-ng.org/vms/vm-lifecycle/ : clone ou cópia: "The source VM must be halted" (ou usar um snapshot da VM ligada como origem).


## Estilo da banca, 24/12/2026

- https://docs.xcp-ng.org/appendix/cli_reference/ (lida em 24/12/2026 com a ferramenta de leitura de páginas; só os primeiros 100 mil caracteres): `host-disable` impede que novas VMs iniciem no host; `host-evacuate` migra ao vivo as VMs em execução para outros hosts adequados do pool, depois do `host-disable`; `host-enable` volta a permitir novas VMs.
- As demais questões e quadros repetem fatos já anotados acima e nos capítulos.
