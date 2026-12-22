# Cobertura dos itens específicos de TI (editais de 2022)

Levantamento de 17/12/2026, para planejar o estudo enquanto o edital novo não sai. Base: [EDITAL-2022.md](EDITAL-2022.md) e os textos em `editais/`.

Método (conferir o nome por extenso **e a sigla**, ex.: "Extreme Programming" e "XP"; a primeira auditoria de 22/12/2026 errou por buscar só um deles): busca de termos nos capítulos de `apostilas/*/capitulos/` e nas apostilas 14 a 17 (antes prévias). **Mostra onde o assunto é citado, não se a profundidade basta para a banca.** Português, Raciocínio Lógico, Ética e Legislação não entram aqui.

## Sem cobertura

| Item do edital | Cargo | Situação |
|---|---|---|
| NPS (Network Policy Server) | Analista e Técnico | Apostila 15 (caps. 1 e 3, 22 questões). RADIUS aparece em Redes 05 e Segurança 08 |
| XCP-NG | Analista | Apostila 15 (caps. 2 e 4). VirtualBox e VMware estão em Sistemas Operacionais 12 |

## Cobertura fraca (só citação)

| Item do edital | Cargo | Onde aparece |
|---|---|---|
| TELNET | Analista e Técnico | Comparação com SSH (Segurança 08, Redes 10). Apostila 16 (caps. 3 e 7) |
| CVS | Analista e Técnico | Uma linha em Engenharia de Software 12, junto do controle de versão centralizado. Apostila 16 (caps. 3 e 8) |
| LDAP | Analista e Técnico | Poucas linhas (Redes 10, Segurança 03). Apostila 16 (caps. 1 e 4) |
| Apache e Nginx | Analista e Técnico | Poucas linhas em Redes 15. Apostila 16 (caps. 2, 5 e 6) |

## Coberto pela apostila 14 (revisada, no PR de 22/12/2026)

| Item do edital | Cargo | Capítulo da apostila 14 | Também publicado em |
|---|---|---|---|
| Ruby: conceitos e estruturas de controle | Analista e Técnico | 01 | — |
| Ruby: hashes, arrays, metaprogramação, gems, API | Analista | 02 | — |
| Ruby on Rails: MVC, migrations, Active Record, environments, routes | Analista | 03 | — |
| VueJS | Técnico | 04 | Algoritmos 18 (e paradigmas em 13) |
| ReactJS | Técnico | 05 | — |
| XML-RPC | Analista | 06 | — |

## Coberto por apostilas publicadas

| Assunto | Onde |
|---|---|
| SOAP, WSDL, REST | Algoritmos 16 |
| XML e JSON | Algoritmos 15 |
| HTML, CSS, padrões W3C e JavaScript | Algoritmos 13 e 14 |
| Docker e virtualização | Sistemas Operacionais 12 |
| TDD e BDD | Engenharia de Software 09 |
| Git | Engenharia de Software 12 |
| SNMP | Redes 11 |
| Data warehouse e OLAP | Banco de Dados 12 |
| Gatilhos e procedimentos | Banco de Dados 11 e 13 |

Os demais itens (Windows e Linux, TCP/IP, redes, UML, ER, Scrum, XP, arquitetura, SQL, segurança, criptografia, PMBOK, COBIT, ITIL) têm apostila própria do tema; Scrum, XP, UML, ER, PMBOK, COBIT, ITIL, criptografia e certificação digital, Windows, Linux e TCP/IP foram conferidos por termo na seção "Conferência por termo", abaixo. Uma segunda busca (22/12/2026, nome por extenso e sigla) achou também FTP, SMTP, DNS, SNMP, DHCP, WAN, redes sem fio, SQL, SOA, orientação a objetos, OLAP, W3C, assinatura digital e PMBOK em capítulos publicados (apostilas 04 a 11, conforme o termo). "Segurança de banco de dados" (SQL injection, GRANT) aparece nas apostilas 05, 06 e 10, e "paradigmas de programação" na apostila 10 (Algoritmos, capítulo 13); falta conferir se o nível de detalhe basta. A busca mostra que o termo aparece, não que a profundidade basta para a FCC.

## Conferência por termo dos itens que faltavam (22/12/2026)

Busca de termos nos capítulos publicados (`apostilas/*/capitulos/`); mostra onde o assunto aparece, não a profundidade.

| Item | Resultado |
|---|---|
| Scrum | Capítulo próprio: Engenharia de Software 03 (14 menções) |
| XP (Extreme Programming) | Engenharia de Software 14 (fases do XP, 8 menções à sigla) e 03 (4 menções). A apostila 17 (caps. 1 e 3) acrescenta as práticas, os valores e o planejamento do XP sem repetir as fases. (Primeira versão desta linha dizia "uma única menção": errado, a busca só procurou o nome por extenso e não a sigla "XP".) |
| TDD e BDD | Engenharia de Software 09 (4 e 3 menções) e 04 |
| Docker | Sistemas Operacionais 12 (10 menções) |
| UML | Engenharia de Software (5 capítulos citam) |
| Modelo ER | Banco de Dados 02 |
| Mapeamento objeto-relacional (ORM) | **Sem cobertura geral** nas apostilas publicadas. Active Record entra só na prévia 14 (Rails). Apostila 17 (caps. 2 e 4) |
| PMBOK, COBIT, ITIL | Governança de TI 11 |
| Criptografia e certificação digital | Segurança 03 e 08, Informática 04 |
| Windows, Linux, TCP/IP | Sistemas Operacionais 09 e Redes 07 |

## Sugestão de ordem

1. Apostilas 14 a 17 (NPS e XCP-NG, LDAP/Apache/Nginx/TELNET/CVS, XP e ORM, Ruby/Rails/Vue/React/XML-RPC): aprovadas pelo dono e revisadas por Opus em 22/12/2026; falta só a publicação (PR 50). Depois disso, o código Ruby, Rails, Vue, React e JavaScript foi executado e a apostila 14 ganhou o capítulo 07 (JavaScript: conceitos e estruturas de controle); o conteúdo novo ainda não teve revisão independente nem aprovação.
2. Regimento da Câmara: falta o PDF oficial (o portal da Câmara devolve erro 403 ao robô).
