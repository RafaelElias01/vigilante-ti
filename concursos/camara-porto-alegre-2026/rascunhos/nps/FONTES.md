# Fontes do rascunho de NPS

| Tema | Fonte | Uso no rascunho | Acesso |
|---|---|---|---|
| Visão geral do Network Policy Server | https://learn.microsoft.com/en-us/windows-server/networking/technologies/nps/nps-top | Papel do NPS, autenticação/autorização/contabilização, servidor e proxy RADIUS, AD DS | 17/12/2026 |
| RADIUS: autenticação e autorização | https://www.rfc-editor.org/rfc/rfc2865 | Modelo cliente/servidor, Access-Request, Access-Accept, Access-Reject e porta UDP 1812 | 17/12/2026 |
| RADIUS Accounting | https://www.rfc-editor.org/rfc/rfc2866 | Mensagens de contabilização e porta UDP 1813 | 17/12/2026 |

## Nota de versão e nomenclatura

O programa antigo coloca NPS junto a protocolos, mas a Microsoft descreve NPS como uma função do Windows Server que implementa RADIUS. RFC 2865 e RFC 2866 são referências-base para o comportamento apresentado; ambas têm atualizações posteriores, então confirmar detalhes atuais antes de tratar números de RFC como lista exaustiva.
