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
- Acrescentadas em 22/12/2026 (sugestão da revisão Opus, relidas nesta data):
  - https://docs.xcp-ng.org/management/hosts-pools/ (pool de até 64 hosts; "pool coordinator (formerly called pool master)"; nivelamento de CPU do mesmo fabricante; Intel com AMD só forçando, sem migração ao vivo entre eles)
  - https://docs.xcp-ng.org/management/manage-locally/xo-lite/ ("XO Lite is embedded in XCP-ng"; "If you want to orchestrate your VMs at scale (load balancing, backup, warm migration and so on), you MUST use Xen Orchestra!")
- Divergências entre páginas oficiais, ensinadas no capítulo como "duas redações":
  - /installation/requirements/ diz "Servers in a homogeneous pool must have identical CPUs, including vendor, model, and features" e "All servers must have compatible CPUs (same vendor: Intel or AMD)"; /management/hosts-pools/ admite CPUs diferentes do mesmo fabricante (nivelamento) e Intel com AMD forçando.
  - NPS: nps-crp-crpolicies dá Access-Reject como regra geral, mas o exemplo da mesma página e o de nps-top dizem "discarded".
  - /storage/: Fibre Channel "is managed as a block storage type via hardware Host Bus Adapters (HBAs)"; o SR do tipo HBA é "Shared, thick-provisioned storage". A página não diz literalmente que o Fibre Channel é espesso.
