# Revisão independente da Apostila 09 (Sistemas Operacionais)

Data: 15/12/2026. Escrita por quatro escritores (Opus, 3 capítulos cada) e revista por dois revisores (Opus) que não
escreveram o material, cada um com metade da apostila.

Resultado geral: **0 divergências** nas 120 questões resolvidas às cegas; **14 correções** (6 na primeira metade,
8 na segunda), entre elas duas questões com duas leituras possíveis (O011 e O074), refeitas. Depois da revisão, a
posição da resposta certa foi sorteada de novo (2 de cada posição por capítulo, sem sequência no banco inteiro);
o texto das alternativas e os comentários não mudaram.


## Revisão R1 — Apostila 09 (Sistemas Operacionais), capítulos 01 a 06

Data: 15/12/2026

### Escopo

- Capítulos 01-conceitos-e-estrutura-do-so, 02-processos-e-threads, 03-escalonamento-de-processos,
  04-sincronizacao-e-deadlock, 05-gerencia-de-memoria e 06-memoria-virtual.
- Questões O001 a O060 (q-A.json e q-B.json).
- Fontes em fontes-A.md e fontes-B.md.
- As 17 figuras SVG desses capítulos.

### Como foi feita

1. Resolvi às cegas as 60 questões de `cegas.json`, sem abrir o gabarito nem os scripts dos escritores. Fiz as contas
   num script próprio em `python3 -I` (`scripts/calc.py`: FCFS, SJF, SRTF, RR, prioridade, banqueiro, paginação,
   TLB, alocação de buracos, FIFO/LRU/ótimo, conjunto de trabalho). Gravei `minhas-respostas.json` antes de abrir o gabarito.
2. Comparei com o gabarito de q-A.json e q-B.json.
3. Conferi em cada questão as quatro erradas, a leitura única, se o fato está no capítulo e se o comentário explica
   cada alternativa pelo conteúdo, sem citar posição. Refiz em script as contas citadas nos comentários para os
   distratores (`scripts/distratores.py`) e todas as intercalações da O032 (`scripts/o032.py`).
4. Li os seis capítulos inteiros. Refiz em script os exemplos resolvidos dos capítulos 03 e 06
   (`scripts/cap03_exemplo.py`, `scripts/cap06_exemplo.py`) e conferi à mão os do 04 (banqueiro) e do 05
   (first/next/best/worst-fit, 0x2ABC, 9000, 72.766 bytes, TEA 140 e 122 ns).
5. Reabri na web os pontos de maior risco: EEVDF × CFS (docs.kernel.org), exemplos de estrutura de núcleo
   (Maziero cap. 3), cooperativos (Maziero cap. 6), modelo 1:1 (Maziero cap. 5), fórmula do TEA com TLB
   (UFRGS), swapping (Maziero cap. 17).
6. Extraí as 17 figuras para `svg/`, renderizei com soffice em `png/` e olhei cada uma.
7. Corrigi os arquivos e rodei `checar.mjs` nos dois blocos: ambos deram `ok (3 capítulos, 30 questões)`.

### Resultado às cegas

0 divergências. As minhas 60 respostas bateram com o gabarito. A posição da certa não mudou em nenhuma questão:
continua 2 de cada posição por capítulo, sem repetição seguida e com a certa mais longa no máximo 3 vezes
(critério do checador).

### Correções (6)

1. **q-A.json, O011 (enunciado, duas alternativas e comentário)**
   - Estava: "Um servidor do Banrisul abre três janelas do mesmo editor de textos, cada uma com um documento." Gabarito: um programa e três processos.
   - Problema: havia duas leituras. Muitos editores abrem várias janelas num processo só. Então "um programa e um único processo com três janelas" podia ser verdade. O próprio comentário precisava supor "aberta como execução separada".
   - Ficou: "Um servidor do Banrisul executa três vezes o mesmo editor de textos, abrindo um documento em cada execução." As alternativas que falavam de "janela" passaram a dizer "três documentos" e "cada execução". O comentário diz que cada execução é um processo separado.
   - Fonte: o capítulo 02 ("Abrir o editor de texto três vezes cria três processos do mesmo programa") e OSTEP cpu-intro.pdf, https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf — "a process is simply a running program".

2. **q-B.json, O043 (comentário)**
   - Estava: "129 ns conta três acessos à RAM no erro em vez de dois."
   - Problema: a conta está errada. Três acessos à RAM mais a consulta à TLB dão 0,9 × 110 + 0,1 × 310 = 130 ns, e não 129. O valor 129 só sai sem a consulta à TLB no erro. Conferido em `scripts/distratores.py`.
   - Ficou: "129 ns conta três acessos à RAM no erro e esquece a consulta à TLB nesse caso: 0,9 × 110 + 0,1 × 300."
   - Fonte: https://www.inf.ufrgs.br/~johann/sisop1/aula15.tlb.pdf — "a(ttlb + tram) + (1-a) x(ttlb + 2tram)".

3. **q-B.json, O058 (comentário)**
   - Estava: "200,5 ns esquece de converter 10 ms em 10.000.000 ns".
   - Problema: nenhuma conversão errada de 10 ms dá 200,5 ns. O valor sai de 200 + 0,0005 × 1.000, ou seja, de uma falta de 1 µs. Conferido em `scripts/distratores.py`.
   - Ficou: "200,5 ns usa a falta como se custasse 1.000 ns (1 µs), e não 10 ms = 10.000.000 ns".
   - Fonte: https://www.inf.ufrgs.br/~johann/sisop1/aula17.sobdemanda.pdf — "(1-p)tacesso + ptpf".

4. **Capítulo 01, figura "Camadas do sistema" (texto do `<title>`)**
   - Estava: o título não citava o servidor web, a placa de rede, o rótulo "fronteira de proteção", "executa instruções privilegiadas" nem "(IRQ)", que aparecem no desenho.
   - Ficou: o título descreve todo o conteúdo da figura, como pede o guia (acessibilidade). O desenho não mudou.
   - Fonte: regra do GUIA.md ("`<title>` que descreve TODO o conteúdo da figura").

5. **Capítulo 01, figura "Comparação de três estruturas de núcleo" (texto do `<title>`)**
   - Estava: "exemplo Linux, que é modular" e "exemplos Minix 3 e QNX". Já o desenho mostra também MS-DOS e Mach, além da legenda das faixas.
   - Ficou: "exemplos Linux, que é modular, e MS-DOS", "exemplos Minix 3, QNX e Mach" e a legenda das faixas verde e azul.
   - Fonte: Maziero cap. 3, https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-03.pdf — "sistemas UNIX antigos e o MS-DOS seguiam esse modelo" / "Dois exemplos clássicos dessa abordagem são os sistemas Mach".

6. **Capítulo 05, figura dos buracos livres (texto do `<title>`) e fontes-B.md**
   - Estava: o título não citava as sobras (288, 88 e 388 KB) nem a nota sobre o next-fit, que estão no desenho. E fontes-B.md tinha "NÃO CONFERIDO: swapping de processo inteiro".
   - Ficou: o título inclui as sobras e a nota. Em fontes-B.md, o item virou conferido, com trecho de Maziero.
   - Fonte: Maziero cap. 17, https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-17.pdf — "Swapping: consiste em mover um processo ocioso da memória RAM para um disco (swap-out)".

Também acrescentei ao fim de fontes-A.md uma seção "Conferência do revisor R1", com trechos literais de pontos que estavam
só em paráfrase (cooperativos, exonúcleo) ou sem trecho (FreeBSD, modelo 1:1). Não mudei nada no texto dos capítulos.

### O que foi conferido e está correto (sem mudança)

- Os 60 gabaritos e as contas citadas nos distratores: O022 (6 do SJF e 11,25 do retorno FCFS), O023 (4; 9,75; 7,75),
  O024 (5,5; 7,25; 8), O025 (5, 9, 15 do FCFS), O026 (não preemptivo com A em 4 e média 3,25), O041 (7904, 10120),
  O051 a O054 (OPT 6 e LRU 7; OPT 6; FIFO e LRU 8; LRU 10/8 e OPT 7/6 na cadeia de Belady) e O059.
- O032: a enumeração das 20 intercalações dá só 4, 6, 7 e 8.
- Exemplos dos capítulos: Gantt e médias do cap. 03 (FCFS 6,25/11; SJF 4,5/9,25; SRTF 3,5/8,25; RR 7,25/12;
  resposta 1,75 × 6,25; prioridade 3,5 e 2,25), banqueiro do cap. 04 (P2, P3, P1 e P2, P1, P3; pedido (1,1) inseguro),
  todos os do cap. 05 e do cap. 06 (FIFO 9, LRU 8, OPT 6, relógio 7; TEA 8.099,9 ns; 1 falta em ~800 mil; working set).
- EEVDF: o capítulo diz que, "a partir do núcleo 6.6", o CFS "passou a dar lugar ao EEVDF". Isso bate com docs.kernel.org.
- Estruturas de núcleo: Linux monolítico modular, MULTICS em camadas, Minix 3/QNX/Mach micronúcleo, Windows NT/XNU
  híbridos e exonúcleo só em pesquisa. Tudo confere com Maziero cap. 3.
- Figuras: nenhuma tem texto cortado ou sobreposto, e as cores seguem a paleta. As figuras de FIFO/LRU, Belady,
  Gantt, banqueiro e tradução 0x2ABC batem com as contas.

### Fontes novas consultadas

- https://docs.kernel.org/scheduler/sched-eevdf.html — "began transitioning to EEVDF in version 6.6 (as a new option in 2024),"
- https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-03.pdf — "O sistema FreeBSD [McKusick and Neville-Neil, 2005] também usa um núcleo monolítico." / "Até o momento não existem exonúcleos em produtos comerciais"
- https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-05.pdf — "Este é o modelo mais frequente nos sistemas operacionais atuais, como o Windows NT e seus descendentes,"
- https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-06.pdf — "Sistemas mais antigos, como o Windows 3.*, PalmOS 3 e MacOS 8 e 9 operavam de forma cooperativa."
- https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-17.pdf — "Swapping: consiste em mover um processo ocioso da memória RAM para um disco (swap-out)"
- https://www.inf.ufrgs.br/~johann/sisop1/aula15.tlb.pdf — "a(ttlb + tram) + (1-a) x(ttlb + 2tram)"

### Não confirmado

- Partições fixas definidas "na inicialização" (cap. 05). Os escritores já marcaram como NÃO CONFERIDO, e eu também não achei trecho aberto. É a descrição clássica e não é cobrada em questão.
- "Paginação excessiva" como tradução de thrashing (cap. 06). Está marcado NÃO CONFERIDO. Aparece só como glosa.
- A frase "Preemptivo: [...] depende da interrupção do temporizador" (cap. 03) é verdadeira para a preempção por quantum. A preempção pela chegada de um processo mais prioritário acontece em outros eventos, como chamada de sistema ou interrupção de E/S. Deixei como está, porque não induz a erro em nenhuma questão.


## Revisão R2 — Apostila 09 (Sistemas Operacionais), capítulos 07 a 12

**Data:** 15/12/2026
**Revisor:** R2 (independente; não escreveu o material)

### Escopo

- Capítulos 07-sistemas-de-arquivos, 08-entrada-saida-discos-e-raid, 09-linux-comandos-e-permissoes, 10-linux-administracao, 11-windows-administracao, 12-virtualizacao-e-conteineres.
- Questões O061–O120 (`q-C.json` e `q-D.json`).
- Fontes `fontes-C.md` e `fontes-D.md`; scripts `scripts-C/` e `scripts-D/`.

### Como foi feita

1. Li o `GUIA.md`.
2. Às cegas: abri só `rev-R2/cegas.json` e resolvi as 60 questões. Contas refeitas em `rev-R2/scripts/contas.py` (`python3 -I`): i-node, mapa de bits, tempo de acesso ao disco, SSTF (com os dois desempates), SCAN, RAID 6, umask, cron. Comandos rodados num diretório meu em `/tmp` (sem sudo): `umask 027` + `touch`/`mkdir`, `chmod 4755`, `ls … 2>&1 > arq`, `sort | uniq -c | sort -rn | head`, `ln` + `rm` (contador de links), `gzip`, `chmod 1777`, `ln` em diretório. Gravei `rev-R2/minhas-respostas.json` antes de abrir o gabarito.
3. Comparei com `q-C.json` e `q-D.json`.
4. Para cada questão, conferi as quatro erradas, a leitura única, se o fato está no capítulo e se o comentário explica cada alternativa pelo conteúdo.
5. Li os seis capítulos inteiros e refiz consultas (WebFetch) nos pontos de maior risco: limites do FAT32/exFAT/NTFS, permissões NTFS (O103), mover × copiar, chaves do Registro, floresta do AD, ordem LSDOU, runlevels × targets, fstab, CMD × ENTRYPOINT × EXPOSE, classificação do KVM (Red Hat × Maziero), `find -size`, `fsck`.
6. Extraí os 14 SVG para `rev-R2/svg/`, renderizei com `soffice` para `rev-R2/png/` e olhei cada imagem.
7. Corrigi os arquivos e rodei `checar.mjs` nos dois bancos: ambos `ok (3 capítulos, 30 questões)`.

### Resultado às cegas

- **0 divergências** entre minhas respostas e o gabarito (60 de 60).
- Mas a **O074 tinha duas respostas defensáveis**. Da posição 100, os pedidos 80 e 120 estavam empatados, ambos a 20 cilindros. Desempatando para baixo, o SSTF dá 230, que era o gabarito. Desempatando para cima, dá 250, que também estava entre as alternativas. O capítulo não ensina nenhuma regra de desempate. Marquei 230 com nota de dúvida e corrigi a questão (Correção 1).

### Correções (8)

1. **`q-C.json`, O074** (empate no SSTF).
   - Estava: fila "30, 150, 80, 190, 60, 120"; alternativa "560"; comentário "120 (90), 150 (30) … 560 é o FCFS".
   - Ficou: fila "30, 150, 80, 190, 60, 125"; alternativa "565"; comentário começa com "não há empate (do 100, o 80 está a 20 e o 125 a 25)" e traz "125 (95), 150 (25) … 565 é o FCFS". A certa (230), a posição dela e as demais alternativas (268 SCAN, 250 LOOK, 300 C-LOOK com salto) continuam iguais.
   - Fonte: simulação em `rev-R2/scripts/o074_novo.py`, que falha se houver empate em algum passo: SSTF 230, FCFS 565, SCAN 268, LOOK 250, C-LOOK 300. Regra do SSTF: Maziero cap. 21, https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-21.pdf — "sempre atender o pedido que está mais próximo da posição atual da cabeça de leitura" (a regra não define desempate).
2. **Capítulo 08**, item do SSTF.
   - Estava: "Pode causar inanição (starvation) dos pedidos distantes."
   - Ficou: mesma frase + "Se dois pedidos estão à mesma distância, a regra de desempate muda o total: confira o enunciado."
   - Fonte: a mesma simulação da Correção 1 (230 × 250 na fila original).
3. **Capítulo 09**, `find -size`.
   - Estava: "`-size +1M` maior que 1 MiB; `-size -10k` menor que 10 KiB. Sem sinal, tamanho exato."
   - Ficou: "`-size +1M` maior que 1 MiB. Sem sinal, tamanho exato. O find arredonda o tamanho para cima na unidade: `-size -10k` pega até 9 KiB, e `-size -1M` só arquivos vazios."
   - Fonte: https://man7.org/linux/man-pages/man1/find.1.html — "bear in mind that the size is rounded up to the next unit."; "The former only matches empty files" (sobre `-size -1M`). Rodado: 9.216 B casa com `-size -10k`; 9.217 B e 9.500 B não casam.
4. **Capítulo 11**, floresta do AD (a O110-I cobra "configuração", que o capítulo não ensinava).
   - Estava: "uma ou mais árvores que compartilham esquema e catálogo global; é o limite de segurança."
   - Ficou: "uma ou mais árvores (com um ou mais domínios) que compartilham esquema, configuração e catálogo global; é o limite de segurança."
   - Fonte: https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/understanding-the-active-directory-logical-model — "share a common logical structure, directory schema …, directory configuration (site and replication information), and global catalog".
5. **`q-D.json`, comentário da O111**.
   - Estava: "… Xen é um hipervisor de tipo 1, que roda direto no hardware; a dupla com ESXi mistura um tipo 1 com um tipo 2; a dupla com Xen também mistura tipos." Isso era ambíguo, porque há duas duplas com ESXi e duas com Xen, e a dupla "Xen e Hyper-V" não mistura tipos.
   - Ficou: "Hyper-V e VMware ESXi são ambos de tipo 1; Xen e Hyper-V também são ambos de tipo 1, rodando direto no hardware; VMware ESXi e VirtualBox misturam um tipo 1 (ESXi) com um tipo 2; Xen e VMware Workstation também misturam um tipo 1 (Xen) com um tipo 2."
   - Fonte: https://www.redhat.com/en/topics/virtualization/what-is-a-hypervisor — "KVM, Microsoft Hyper-V, and VMware vSphere are examples of a type 1 hypervisor." / "VMware Workstation and Oracle VirtualBox are examples of a type 2 hypervisor."; https://xenproject.org/projects/hypervisor/ — "Xen is an open-source type-1 hypervisor." (já em fontes-D).
6. **`fontes-D.md`, permissões NTFS (base da O103)**.
   - Estava: "NÃO CONFERIDO o mapeamento literal na Microsoft … A questão O103 usa que Modificar inclui leitura e gravação."
   - Ficou: item conferido na tabela oficial. Os textos do capítulo e da O103 não precisaram mudar: Modificar = ler, gravar, executar e excluir; só Controle total muda permissões e toma posse; Gravação não inclui ler dados. Por isso negar Gravação deixa Maria ler, mas não gravar.
   - Fonte: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc732880(v=ws.10) — tabela "Special Permissions | Full Control | Modify | Read & Execute | List Folder Contents (folders only) | Read | Write": Modify marca "List Folder/Read Data", "Create Files/Write Data", "Delete"; "Change Permissions" e "Take Ownership" só em Full Control. Precedência: https://learn.microsoft.com/en-us/windows/win32/secauthz/order-of-aces-in-a-dacl — "Within the group of explicit ACEs, access-denied ACEs are placed before access-allowed ACEs."
7. **`fontes-C.md`, fsck**.
   - Estava: "NÃO CONFERIDO em página própria: o nome fsck".
   - Ficou: conferido.
   - Fonte: https://man7.org/linux/man-pages/man8/fsck.8.html — "fsck is used to check and optionally repair one or more Linux filesystems."
8. **`fontes-C.md` e `fontes-D.md`, registros das correções acima**. Acrescentei as notas da O074, do `find -size` e da continuação literal da definição de floresta (marcadas "revisor R2").

### Fontes novas consultadas (nesta revisão)

- https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc732880(v=ws.10) — tabela de permissões NTFS padrão × especiais.
- https://man7.org/linux/man-pages/man1/find.1.html — "size is rounded up to the next unit".
- https://man7.org/linux/man-pages/man8/fsck.8.html — descrição do fsck.
- Reconferidas, sem achar erro: https://learn.microsoft.com/en-us/windows/win32/fileio/filesystem-functionality-comparison (FAT32 "4 GiB"; NTFS/exFAT "2^64–1 bytes"); https://learn.microsoft.com/en-us/troubleshoot/windows-server/performance/windows-registry-advanced-users (HKLM "for any user"; HKCU "subkey of HKEY_USERS"; HKCC "hardware profile … at system startup"); https://learn.microsoft.com/en-us/troubleshoot/windows-client/windows-security/permissions-on-copying-moving-files ("The only exception … move an object to a different folder on the same volume"); https://learn.microsoft.com/en-us/previous-versions/windows/desktop/policy/group-policy-hierarchy (ordem local, site, domínio, UO; "it overwrites policy that was applied earlier"); https://man7.org/linux/man-pages/man8/runlevel.8.html ("2, 3, 4 | multi-user.target"); https://man7.org/linux/man-pages/man5/fstab.5.html ("Defaults to zero (don't check the filesystem)"); https://docs.docker.com/reference/dockerfile/ ("doesn't actually publish the port"; argumentos "will override all elements specified using CMD"); Red Hat (KVM tipo 1) e Maziero cap. 32 (KVM tipo II), divergência já ensinada no capítulo 12 e sem questão que dependa dela.

### Figuras

Os 14 SVG foram renderizados e olhados (`rev-R2/png/`). Nenhum texto cortado ou sobreposto, nenhuma cor fora da paleta e nenhuma figura contradiz o texto. Conferi os blocos de RAID 5/6 (3 dados + P por faixa; 2 dados + P + Q) e o percurso do SCAN (332/314). Detalhe sem correção: na 07-1, a seta tracejada do link simbólico termina logo acima da caixa "original.txt", e não dentro dela. A leitura continua clara.

### Não confirmado

- Sigla HKCC: a página da Microsoft dá HKCU, HKU, HKLM e HKCR, mas não HKCC (o capítulo usa a sigla como abreviação usual; a escritora já tinha anotado).
- Nomes dos consoles `services.msc` e `diskmgmt.msc`: sem trecho literal da Microsoft (já anotado em fontes-D; não procurei de novo).
- Classificação do KVM: as fontes divergem (Red Hat: tipo 1; Maziero: tipo II); o capítulo ensina as duas e nenhuma questão depende disso.

## Capítulos 13 a 16 (16/12/2026)

- Criados para cobrir os itens do edital PGE-RS 2021 que faltavam: sistemas operacionais de rede; Windows Server (funções, edições, Server Core, administração remota); discos básicos e dinâmicos, MBR e GPT; ferramentas de diagnóstico no Windows e no Linux; shell scripts (parâmetros, testes, estruturas de controle, funções); Android (camadas, componentes, intents, manifesto, ciclo de vida, permissões).
- Questões O121 a O156, 9 por capítulo, com as alternativas embaralhadas (semente 18; certas distribuídas 7/9/6/8/6).
- Os 9 diagramas novos foram renderizados e olhados; nenhum texto cortado ou sobreposto.
- **Pendente:** revisão cega dos capítulos 13 a 16 antes de publicar.


## Revisão cega das questões novas — 16/12/2026

Escopo: 36 questões dos capítulos 13 a 16 (O121–O156). Um revisor que não escreveu as questões resolveu às cegas, gravou as respostas antes de abrir o gabarito e conferiu na fonte cada divergência e cada questão de confiança baixa.

Resultado: 0 divergências. Nenhum gabarito mudou e nenhuma alternativa mudou de posição.

Correções:
- Nenhuma.

## Revisão 2026-12-22 (passo 2, Sonnet)

Escopo: 16 capítulos e 156 questões (O001–O156). Fontes abertas em 22/12/2026 (URLs e trechos em FONTES.md).

**Conferido e correto (refeito em node):** escalonamento (FCFS 6,25/11; SJF 4,5/9,25; SRTF 3,5/8,25; RR q=2 7,25/12), banqueiro, first/next/best/worst-fit, paginação (72766 → 36 páginas), TEA e TLB, FIFO/LRU/OPT 9/8/6 e anomalia de Belady 9→10, working set, disco (FCFS 642, SSTF 208, SCAN 332, LOOK 314, C-SCAN 391, C-LOOK 341), RAID (24/20/16/12 TB), i-node (4144 KiB), cron (44 execuções), umask, segmentação, e as contas das questões O022–O026, O032, O035, O043, O046, O051–O053, O058, O059, O069, O073–O075, O077. Nenhum gabarito errado e nenhuma questão com duas respostas defensáveis. conferirCapitulo: 0 erros nos 16 capítulos (2 a 3 SVG com título em cada).

**Corrigido (antes → depois):**
- Cap. 3: exemplo CPU-bound "compactar arquivo" → "converter arquivos de vídeo" (Maziero); convenção de prioridade agora cita o nice (-20 mais favorecido, 19 menos) e o sentido de Maziero.
- Cap. 5: "tamanho definido na inicialização" → "tamanho fixo".
- Cap. 6: removida a glosa "(paginação excessiva)".
- Cap. 9: renice "baixar exige root" → "exige root, salvo limite RLIMIT_NICE" (man7 renice(1)); caixa de atenção "Por padrão…". Questão O090, afirmação III: "Com a configuração padrão…" (continua falsa; gabarito D igual).
- Cap. 13: licenciamento "2 VMs por licença" → "2 ambientes virtuais por licenciamento dos núcleos físicos (Windows Server 2025)"; regra RDP reescrita (porta 3389, mstsc /admin, 2 sessões administrativas) com aviso de que a fonte é de 2008; referência cruzada Cap. 11/14. Comentário de O125 ajustado.
- Cap. 14: MBR "2 TB" → "cerca de 2 TB (32 bits, 512 bytes: 2,2 TB)"; GPT "zettabytes" → "até 2^64 blocos lógicos"; UEFI/GPT e Windows 11 explicados; proteção da GPT "cópia + CRC"; TRIM/retrim em SSD sem chamar de desfragmentação.
- Cap. 16: Kotlin "linguagem preferida" → "Kotlin-first"; segurança: boletins mensais, Play Protect e sideload.
- Questões de equilíbrio (certa = única mais longa): cap. 13 tinha 7 de 9, agora 3 (O123, O124, O127, O129 tiveram alternativas erradas alongadas); cap. 16 tinha 4, agora 2 (O153, O155). A certa de cada questão continua a mesma letra; nenhum id nem ordem mudou. Capítulos 1–12: 0 a 3 por capítulo (ok).

**Acrescentado (com fonte):** cap. 12, seção "VMware, VirtualBox e XCP-ng" (tabela tipo 1/2, formatos de disco, Guest Additions, modos de rede com esquema SVG novo); cap. 15, seção "Scripts no PowerShell" (.ps1 rodado no PowerShell 5.1, esquema bash × PowerShell). Cobre os itens "Virtualização: XCP-NG, VMware e VirtualBox" e "Windows e Linux" do edital da Câmara POA.

**Removido por falta de fonte:** vMotion/ESXi (páginas JavaScript, não verificadas) ficaram fora do cap. 12; "na inicialização" (cap. 5); "paginação excessiva" (cap. 6).

**Não verificado:**
- Texto do Windows Server 2025 sobre as 2 sessões administrativas do RDP (só a fonte de 2008).
- UDP 3389; "1972" do monitor (atribuição de Maziero mantida).
- As seções novas (PowerShell, VMware/VirtualBox) não têm questão no banco: acrescentar exigiria id novo e mexe em banco/*/classificacao.json; fica como pendência.
- Posições das letras certas nos capítulos 13–16 seguem irregulares (13: 1/2/1/3/2; 14: 3/2/0/3/1; 15: 2/2/3/2/0; 16: 1/3/2/0/3); não mexi para não alterar gabaritos.
- Comentários dos capítulos 13–16 são curtos; alguns não explicam cada errada (ex.: O121 alt. A).

## Pendência de questões atendida (22/12/2026)

Criadas e classificadas em `banco/pge-rs/classificacao.json`: PowerShell: O157 a O162; VMware/VirtualBox: O163 a O167. As notas anteriores sobre falta de questões desses temas ficam superadas.

## Correção da auditoria 09 (22/12/2026)

- Ensinados: WSL, WSUS, PATH, Windows 8/10, rede e firewall (Windows e Ubuntu), discos e hardware no Linux, Android 8, AD pelo PowerShell.
- Gabarito: posições sorteadas com semente, sem cota por capítulo nem proibição de repetir letra (substitui o "sem sequência no banco inteiro" de revisões anteriores).
- Afirmativas passaram a I a IV. 22 questões novas (O168 a O189); repetidas trocadas.
- Teste: `apostilas/test/apostila09.test.mjs`.
