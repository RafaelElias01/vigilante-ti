# Fontes da apostila 16 (LDAP, Apache e Nginx, TELNET e CVS)

Escrita em 18/12/2026 por Claude Sonnet, a partir das páginas abaixo, baixadas nesta data (conferidos os trechos pertinentes, não as páginas inteiras).

## LDAP
- https://www.rfc-editor.org/rfc/rfc4511.txt (operações, escopos, StartTLS), rfc4512 (classes de objeto), rfc4513 (Bind anônimo, não autenticado, senha), rfc4514 (DN), rfc4515 (filtros), rfc2849 (LDIF)

## Apache HTTP Server 2.4
- https://httpd.apache.org/docs/2.4/ : mpm.html, mod/event.html, vhosts/name-based.html, sections.html, howto/htaccess.html, howto/reverse_proxy.html, howto/access.html, ssl/ssl_howto.html, stopping.html

## Nginx
- https://nginx.org/en/docs/ : beginners_guide.html, control.html, http/request_processing.html, http/ngx_http_core_module.html, http/load_balancing.html, http/ngx_http_proxy_module.html, http/configuring_https_servers.html

## TELNET e CVS
- https://www.rfc-editor.org/rfc/rfc854.txt e rfc855.txt
- https://www.rfc-editor.org/rfc/rfc2946.txt (Telnet Data Encryption Option, Standards Track, setembro de 2000)
- https://www.gnu.org/software/trans-coord/manual/cvs/cvs.html

## Portas (registro oficial da IANA)
- https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.csv, baixado em 22/12/2026:
  - `telnet,23,tcp,Telnet,...,[RFC 854]` (a RFC 854 não cita a porta; a IANA também registra 23/udp, mas a RFC 854 define o TELNET sobre TCP)
  - `ldap,389,tcp,Lightweight Directory Access Protocol`
  - `ldaps,636,tcp,ldap protocol over TLS/SSL (was sldap)`

## Reconferido em 22/12/2026 (correções da revisão Opus)
Trechos lidos no texto baixado nesta data:
- RFC 854: "a party may always refuse a request to enable, and must never refuse a request to disable some option"; "WILL XXX is sent [...] DO XXX and DON'T XXX being its positive and negative acknowledgments"; "either party (or both) initiate a request"; "server-user symmetrical so that it easily and naturally covers the user-user [...] and server-server [...] cases".
- RFC 2946: título "Telnet Data Encryption Option", "Category: Standards Track", "September 2000".
- RFC 4515, seção 3: "*", "(", ")", "\" e NUL "are represented as a backslash [...] followed by the two hexadecimal digits"; exemplo "(cn=*\2a*)".
- RFC 4514, seção 2.4: o caractere especial no DN "can be prefixed by a backslash".
- RFC 4511, 4.10: "The resultCode is set to compareTrue, compareFalse, or an appropriate error."
- RFC 4512, 2.4.1: "All structural object classes derive (directly or indirectly) from the 'top' abstract object class."
- RFC 2849: `change-moddn = ("modrdn" / "moddn") SEP`.
- https://nginx.org/en/docs/http/ngx_http_core_module.html (diretiva location): "a predicate (1.31.5)"; "If no match with a regular expression is found, predicate locations are checked"; "If the longest matching prefix location has the '^~' modifier, then regular expressions and predicate locations are not checked."

## Doutrina (sem fonte oficial)
- "Diretório otimizado para muita leitura e pouca escrita": marcado no texto como doutrina; não achado nas RFC 4510 a 4515.

## Sem releitura na fonte (conhecimento geral)
- Injeção LDAP como nome do ataque, comandos `apachectl configtest` e `nginx -t` (a revisão Opus de 22/12 conferiu os dois), e a comparação com Subversion (commit atômico).
