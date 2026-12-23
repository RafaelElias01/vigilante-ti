# Auditoria da apostila 09 (Sistemas Operacionais)

Data: 22/12/2026. Só aponta problemas: nada da apostila foi alterado. Versão auditada: `origin/main` em `9f6bc70`.
Banca de referência: Fundatec, PGE-RS, Edital 01/2021, Analista de Informática.

## Veredito

**Não está pronta. Nenhum dos 16 capítulos atinge 8 em todos os critérios de `docs/padrao-conteudo.md`.**
Os gabaritos e as contas conferem, mas: duas das quatro questões reais de sistemas operacionais do cargo não são
ensinadas (WSL e WSUS), o gabarito tem padrões que entregam a resposta, faltam partes do item 6.2 do edital e não há
pegadinha "errado → certo" ligada à banca.

**Peso na prova:** 50 questões; Conhecimentos Específicos são 26 (peso 2, mínimo 13). Sistemas operacionais (item 6)
tiveram 4 em 2021 (Q33, Q42, Q43, Q44): 8 dos 100 pontos. Uma prova só não permite ranking de temas.

**Começar o estudo por:** capítulos 15, 11, 13, 10, 09 (onde caiu e o que o item 6.2 pede). Capítulo 12 por último.

## Etapa 1: questões resolvidas às cegas

- 167 de 167 respostas iguais ao gabarito. Não notei questão sem resposta certa nem com duas.
- Nenhum comentário cita alternativa pela posição.

## Etapa 2: padrões que entregam a resposta

| Gravidade | Padrão | Prova |
|---|---|---|
| Alta | **Assertivas: a resposta é sempre um par** | Nas 13 questões I/II/III (O009, O020, O028, O034, O049, O060, O063, O090, O099, O110, O119, O161, O165) há exatamente duas verdadeiras. Nunca "apenas uma" nem "I, II e III" |
| Alta | **A afirmativa I é quase sempre verdadeira** | 12 de 13 (só falsa na O034). Junto com o padrão acima, basta decidir entre II e III |
| Alta | **Nenhuma letra repetida em sequência** | Capítulos 01 a 12, 15 e 16. `REVISAO.md` registra que foi de propósito ("sem sequência no banco inteiro"): isso é padrão |
| Alta | **Cota fixa por capítulo** | Capítulos 01 a 11 têm exatamente 2 A, 2 B, 2 C, 2 D, 2 E; o 12 tem 3 de cada. Dá para acertar as últimas por contagem |
| Média | Letra ausente | Cap. 14 sem nenhum C (3 A, 3 D em 9); cap. 16 sem nenhum D (3 B, 3 E em 9) |
| Média | Distrator que se desmente sozinho (cap. 13, 16) | O123-A "Get-Process, que lista os processos"; O124-C "Hyper-V, o hipervisor..."; O129-C "Função (role), o papel principal..."; O153-A "Node.js, que executa JavaScript..."; O155-A "Play Store, a loja..." e D "...no topo da pilha" |
| Média | Distrator absurdo | O126 (Paint, Bloco de Notas), O138, O148, O153 (Hyper-V como ambiente do Android), O155 (camada OSI, GPT) |
| Média | Certa muito mais longa (dentro da regra de 1/3, mas salta aos olhos) | O121 (187 caracteres contra 107), O122 (159 contra 54), O152, O154, O066, O088 |
| Média | Questões repetidas ou que entregam outra | O107 = O132 (`sfc /scannow`); O106 = O134 (log Segurança); O139/O140/O159 (`$?`); O163 entrega O167 (NAT e redirecionamento); O165-I e O166 entregam O111 (tipo 1 e 2); O062 ajuda na O063-III |

## Etapa 3: questões reais e se a apostila ensina a resposta da banca

### PGE-RS 2021 (prova do cargo, gabarito definitivo)

| Q | O que cobrou | Gab. | Ensina? |
|---|---|---|---|
| 33 | `script.sh: command not found` no Ubuntu; como executar | D (`./script.sh`) | **Em parte.** O cap. 15 manda executar com `./`, mas não explica `PATH` nem por que o nome sozinho dá "command not found" |
| 42 | Comandos de módulos, nome verbo + substantivo | C (cmdlets) | **Sim** (cap. 11). Não fala de módulos carregados sob demanda |
| 43 | GNU/Linux no Windows 10 sem máquina virtual tradicional | A (WSL) | **NÃO. "WSL" não aparece em nenhuma das 17 apostilas** |
| 44 | WSUS: qual é INCORRETA | E (todos precisam de acesso ao Microsoft Update) | **NÃO.** Há uma frase no cap. 11 e uma linha no 13. Faltam servidor upstream, Windows Update Agent, hash SHA256, uso por PowerShell e o ponto do gabarito |

Contagem: 1 sim, 1 em parte, 2 não.

### Outras provas Fundatec de TI (outros órgãos e cargos, peso menor)

| Prova e questão | O que cobrou | Gab. | Ensina? |
|---|---|---|---|
| AGERGS 2022 Q22 | swapping e memória virtual | D | Sim |
| Q23 | hipervisor tipo 1 | A | Sim |
| Q24 | NTFS e MFT | D | Sim |
| Q25 | `/proc` | C | Sim |
| Q26 | `/etc/rsyslog.conf`, `/var/log/` | E | Sim |
| Q27 | `netstat -lp` | A | Em parte (cap. 10 ensina `ss -tulpn` e cita `netstat -tulpn`) |
| Q28 | o que `ifconfig -a` não mostra (gateway) | D | Em parte (por inferência de `ip addr` x `ip route`) |
| Q29 | systemd | C | Sim |
| Q30 | Espaços de Armazenamento, ReFS, pool | A | Sim |
| Q31 | gerência remota do Windows 10 (inclui MMC) | C | Em parte (MMC não aparece) |
| Q32 | APIPA 169.254 | E | Não na 09 (está na 07) |
| BRDE 2025 Q27 | vSphere: vMotion, VMFS, vCenter, snapshot (I a IV) | B | Não (nomes vMotion, VMFS e vCenter ausentes) |
| BRDE Q28 | hipervisores e hiperconvergência (I a V) | D | Não (hiperconvergência ausente) |
| BRDE Q29 | RAID 6 e RAID 10 (lacunas) | B | Sim |
| BRDE Q39 | `New-ADOrganizationalUnit` | E | Não |
| BRDE Q40 | `tasklist` pela saída | C | Sim |
| BRDE Q47 | snapshot | E | Sim |
| BRDE Q50 | GPO | E | Sim |
| BRDE Q56 | requisitos mínimos do Windows Server 2022 | D | Não |

AGERGS: 7 sim, 3 em parte, 1 não na 09. BRDE (gabarito **preliminar**): 4 sim, 4 não.

## Etapa 4: cópia de questão de prova

Comparei sequências de 6 palavras das 167 questões com o texto das três provas: nenhuma cópia. Há mesmo ponto
cobrado (O070 e AGERGS Q24; O077 e BRDE Q29), com redação própria.

## Etapa 5: edital (item 6), o que falta

Itens conferidos no texto do edital. "Ausente" = busca por termo nos 16 capítulos e leitura deles.

| Pedido do item 6.2 | Ausente ou fraco | Gravidade |
|---|---|---|
| Linux Ubuntu 18: gerenciamento de discos | Particionar e formatar (`fdisk`, `parted`, `mkfs`): nada. Há montagem, `fstab`, `lsblk` e LVM | Alta |
| Configuração de hardware | Gerenciador de Dispositivos só aparece como distrator (O126); `lspci`, `lsmod`, `modprobe`: nada | Alta |
| Interconexão em rede e configuração | Nenhuma configuração de IP no Windows ou no Ubuntu (tela de adaptador, `netsh`, netplan); nenhum firewall (Windows Defender Firewall, `ufw`) | Alta |
| Windows 8 e 10 (cliente) | Nenhum dos dois é citado como sistema com funcionalidades próprias; WSL ausente | Alta |
| Android 8 Oreo ou superior | Nada sobre a versão 8, uso ou configuração de rede no aparelho; o cap. 16 é só arquitetura de aplicativo | Média |
| Windows 2008 Server ou superior | Cap. 13 cobre funções e Server Core; falta administração por PowerShell do AD (cobrada no BRDE Q39) | Média |

**Fora do edital tratado como principal (média):** virtualização, Docker e Kubernetes não aparecem no texto do edital
da PGE-RS, e o cap. 12 é o maior (20 questões: O111 a O120 e O163 a O167). Ele cita no corpo e no resumo "o edital da
Câmara de Porto Alegre pede estes três" e manda ver a apostila 15, que não está na lista da PGE-RS.

## Etapa 6: estilo comparado com a banca

| Na Fundatec | Na apostila 09 |
|---|---|
| INCORRETA / EXCETO (PGE Q44, AGERGS Q28) | Nenhuma no texto das 167; só 3 com "NÃO" (O012, O013, O032) |
| Lacunas (AGERGS Q24, Q26, Q30; BRDE Q29) | 1 (O026) |
| Trecho de terminal no enunciado (PGE Q33; BRDE Q40) | Raro (ex.: O017, O086) |
| Assertivas com 4 ou 5 itens (BRDE Q27, Q28) | No máximo 3 |
| Verdadeiro ou falso em sequência | Nenhuma |

Níveis (classificação do banco, fácil/média/difícil): caps. 05 (0/5/5) e 06 (0/4/6) sem fácil; 13 (7/2/0), 14 (8/1/0),
15 (10/5/0) e 16 (6/3/0) sem difícil. O padrão pede os três.

## Etapa 7: correção, comentários, caixas e visual

1. **Média. Sem pegadinha "errado → certo" ligada à banca** nos 16 capítulos; "Fundatec" e "PGE" não aparecem. Só os caps. 09 e 15 têm uma frase "Pegadinha:".
2. **Média. Afirmações de frequência sem contagem:** cap. 01 ("caem em quase toda prova de analista"; na tabela, "(não cobrado)"), 02 ("Dois casos caem muito"), 04 ("mais cobrado em prova"), 07 ("As bancas cobram", "que caem em prova"), 08 ("Detalhes que caem"), 09 ("Opções que caem"), 10 ("As bancas cobram estes"), 12 ("O mais cobrado é o Kubernetes"), 16 ("Prova cobra a pilha").
3. **Média. Cap. 14, esquema de diagnóstico:** o `<title>` diz logs "Aplicativo, Segurança e Sistema" e rede com "netstat"; o desenho mostra só "Sistema, Aplicativo" e não tem netstat. O log que falta no desenho é o das falhas de logon (O106, O134).
4. **Média. Comentários que não explicam a certa** (só "Certa: X"): O124, O127, O129, O133, O151, O155.
5. **Baixa. Texto de bastidor na apostila do aluno:** cap. 13, "texto da Microsoft de 2008; não conferi o texto do Windows Server 2025".
6. **Baixa. Esquemas dos caps. 13, 14 e 16:** as caixas encostam na borda do desenho e o contorno sai cortado.

**Visual:** renderizei os 42 SVGs em imagem (tela, não PDF); sem texto sobreposto; todos os capítulos têm 2 ou 3, com `<title>`.
**Caixas:** `atencao` e `resumo` têm uma afirmação por linha e ícone no título da caixa; não apontei problema.

## Notas por capítulo (0 a 10)

Ed edital, Co correção, Pf profundidade, Vi visual, Cx caixas, Pg pegadinhas, Rs resumo, Qs questões, Cm comentários, Gb gabarito.

| Cap. | Ed | Co | Pf | Vi | Cx | Pg | Rs | Qs | Cm | Gb | Pronto |
|---|---|---|---|---|---|---|---|---|---|---|---|
| 01 Conceitos e estrutura | 9 | 8 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 6 | Não |
| 02 Processos e threads | 9 | 8 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 6 | Não |
| 03 Escalonamento | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 7 | 9 | 6 | Não |
| 04 Sincronização | 9 | 8 | 9 | 9 | 8 | 3 | 8 | 7 | 9 | 6 | Não |
| 05 Memória | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 6 | Não |
| 06 Memória virtual | 9 | 9 | 9 | 9 | 8 | 3 | 8 | 6 | 9 | 6 | Não |
| 07 Sistemas de arquivos | 9 | 8 | 9 | 9 | 8 | 3 | 8 | 7 | 9 | 6 | Não |
| 08 E/S, discos, RAID | 9 | 8 | 9 | 9 | 8 | 3 | 8 | 7 | 9 | 6 | Não |
| 09 Linux comandos | 7 | 8 | 8 | 9 | 8 | 4 | 8 | 7 | 9 | 6 | Não |
| 10 Linux administração | 6 | 8 | 8 | 9 | 8 | 3 | 8 | 6 | 9 | 6 | Não |
| 11 Windows | 5 | 8 | 7 | 9 | 8 | 3 | 8 | 6 | 9 | 6 | Não |
| 12 Virtualização | 8 | 8 | 8 | 9 | 8 | 3 | 8 | 6 | 9 | 6 | Não |
| 13 SO de rede e Server | 6 | 8 | 6 | 8 | 8 | 3 | 8 | 4 | 7 | 7 | Não |
| 14 Discos e diagnóstico | 6 | 7 | 7 | 7 | 8 | 3 | 8 | 4 | 7 | 7 | Não |
| 15 Shell scripts | 7 | 8 | 8 | 9 | 8 | 4 | 7 | 5 | 8 | 7 | Não |
| 16 Android | 6 | 8 | 7 | 8 | 8 | 3 | 8 | 4 | 7 | 6 | Não |

## Conferido e correto

- 167 gabaritos às cegas, incluindo as contas de escalonamento, banqueiro, paginação, TLB, substituição de páginas, i-node, discos, RAID, umask e cron.
- Exemplos resolvidos dos caps. 04 (banqueiro), 05, 06 (tempo efetivo), 07 (i-node, mapa de bits) e 08 (totais dos algoritmos de disco).
- Equilíbrio de tamanho: a certa é a mais longa em no máximo 1/3 de cada capítulo.
- Peso (26 específicas, peso 2, mínimo 13) e itens 6.1 e 6.2 no texto do edital; Q33, Q42, Q43, Q44 no gabarito definitivo.

## O que não verifiquei

- Não reabri as fontes de `FONTES.md` (há itens "NÃO CONFERIDO" lá): a nota de Correção vem da leitura e das contas.
- Edital só pelo texto extraído, não pela imagem da tabela.
- PDF A4 publicado (cifrado), simulado no celular e a ordem das alternativas no simulado (os padrões de letra valem para a apostila).
- Gabarito definitivo do BRDE; a imagem da saída na Q40 do BRDE.
- Prova de Técnico em Informática da PGE-RS 2021.
- Questões só do banco, fora busca por termo.

## Riscos

- Quatro questões em uma única prova do cargo: amostra pequena. A próxima pode ter outra banca.
- AGERGS e BRDE são de outros cargos.
- As ausências da Etapa 5 foram achadas por termo e leitura; um assunto pode estar coberto com outro nome.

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

## Ordem sugerida de conserto

1. WSL e WSUS; `PATH` e "command not found".
2. Padrões de gabarito (assertivas com 1, 2 e 3 verdadeiras; I falsa às vezes; sortear letras sem cota nem proibição de repetir).
3. Discos no Linux, hardware, configuração de rede e firewall.
4. Questões dos caps. 13 a 16: distratores plausíveis, difíceis, INCORRETA e lacunas; tirar duplicadas.
5. Pegadinhas "errado → certo" ligadas à banca; tirar frases de frequência.
6. Esquema do cap. 14; menção à Câmara no cap. 12.
