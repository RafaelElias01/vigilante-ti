# Cobertura dos itens específicos de TI (editais de 2022)

Levantamento de 17/12/2026, para planejar o estudo enquanto o edital novo não sai. Base: [EDITAL-2022.md](EDITAL-2022.md) e os textos em `editais/`.

Método: busca de termos nos capítulos de `apostilas/*/capitulos/` e na prévia `apostila-14-previa/`. **Mostra onde o assunto é citado, não se a profundidade basta para a banca.** Português, Raciocínio Lógico, Ética e Legislação não entram aqui.

## Sem cobertura

| Item do edital | Cargo | Situação |
|---|---|---|
| NPS (Network Policy Server) | Analista e Técnico | Rascunho na prévia 15 (cap. 1, 12 questões). RADIUS aparece em Redes 05 e Segurança 08 |
| XCP-NG | Analista | Rascunho na prévia 15 (cap. 2, 12 questões). VirtualBox e VMware estão em Sistemas Operacionais 12 |

## Cobertura fraca (só citação)

| Item do edital | Cargo | Onde aparece |
|---|---|---|
| TELNET | Analista e Técnico | Comparação com SSH (Segurança 08, Redes 10). Rascunho na prévia 16 (cap. 3) |
| CVS | Analista e Técnico | Uma linha em Engenharia de Software 12, junto do controle de versão centralizado. Rascunho na prévia 16 (cap. 3) |
| LDAP | Analista e Técnico | Poucas linhas (Redes 10, Segurança 03). Rascunho na prévia 16 (cap. 1) |
| Apache e Nginx | Analista e Técnico | Poucas linhas em Redes 15. Rascunho na prévia 16 (cap. 2) |

## Coberto pela prévia da apostila 14 (ainda não publicada)

| Item do edital | Cargo | Capítulo da prévia | Também publicado em |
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

Os demais itens (Windows e Linux, TCP/IP, redes, UML, ER, Scrum, XP, arquitetura, SQL, segurança, criptografia, PMBOK, COBIT, ITIL) têm apostila própria do tema, mas não foram conferidos termo a termo neste levantamento.

## Sugestão de ordem

1. NPS e XCP-NG: rascunho em `apostila-15-previa/`; falta aprovação, revisão com Opus e publicação.
2. LDAP, Apache, Nginx, TELNET e CVS: rascunho em `apostila-16-previa/`; falta aprovação, revisão com Opus e publicação.
