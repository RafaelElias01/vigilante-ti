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
- A explicação de PV e HVM é de conhecimento geral do Xen, não relida nessas páginas.
