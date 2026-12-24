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

## Correções aplicadas em 22/12/2026

Feitas por Claude Opus. Antes de cada mudança, baixei de novo a fonte nesta data (com `curl`, texto bruto, em vez de WebFetch, para ler a frase exata) e achei o trecho citado pelo revisor. Trechos e URLs também estão em `FONTES.md`, seção "Reconferido em 22/12/2026".

| # | Item | Situação | Fonte reconferida |
|---|------|----------|-------------------|
| 1 | Esquema "Negociando uma opção" (`03-telnet-cvs.html`) | **Aplicado.** Desenho refeito: WILL X à esquerda, duas setas com "ou" para DO X (aceito) e DONT X (recuso). Texto abaixo ensina o espelho DO X → WILL/WONT. Esquema renderizado em PNG e conferido a olho. | RFC 854: "WILL XXX is sent [...] DO XXX and DON'T XXX being its positive and negative acknowledgments; similarly, DO XXX [...] WILL XXX and WON'T XXX being the positive and negative acknowledgments" |
| 2 | "os dois lados podem propor e recusar" | **Aplicado.** Linha "Simetria" reescrita ("qualquer um dos lados, ou os dois, pode pedir uma opção"; serve a usuário-usuário e servidor-servidor); parágrafo novo "Quem pode recusar o quê" e linha na caixa "atenção": recusa-se sempre pedido para ligar, nunca para desligar. | RFC 854: "a party may always refuse a request to enable, and must never refuse a request to disable some option"; "either party (or both) initiate a request"; "covers the user-user [...] and server-server [...] cases" |
| 3 | "TELNET não cifra nada" | **Aplicado** no 1º parágrafo e na caixa "atenção": "TELNET básico não cifra nada; existe opção de cifra (RFC 2946), quase nunca usada". D027 não muda. | RFC 2946: "Telnet Data Encryption Option", "Category: Standards Track", "September 2000" |
| 4 | Escape do filtro LDAP | **Aplicado.** Agora: `*`, `(`, `)`, `\` e NUL viram barra + dois dígitos hexadecimais; `*` vira `\2a`, exemplo `(cn=*\2a*)`; aviso para não confundir com o escape do DN (`cn=Silva\, Ana`). | RFC 4515, seção 3 (trecho e exemplo "(cn=*\2a*)"); RFC 4514, 2.4: "can be prefixed by a backslash" |
| 5 | Compare | **Aplicado:** "responde compareTrue, compareFalse ou um erro". | RFC 4511, 4.10: "The resultCode is set to compareTrue, compareFalse, or an appropriate error." |
| 6 | "otimizado para leitura" | **Aplicado como marcação** (não afirma nada novo): no capítulo, "(característica apontada pela doutrina [...]; não está nas RFC 4510 a 4515)"; no comentário da D001, "segundo a doutrina". A fonte oficial continua **PENDENTE**. | Não há fonte oficial; registrado em FONTES.md, seção "Doutrina" |
| 7 | Comentário da D007 sobre top | **Aplicado:** "top é abstrata; toda classe estrutural deriva dela (RFC 4512, 2.4.1)." Gabarito não muda. | RFC 4512, 2.4.1: "All structural object classes derive (directly or indirectly) from the 'top' abstract object class." |
| 8 | Predicate locations do Nginx | **Aplicado** como nota logo abaixo do esquema "A ordem de decisão" (desde a 1.31.5; testado depois das regex e antes do prefixo guardado; `^~` também dispensa). O esquema de 4 passos não mudou. | ngx_http_core_module, location: "a predicate (1.31.5)"; "If no match with a regular expression is found, predicate locations are checked"; "regular expressions and predicate locations are not checked" |
| 9 | Certa mais longa | **Aplicado.** Encurtei a certa e/ou alonguei um distrator sem mudar o sentido: D010, D033, D018, D030 (os comentários citam o texto novo). De 10/36 para 6/36. | Conta abaixo |
| 10 | Trio BBB | **Aplicado.** D002: certa trocada de lugar com a alternativa D (B→D). Para manter a distribuição, D035: certa trocada com a alternativa B (D→B). | Conta abaixo |
| 11 | D014, distratores "ssl." e "proxy." | **Não aplicado:** o revisor não citou trecho da fonte (só "mpm.html"); trocar por "mpm_winnt" sem reler seria afirmar fato não conferido. Fica como sugestão. | — |
| 12 | IANA para portas 23, 389, 636 | **Aplicado** em FONTES.md (seção "Portas"); 636 saiu da lista "sem releitura". No capítulo 03: "a porta vem do registro da IANA, não da RFC 854". Achado novo ao reler: a IANA registra telnet também em 23/udp; a RFC 854 define o TELNET sobre TCP, então D027 (UDP como errado) segue certa. | IANA CSV: "telnet,23,tcp,Telnet,...,[RFC 854]", "ldap,389,tcp,Lightweight Directory Access Protocol", "ldaps,636,tcp,ldap protocol over TLS/SSL (was sldap)" |
| 13 | apache2.conf no Debian | **PENDENTE** (o revisor não conferiu a documentação do Debian; eu também não). Texto não mudou. | — |
| 14 | `moddn` no LDIF | **Aplicado:** "(add, delete, modify, modrdn; moddn é sinônimo de modrdn)". | RFC 2849: `change-moddn = ("modrdn" / "moddn") SEP` |

Nenhum gabarito mudou de conteúdo: só D002 e D035 mudaram de letra (troca de posição).

### Conta do gabarito (mesma conta de `apostilas/test/apostila.test.mjs`, bloco "o banco real não entrega a resposta")
Script em node rodado sobre `questoes.json` em 22/12/2026. Antes: sequência `BBBCBAEACEADDADCCAEBDCEAABEADDBCCEDE`, certa estritamente mais longa 10/36 (0,278), trio BBB em D001.

Depois:
```
Sequência: BDBCBAEACEADDADCCAEBDCEAABEADDBCCEBE
Letras: A 8, B 7, C 7, D 7, E 7
repetição a cada 1: 5/35 = 0.143
repetição a cada 2: 5/34 = 0.147
repetição a cada 3: 5/33 = 0.152
repetição a cada 4: 6/32 = 0.188
repetição a cada 5: 4/31 = 0.129
repetição a cada 6: 5/30 = 0.167
repetição a cada 7: 4/29 = 0.138
repetição a cada 8: 5/28 = 0.179
repetição a cada 9: 5/27 = 0.185
repetição a cada 10: 5/26 = 0.192
giro máximo: 9/35 = 0.257
certa estritamente mais longa: 6/36 = 0.167 (D001, D007, D014, D027, D029, D034)
certa empatada como mais longa: D013
trios seguidos iguais: nenhum
citação de letra/"anteriores": nenhuma
comentário que não cita a certa primeiro ou omite alternativa: nenhum
RESULTADO: passa nos três critérios do teste
```
Critérios do teste: repetição a cada N < 0,5 (máximo 0,192); giro < 0,4 (0,257); certa mais longa < 0,45 (0,167, abaixo da meta de 25%); letras de 6 a 8 cada; nenhum trio. Sobraram 6 como mais longas (D001, D007, D014, D027, D029, D034); D013 empata.

### Ainda PENDENTE
- Itens 6 (fonte oficial para "otimizado para leitura"), 11 (D014) e 13 (Debian).
- Os PENDENTES da revisão de 22/12 (Subversion, ".htaccess não existe no Nginx", Apache em Windows, AD/OpenLDAP) continuam como estavam.
- Capítulos não vistos em PDF; só o esquema do TELNET foi renderizado (PNG, navegador headless).

## Revisão Opus 2026-12-22 (apostila 16, passo 2)

Feita por Claude Opus em 22/12/2026, capítulo por capítulo e questão por questão. Fontes baixadas nesta data (RFC 854, 855, 857, 858, 1073, 2946, 2849, 4510 a 4515 e 4519 por curl no rfc-editor.org; IANA CSV; Apache httpd 2.4; nginx.org; manual do CVS, livro do Subversion, Pro Git, guia do OpenLDAP 2.6 e Microsoft Learn por WebFetch). Trechos literais em FONTES.md, seção "Conferido em 22/12/2026 (passo 2, revisão Opus)".

### Erro achado que as duas revisões anteriores deixaram passar
- **Médio, 03-telnet-cvs.html, 1º parágrafo, e FONTES.md (Portas).** Antes: "porta 23 (a porta vem do registro da IANA, não da RFC 854)" e "a RFC 854 não cita a porta". Fonte: RFC 854, seção "Port Assignment": "this protocol is assigned server port 23 (27 octal).  That is L=23." Depois: "porta 23 do servidor (fixada na própria RFC 854, seção 'Port Assignment', e no registro da IANA)". Cenário de falha: questão "a porta 23 do TELNET é definida na RFC 854" seria marcada errada pelo aluno.

### Correções (antes → depois)
1. 01-ldap.html, 1º parágrafo: "otimizada para muita leitura e pouca escrita (característica apontada pela doutrina [...]; não está nas RFC 4510 a 4515)" → base "ajustada para responder rápido a grande volume de pesquisas, com atualizações simples (guia do OpenLDAP 2.6)" + "Em prova aparece como 'otimizado para muita leitura e pouca escrita': está certo, embora o mesmo guia chame essa definição de simplificada". Resolve o PENDENTE do item 6 com fonte oficial do OpenLDAP (as duas redações relidas hoje).
2. 01-ldap.html: "Active Directory e OpenLDAP são servidores que falam LDAP" → "O OpenLDAP (servidor slapd) e o Active Directory, da Microsoft, são servidores de diretório que falam LDAP" (PENDENTE resolvido: guia do OpenLDAP, "slapd(8) is an LDAP directory server"; Microsoft Learn, AD DS acessado pela API LDAP).
3. 01-ldap.html, filtros: "Só existem >= e <=" → "Para comparar ordem, só existem >= e <= (há ainda ~=, igualdade aproximada)" (RFC 4515: filtertype = equal / approx / greaterorequal / lessorequal). A frase antiga podia ser lida como "só há dois operadores".
4. 02-apache-nginx.html, tabela de MPM: prefork "vários processos, um por conexão, sem threads" → "processos criados de antemão; cada um atende uma conexão por vez, sem threads" (prefork.html: "non-threaded, pre-forking"). E o "Erro comum": "o Apache sempre cria um processo por conexão. Isso vale para o prefork" → "[...] Isso vale só para o prefork, e mesmo nele o processo já existe antes (é reaproveitado, não criado a cada conexão)". O texto antigo ensinava que o prefork cria processo por conexão.
5. 02-apache-nginx.html, tabela Configuração: "httpd.conf" → "httpd.conf (no Debian e no Ubuntu, apache2.conf)" (PENDENTE do item 13 resolvido: wiki oficial do Apache, DistrosDefaultLayout).
6. 02-apache-nginx.html, "Ajuste por diretório" no Nginx: "não existe" → "não tem: a mudança só vale após recarregar" (PENDENTE resolvido: beginners_guide, "Changes made in the configuration file will not be applied until the command to reload configuration is sent").
7. 03-telnet-cvs.html: "a resposta é DO (aceito) ou DONT (recuso), nunca as duas em sequência" → "a resposta a esse pedido é DO ou DONT, uma só das duas. Mais tarde, quem aceitou pode enviar DONT para desligar a opção" (RFC 854: DON'T também é "the demand that the other party stop performing"; o "nunca em sequência" era falso).
8. questoes.json, D014: distrator "ssl." → "mpm_winnt." (MPM real, com threads: mpm_winnt.html), comentário novo. Item 11 da revisão anterior resolvido. A certa (prefork) deixou de ser a mais longa.
9. questoes.json, D001: comentário "segundo a doutrina, voltado a leitura" → "ajustado para muitas pesquisas, com atualizações simples".

### Acréscimos (completude, só com fonte conferida)
- 03-telnet-cvs.html: tabela de opções do TELNET: ECHO (RFC 857, código 1, padrão sem eco), SUPPRESS-GO-AHEAD (RFC 858, código 3), NAWS (RFC 1073, código 31).
- questoes.json, D037 (nova, difícil, certa D): DONT ECHO não pode ser recusado (RFC 854: "must never refuse a request to disable"). A pegadinha estava no texto e na caixa "atenção", mas sem questão.

### Conferido e correto (refeito hoje na fonte)
- LDAP: X.500 e TCP (RFC 4511; guia OpenLDAP); v3 (RFC 4510); escopos e "read" por Search de base (RFC 4511, 4.5.1.2); Delete só em folha; Compare (4.10); StartTLS OID 1.3.6.1.4.1.1466.20037; Bind anônimo/não autenticado (RFC 4513, 5.1.1, 5.1.2) e "SHOULD by default fail"; senha em claro; RDN único entre irmãs; uma cadeia estrutural e top abstrata (RFC 4512, 2.4.1 e 2.4.2); DN da folha para a raiz e escape com barra (RFC 4514); escape \2a e presença (RFC 4515); ::, :<, modrdn/moddn (RFC 2849); uid = userid (RFC 4519); portas 389 e 636 (IANA).
- Apache: um só MPM; worker "fewer system resources"; event com thread ouvinte; AllowOverride None; custo do .htaccess; primeiro VirtualHost como padrão; ProxyPassReverse ajusta Location; ProxyRequests Off; sinais TERM/USR1/HUP/WINCH (stopping.html); roda em Windows (platform/windows.html).
- Nginx: master/workers; servidor padrão = primeiro ou default_server; ordem do location e o predicado (1.31.5, relido hoje; versão corrente 1.31.11 de 09/12/2026, então o aviso continua válido); round-robin padrão, least_conn para pedidos longos, ip_hash; rollback do reload; -s stop/quit/reload/reopen e -t (switches.html); events = processamento de conexões.
- TELNET: três ideias, NVT, recusa ao ligar/nunca ao desligar, IAC 255 dobrado, códigos 250–255, RFC 2946 (Standards Track, set/2000).
- CVS: checkout não reservado, revisões 1.3.2.2, renomear com remove/add, -kb, update -A, commit recusado sem update; Subversion (revisão do repositório, commit atômico, copy-modify-merge também no CVS) e Git (clone com histórico completo).
- Questões: 37 de 37 com gabarito único e defensável; comentário explica a certa e cada errada; sem "todas as anteriores". Sequência BDBCBAEACEADDADCCAEBDCEAABEADDBCCEBED; A 8, B 7, C 7, D 8, E 7; certa estritamente mais longa em 5/37 (D001, D007, D027, D029, D034). `node --test test/previas.test.mjs`: 5 de 5 passam.
- Visual: conferirCapitulo sem erros nos 3 capítulos; 2 SVG com <title> em cada.

### Continua NÃO verificado (e por quê)
- "nginx -s stop" = sinal TERM: switches.html diz "stop — shut down quickly" e control.html diz "TERM, INT fast shutdown"; a equivalência é por significado, nenhuma página diz "stop envia TERM" com essas palavras.
- "telnet servidor 25" como teste de porta: prática de administração, sem fonte oficial aberta (mantido por ser uso conhecido e não ser base de questão).
- Nome "injeção LDAP": não está nas RFC; o mecanismo (curinga e escape) está na RFC 4515.
- Manual do CVS lido por WebFetch (resumo com citações), porque o curl recebeu 403; cvs.nongnu.org/manual/ responde 302 e não foi lido.
- Capítulos não vistos em PDF nesta revisão (não gerado aqui; o workflow apostilas.yml gera).
- `npm test`: 78 passam e 3 falham, todos por estado da branch, não por esta revisão: "há apostila sem publicar" (14 a 17 ainda sem `gerar.mjs --publicar`), "banco publicado em dia" e "concurso só cita apostila que existe" (apostila 14 citada antes de publicada). O workflow da branch apostila/... publica.

## Pendente: revisão dos capítulos de aprofundamento (22/12/2026)

Os capítulos 04 a 08 e questões D038 a D083 foram escritos por Claude Sonnet 5.6 e passaram só pelas conferências automáticas (formato, equilíbrio do gabarito e test/previas.test.mjs). Falta revisão independente de fatos.

## Auditoria de 24/12/2026

Feita por Claude Sonnet, sobre `main` em 346dcad. Cobre os capítulos 04 a 08 e as questões D038 a D083, que ainda não tinham revisão independente, e relê o resto.

### Conferido
- 83 de 83 questões resolvidas sem ver o gabarito: todas iguais ao gabarito.
- Certa estritamente mais longa: no máximo 3 em 10 por capítulo.
- Capítulos, alternativas e comentários lidos; pontos conferidos na documentação oficial (lista em FONTES.md).

### Corrigido
- **Baixa, cap. 04, LDIF de alteração:** o exemplo terminava sem o hífen depois da última mudança. A RFC 2849 exige "-" no fim de cada `mod-spec`. Exemplo e frase de abertura corrigidos.
- **Baixa, cap. 07, bytes de comando:** a tabela pulava 242 (DM), 243 (BRK) e 249 (GA), embora DM apareça no texto e numa questão (D072) e GA na tabela de opções do cap. 03. Três linhas acrescentadas.

### Continua aberto
- Pelo `docs/padrao-conteudo.md`: não há seção de pegadinha "errado → certo" ligada à banca (há caixas de atenção) e só 3 das 83 questões são de nível fácil.
- Não relidos hoje na fonte: padrões de KeepAlive, KeepAliveTimeout, MaxKeepAliveRequests e ServerTokens do Apache; códigos de resultado do LDAP (RFC 4511, apêndice A); rótulos de `cvs status` (valem os lidos em 22/12 no texinfo 1.12.13).
- PDF e simulado não gerados aqui; o workflow da branch gera.

## Estilo da banca, 24/12/2026

- 24 questões novas, D084 a D107: em cada capítulo, 2 de nível fácil e 1 de afirmativas I, II e III.
- 1 quadro "Pegadinhas: errado e certo" por capítulo (8), com a mesma marcação das apostilas 01 a 12. Sem afirmar frequência da banca.
- Isso atende o item "Continua aberto" da auditoria de 24/12 sobre pegadinhas e questões fáceis.
- Sem revisão independente das 24 questões novas. PDF e simulado não gerados aqui.
