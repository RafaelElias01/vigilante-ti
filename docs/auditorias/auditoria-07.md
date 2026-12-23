# Auditoria da apostila 07 (Redes de Computadores)

Data: 22/12/2026. Só aponta problemas: nada da apostila foi alterado.
Banca de referência: Fundatec, PGE-RS, Edital 01/2021, Analista de Informática.

## Veredito

**Não está pronta. Nenhum dos 15 capítulos atinge 8 em todos os critérios de `docs/padrao-conteudo.md`.**
A base é boa (gabaritos, visual e comentários dos capítulos 01 a 12), mas faltam: pegadinhas "errado → certo" ligadas à banca (nos 15), questões no formato da banca, alguns pontos que a Fundatec já cobrou e há um erro técnico no exemplo de firewall do capítulo 12.

**Peso na prova:** a prova objetiva do Analista de Informática tem 50 questões, peso 2: 26 de Conhecimentos Específicos (mínimo 13), 16 de Português (mínimo 8) e 8 de Legislação (mínimo 4). Exige 30 acertos, 60 de 100 pontos. Em 2021, **só 1 questão foi diretamente de redes (Q29), 2 dos 100 pontos**. A discursiva de 2021 foi sobre Scrum.
Com uma única prova do cargo não dá para montar ranking de temas de redes.

**Por onde começar a estudar** (sugestão pelo programa do edital, não por frequência): capítulos 10, 06, 09, 02, 04, 12; depois 08, 03, 05, 11; por último 07, 01, 13, 14, 15.

## Etapa 1: questões resolvidas às cegas

- 147 de 147 respostas iguais ao gabarito da apostila. Na primeira digitação das minhas respostas houve erros de transcrição; o raciocínio anotado já batia.
- Não notei questão sem resposta certa nem com duas certas.
- Comentários lidos (147). Capítulos 01 a 12 explicam a certa e as erradas. Em 13 a 15 várias erradas são despachadas em bloco, sem dizer por quê: N125, N131, N134, N140, N147.
- Gabarito: capítulos 01 a 12 têm 2 de cada letra; a certa é a mais longa em no máximo 1/3 de cada capítulo. Passa.

## Etapa 2: o peso na prova do cargo e o que já caiu

Gabarito definitivo oficial (nenhuma anulada).

| Q | O que cobrou | Gabarito | A apostila ensina? |
|---|---|---|---|
| 29 | Como o cliente DHCPv4 se comunica enquanto não tem IP | D (broadcast) | Sim em boa parte (cap. 10, DORA; N094). Falta dizer origem 0.0.0.0 e destino 255.255.255.255 (RFC 2131, 4.1) e ligar o APIPA ao distrator |

Q31 e Q32 (certificado ICP-Brasil, assinatura digital) são segurança (apostila 05, não auditada). Q33, Q42, Q43 e Q44 (script, PowerShell, WSL, WSUS) são do item 6, sistemas operacionais.

### Outras provas Fundatec de TI (outros órgãos e cargos, peso menor)

Resolvi as 15 questões de redes antes de abrir os gabaritos; as 15 bateram. Do BRDE só há gabarito **preliminar**.

| Prova e questão | O que cobrou | Gabarito | A apostila ensina? |
|---|---|---|---|
| AGERGS 2022 Q27 | `netstat -lp` | A | Não (cap. 11 ensina `ss` e `netstat -ano`) |
| AGERGS Q32 | APIPA 169.254 | E | Sim |
| AGERGS Q61 | semântica, sintaxe, timing | C | Não |
| AGERGS Q62 | taxa de dados de uma câmera (3.200 Kbps) | A | Não |
| AGERGS Q63 | classe D em binário | C | Sim |
| AGERGS Q64 | SYN flood | A | Não na 07; está na apostila 05, cap. 03 |
| AGERGS Q65 | porta como endereço de transporte | D | Sim |
| AGERGS Q66 | lista de sufixos DNS | B | Não |
| BRDE 2025 Q32 | função do SNMP | E | Sim |
| BRDE Q33 | portas e SMTP com SASL (I a V) | B | Em parte: SASL não aparece; sai por eliminação |
| BRDE Q41 | RIP, vetor de distância | C | Sim (imagem da questão não vista) |
| BRDE Q43 | `ipconfig /release` e `/renew` | C | Sim |
| BRDE Q46 | VoIP: SIP sinaliza, RTP transporta | C | Não: o cap. 11 omite o nome RTP |
| BRDE Q51 | switch, switch PoE, roteador, firewall | A | Sim |
| BRDE Q55 | VLANs (inclui VLAN 1 padrão Cisco) | B | Em parte: cap. 04 só diz que a VLAN nativa padrão é a 1 |

Contagem: 7 sim, 2 em parte, 6 não na 07 (uma delas está na 05).

## Etapa 3: o que caiu ou está no edital e a apostila não ensina

| O quê | Situação | Gravidade |
|---|---|---|
| RTP (BRDE Q46) | Retirado; `FONTES.md` diz "não conferido". A RFC 3550 confirma o nome e a função | Alta |
| `netstat -lp`, lista de sufixos DNS, semântica/sintaxe/timing, cálculo de taxa de dados | Ausentes | Média |
| Item 5.2: controle de acesso com LDAP, Samba e AD | Na 07, LDAP é só porta (cap. 10) e há 2 questões. O capítulo de LDAP está na apostila 16, que não está na lista da PGE-RS; AD, usuários, grupos e GPO estão na apostila 09 | Alta |
| Item 5.5: Telnet e SSH | Só linhas de tabela | Média |
| Itens 5.9 e 5.10: servidores de comunicação e de banco de dados | Um item ou uma linha no cap. 15 | Média |
| Item 5.8: criptografia, hash, SSL/TLS | Dependem da apostila 05 (não conferida aqui) | Verificar |

## Etapa 4: estilo comparado com a banca

| Na Fundatec | Na apostila 07 |
|---|---|
| Assertivas I a V, "Quais estão corretas?" | Só I a III, 1 por capítulo de 01 a 12; nenhuma em 13 a 15 |
| Relacione colunas, verdadeiro/falso, lacunas | Nenhuma |
| EXCETO / INCORRETA | 1 EXCETO (N142), 0 INCORRETA |
| Alternativas curtas | Compatível |

Dificuldade (classificação do banco, fácil/média/difícil): caps. 04 (0/5/5), 06 (0/6/4) e 07 (0/6/4) sem fácil; 13, 14 e 15 (6/3/0) sem difícil. O padrão pede os três níveis. As de 13 a 15 são muito fáceis para nível superior, com distratores que se descartam de cara (ex.: N125, N126, N132).

## Etapa 5: correção, visual e outros problemas

1. **Alto. Cap. 12, exemplo `iptables` (linhas 91 a 102).** `FORWARD` tem política DROP e só aceita ESTABLISHED,RELATED e o HTTPS para 172.16.50.10. Não há `ACCEPT` para conexões novas da LAN 192.168.10.0/24: o `MASQUERADE`, comentado como "a LAN sai", nunca é alcançado. Falta algo como `-A FORWARD -s 192.168.10.0/24 -o eth1 -j ACCEPT`. Também não há DNAT para a internet chegar ao servidor privado da DMZ. Cenário: o aluno aprende que NAT basta para dar saída e erra questão de firewall.
2. **Alto. Nenhuma caixa de pegadinha "errado → certo"** nem menção à Fundatec nos 15 capítulos. O sinal "→" aparece em alguns capítulos em outros usos.
3. **Médio. Afirmações de frequência sem contagem** ("que caem em prova", "que mais caem", "Ponto de prova"): caps. 01 (linha 12), 02 (3), 06 (70), 07 (175), 10 (53 e 118), 11 (19), 12 (162), 13 (3 e 24). Ferem a regra dos números.
4. **Médio. Fontes fracas** em 13 a 15 (doutrina e matérias de terceiros para tipos de modem, NBR 14565, ferramentas, montagem, NFS, portas, proxy, certificados) e, em menor grau, 01 a 03 (material universitário).
5. **Baixo.** Cap. 15: a frase sobre a porta 1521 e a IANA é confusa. Cap. 10: o esquema de e-mail mostra "lê" sem IMAP/POP3. Resumos de 13 a 15 rasos (o do 14 tem 3 linhas).

**Visual:** renderizei os 43 SVGs em imagem; sem texto cortado ou sobreposto; todo capítulo tem 2 ou 3, com `<title>`.

## Notas por capítulo (0 a 10)

Ed edital, Co correção, Pf profundidade, Vi visual, Cx caixas, Pg pegadinhas, Rs resumo, Qs questões, Cm comentários, Gb gabarito.

| Cap. | Ed | Co | Pf | Vi | Cx | Pg | Rs | Qs | Cm | Gb | Pronto |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 Conceitos | 9 | 8 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 9 | Não |
| 02 OSI e TCP/IP | 8 | 8 | 8 | 9 | 8 | 3 | 8 | 6 | 9 | 9 | Não |
| 03 Física e cabos | 9 | 8 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 9 | Não |
| 04 Enlace | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 9 | Não |
| 05 Sem fio | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 9 | Não |
| 06 IPv4 | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 9 | Não |
| 07 IPv6 | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 9 | Não |
| 08 Roteamento | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 9 | Não |
| 09 TCP e UDP | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 9 | Não |
| 10 Aplicação | 7 | 9 | 7 | 9 | 8 | 3 | 8 | 6 | 9 | 9 | Não |
| 11 Ferramentas e gerência | 7 | 8 | 8 | 9 | 8 | 3 | 8 | 6 | 9 | 9 | Não |
| 12 NAT, firewall, VPN | 9 | 5 | 8 | 9 | 8 | 3 | 8 | 6 | 9 | 9 | Não |
| 13 WAN e Ethernet | 8 | 7 | 6 | 9 | 8 | 3 | 6 | 4 | 7 | 9 | Não |
| 14 Montagem | 8 | 7 | 7 | 9 | 8 | 3 | 5 | 4 | 7 | 9 | Não |
| 15 Servidores | 6 | 7 | 6 | 9 | 8 | 3 | 7 | 4 | 7 | 9 | Não |

## Conferido e correto

- 147 gabaritos resolvidos às cegas; 147 comentários lidos.
- Equilíbrio de letras e de tamanho da certa.
- 43 SVGs renderizados.
- Peso e programa (item 5, subitens 5.1 a 5.10) no texto do edital; Q29 no gabarito definitivo.
- DHCP com origem zero conferido na RFC 2131; RTP na RFC 3550; `netstat -lp` no manual `netstat(8)`.

## O que não verifiquei

- A maior parte das fontes de `FONTES.md` não foi reaberta: a nota de Correção se apoia na minha leitura e nas dúvidas conferidas, não em checagem fonte a fonte.
- Prova de Técnico em Informática da PGE-RS 2021 (não consegui baixar).
- Gabarito definitivo do BRDE; imagem da Q41 do BRDE.
- Edital só pelo texto extraído do PDF, não pela imagem da tabela.
- PDF A4 (publicado cifrado) e simulado no celular.
- Normas pagas; regra NTFS com compartilhamento em documentação oficial (só achei respostas da comunidade Microsoft).
- Apostilas 05 e 09 além de buscas por termo; questões só do banco.

## Riscos

- Uma única questão de redes na prova do cargo: amostra insuficiente. A próxima prova pode ter outra banca e outro peso.
- As outras provas são de outros cargos.
- O repositório mudou de branch por fora durante a auditoria. Os arquivos da apostila 07 nesta cópia são iguais aos do commit `d64b342`.

## Fontes (acesso em 22/12/2026)

| Item | Endereço |
|---|---|
| Prova PGE-RS 2021 | https://arquivos.qconcursos.com/prova/arquivo_prova/86091/fundatec-2021-pge-rs-analista-de-informatica-prova.pdf |
| Gabarito definitivo | https://www.pge.rs.gov.br/upload/arquivos/202202/17085257-626-edital-02-2022-gabaritos-definitivos.pdf |
| Edital 01/2021 | https://dhg1h5j42swfq.cloudfront.net/2021/10/15085228/doe_2021-10-15-paginas-7-47-2.pdf |
| AGERGS 2022, prova | https://arquivos.qconcursos.com/prova/arquivo_prova/88416/fundatec-2022-agergs-tecnico-superior-analista-de-sistemas-prova.pdf |
| AGERGS 2022, gabarito | https://arquivos.qconcursos.com/prova/arquivo_gabarito/88416/fundatec-2022-agergs-tecnico-superior-analista-de-sistemas-gabarito.pdf |
| BRDE 2025, prova | https://arquivos.qconcursos.com/prova/arquivo_prova/139274/fundatec-2025-brde-analista-de-sistemas-subarea-suporte-prova.pdf |
| BRDE 2025, gabarito preliminar | https://arquivos.qconcursos.com/prova/arquivo_gabarito/139274/fundatec-2025-brde-analista-de-sistemas-subarea-suporte-gabarito.pdf |
| RFC 2131, RFC 3550 | https://www.rfc-editor.org |

## Ordem sugerida de conserto

1. Exemplo `iptables` do cap. 12.
2. Pontos que a banca cobrou: RTP, DHCP 0.0.0.0 → 255.255.255.255, `netstat -lp`, sufixos DNS, semântica/sintaxe/timing, taxa de dados.
3. LDAP (e Telnet/SSH, servidores de comunicação e de banco de dados).
4. Tirar ou fundamentar as frases de frequência.
5. Caixas "errado → certo".
6. Questões no formato da banca, níveis que faltam e mais difíceis em 13 a 15; comentários e resumos de 13 a 15.
