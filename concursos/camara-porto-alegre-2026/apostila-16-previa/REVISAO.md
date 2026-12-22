# Revisão da apostila 16

Rascunho de 18/12/2026, escrito por Claude Sonnet (o CLAUDE.md pede Opus para conteúdo).

## Pendências antes de publicar
- Aprovação do dono do texto e das questões.
- Revisão com Opus.
- Nenhum comando ou configuração foi executado.
- Ver os esquemas desenhados no PDF.
- TELNET e CVS: decidir se ficam como capítulo próprio ou viram quadros em capítulos existentes.
- Registrar em gerar.mjs, config/concursos.json e test/apostila.test.mjs, numa branch apostila/...

## Revisão Opus de 2026-12-22

Feita por Claude Opus, só leitura: nenhum capítulo, questão ou outro arquivo foi alterado. Os itens abaixo são **propostas**; quem corrige deve reler o trecho da fonte antes de mudar.

**Como conferi.** Baixei nesta data (22/12/2026) o texto integral das fontes e procurei cada afirmação nele:
RFC 4510, 4511, 4512, 4513, 4514, 4515, 2849 (LDAP); RFC 854, 855 e 2946 (TELNET), todas em `https://www.rfc-editor.org/rfc/rfcNNNN.txt`;
registro de portas da IANA (`https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.csv`);
Apache httpd 2.4 (`https://httpd.apache.org/docs/2.4/`: mpm, mod/prefork, mod/worker, mod/event, vhosts/name-based, howto/htaccess, howto/reverse_proxy, howto/access, ssl/ssl_howto, stopping, programs/apachectl, mod/core, mod/mod_proxy);
Nginx (`https://nginx.org/en/docs/`: beginners_guide, control, switches, ngx_core_module, http/request_processing, http/ngx_http_core_module, http/load_balancing, http/ngx_http_upstream_module, http/configuring_https_servers, windows);
manual do CVS (`https://www.gnu.org/software/trans-coord/manual/cvs/cvs.html`, página inteira).
Contagens das questões refeitas com script sobre `questoes.json`.

### Gabaritos
Os **36 gabaritos estão certos** segundo as fontes. Nenhuma alternativa errada depende de leitura ambígua a ponto de virar certa. Destaques conferidos:
- D005: RFC 4513, 6.3.1: "LDAP server implementations may return a success response to an unauthenticated Bind request [...] when in reality, an anonymous authorization state has been established." Gabarito B certo.
- D017: ngx_http_core_module, location: "If the longest matching prefix location has the '^~' modifier, then regular expressions [...] are not checked." Gabarito C certo.
- D016: vhosts/name-based: "If no matching ServerName or ServerAlias is found [...] then the first listed virtual host that matches that will be used." Gabarito C certo.
- D024: stopping.html: USR1/graceful faz os filhos saírem "after their current request"; HUP/restart "kill off its children like in TERM". Gabarito A certo.
- D022: beginners_guide: "the master process rolls back the changes and continues to work with the old configuration." Gabarito C certo.
- D033: manual do CVS, 7.4.1: "$ mv old new / $ cvs remove old / $ cvs add new / $ cvs commit"; a referência de comandos (apêndice A) não tem "rename". Gabarito C certo.
- D012: IANA: "ldaps,636,tcp,ldap protocol over TLS/SSL". Também conferidos na IANA: telnet 23/tcp, ldap 389/tcp, kerberos 88, https 443, ms-wbt-server (RDP) 3389, ssh 22, snmp 161/udp.

### Problemas encontrados (do mais grave ao menos grave)

**1. Médio — `capitulos/03-telnet-cvs.html`, esquema "Negociando uma opção" (SVG).**
Atual: três caixas ligadas por setas, `WILL X → DO X (pode usar) → DONT X (não use)`.
Fonte: RFC 854, p. 6: "WILL XXX is sent [...] to indicate that party's desire (offer) to begin performing option XXX, DO XXX and DON'T XXX being its positive and negative acknowledgments".
Problema: as setas sugerem uma sequência (oferece, aceita, depois proíbe). DO e DONT são respostas **alternativas** ao WILL. O título do SVG diz isso, o desenho não. Aluno que grava pelo esquema (o dono estuda por mapa) grava errado.
Correção proposta: WILL X à esquerda e duas setas saindo dele, uma para "DO X = aceito" e outra para "DONT X = recuso"; ou acrescentar o par espelhado "DO X → WILL / WONT".

**2. Médio — `capitulos/03-telnet-cvs.html`, tabela "Três ideias", linha "Simetria" e frase "WONT e DONT recusam".**
Atual: "os dois lados podem propor e recusar" / "não há opção imposta".
Fonte: RFC 854, p. 2: "a party may always refuse a request to enable, and must never refuse a request to disable some option since all parties must be prepared to support the NVT."
Problema: a frase dá a entender que qualquer pedido pode ser recusado. Pedido para **desligar** (DONT/WONT) nunca pode ser recusado. É exatamente o tipo de troca que a FCC usa como pegadinha.
Correção proposta: "Pode-se sempre recusar um pedido para **ligar** uma opção; nunca se recusa um pedido para **desligar** (todos precisam suportar o NVT básico)." E incluir na caixa "atenção".

**3. Baixo — `capitulos/03-telnet-cvs.html`, 1º parágrafo e caixa "atenção" ("Nada é cifrado" / "TELNET não cifra nada").**
Fonte: RFC 2946 ("Telnet Data Encryption Option", Standards Track, set/2000) define uma opção de cifra.
Problema: a afirmação absoluta é falsa para o protocolo com extensões. Para a prova a ideia central continua certa (TELNET padrão trafega em texto claro; a D027 está correta).
Correção proposta: "O TELNET básico não cifra nada: usuário, senha e comandos vão em texto claro. Existe uma opção de cifra (RFC 2946), quase nunca usada; por isso o certo é SSH."

**4. Baixo — `capitulos/01-ldap.html`, "Pesquisa: base, escopo e filtro", frase da injeção LDAP.**
Atual: "os caracteres `* ( ) \` devem ser escapados."
Fonte: RFC 4515, seção 3: os octetos de "*", "(", ")", "\" **e NUL** "are represented as a backslash '\' followed by the two hexadecimal digits"; exemplo "(cn=*\2a*)".
Problema: falta o NUL, e o texto não diz a forma do escape (no filtro é `\2a`, não `\*`; o escape com barra + caractere vale para DN, RFC 4514). Pode confundir com o exemplo `cn=Silva\, Ana` logo acima.
Correção proposta: "No filtro, `*`, `(`, `)`, `\` e o NUL viram barra + dois dígitos hexadecimais: `*` vira `\2a`."

**5. Baixo — `capitulos/01-ldap.html`, tabela "As operações", linha Compare ("responde verdadeiro ou falso").**
Fonte: RFC 4511, 4.10: "The resultCode is set to compareTrue, compareFalse, or an appropriate error."
Correção proposta: "responde compareTrue, compareFalse ou erro".

**6. Baixo — `capitulos/01-ldap.html`, 1º parágrafo ("otimizada para muita leitura e pouca escrita") e comentário da D001 ("voltado a leitura").**
Não achei essa caracterização nas RFC 4510–4515 (procurei; "não achei" não prova que não exista em outra fonte oficial). É doutrina de livro, muito cobrada, mas deve vir marcada assim.
Correção proposta: acrescentar "(característica apontada pela doutrina)" ou citar a fonte em FONTES.md. **PENDENTE** de fonte.

**7. Baixo — `questoes.json`, D007, comentário da alternativa "A classe top é auxiliar...".**
Atual: "top é abstrata e base das demais."
Fonte: RFC 4512, 2.4.1: "All structural object classes derive (directly or indirectly) from the 'top' abstract object class. Auxiliary object classes do not necessarily derive from 'top'."
Correção proposta: "top é abstrata; toda classe estrutural deriva dela (e toda entrada pertence a top)." O gabarito (E) não muda.

**8. Baixo — `capitulos/02-apache-nginx.html`, esquema "A ordem de decisão" do location.**
Fonte: ngx_http_core_module (página atual): "If no match with a regular expression is found, predicate locations are checked [...] If no predicate location matches, the configuration of the prefix location remembered earlier is used." Os "predicate locations" (`location $variavel`) existem desde a versão 1.31.5.
Problema: o passo 4 continua certo para configurações sem predicado (o caso de prova; o programa é de 2022). Só registro para não parecer que a apostila ignora a documentação atual.
Correção proposta: nota de rodapé opcional "versões recentes têm ainda o location por predicado, testado entre as regex e o prefixo".

**9. Baixo — `questoes.json`, a certa é a mais longa com frequência acima do acaso.**
Contagem (script): a certa é **estritamente a mais longa em 10 de 36** (28%) e empata como mais longa em mais 1 (D013); com 5 alternativas o acaso daria cerca de 7 (20%). Os casos mais gritantes (diferença grande para a 2ª maior): D010 (93 contra 66 caracteres), D033 (96 contra 74), D018 (94 contra 79), D030 (99 contra 88). Os outros: D001, D007, D014, D027, D029, D034.
Correção proposta: encurtar a certa ou alongar um distrator em D010, D033, D018 e D030; isso já traz a taxa para perto de 20%.

**10. Baixo — `questoes.json`, sequência de gabaritos.**
Sequência: `BBBCBAEACEADDADCCAEBDCEAABEADDBCCEDE`. Distribuição equilibrada (A 8, B 7, C 7, D 7, E 7). Há **um trio repetido: B, B, B em D001, D002, D003**. Trincas que se repetem (CEA, EAD, ADD, 2 vezes cada) estão no nível do acaso.
Correção proposta: embaralhar as alternativas de D002 ou D003 para quebrar o BBB (lembrando de ajustar `correta`). O simulado do projeto embaralha as alternativas, então o efeito só aparece na apostila impressa.

**11. Baixo — `questoes.json`, D014: distratores fracos.**
"ssl." e "proxy." não são MPMs (e o próprio comentário diz isso); só sobram 2 distratores reais (worker, event).
Correção proposta (opcional): trocar por nomes de MPM reais de outras plataformas citados em mpm.html (ex.: "mpm_winnt.") ou por "event, pois isola cada requisição em um processo".

**12. Baixo — `capitulos/03-telnet-cvs.html`, porta 23, e `FONTES.md`.**
A RFC 854 não cita a porta 23 (só diz "A TELNET connection is a Transmission Control Protocol (TCP) connection"). A porta vem do registro da IANA ("telnet,23,tcp,Telnet,...,[RFC 854]"). Do mesmo modo, a porta 636 que o FONTES.md lista como "sem releitura" agora está conferida na IANA.
Correção proposta: em FONTES.md, acrescentar o registro da IANA para as portas 23, 389, 636 e tirar 636 da lista "sem releitura".

**13. Baixo — `capitulos/02-apache-nginx.html`, tabela "Configuração", "Arquivo principal: httpd.conf".**
Certo para o Apache padrão, mas Debian/Ubuntu usam `apache2.conf`. Correção proposta (opcional): "httpd.conf (em Debian/Ubuntu, apache2.conf)". Não conferi a documentação do Debian: **PENDENTE**.

**14. Baixo — `capitulos/01-ldap.html`, LDIF, lista de changetype.**
RFC 2849: `change-moddn = ("modrdn" / "moddn")`. Acrescentar "moddn" como sinônimo de modrdn (opcional).

### Conferido e correto (com o trecho da fonte)
- LDAP: base X.500 (RFC 4511, resumo); versão 3 (RFC 4510); TCP e porta 389 (RFC 4511, 5.2: "IANA-assigned LDAP port, 389"); escopos baseObject/singleLevel/wholeSubtree e o que cada um alcança (RFC 4511, 4.5.1.2); não existe Read, emulado por Search de base (RFC 4511: "X.500 'read'-like operation can be emulated by a baseObject Search"); Delete só em folhas ("Only leaf entries [...] can be deleted"); StartTLS é operação estendida, OID 1.3.6.1.4.1.1466.20037 (RFC 4511, 4.14); Bind anônimo, não autenticado e nome/senha, e "Servers SHOULD by default fail Unauthenticated Bind requests" (RFC 4513, 5.1.1 e 5.1.2); senha "in the clear" no Bind simples (RFC 4513, 6.3.2); RDN único entre irmãs (RFC 4512: "must be unique among all immediate subordinates"); exatamente uma cadeia estrutural, auxiliar aumenta atributos, abstrata não é usada sozinha, top é abstrata com MUST objectClass (RFC 4512, 2.4); DN da folha para a raiz, separado por vírgula (RFC 4514, 2.1: "starting with the last element of the sequence and moving backwards"); escape da vírgula no DN (RFC 4514, 3); só >= e <= no filtro, `attr=*` é presença (RFC 4515); `::` base64 e `:<` URL, registros separados por linha (RFC 2849).
- Apache: só um MPM ("one and only one MPM must be loaded"); prefork sem threads e para bibliotecas não thread-safe; worker híbrido com "fewer system resources"; event com thread ouvinte para keep-alive; AllowOverride padrão None; custo do .htaccess ("look in every directory", "loaded every time a document is requested") e preferência pelo arquivo principal; Require all granted/denied/ip; ProxyPassReverse ajusta o cabeçalho Location; ProxyRequests padrão Off e alerta de proxy aberto; SSLEngine/SSLCertificateFile/SSLCertificateKeyFile; sinais TERM, USR1, HUP, WINCH e os comandos apachectl -k; `apachectl configtest`.
- Nginx: um master que lê a configuração e workers, modelo por eventos; diretiva simples com `;` e de bloco com chaves; servidor padrão = primeiro, salvo `default_server`; ordem de busca do location (prefixo mais longo guardado, regex na ordem do arquivo, `^~`, `=`); round-robin padrão, weight, least_conn, ip_hash ("the same client will always be directed to the same server except when this server is unavailable"); least_time existe mas não é padrão (D020); `nginx -t`, `-s stop/quit/reload/reopen`; sinais TERM/QUIT/HUP/USR1/WINCH (control.html); `listen 443 ssl`, ssl_certificate(_key); bloco events = processamento de conexões (ngx_core_module); versão para Windows (windows.html).
- TELNET: TCP; NVT, opções negociadas e simetria (as "três ideias", RFC 854); significado de WILL (251), WON'T (252), DO (253), DON'T (254), IAC (255); IAC dobrado quando é dado ("only the IAC need be doubled"); opção desconhecida é recusada e volta-se ao NVT.
- CVS: modelo padrão de checkout não reservado; commit recusado se a cópia não estiver atualizada; add/remove só valem no commit ("does not actually remove the file from the repository until you commit"); revisão por arquivo e exemplo `1.3.2.2` (texto idêntico ao manual, 4.1); marcas de conflito `<<<<<<< arquivo / ======= / >>>>>>> revisão` (exemplo driver.c / 1.6); -kb sem conversão de fim de linha nem expansão de palavra-chave; update -A "Reset any sticky tags, dates, or -k options"; release cancela o efeito do checkout; -d (raiz do repositório ou diretório), -m, -j.

### NÃO verificado (PENDENTE)
- Comparação com Subversion ("revisão do repositório e commit atômico"): não abri o manual do Subversion.
- "Nginx não tem ajuste por diretório (.htaccess)": certo na prática, mas não achei a frase nas páginas de nginx.org consultadas.
- Apache roda em Windows: não abri platform/windows.html.
- "Active Directory e OpenLDAP são servidores que falam LDAP": conhecimento geral, sem fonte aberta.
- "Diretório otimizado para leitura" (item 6) e nome do arquivo no Debian (item 13).
- Nenhum comando foi executado; os esquemas não foram vistos renderizados em PDF.

### Resumo
- Afirmações técnicas conferidas na fonte: cerca de 68, contadas pelos grupos da lista "Conferido e correto" (LDAP 22, Apache 14, Nginx 14, TELNET 8, CVS 10; contagem manual, aproximada).
- Gabaritos conferidos: 36 de 36, todos corretos.
- Itens com problema: 14 (0 crítico, 0 alto, 2 médios, 12 baixos). Nenhum muda gabarito.
- PENDENTES: 6.
- Contagens: certa estritamente mais longa em 10/36 (+1 empate); letras A 8, B 7, C 7, D 7, E 7; um trio repetido (BBB, D001–D003).
