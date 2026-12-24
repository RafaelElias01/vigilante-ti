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
  - `telnet,23,tcp,Telnet,...,[RFC 854]` (a IANA também registra 23/udp, mas a RFC 854 define o TELNET sobre TCP). **Correção de 22/12/2026, passo 2:** a RFC 854 cita, sim, a porta, na seção "Port Assignment": "this protocol is assigned server port 23 (27 octal).  That is L=23." A afirmação anterior ("a RFC 854 não cita a porta") estava errada.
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
- (resolvido em 22/12/2026, passo 2) "Diretório otimizado para muita leitura e pouca escrita": não está nas RFC 4510 a 4515, mas está no guia oficial do OpenLDAP, ver a seção "Conferido em 22/12/2026 (passo 2)".

## Sem releitura na fonte (conhecimento geral)
- Injeção LDAP como nome do ataque (o risco do curinga e o escape vêm da RFC 4515; o nome "injeção LDAP" não). Uso do `telnet servidor 25` como teste de porta TCP (prática de administração, sem fonte oficial aberta). Comandos `apachectl configtest` e `nginx -t` foram conferidos na revisão Opus de 22/12; a comparação com Subversion foi conferida no passo 2.

## Conferido em 22/12/2026 (passo 2, revisão Opus)
Baixado nesta data; trecho literal de cada fonte:
- RFC 854 (https://www.rfc-editor.org/rfc/rfc854.txt), "Port Assignment": "this protocol is assigned server port 23 (27 octal).  That is L=23."; códigos: "SB 250 Indicates that what follows is subnegotiation of the indicated option"; "DON'T (option code) 254 Indicates the demand that the other party stop performing".
- RFC 857 (ECHO): "ECHO 1"; "3. Default  WON'T ECHO  DON'T ECHO  No echoing is done over the TELNET connection."
- RFC 858 (SUPPRESS GO AHEAD): "SUPPRESS-GO-AHEAD 3"; "suppressing transmission of the TELNET GO AHEAD (GA) character".
- RFC 1073 (Telnet Window Size Option): "Name = NAWS (Negotiate About Window Size)  Code = 31"; "allow a client to convey window size to a Telnet server".
- Guia do administrador do OpenLDAP 2.6, cap. 1 (https://www.openldap.org/doc/admin26/intro.html): "A directory is a specialized database specifically designed for searching and browsing"; "Directories are generally tuned to give quick response to high-volume lookup or search operations"; "Directory updates are typically simple all-or-nothing changes"; "A directory is defined by some as merely a database optimized for read access.  This definition, at best, is overly simplistic."; "slapd(8) is an LDAP directory server"; "LDAP runs over TCP/IP or other connection oriented transfer services".
- Microsoft Learn, Active Directory Domain Services (https://learn.microsoft.com/en-us/windows/win32/ad/active-directory-domain-services, atualizado em 15/04/2025): "Applications that access data in Active Directory Domain Services can be written using the [...] Lightweight Directory Access Protocol API".
- Apache httpd 2.4, platform/windows.html: título "Using Apache HTTP Server on Microsoft Windows". mpm.html: "Windows mpm_winnt". mod/mpm_winnt.html: "It uses a single control process which launches a single child process which in turn creates threads to handle requests". mod/prefork.html: "implements a non-threaded, pre-forking web server".
- Apache wiki oficial, DistrosDefaultLayout (https://cwiki.apache.org/confluence/display/HTTPD/DistrosDefaultLayout): Debian/Ubuntu "Apache Config Files :: /etc/apache2/apache2.conf"; layout padrão do código-fonte "/usr/local/apache2/conf/httpd.conf".
- Nginx, beginners_guide.html: "Changes made in the configuration file will not be applied until the command to reload configuration is sent to nginx or it is restarted." (base para "o Nginx não tem ajuste por diretório como o .htaccess"; a página antiga do wiki do nginx.com sobre .htaccess hoje redireciona para docs.nginx.com e não foi lida). ngx_http_core_module.html (relido nesta data; versão corrente 1.31.11, de 09/12/2026): "a predicate (1.31.5)".
- Subversion, livro oficial 1.7 (https://svnbook.red-bean.com/en/1.7/svn.basic.in-action.html): "Subversion's revision numbers apply to the entire repository tree, not individual files"; commit: "either all of the changes are accepted into the repository, or none of them is". svn.basic.version-control-basics.html: "Subversion, CVS, and many other version control systems use a copy-modify-merge model".
- Pro Git, 1.1 (https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control): "These systems (such as CVS, Subversion, and Perforce) have a single server that contains all the versioned files"; "In a DVCS (such as Git, Mercurial or Darcs), clients [...] fully mirror the repository, including its full history."
- Manual do CVS (https://www.gnu.org/software/trans-coord/manual/cvs/cvs.html, lido por WebFetch: o curl recebeu 403): "The default model with CVS is known as unreserved checkouts"; "Revision numbers look like 1.1, 1.2, 1.3.2.2"; renomear: "$ mv old new / $ cvs remove old / $ cvs add new / $ cvs commit"; "-kb [...] insures that neither line ending conversion nor keyword expansion will be done"; update -A: "removing any sticky tags, dates, or options"; commit: "exit without committing, if any of the specified files must be made current first with update". O endereço cvs.nongnu.org/manual/ responde 302 e não foi lido.

## Capítulos de aprofundamento (22/12/2026, Claude Sonnet 5.6)

Páginas baixadas nesta data com curl e conferidas por busca no texto (trechos pertinentes, não as páginas inteiras). Nenhum comando ou código foi executado. Ainda sem revisão independente.

- Cap. 4 (LDAP): man pages ldapsearch, ldapmodify e ldappasswd (openldap.org/software/man.cgi); guia 2.6 do OpenLDAP (access-control, replication, sasl); RFC 4511 (códigos), RFC 4516 (URL); portas do Catálogo Global em learn.microsoft.com (config-firewall-for-ad-domains-and-trusts e planning-global-catalog-server-placement).
- Cap. 5 (Apache): httpd.apache.org/docs/2.4/ sections, logs, mod/core, mod/mpm_common, mod/mod_proxy, mod/mod_proxy_balancer, howto/auth, rewrite/intro, rewrite/flags, dso, invoking, programs/httpd, programs/htpasswd.
- Cap. 6 (Nginx): nginx.org/en/docs/ ngx_core_module e, em http/, core, rewrite, server_names, upstream, proxy, log, limit_req, auth_basic, gzip, access.
- Cap. 7 (TELNET): RFC 854, 857, 859, 1091 e 4251.
- Cap. 8 (CVS): manual doc/cvs.texinfo do CVS 1.12.13, do pacote fonte http://deb.debian.org/debian/pool/main/c/cvs/cvs_1.12.13+real.orig.tar.gz (o gnu.org devolveu 403).
- Sem releitura literal na fonte: exemplo de GET por telnet e o formato ,v do repositório CVS (conhecimento geral).

## Correções da auditoria (22/12/2026)

- CVS 1.12.13 (https://sources.debian.org/data/main/c/cvs/2:1.12.13%2Breal-31/doc/cvs.texinfo): "Unresolved Conflict" é arquivo novo com o mesmo nome de um adicionado de outra cópia; conflito pendente é "File had conflicts on merge"; "branch numbers consist of an odd number of dot-separated decimal integers".
- Apache (https://httpd.apache.org/docs/2.4/sections.html): as seções <If> são mescladas depois de <Location>.

## Conferido em 24/12/2026 (auditoria, por WebFetch)

- https://www.rfc-editor.org/rfc/rfc2849.txt: `mod-spec = ("add:" / "delete:" / "replace:") FILL AttributeDescription SEP *attrval-spec "-" SEP`.
- https://www.rfc-editor.org/rfc/rfc854.txt: códigos 240 a 255 (242 Data Mark, 243 Break, 249 Go Ahead).
- https://www.rfc-editor.org/rfc/rfc1091.txt: "Only the server may send requests" (SEND); só o cliente envia IS.
- https://www.rfc-editor.org/rfc/rfc4516.txt: gramática da URL LDAP (atributos, escopo, filtro, extensões).
- https://httpd.apache.org/docs/2.4/: sections.html (ordem de mesclagem), rewrite/flags.html (R é 302 por padrão), logs.html (common, combined, LogLevel warn), mod/mod_proxy_balancer.html, mod/core.html (AllowOverride None).
- https://nginx.org/en/docs/http/: ngx_http_core_module.html (ordem do location, client_max_body_size 1m), server_names.html, ngx_http_upstream_module.html (backup, down).
- https://www.openldap.org/doc/admin26/: access-control.html, replication.html.
- https://man7.org/linux/man-pages/man1/ldapsearch.1.html: -x, -W, -w, -s, -Z, -ZZ.
- https://www.gnu.org/software/trans-coord/manual/cvs/html_node/export.html: "requires that you specify a date or tag (with ‘-D’ or ‘-r’)".

## Estilo da banca (24/12/2026)

- https://www.rfc-editor.org/rfc/rfc4253.txt, 4.1 (WebFetch): "When used over TCP/IP, the server normally listens for connections on port 22."
- As questões D084 a D107 e os quadros "errado e certo" usam fatos dos capítulos já conferidos nas seções acima.
- Sem releitura na fonte (conhecimento geral, só em alternativas erradas de D084 a D107): para que servem FTP, HTTP, SMTP e DNS, as portas 25, 80 e 443 e os cabeçalhos Referer, User-Agent, Server e Location.
