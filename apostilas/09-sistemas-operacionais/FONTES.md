# Fontes da Apostila 09 — Sistemas Operacionais

Cada fato que não é conhecimento elementar (nomes de algoritmos, números, comandos e opções, limites de sistemas de
arquivos, classificação de núcleos e hipervisores) traz a URL e um trecho curto da página, conferidos em dez/2026.
Fontes principais: livros abertos OSTEP (Univ. de Wisconsin) e *Sistemas Operacionais: Conceitos e Mecanismos*
(Carlos Maziero, UFPR, licença CC), páginas de manual do Linux (man7.org), documentação do kernel, do systemd, da
Microsoft (learn.microsoft.com), do Docker e do Kubernetes, e slides de universidades brasileiras. Wikipedia só como
apoio. O que não pôde ser confirmado está em "NÃO CONFERIDO" de cada grupo. Contas (escalonamento, substituição de
páginas, tradução de endereços, TLB, banqueiro, escalonamento de disco, RAID, i-node, cron) foram feitas em
simuladores `python3 -I`; comandos Linux foram rodados num contêiner Linux (os que precisam de root, só conferidos no
manual). Exemplos com cidades, órgãos e pessoas são inventados para ensinar.

Grupos: A = capítulos 01 a 03 (O001–O030); B = 04 a 06 (O031–O060); C = 07 a 09 (O061–O090); D = 10 a 12 (O091–O120).
As revisões R1 (capítulos 01–06) e R2 (07–12) acrescentaram fontes no fim de cada grupo.


---

# Grupo A


Método: todas as páginas abaixo foram abertas com WebFetch nesta sessão (2026-12-15). O download direto por curl
foi recusado pelo proxy (wiki.inf.ufpr.br e pages.cs.wisc.edu), então os trechos vêm do texto devolvido pelo
WebFetch. Trechos literais entre aspas; onde o WebFetch só parafraseou, está marcado "(paráfrase da ferramenta)".

Siglas: MAZ-n = Maziero, *Sistemas Operacionais: Conceitos e Mecanismos*, cap. n,
https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-0n.pdf ·
OSTEP = Arpaci-Dusseau, https://pages.cs.wisc.edu/~remzi/OSTEP/

## Capítulo 01 — conceitos-e-estrutura-do-so

- SO como máquina virtual/estendida — https://pages.cs.wisc.edu/~remzi/OSTEP/intro.pdf — "Thus, we sometimes refer to the operating system as a virtual machine."
- SO como gerenciador de recursos — OSTEP intro.pdf — "the OS is sometimes known as a resource manager."
- Interfaces abstratas (abstração de recursos) — MAZ-01 — "o sistema operacional deve definir interfaces abstratas para os recursos"
- Impressora e fila de impressão — MAZ-01 — "O sistema operacional resolve essa questão definindo uma fila de trabalhos a imprimir"
- Lote (batch) — MAZ-01 — "todos os programas a executar eram colocados em uma fila, com seus dados"; OSTEP intro.pdf — "This mode of computing was known as batch processing"
- Multiprogramação (aproveitar CPU durante E/S) — OSTEP intro.pdf — "the OS would load a number of jobs into memory and switch rapidly between them, thus improving CPU utilization." / "This switching was particularly important because I/O devices were slow"
- Tempo compartilhado, quantum — MAZ-04 — "fatia de tempo ou quantum" (expressão literal; frase em paráfrase da ferramenta)
- Tempo real: previsibilidade — MAZ-01 — "sua característica essencial é ter um comportamento temporal previsível"
- Tempo real crítico + exemplos — MAZ-01 — "perda de um prazo pelo sistema pode perturbar seriamente o sistema físico sob" / "turbina de avião ou de um freio ABS."
- Tempo real não crítico + exemplo — MAZ-01 — "a perda de um prazo é perceptível e degrada o serviço prestado, sem maiores consequências" / "Exemplos desse tipo de sistema são os softwares de reprodução de mídia"
- Distribuído — MAZ-01 — "os recursos de cada computador estão disponíveis a todos na rede, de forma transparente aos usuários." / "por exemplo, o Amoeba" / "recentemente, os ambientes de computação em nuvem têm implementado esse conceito"
- Embarcado — MAZ-01 — "é construído para operar sobre um hardware com poucos recursos" / "LynxOS, TinyOS, Contiki e VxWorks são exemplos de sistemas operacionais embarcados." / "sistemas de automação e controladores automotivos"
- Móvel — MAZ-01 — "um sistema operacional móvel é usado em equipamentos de uso pessoal compactos, como smartphones e tablets."
- Núcleo e modo privilegiado — MAZ-02 — "Núcleo: é o coração do sistema operacional, responsável pela gerência dos recursos" / "usualmente executa em um modo especial de operação do processador, denominado modo privilegiado ou modo sistema"
- Nomes do nível núcleo / usuário — MAZ-02 — "Nível núcleo: também denominado nível supervisor, sistema, monitor ou ainda kernel space." / "Nível usuário: neste nível, também chamado userspace, somente um subconjunto das"
- Anéis x86 — MAZ-02 — "dispõem de 4 níveis de privilégio (0 . . . 3, sendo 0 o nível mais privilegiado)" / "0 para o núcleo do sistema operacional e 3 para utilitários e aplicações"
- Instruções privilegiadas e exceção — MAZ-02 — "instruções consideradas “perigosas”, como RESET (reiniciar o processador) e IN/OUT" / "exceção, desviando a execução para uma rotina de tratamento dentro do núcleo."
- Processo morto ao tentar operação privilegiada — https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf — "doing so would result in the processor raising an exception; the OS would then likely kill the process"
- Syscall: salto + elevação de privilégio — OSTEP intro.pdf — "a system call transfers control (i.e., jumps) into the OS while simultaneously raising the hardware privilege level."
- Trap / return-from-trap / tabela de traps — OSTEP cpu-mechanisms.pdf — "a program must execute a special trap instruction" / "When finished, the OS calls a special return-from-trap instruction" / "The kernel does so by setting up a trap table at boot time."
- Nome "chamada de sistema"; instrução syscall — MAZ-02 — "A ativação de uma rotina do núcleo usando esse mecanismo é denominada chamada de sistema (system call ou syscall)." / "usando instruções específicas como sysenter/sysexit (x86 32 bits), ou syscall/sysret"
- Interface fundamental; wrappers da glibc; lista contém open/read/write/fork/execve/wait4/kill/pipe — https://man7.org/linux/man-pages/man2/syscalls.2.html — "The system call is the fundamental interface between an application and the Linux kernel." / "System calls are generally not invoked directly, but rather via wrapper functions in glibc (or perhaps some other library)."
- POSIX e Win32 — MAZ-02 — "a API POSIX [Gallmeister, 1994], que define um padrão de interface de núcleo para sistemas UNIX." / "Exemplos de APIs bem conhecidas são a Win32, oferecida pelos sistemas Microsoft derivados do Windows NT"
- CreateProcess — https://learn.microsoft.com/en-us/windows/win32/api/processthreadsapi/nf-processthreadsapi-createprocessa — "Creates a new process and its primary thread."
- CreateFile — https://learn.microsoft.com/windows/win32/api/fileapi/nf-fileapi-createfilea — "Creates or opens a file or I/O device."
- ReadFile — https://learn.microsoft.com/windows/win32/api/fileapi/nf-fileapi-readfile — "Reads data from the specified file or input/output (I/O) device."
- WriteFile — https://learn.microsoft.com/en-us/windows/win32/api/fileapi — "Writes data to the specified file or input/output (I/O) device."
- Interrupção (IRQ) e exceção — MAZ-02 — "uma requisição de interrupção (IRQ – Interrupt ReQuest) através do barramento de controle" / "tentativas de divisão por zero ou outros erros de software disparam exceções no processador" / "esse mecanismo é denominado interrupção de software, ou trap."
- Assíncrona × síncrona; divisão por zero como "fault" — https://www.cs.princeton.edu/courses/archive/fall14/cos217/lectures/18_ExceptionsAndProcesses.pdf — Interrupt: "External (off-CPU) device requests attention." / Trap: "Application pgm requests OS service." / Fault: "Application pgm causes a (possibly recoverable) error." (assíncrona/síncrona e os exemplos tecla, disco, temporizador e divisão por zero: paráfrase da ferramenta)
- Temporizador retoma a CPU; modo cooperativo — OSTEP cpu-mechanisms.pdf — "A timer device can be programmed to raise an interrupt every so many milliseconds" / "the OS trusts the processes of the system to behave reasonably"
- Monolítico, Linux modular, MS-DOS — https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-03.pdf — "“bloco maciço” de código que opera em modo núcleo" / "sistemas UNIX antigos e o MS-DOS seguiam esse modelo" / "O núcleo do Linux é monolítico"
- Camadas, MULTICS — MAZ-03 — "a estruturação em camadas é apenas parcialmente adotada hoje em dia" / "fortemente estruturado em camadas pode ser citado o MULTICS"
- Micronúcleo, Minix 3, Mach, QNX — MAZ-03 — "retirar do núcleo todo o código de alto nível" / "Um bom exemplo de sistema micronúcleo é o Minix 3" / "Dois exemplos clássicos dessa abordagem são os sistemas Mach" ... "e o QNX."
- Híbrido, Windows NT, XNU — MAZ-03 — "Essa abordagem intermediária entre o núcleo monolítico e micronúcleo é denominada núcleo híbrido" / "entre eles o Microsoft Windows, a partir do Windows NT" / "também adotam um núcleo híbrido chamado XNU"
- Exonúcleo (só pesquisa) — MAZ-03 — "apenas proporciona acesso controlado aos recursos do hardware" (ausência em produtos comerciais: paráfrase da ferramenta)
- Máquina virtual — MAZ-03 — "Uma máquina virtual é uma camada de software que “transforma” um sistema"
- Desempenho do monolítico e do micronúcleo (conferido em 22/12/2026, Maziero, Sistemas Operacionais, cap. 3, texto baixado e lido): a "grande vantagem" do núcleo monolítico "é seu desempenho"; o micronúcleo tem "desempenho bem inferior"; a estrutura em camadas também prejudica o desempenho. NT 4 e XNU (macOS) aparecem como híbridos. Exemplo "folha de pagamento" para lote: ilustração, não atribuído a fonte.

## Capítulo 02 — processos-e-threads

- Programa estático × tarefa dinâmica — MAZ-04 — "um conceito estático" / "um conceito dinâmico" (frases completas em paráfrase da ferramenta)
- Processo = programa em execução; programa no disco — https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf — "a process is simply a running program" / "just sits there on the disk"
- Pilha e heap — OSTEP cpu-intro.pdf — "C programs use the stack for local variables, function parameters, and return addresses;" / "In C programs, the heap is used for explicitly requested dynamically-allocated data;"
- Carga preguiçosa — OSTEP cpu-intro.pdf — "modern OSes perform the process lazily, i.e., by loading pieces of code or data only as they are needed"
- Estados running/ready/blocked; zumbi como estado final — OSTEP cpu-intro.pdf — "In the running state, a process is running on a processor." / "is called the zombie state"
- Estados nova/pronta/executando/suspensa/terminada e transições — MAZ-04 — "esta transição ocorre quando se esgota a fatia de tempo destinada à tarefa" (lista de estados: paráfrase da ferramenta)
- Suspenso = levado ao disco (outros autores) — https://teaching.csse.uwa.edu.au/units/CITS2002/lectures/lecture08/14.html — "Such processes are moved to a new state: the Suspend state, a queue of processes that have been "kicked out" of main memory"
- Códigos de estado do ps e <defunct> — https://man7.org/linux/man-pages/man1/ps.1.html — "uninterruptible sleep (usually I/O)" / "running or runnable (on run queue)" / "interruptible sleep (waiting for an event to complete)" / "stopped by job control signal" / "defunct (“zombie”) process, terminated but not reaped by its parent."
- PCB / TCB — MAZ-05 — "Essa estrutura de dados é geralmente chamada de TCB (do inglês Task Control Block) ou PCB (Process Control Block)."; OSTEP cpu-intro.pdf — "a process control block (PCB), which is really just a structure"
- Troca de contexto e custo — MAZ-05 — "o ato de suspender uma tarefa e reativar outra é denominado uma troca de contexto." / "é uma operação relativamente rápida (alguns microssegundos, dependendo do hardware e do sistema operacional)."
- fork — https://man7.org/linux/man-pages/man2/fork.2.html — "fork() creates a new process by duplicating the calling process." / "On success, the PID of the child process is returned in the parent, and 0 is returned in the child." / "The child process and the parent process run in separate memory spaces." / "Under Linux, fork() is implemented using copy-on-write pages"
- execve — https://man7.org/linux/man-pages/man2/execve.2.html — "This causes the program that is currently being run by the calling process to be replaced with a new program," / "execve() does not return on success,"
- wait, zumbi, init adota zumbis, entrada na tabela — https://man7.org/linux/man-pages/man2/wait.2.html — "wait, waitpid, waitid - wait for process to change state" / "A child that terminates, but has not been waited for becomes a "zombie"." / "If a parent process terminates, then its "zombie" children (if any) are adopted by init(1)" / "it will consume a slot in the kernel process table,"
- Órfão e subreaper — https://man7.org/linux/man-pages/man2/PR_SET_CHILD_SUBREAPER.2const.html — "When a process becomes orphaned (i.e., its immediate parent terminates), then that process will be reparented" / "to the nearest still living ancestor subreaper."
- Árvore de processos — MAZ-05 — "forma-se uma árvore de processos no sistema"
- Thread — MAZ-05 — "Uma thread é definida como sendo um fluxo de execução independente."
- O que threads compartilham / têm de próprio — https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf — "they share the same address space and thus can access the same data." / "Instead of a single stack in the address space, there will be one per thread." / "the address space remains the same (i.e., there is no need to switch which page table we are using)."; https://man7.org/linux/man-pages/man7/pthreads.7.html — "These threads share the same global memory (data and heap segments)" / "process ID" / "open file descriptors" / "signal dispositions" / "thread ID (the pthread_t data type)" / "signal mask (pthread_sigmask(3))"
- Modelos N:1, 1:1, N:M e exemplos — MAZ-05 — "N threads dentro de um processo são mapeadas em uma única thread no núcleo." / "Para cada thread de usuário foi então associado um thread correspondente dentro do núcleo." / "O modelo N:M é implementado pelo Solaris e também pelo projeto KSE (Kernel-Scheduled Entities) do FreeBSD"
- Desvantagens do N:1 — MAZ-05 — "bloqueando todas as threads daquele processo" / "threads do mesmo processo não podem executar em paralelo"
- Linux 1:1 (NPTL) — pthreads(7) — "Both of these are so-called 1:1 implementations, meaning that each thread maps to a kernel scheduling entity."
- Memória compartilhada × núcleo; síncrona/assíncrona — MAZ-08 — "a comunicação tem de ser feita por intermédio do núcleo do sistema operacional" / "Síncrona (ou bloqueante): quando as operações de envio e recepção de dados bloqueiam"
- Memória compartilhada POSIX — https://man7.org/linux/man-pages/man7/shm_overview.7.html — "The POSIX shared memory API allows processes to communicate information by sharing a region of memory."
- Pipe e FIFO — https://man7.org/linux/man-pages/man7/pipe.7.html — "Pipes and FIFOs (also known as named pipes) provide a unidirectional interprocess communication channel." / "A pipe has a read end and a write end." / "A FIFO (short for First In First Out) has a name within the filesystem"
- Sinais — https://man7.org/linux/man-pages/man7/signal.7.html — "The signals SIGKILL and SIGSTOP cannot be caught, blocked, or ignored." / SIGINT "Interrupt from keyboard" / SIGTERM "Termination signal" / SIGCHLD "Child stopped, terminated, or continued"
- Comandos rodados neste contêiner: `scripts-A/fork_exec.c` (mesmo código do capítulo, compilado com gcc e executado; saída em `fork_exec.saida.txt`); `scripts-A/fork_duas.c` e `fork_tres.c` (4 e 8 linhas "oi"; saída em `fork.saida.txt`); `scripts-A/zumbi_demo.py` com `ps -o pid,ppid,stat,args` (procps-ng 4.0.4; saída em `zumbi_demo.saida.txt`, usada no capítulo e na O017; o caminho do script foi encurtado no texto).

## Capítulo 03 — escalonamento-de-processos

- Retorno e resposta — https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf — "the time at which the job completes minus the time at which the job arrived in the system." / "the time from when the job arrives in a system to the first time it is scheduled."
- Métricas (tempo de vida, espera, resposta, justiça, eficiência) — MAZ-06 — "Tempo de execução (ou de vida) (turnaround time, tt)" / "é o tempo total perdido pela tarefa na fila de tarefas prontas" / "duas tarefas de comportamento e prioridade similares devem ter durações de execução similares"
- CPU-bound e IO-bound — MAZ-06 — "Tarefas orientadas a processamento (CPU-bound tasks)" / "Tarefas orientadas a entrada/saída (IO-bound tasks)"
- Preemptivo × cooperativo; Windows 3.x e MacOS 8/9 — MAZ-06 — "uma tarefa pode perder o processador caso termine seu quantum de tempo" / "a tarefa em execução permanece no processador tanto quanto possível" (exemplos: paráfrase da ferramenta)
- FCFS, efeito comboio — OSTEP cpu-sched.pdf — "First Come, First Served (FCFS)" / "This problem is generally referred to as the convoy effect"
- SJF não preemptivo; ótimo se todos chegam juntos — OSTEP cpu-sched.pdf — "SJF by our definition is a non-preemptive scheduler." / "given that SJF is optimal if all jobs arrive at the same time"
- STCF/PSJF — OSTEP cpu-sched.pdf — "Shortest Time-to-Completion First (STCF) or Preemptive Shortest Job First (PSJF) scheduler."
- SJF = SPN; SRT/PSJF/SRTF — https://cs.nyu.edu/~gottlieb/courses/2010s/2010-11-spring/os2250/lectures/lecture-04.html — "Shortest Job First (SPN, SJF, SJF, SJF)" / "Preemptive version of above. Indeed some authors call it preemptive shortest job first."
- SJF menor tarefa; SRTF mínimos Tt e Tw — MAZ-06 — "consiste em atribuir o processador à menor (mais curta) tarefa da fila de tarefas prontas" / "SRTF é o algoritmo de escalonamento que permite obter os mínimos valores de Tt e Tw"
- RR: fatia, resposta, retorno ruim, custo de troca — OSTEP cpu-sched.pdf — "RR runs a job for a time slice (sometimes called a scheduling quantum)." / "RR, with a reasonable time slice, is thus an excellent scheduler if response time is our only metric." / "RR is indeed one of the worst policies if turnaround time is our metric." / "making the time slice too short is problematic"
- Quantum grande vira FCFS; pequeno = muita troca — https://www.cl.cam.ac.uk/teaching/2324/OpSystems/materials/05-SchedulingAlgorithms.pdf — "q too large degenerates into a FIFO queue (~ FCFS)" / "q too small makes the context switch overhead too great"; MAZ-06 — "valores pequenos de quantum implicam em uma menor eficiência E no uso do processador"
- Inanição e envelhecimento — MAZ-06 — "Esse fenômeno se denomina inanição (do inglês starvation)" / "O envelhecimento aumenta a prioridade da tarefa proporcionalmente ao tempo que ela está aguardando o processador"
- Filas multinível sem e com realimentação — Cambridge 05-SchedulingAlgorithms.pdf — "Each process is permanently assigned a given queue" / "Each queue runs its own scheduling algorithm, e.g.," / "A process can move between the various queues"
- Regras da MLFQ — https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf — "If Priority(A) > Priority(B), A runs (B doesn't)." / "When a job enters the system, it is placed at the highest priority (the topmost queue)." / "Once a job uses up its time allotment at a given level" / "After some time period S, move all the jobs in the system to the topmost queue." / "use the history of the job to predict its future behavior."
- Taxa monotônica e EDF — https://people.cs.rutgers.edu/pxk/416/notes/content/08-rt-scheduling-slides.pdf — "Method of assigning static priorities to periodic processes." / "Highest frequency (smallest period) process gets the highest priority" / "Scheduler picks the process in closest to its deadline."
- SCHED_DEADLINE/EDF — MAZ-06 — "Earliest Deadline First (EDF)" (frase em paráfrase da ferramenta)
- CFS e árvore rubro-negra — https://docs.kernel.org/scheduler/sched-design-CFS.html — "CFS stands for “Completely Fair Scheduler,” and is the “desktop” process scheduler" / "CFS maintains a time-ordered rbtree, where all runnable tasks are sorted by the p->se.vruntime key." / "Nowadays, CFS is making room for EEVDF, for which documentation can be found in"
- EEVDF a partir do 6.6 — https://docs.kernel.org/scheduler/sched-eevdf.html — "began transitioning to EEVDF in version 6.6 (as a new option in 2024)," / "moving away from the earlier Completely Fair Scheduler (CFS)"
- Contas: `scripts-A/escalonador.py` (simulador FCFS, SJF, SRTF, RR, prioridade preemptiva e não preemptiva, com as convenções escritas no topo do arquivo) roda o exemplo do capítulo; `scripts-A/gantt_svg.py` gera o Gantt do capítulo a partir do simulador; `scripts-A/questoes_cap03.py` confere O022 a O026 e os distratores (saída em `questoes_cap03.saida.txt`).
- Prioridade e perfis (conferido em 22/12/2026): man7 nice(1) — "-20 (most favorable) to 19 (least favorable)" (no Linux, menor número = mais favorecido); Maziero cap. 6 usa o sentido oposto (valor maior = prioridade maior), e o capítulo diz as duas convenções. Exemplos de Maziero cap. 6: I/O-bound = "editores, compiladores e servidores de rede"; CPU-bound = "conversão de arquivos de vídeo" (o exemplo "compactar arquivo" saiu do capítulo).

## Divergências entre fontes (ensinadas no texto, sem questão que dependa de um só autor)

- Estados do processo: OSTEP usa running/ready/blocked (+ initial/final-zumbi); Maziero usa nova/pronta/executando/suspensa/terminada, e "suspensa" nele é o nosso "bloqueado"; no material da UWA, "Suspend" é o processo levado ao disco.
- SJF × SPN e SRTF × SRT × PSJF × STCF: nomes diferentes para os mesmos algoritmos (NYU, OSTEP, Maziero).
- "Tempo de execução": Maziero usa como sinônimo de tempo de vida (retorno); em outros textos é a duração do burst.
- Divisão por zero: "exceção" em Maziero; "fault" (uma classe de exceção) no material de Princeton.
- Linux: Maziero (cap. 6) descreve o CFS como escalonador; a documentação do kernel diz que desde o 6.6 o CFS dá lugar ao EEVDF.

## Conferência do revisor R1 (15/12/2026)

- Cooperativos (exemplos que estavam em paráfrase) — MAZ-06 — "Sistemas mais antigos, como o Windows 3.*, PalmOS 3 e MacOS 8 e 9 operavam de forma cooperativa."
- Linux e Windows no modelo 1:1 — MAZ-05 — "Este é o modelo mais frequente nos sistemas operacionais atuais, como o Windows NT e seus descendentes,"
- FreeBSD monolítico — MAZ-03 — "O sistema FreeBSD [McKusick and Neville-Neil, 2005] também usa um núcleo monolítico."
- Exonúcleo só em pesquisa (estava em paráfrase) — MAZ-03 — "Até o momento não existem exonúcleos em produtos comerciais"
- EEVDF a partir do 6.6 (reconferido) — https://docs.kernel.org/scheduler/sched-eevdf.html — "began transitioning to EEVDF in version 6.6 (as a new option in 2024),"


---

# Grupo B


Todas as páginas abaixo foram abertas com WebFetch nesta sessão (15/12/2026). O download direto (curl) de
pages.cs.wisc.edu e wiki.inf.ufpr.br foi recusado pelo proxy deste ambiente; por isso os trechos dos PDFs
vieram da extração do WebFetch (pedida "verbatim"). Trechos entre aspas, até ~120 caracteres.

Abreviações:
- OSTEP = https://pages.cs.wisc.edu/~remzi/OSTEP/<arquivo>.pdf
- MAZ-NN = Maziero, SOCM, https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-NN.pdf

## 04-sincronizacao-e-deadlock

- Condição de corrida — MAZ-10 — "são denominados condições de disputa, ou condições de corrida (do inglês race conditions)."
- Condição de corrida — OSTEP threads-intro.pdf — "the results depend on the timing of the code's execution."
- Contador vira 3 instruções; 50 + 2 incrementos dá 51 — OSTEP threads-intro.pdf — "should have resulted in the variable counter equal to 52."
- Seção crítica — MAZ-10 — "Os trechos de código que acessam dados compartilhados em cada tarefa são denominados seções críticas"
- Requisitos: exclusão mútua — MAZ-10 — "Exclusão mútua: somente uma tarefa pode estar dentro da seção crítica em cada instante."
- Requisitos: espera limitada — MAZ-10 — "garantido em um tempo finito, ou seja, não pode haver inanição."
- Requisitos: independência — MAZ-10 — "Independência de outras tarefas: a decisão sobre o uso de uma seção crítica deve"
- Requisitos: fatores físicos — MAZ-10 — "Independência de fatores físicos: a solução deve ser puramente lógica e não depender"
- Desabilitar interrupções — MAZ-10 — "Esta solução só funciona em sistemas monoprocessados;"
- Desabilitar interrupções (privilégio, multiprocessador) — OSTEP threads-locks.pdf — "the approach does not work on multiprocessors."
- Trava ingênua falha — MAZ-10 — "Seu grande defeito é que o teste da variável busy (na linha 5) e sua atribuição (na linha 6)"
- Trava ingênua falha — OSTEP threads-locks.pdf — "we can easily produce a case where both threads set the flag to 1"
- Peterson, 1981, duas tarefas — MAZ-10 — "Os algoritmos de Dekker e de Peterson foram desenvolvidos para garantir a exclusão mútua entre duas tarefas,"
- Peterson e hardware moderno — OSTEP threads-locks.pdf — "algorithms like the ones above don't work on modern hardware (due to relaxed memory consistency models)"
- TSL atômica — MAZ-10 — "Um exemplo de operação atômica simples é a instrução de máquina Test-and-Set Lock (TSL),"
- Espera ocupada — MAZ-10 — "O teste contínuo de uma condição é denominado espera ocupada"
- Spin lock não é justo — OSTEP threads-locks.pdf — "Simple spin locks (as discussed thus far) are not fair and may lead to starvation."
- Semáforo, Dijkstra 1965 — MAZ-11 — "Em 1965, o matemático holandês Edsger Dijkstra propôs o semáforo, um mecanismo de coordenação eficiente e flexível"
- down suspende, contador negativo — MAZ-11 — "se ele for negativo, a tarefa solicitante é adicionada à fila do semáforo (s.queue) e suspensa"
- up acorda a primeira da fila — MAZ-11 — "A primeira tarefa da fila s.queue é então devolvida à fila de tarefas prontas,"
- P e V — OSTEP threads-sema.pdf — "Historically, sem_wait() was called P() by Dijkstra and sem_post() called V()."
- Semáforo binário = trava — OSTEP threads-sema.pdf — "we sometimes call a semaphore used as a lock a binary semaphore."
- POSIX bloqueia em zero — https://man7.org/linux/man-pages/man3/sem_wait.3.html — "If the semaphore's value is greater than zero, then the decrement proceeds, and the function returns, immediately."
- Mutex — MAZ-11 — "uma versão simplificada de semáforos, na qual o contador só assume dois valores possíveis: livre (1) ou ocupado (0)."
- Monitor 1972 — MAZ-11 — "Em 1972, os cientistas Per Brinch Hansen e Charles Hoare definiram o conceito"
- Variável de condição, wait/signal — MAZ-11 — "Uma tarefa aguarda essa condição através do operador wait(c), ficando suspensa enquanto espera."
- wait libera a trava — OSTEP threads-cv.pdf — "The responsibility of wait() is to release the lock and put the calling thread to sleep (atomically);"
- Produtor-consumidor — MAZ-12 — "consiste em coordenar o acesso de tarefas (processos ou threads) a um buffer compartilhado com"
- Armadilha mutex antes de full/empty — OSTEP threads-sema.pdf — (resumo do WebFetch) consumidor segura o mutex bloqueado em full; o texto chama de "a classic deadlock."
- Leitores-escritores — MAZ-12 — "as leituras podem ser feitas em paralelo, pois não interferem umas com as outras"
- Inanição de escritores — OSTEP threads-sema.pdf — "it would be relatively easy for readers to starve writers."
- Filósofos — MAZ-12 — "um grupo de cinco filósofos chineses alterna suas vidas entre meditar e comer."
- Filósofos, ordem inversa do último — OSTEP threads-sema.pdf — "the last philosopher tries to grab right before left"
- Definição de impasse — MAZ-13 — "se encontra em um impasse se cada uma das tarefas aguarda um evento que somente outra tarefa do conjunto poderá"
- 4 condições — MAZ-13 — "Quatro condições fundamentais são necessárias para que os impasses possam ocorrer"
- 4 condições (nomes em inglês) — OSTEP threads-bugs.pdf — "No preemption: Resources (e.g., locks) cannot be forcibly removed from threads that are holding them."
- Grafo, várias instâncias — MAZ-13 — (WebFetch) ciclos "pode indicar a presença de um impasse, mas não garante sua existência"
- Prevenção: spool — MAZ-13 — "a técnica de spooling previne impasses envolvendo as impressoras"
- Prevenção: ordem global — MAZ-13 — "ordenar todos os recursos do sistema de acordo com uma ordem global única"
- Ignorar — MAZ-13 — "adotam a solução mais simples: ignorar o risco, na maioria das situações"
- Avestruz — https://cin.ufpe.br/~cagf/if677/2016-1/slides/11_deadlock.pdf — "Finge que o problema não existe" / "UNIX e Windows seguem esta abordagem"
- Banqueiro e estado seguro — MAZ-13 — "Um determinado estado é considerado seguro se, a partir dele, é possível concluir as tarefas pendentes."
- Necessidade = Máx − Aloc — https://www.comp.uems.br/~osvaldo/SO/ch7brDeadLock.pdf — "Ne [i,j] = Max[i,j] – Aloc [i,j]."
- Estado inseguro ≠ impasse — https://www.facom.ufu.br/~abdala/so/18_GSI018_6p.pdf — "Estado Inseguro ≠ Situação de Impasse!"
- Recuperação — MAZ-13 — "uma ou mais tarefas envolvidas no impasse são eliminadas, liberando seus recursos"
- Rollback — MAZ-13 — "uma ou mais tarefas envolvidas no impasse têm sua execução parcialmente desfeita"
- Detectar e recuperar — OSTEP threads-bugs.pdf — "to allow deadlocks to occasionally occur, and then take some action once such a deadlock has been detected."
- Livelock — OSTEP threads-bugs.pdf — "but progress is not being made, hence the name livelock."
- Inanição na recuperação — https://homepages.dcc.ufmg.br/~scampos/cursos/so/aulas/SO_aula09.pdf — "Se abortar sempre o mesmo => inanição"

Contas conferidas: scripts-B/cap04_contas.py (todas as intercalações do contador: só 51 ou 52; x=3 com +1 e ×2:
4, 6, 7, 8; semáforo; banqueiro do capítulo e da questão O035) e scripts-B/confere_questoes.py.

## 05-gerencia-de-memoria

- Endereço físico/lógico — MAZ-14 — "Endereços físicos (ou reais) são os endereços dos bytes de memória física do computador."
- MMU — MAZ-14 — "A MMU intercepta os endereços lógicos emitidos pelo processador e os traduz para os endereços físicos"
- MMU no chip — MAZ-14 — "Na maioria dos processadores atuais, a MMU se encontra integrada ao chip da própria CPU."
- Base e limite — MAZ-14 — "um registrador limite (L), que define o tamanho em bytes dessa partição."
- físico = lógico + base — OSTEP vm-mechanism.pdf — "physical address = virtual address + base"
- Relocação estática (loader) × dinâmica — OSTEP vm-mechanism.pdf — "this relocation of the address happens at runtime."
- Vinculação em compilação — MAZ-15 — "Na compilação: ao traduzir o código-fonte, o compilador escolhe as posições das variáveis na memória."
- Partições fixas/variáveis — MAZ-14 — "dividir a memória física em N partições, que podem ter tamanhos iguais ou distintos, fixos ou variáveis."
- Fragmentação externa — MAZ-16 — "Esse fenômeno se chama fragmentação externa, pois fragmenta a memória livre, fora das áreas alocadas."
- Fragmentação interna — MAZ-16 — "Esse desperdício de memória dentro da área alocada é denominado fragmentação interna"
- Desfragmentação — MAZ-16 — "Outra forma de tratar a fragmentação externa consiste em desfragmentar a memória periodicamente."
- Compactação é cara — OSTEP vm-segmentation.pdf — "compaction is expensive, as copying segments is memory-intensive"
- First-fit — MAZ-16 — "First-fit (primeiro encaixe): consiste em escolher a primeira área livre que satisfaça o pedido de alocação;"
- Best-fit — MAZ-16 — "Best-fit (melhor encaixe): consiste em escolher a menor área possível que possa receber a alocação,"
- Worst-fit — MAZ-16 — "Worst-fit (pior encaixe): consiste em escolher sempre a maior área livre possível, de"
- Next-fit — OSTEP vm-freespace.pdf — "keeps an extra pointer to the location within the list where one was looking last"
- Swapping / área de troca — MAZ-17 — "Com isso, partes ociosas da memória podem ser transferidas para um disco, liberando a memória RAM para outros usos."
- Páginas e quadros — MAZ-14 — "A memória física também é dividida em blocos de mesmo tamanho que as páginas, denominados quadros"
- Deslocamento = bits baixos — MAZ-14 — "os n bits menos significativos de cada endereço lógico definem a posição daquele endereço dentro da página"
- Tabela por processo — OSTEP vm-paging.pdf — "the operating system usually keeps a per-process data structure known as a page table."
- Paginação sem fragmentação externa — OSTEP vm-paging.pdf — "it does not lead to external fragmentation, as paging (by design) divides memory into fixed-sized units."
- Fragmentação interna (sobra no bloco) — OSTEP vm-mechanism.pdf — "This type of waste is usually called internal fragmentation."
- TLB — OSTEP vm-tlbs.pdf — "is simply a hardware cache of popular virtual-to-physical address translations"
- TLB associativa / taxa de acertos — MAZ-14 — "quanto maior a taxa de acertos do TLB (TLB hit ratio), melhor é o desempenho dos acessos à memória física."
- Fórmula do TEA usada — https://www.inf.ufrgs.br/~johann/sisop1/aula15.tlb.pdf — "a(ttlb + tram) + (1-a) x(ttlb + 2tram)"
- Fórmula alternativa (Maziero) — MAZ-14 — exemplo "tmédio = 51, 975ns" (0,95 × 0,5 + 0,05 × 30 + 50; conferido em cap05_contas.py)
- Multinível — MAZ-14 — "Quando uma tabela secundária não contiver entradas válidas, ela não precisa ser alocada;"
- Invertida — OSTEP vm-smalltables.pdf — "a single page table that has an entry for each physical page of the system."
- Invertida (busca lenta) — https://www.inf.ufrgs.br/~johann/sisop1/aula15.tlb.pdf — "Problema: cada vez que um processo quer acessar a memória, precisa fazer uma procura em toda a tabela."
- Segmentação [segmento:offset] — MAZ-14 — "os endereços lógicos gerados pelos processos são compostos por pares [segmento : offset],"
- Tabela de segmentos — MAZ-14 — "Essa tabela contém os valores de base e limite para cada segmento usado pelo processo,"
- Segmentation fault / proteção / compartilhamento — OSTEP vm-segmentation.pdf — "code sharing is common and still in use in systems today."
- Segmentação paginada (x86) — MAZ-14 — "os processadores Intel x86 permitem combinar a organização por segmentos"
- Híbrido segmentos + páginas — OSTEP vm-smalltables.pdf — "why not have one per logical segment?"

Contas conferidas: scripts-B/cap05_contas.py (base/limite, first/next/best/worst-fit, tradução 0x2ABC e 9000,
tabela de 2^20 entradas, TEA 140 e 122 ns, segmentação, fragmentação interna 962 e 940 bytes).

## 06-memoria-virtual

- Paginação sob demanda — MAZ-18 — "Esse procedimento é denominado paginação sob demanda (demand paging)."
- Paginação sob demanda — https://www.inf.ufrgs.br/~johann/sisop1/aula17.sobdemanda.pdf — "Carrega-se na RAM as páginas à medida que vão sendo usadas pelos processos."
- Bit de presença — OSTEP vm-beyondphys.pdf — "a new piece of information in each page-table entry, known as the present bit"
- Bits Present/Accessed/Dirty — MAZ-14 — "Dirty: este bit é ativado pela MMU após uma escrita na página, para informar que ela foi modificada"
- Page fault — OSTEP vm-beyondphys.pdf — "The act of accessing a page that is not in physical memory is commonly referred to as a page fault."
- Passos: achar quadro — OSTEP vm-beyondphys.pdf — "First, the OS must find a physical frame for the soon-to-be-faulted-in page to reside within"
- Passos: bloqueado na E/S — OSTEP vm-beyondphys.pdf — "Note that while the I/O is in flight, the process will be in the blocked state."
- Passos: atualizar e repetir — OSTEP vm-beyondphys.pdf — "the OS updates the page table and retries the instruction."
- Endereço inválido aborta — MAZ-17 — "O sistema operacional verifica se a página é válida, usando os flags de controle da tabela de páginas."
- TEA com faltas — https://www.inf.ufrgs.br/~johann/sisop1/aula17.sobdemanda.pdf — "(1-p)tacesso + ptpf"
- Ótimo — MAZ-17 — "aquela que ficará mais tempo sem ser usada pelos processos." e "este algoritmo não é implementável"
- FIFO — MAZ-17 — "Os números das páginas recém carregadas na memória são registrados no final da lista,"
- LRU — MAZ-17 — "a escolha recai sobre as páginas que estão na memória há mais tempo sem ser acessadas."
- Segunda chance — MAZ-17 — "voltando para o fim da fila com seu bit de referência ajustado para zero."
- Relógio — OSTEP vm-beyondphys-policy.pdf — "if the currently-pointed to page P has a use bit of 1 or 0."
- NRU classes — MAZ-17 — "00 (R = 0, M = 0): páginas que não foram referenciadas recentemente e cujo conteúdo não foi modificado."
- LFU/MFU — OSTEP vm-beyondphys-policy.pdf — "do not work well, as they ignore the locality most programs exhibit." (dito sobre MFU e MRU)
- Página suja custa gravação — OSTEP vm-beyondphys-policy.pdf — "if a page has been modified and is thus dirty, it must be written back to disk to evict it, which is expensive."
- Belady, cadeia clássica — OSTEP vm-beyondphys-policy.pdf — "1, 2, 3, 4, 1, 2, 5, 1, 2, 3, 4, 5" (com FIFO "it gets worse!")
- Belady 9 e 10 faltas — https://www.ic.unicamp.br/~islene/1s2006-mc514/memoria3/memoria3.pdf — "9 Page faults" / "10 Page faults"
- Propriedade de pilha do LRU — OSTEP vm-beyondphys-policy.pdf — "naturally includes the contents of a cache of size N."
- Global × local — https://www.inf.ufrgs.br/~johann/sisop1/aula19.substituindo.pdf — "Todas as páginas são consideradas como um pool" / "Para cada processo, se mantém um conjunto de frames"
- "Roubo" de quadros — mesma página UFRGS — "Acarretam no “roubo” de páginas de processos"
- Thrashing — https://www.inf.ufrgs.br/~johann/sisop1/aula19.substituindo.pdf — "Um processo que vive fazendo faltas de página é dito em “thrashing”."
- Thrashing e conjunto de trabalho — MAZ-17 — "No thrashing, a memória RAM não é suficiente para todos os processos ativos,"
- Suspender processos — MAZ-17 — "suspender em massa os processos ativos"
- Conjunto de trabalho — MAZ-17 — "O conjunto de páginas acessadas na história recente de um processo é chamado"
- Janela Δ — UFRGS aula19 — "As páginas que foram acessadas nas Δ últimas"
- Área de troca — MAZ-17 — "Por razões históricas, essa área de disco é geralmente denominada área de troca (swap area), embora armazene páginas."
- mkswap — https://man7.org/linux/man-pages/man8/mkswap.8.html — "mkswap sets up a Linux swap area on a device or in a file."
- swapon/swapoff — https://man7.org/linux/man-pages/man8/swapon.8.html — "swapoff disables swapping on the specified devices and files."
- /proc/swaps — https://man7.org/linux/man-pages/man5/proc_swaps.5.html — "Swap areas in use. See also swapon(8)."
- pagefile.sys na raiz — https://learn.microsoft.com/en-my/troubleshoot/windows-server/performance/ram-virtual-memory-pagefile-management — "stored in one or more files (Pagefile.sys files) in the root of a partition."
- Page file oculto e dump — https://learn.microsoft.com/windows/client-management/introduction-page-file — "A page file (also known as a "paging file") is an optional, hidden system file on a hard disk."

Comandos rodados neste contêiner (saída em scripts-B/cmd06_swap.txt): `cat /proc/swaps` (só cabeçalho),
`swapon --show` (nada, rc 0), `free -h` (Swap: 0B). Criar/ativar swap exige root: conferido só no man7.
Contagens de faltas: scripts-B/sim_paginas.py (OPT, FIFO, LRU, relógio), SVGs gerados por
scripts-B/gera_svg_quadros.py a partir do simulador; demais contas em scripts-B/cap06_contas.py e confere_questoes.py.

## Divergências entre fontes (tratadas no texto)

- Requisitos da seção crítica: Maziero usa "independência de outras tarefas" (+ "fatores físicos"); OSTEP/outros, "progresso".
- Semáforo: em Maziero o contador fica negativo (conta quem espera); no POSIX (sem_wait) bloqueia em zero.
- TEA com TLB: Maziero soma custo de acerto da TLB + custo extra do erro + RAM (51,975 ns); slides UFRGS usam h(tTLB+tRAM)+(1−h)(tTLB+2tRAM). O capítulo ensina a segunda e cita a primeira.
- "Algoritmo do avestruz": termo ausente em Maziero e OSTEP (falam em ignorar); aparece nos slides da UFPE.
- Recuperação por preempção de recursos: Maziero diz ser "de difícil aplicação"; outros listam como opção.
- Belady: Maziero ilustra com cadeia própria (22 → 24 faltas, 4 → 5 quadros); a cadeia clássica (9 → 10) vem de OSTEP/UNICAMP e do simulador.
- Relógio: a contagem depende da variante (R = 1 ao carregar, ponteiro avança após carregar); por isso não há questão de contagem do relógio.

## NÃO CONFERIDO

- RESOLVIDO em 22/12/2026: a glosa "paginação excessiva" para thrashing foi REMOVIDA do capítulo 6 (as fontes mantêm o termo em inglês).
- Swapping de processo inteiro (conferido pelo revisor R1, 15/12/2026) — MAZ-17 — "Swapping: consiste em mover um processo ocioso da memória RAM para um disco (swap-out)"
- RESOLVIDO em 22/12/2026: "na inicialização" foi REMOVIDO do capítulo 5; o texto diz só "tamanho fixo" (Maziero: partições fixas ou variáveis).


---

# Grupo C


Todas as páginas abaixo foram abertas com WebFetch nesta sessão (15/12/2026). Trechos literais curtos.
Contas: `scripts-C/*.py` (rodados com `python3 -I`, saídas em `*.saida.txt`).
Comandos: `scripts-C/*.sh` (rodados em /tmp/grupoC, sem sudo; saídas em `*.saida.txt`).
Observação: o contêiner roda como root; para testar o ponto de vista de usuário comum usei
`setpriv --reuid=65534` (usuário nobody), sem alterar nenhuma configuração do sistema.

## 07 — Sistemas de arquivos

- Atributos (dono, permissões) — https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-23.pdf — "identifica o usuário dono do arquivo, geralmente aquele que o criou"; "define que operações cada usuário do sistema pode efetuar sobre o arquivo"
- Atributos (nome, tamanho, datas) — https://lesandrop.github.io/site/teaching/SO/SO-16-InterfaceDoSistemaDeArquivos.pdf — "quantidade de dados que ele armazenada (bytes)" ; UFES aula 23 https://www.inf.ufes.br/~rgomes/so_fichiers/aula23.pdf — "dimensão, datas de criação, modificação e acesso, dono, autorizações de acesso"
- Tipo pela extensão — lesandrop SO-16 (acima) — "O SO usa a extensão para indicar o tipo do arquivo e o tipo de operações que podem ser feitas sobre ele"
- Letras de tipo do ls -l (-, d, l, b, c, p, s) — rodado: `scripts-C/cap07-tipos.sh` (a página do coreutils "What information is listed" lista os tipos, mas o texto obtido veio sem as letras).
- Acesso sequencial/direto/mapeado/indexado — Maziero cap. 23 (acima) — "No acesso sequencial, os dados são sempre lidos e/ou escritos em sequência"; "pode-se indicar a posição no arquivo onde cada leitura ou escrita deve ocorrer"
- Diretório nível único / dois níveis / árvore / grafo acíclico — lesandrop SO-16 — "Todos os arquivos ficam no mesmo diretório"; "Há uma estrutura de diretórios para cada usuário"; "Torna mais difícil a cooperação entre usuários"; "Não são permitidos ciclos (é um grafo acíclico)" ; UFES aula 23 — "Sistemas de Diretório em Nível Único"
- Link físico, contador, unlink, sem diretório, não cruza sistemas de arquivos — OSTEP cap. 39 https://pages.cs.wisc.edu/~remzi/OSTEP/file-intro.pdf — "only when the reference count reaches zero does the file system also free the inode"; "you can't create one to a directory (for fear that you will create a cycle in the directory tree)"; "inode numbers are only unique within a particular file system"
- Link simbólico é arquivo de outro tipo; referência pendente — OSTEP cap. 39 — "a symbolic link is actually a file itself, of a different type."; "they leave the possibility for what is known as a dangling reference"
- Soft link guarda o caminho — Maziero cap. 25 https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-25.pdf — "é implementado como um pequeno arquivo de texto contendo uma string com o caminho até o arquivo original"
- EXDEV e EPERM em link() — https://man7.org/linux/man-pages/man2/link.2.html — "oldpath and newpath are not on the same mounted filesystem."; "oldpath is a directory."
- Comportamento conferido rodando ln, ln -s, ls -lio, stat, rm, ln entre /dev/shm e /tmp, ln em diretório — `scripts-C/cap07-links.sh` (saída "Invalid cross-device link", "hard link not allowed for directory"). Contador de links de pasta (2, depois 3) — `cap07-tipos.sh` (frase saiu do capítulo por tamanho).
- Alocação contígua — Maziero cap. 24 https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-24.pdf — "o acesso sequencial aos dados do arquivo é rápido"; "o tamanho máximo de cada arquivo precisa ser conhecido no momento de sua criação"; "Outro problema desta estratégia é a fragmentação externa"
- Alocação encadeada — Maziero cap. 24 — "cada bloco do arquivo no disco contém dados do arquivo e também um ponteiro para o próximo bloco"; "o acesso aleatório ao arquivo fica muito prejudicado"
- FAT como encadeada com tabela — Maziero cap. 24 — "Essa tabela é denominada Tabela de Alocação de Arquivos (FAT - File Allocation Table)"; OSTEP cap. 40 https://pages.cs.wisc.edu/~remzi/OSTEP/file-implementation.pdf — "What we have described is the basic structure of what is known as the file allocation table"
- Indexada / i-node — Maziero cap. 24 — "O i-node de cada arquivo contém, além de seu índice de blocos, os principais atributos do mesmo"
- Extensões — Maziero cap. 24 — "cada arquivo é alocado no disco como um conjunto de grupos de blocos contíguos, denominados extensões"
- Ponteiros diretos/indiretos e conta 4144KB — OSTEP cap. 40 — "an inode may have some fixed number of direct pointers (e.g., 12), and a single indirect pointer"; "the file can grow to be (12 + 1024) · 4K or 4144KB."; "the triple indirect pointer"
- Contas do i-node (266 KiB, ~4 GiB, ~4 TiB), mapa de bits (32 MiB; 16 MiB na O069), limite FAT32 — `scripts-C/cap07-inode.py`
- Mapa de bits e lista de livres — Maziero cap. 24 — "cada bit representa um bloco lógico da partição, que pode estar livre ou ocupado"; "Essa abordagem é ineficiente, por exigir um acesso a disco para cada bloco livre requisitado"; OSTEP cap. 40 — "each bit is used to indicate whether the corresponding object/block is free (0) or in-use (1)."
- Journaling — Maziero cap. 24 — "registrar previamente as alterações que serão efetuadas em um registro"; "Usualmente o journaling se aplica somente aos metadados do sistema de arquivos"
- Modos do ext4 e padrão — https://docs.kernel.org/admin-guide/ext4.html — "All data are committed into the journal prior to being written into the main file system." (journal); "All data are forced directly out to the main file system prior to its metadata being committed to the journal." (ordered, marcado com (*) = padrão); "Data ordering is not preserved" (writeback); "extent format reduces metadata overhead"
- FAT32 4 GiB, exFAT/NTFS 2^64–1, ACL e journaling por sistema — https://learn.microsoft.com/en-us/windows/win32/fileio/filesystem-functionality-comparison — "4 GiB"; "2^64–1 bytes"; "Metadata-only journaling: Yes" (NTFS) / "No" (exFAT, FAT32); "Access control lists: Yes" (NTFS); "Hard links: Yes"/"Soft links: Yes" (NTFS)
- exFAT sucessor do FAT32, tamanho em 64 bits — https://learn.microsoft.com/windows/win32/fileio/exfat-specification — "The exFAT file system is the successor to FAT32 in the FAT family of file systems."; "uses 64 bits to describe file size"
- NTFS MFT — https://learn.microsoft.com/en-us/windows/win32/fileio/master-file-table — "There is at least one entry in the MFT for every file on an NTFS file system volume, including the MFT itself."
- NTFS log e ACL — https://learn.microsoft.com/windows-server/storage/file-server/ntfs-overview — "NTFS enhances reliability by maintaining a transaction-based log file and checkpoint information."; "NTFS enables you to assign detailed permissions to files and folders using Access Control Lists (ACLs)."
- XFS — https://docs.kernel.org/admin-guide/xfs.html — "XFS is a high performance journaling filesystem which originated on the SGI IRIX platform."; "is extent based"
- Btrfs — https://docs.kernel.org/filesystems/btrfs.html — "Btrfs is a copy on write filesystem for Linux"; "Writable snapshots"; "Checksums on data and metadata"; "Integrated multiple device support, with several raid algorithms"
- Montagem / ponto de montagem — OSTEP cap. 39 — "take an existing directory as a target mount point and essentially paste a new file system onto"; "mount unifies all file systems into one tree"; lesandrop SO-16 — "o SO recebe o nome do dispositivo e o ponto de montagem"
- fsck/chkdsk: chkdsk — ntfs-overview (acima) — "the `chkdsk` utility can scan and repair NTFS volumes"; fsck — https://man7.org/linux/man-pages/man8/fsck.8.html — "fsck is used to check and optionally repair one or more Linux filesystems." (conferido pelo revisor R2)

## 08 — Entrada/saída, discos e RAID

- Bloco × caractere — Maziero cap. 20 https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-20.pdf — "são aqueles cujas transferências de dados são sempre feitas byte por byte, em sequência"; "são feitas usando blocos de bytes de tamanho fixo"; UFRGS https://www.inf.ufrgs.br/~johann/sisop1/aula20.io.pdf — "Acessa-se blocos de bytes de uma vez;"
- Letras b/c no ls -l (/dev/vda, /dev/null) — rodado: `scripts-C/cap07-tipos.sh`
- Registradores status/comando/dados — OSTEP cap. 36 https://pages.cs.wisc.edu/~remzi/OSTEP/file-devices.pdf — "a status register"; "a command register"; "a data register"; Maziero cap. 19 https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-19.pdf — "cada dispositivo oferece um conjunto de registradores acessíveis através do barramento"
- Driver no núcleo — Maziero cap. 20 — "os drivers normalmente executam dentro do núcleo do sistema operacional, em modo privilegiado"
- Polling/PIO, espera ocupada — Maziero cap. 20 — "também chamada varredura, polling ou PIO – Programmed I/O"; "uma situação clássica de desperdício de recursos por espera ocupada"
- Interrupção — Maziero cap. 20 — "seu controlador irá gerar uma requisição de interrupção (IRq)"; OSTEP cap. 36 — "Interrupts thus allow for overlap of computation and I/O"
- DMA — OSTEP cap. 36 — "can orchestrate transfers between devices and main memory without much CPU intervention."; "When the DMA is complete, the DMA controller raises an interrupt"
- Buffer, cache, spooling — https://lesandrop.github.io/site/teaching/SO/SO-20-Sistemas%20de%20ES.pdf — "Um buffer é uma área de memória que armazena os dados que estão sendo transferidos"; "Um cache é uma região da memória rápida que mantém cópias de dados"; "Buffer pode manter a única cópia existente de um dado enquanto o cache mantém uma cópia"; "Um spool é um tipo de buffer que mantém saída para um dispositivo que não pode aceitar fluxos de dados intercalados"
- Camadas — Maziero cap. 20 — "o código do sistema operacional é estruturado em camadas"; UFRGS aula 20 — "Subsistema de E/S do Núcleo"; "Independência de dispositivos"; OSTEP cap. 36 — "issues block read and write requests to the generic block layer". A lista exata de 5 camadas é síntese minha dessas fontes (o capítulo avisa que os livros agrupam de jeitos diferentes).
- Trilha, setor 512 B, T_I/O, meia volta — OSTEP cap. 37 https://pages.cs.wisc.edu/~remzi/OSTEP/file-disks.pdf — "we call one such concentric circle a track"; "sectors (512-byte blocks)"; "T_I/O = T_seek + T_rotation + T_transfer"; "On average, the disk will encounter a half rotation"
- Cilindro, busca, latência — Maziero cap. 21 https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-21.pdf — "Cada face é dividida logicamente em trilhas (ou cilindros) e setores"; "o tempo necessário para a cabeça de leitura se posicionar sobre uma determinada trilha". A frase "o braço move todas as cabeças juntas" é apoio do conceito de cilindro, sem trecho literal conferido.
- Contas de tempo de acesso (13,2 ms; 13 ms) — `scripts-C/cap08-raid-tempo.py`
- SSD sem partes móveis, desgaste, wear leveling, TRIM — Maziero cap. 21 — "sem partes mecânicas móveis"; "Células flash SLC geralmente suportam cerca de 100.000 apagamentos"; "para informar a FTL sobre a liberação de blocos lógicos"
- FCFS, SSTF, SCAN, C-SCAN, LOOK, C-LOOK — Maziero cap. 21 — "consiste em atender as requisições na ordem da fila"; "sempre atender o pedido que está mais próximo da posição atual da cabeça de leitura"; "a cabeça de leitura varre o disco somente em um sentido"; "a cabeça do disco não avança até o final do disco"; OSTEP cap. 37 — "Requests to any other tracks would then be ignored completely by a pure SSTF approach."
- Totais do exemplo (642, 208, 332, 314, 391/192, 341/167) e das questões O074/O075 — simulador `scripts-C/cap08-disco.py`
- O074 (revisor R2): a fila original (…, 60, 120) tinha empate no SSTF (do 100, 80 e 120 a 20 cilindros), e desempatar para cima dava 250, que também era alternativa. Fila trocada para 30, 150, 80, 190, 60, 125, sem empate em nenhum passo: SSTF 230, FCFS 565, SCAN 268, LOOK 250, C-LOOK com salto 300 — `rev-R2/scripts/o074_novo.py` (o simulador confere que não há empate).
- RAID 0, 1, 4, 5, capacidade, XOR — OSTEP cap. 38 https://pages.cs.wisc.edu/~remzi/OSTEP/file-raid.pdf — "any disk failure will lead to data loss."; "our useful capacity for a RAID group is (N − 1) · B."; "the parity disk is a bottleneck"; "the parity block for each stripe is now rotated across the disks"; "RAID-10 (or RAID 1+0, stripe of mirrors)"; "RAID-01 (or RAID 0+1, mirror of stripes)"; "up to N/2 failures depending on which disks fail."
- RAID 5/6/10 mínimos, RAID não é backup — https://www.redhat.com/en/blog/raid-intro — "the array must include at least three disks"; "the minimum number of disks for a RAID 6 array goes up to four."; "RAID 10 requires at least four disks"; "RAID is not a backup."
- RAID 6 duas falhas — Maziero cap. 21 — "permite tolerar falhas simultâneas de até dois discos"
- Contas de RAID e XOR — `scripts-C/cap08-raid-tempo.py`
- LVM — https://man7.org/linux/man-pages/man8/lvm.8.html — "A Volume Group (VG) is a collection of one or more physical devices, each called a Physical Volume (PV)."; "A Logical Volume (LV) is a virtual block device"

## 09 — Linux: comandos e permissões

Todos os comandos de exemplo e de questão foram rodados: `cap09-texto.sh`, `cap09-permissoes.sh`, `cap09-processos.sh`, `cap09-pre-processos.sh`, `cap09-pre-umask.sh`, `cap09-questoes.sh`.
Precisam de root ou alterariam o sistema, então NÃO foram rodados (conferidos só no man7.org): `useradd`, `usermod`, `passwd`, `su`, `sudo`, `chown` para outro usuário, `chgrp`, `locate`.

- Prompt $ e # — https://www.gnu.org/software/bash/manual/html_node/Controlling-the-Prompt.html — "If the effective uid is 0, #, otherwise $."
- Redirecionamentos e ordem do 2>&1 — https://www.gnu.org/software/bash/manual/html_node/Redirections.html — "if it does exist it is truncated to zero size."; "directs only the standard output to file dirlist"; &> "semantically equivalent to" >word 2>&1
- Pipe — https://man7.org/linux/man-pages/man1/bash.1.html — "The standard output of command1 is connected via a pipe to the standard input of command2."
- Jobs, Ctrl-Z, bg, fg, %n — https://www.gnu.org/software/bash/manual/html_node/Job-Control-Basics.html — "Typing the suspend character (typically ‘^Z’, Control-Z) while a process is running stops that process."; "Job number n may be referred to as ‘%n’."
- head/tail — https://man7.org/linux/man-pages/man1/head.1.html — "Print the first 10 lines of each FILE to standard output."; https://man7.org/linux/man-pages/man1/tail.1.html — "output appended data as the file grows"
- less — https://man7.org/linux/man-pages/man1/less.1.html — "Search forward in the file for the N-th line containing the pattern."; "Exits less."
- grep — https://man7.org/linux/man-pages/man1/grep.1.html — "Invert the sense of matching, to select non-matching lines."; "Read all files under each directory, recursively"; "print a count of matching lines"
- wc — https://man7.org/linux/man-pages/man1/wc.1.html — "print the newline counts"; ordem "newline, word, character, byte, maximum line length"
- sort — https://man7.org/linux/man-pages/man1/sort.1.html — "compare according to string numerical value"; "reverse the result of comparisons"; "sort via a key"
- uniq — https://man7.org/linux/man-pages/man1/uniq.1.html — "'uniq' does not detect repeated lines unless they are adjacent."
- cut — https://man7.org/linux/man-pages/man1/cut.1.html — "use DELIM instead of TAB for field delimiter"
- find — https://man7.org/linux/man-pages/man1/find.1.html — "The + and - prefixes signify greater than and less than"; "File's data was last modified less than, more than or exactly n*24 hours ago."
- find -size arredonda para cima (revisor R2) — mesma URL — "bear in mind that the size is rounded up to the next unit."; "The former only matches empty files" (sobre -size -1M). Rodado: arquivo de 9.216 B casa com -size -10k; 9.217 B e 9.500 B não casam.
- locate — https://man7.org/linux/man-pages/man1/locate.1.html — "databases ... contain lists of files that were on the system when the databases were last updated" (trecho resumido pela ferramenta; frase inicial literal: "For each given pattern, locate searches one or more databases of file names")
- chmod 4º dígito, s, t — https://man7.org/linux/man-pages/man1/chmod.1.html — "The first digit selects the set user ID (4) and set group ID (2) and restricted deletion or sticky (1) attributes."
- SUID/SGID/sticky — https://www.gnu.org/software/coreutils/manual/html_node/Mode-Structure.html — "On execution, set the process’s effective user ID to that of the file."; "give files created in the directory the same group as the directory"; "this is commonly found on world-writable directories like /tmp."
- s/S, t/T — https://www.gnu.org/software/coreutils/manual/html_node/What-information-is-listed.html — "If the set-user-ID or set-group-ID bit is set but the corresponding executable bit is not set." (letras conferidas rodando chmod 4644 → -rwSr--r--, 1770 → T)
- umask — https://man7.org/linux/man-pages/man2/umask.2.html — "0666 & ~022 = 0644"; "The typical default value for the process umask is S_IWGRP | S_IWOTH (octal 022)." Contas 022/027/077/002 rodadas em `cap09-permissoes.sh`.
- chown — https://man7.org/linux/man-pages/man2/chown.2.html — "Only a privileged process (Linux: one with the CAP_CHOWN capability) may change the owner of a file."
- /etc/passwd — https://man7.org/linux/man-pages/man5/passwd.5.html — "name:password:UID:GID:GECOS:directory:shell"
- /etc/shadow — https://man7.org/linux/man-pages/man5/shadow.5.html — "This file must not be readable by regular users if password security is to be maintained."; "If the password field begins with an exclamation mark !, the password is locked."
- /etc/group — https://man7.org/linux/man-pages/man5/group.5.html — "group_name:password:GID:user_list"
- id — https://man7.org/linux/man-pages/man1/id.1.html — "Print user and group information for each specified USER"
- useradd — https://man7.org/linux/man-pages/man8/useradd.8.html — "Create the user's home directory if it does not exist."; "Indicate if a home directory should be created by default for new users."
- usermod -a/-G — https://man7.org/linux/man-pages/man8/usermod.8.html — "Add the user to the supplementary group(s). Use only with the -G option."; "If the user is currently a member of a group which is not listed, the user will be removed from the group."
- passwd — https://man7.org/linux/man-pages/man1/passwd.1.html — "The passwd command changes passwords for user accounts."; "Lock the password of the named account."
- su — https://man7.org/linux/man-pages/man1/su.1.html — "su allows commands to be run with a substitute user and group ID."; senha do destino: https://www.redhat.com/en/blog/difference-between-sudo-su — "you need the password for the user you are switching to."
- sudo — https://man7.org/linux/man-pages/man8/sudo.8.html — "allows a permitted user to execute a command as the superuser or another user, as specified by the security policy."; https://help.ubuntu.com/community/RootSudo — "it needs YOUR USER password, and not the root account password."; "sudo adds a log entry of the command(s) run"
- ps — https://man7.org/linux/man-pages/man1/ps.1.html — "To see every process on the system using BSD syntax"; "uninterruptible sleep (usually I/O)"; "stopped by job control signal"
- top — https://man7.org/linux/man-pages/man1/top.1.html — "The top program provides a dynamic real-time view of a running system."
- Sinais — https://man7.org/linux/man-pages/man7/signal.7.html — "The signals SIGKILL and SIGSTOP cannot be caught, blocked, or ignored."; tabela x86: SIGHUP 1, SIGINT 2, SIGKILL 9, SIGTERM 15, SIGCONT 18, SIGSTOP 19, SIGTSTP 20
- kill padrão TERM — https://man7.org/linux/man-pages/man1/kill.1.html — "If no signal is specified, the TERM signal is sent."
- nice — https://man7.org/linux/man-pages/man1/nice.1.html — "Niceness values range from -20 (most favorable to the process) to 19"; "add integer N to the niceness (default 10)"
- renice — https://man7.org/linux/man-pages/man1/renice.1.html — "an unprivileged user can only increase the "nice value""; conferido rodando como nobody (Permission denied ao baixar).
- nohup — https://man7.org/linux/man-pages/man1/nohup.1.html — "run a command immune to hangups, with output to a non-tty"; "append output to 'nohup.out' if possible"

## Divergências entre fontes (tratadas no texto, sem questão que dependa de um autor só)

- C-SCAN/C-LOOK: há quem some o salto de volta no deslocamento total (Maziero soma: C-SCAN 1945 no exemplo dele) e quem não some. O capítulo mostra os dois valores; as questões só usam FCFS, SSTF e SCAN.
- Maziero, cap. 21: o total do C-LOOK no exemplo dele aparece como 1.644, mas os deslocamentos listados somam 1.633 (meu simulador também dá 1.633). Na lista do LOOK aparece "467" no caminho, aparentemente erro de digitação; o total 1.257 bate com o simulador.
- RAID 1 com mais de 2 discos: OSTEP trata como pares espelhados (capacidade N·B/2); Maziero descreve conteúdo "replicado em dois ou mais discos" (capacidade de um disco). O capítulo e as questões usam só RAID 1 com 2 discos.
- Camadas de software de E/S: as fontes não dão uma lista única; o capítulo avisa.


---

# Grupo D


## 10 — Linux: administração

### FHS (o site refspecs.linuxfoundation.org devolveu página de bloqueio anti-robô; usei a edição atual da FHS 3.0 publicada pela freedesktop.org e o hier(7))
- Versão 3.0 da FHS — https://specifications.freedesktop.org/fhs/latest-single — "Version 3.0"
- /boot — mesma URL — "Static files of the boot loader"
- /dev — mesma URL — "Device files"
- /etc — mesma URL — "Host-specific system configuration"
- /opt — mesma URL — "Add-on application software packages"
- /run — mesma URL — "Data relevant to running processes"; "This directory contains system information data describing the system since it was booted."
- /srv — mesma URL — "Data for services provided by this system"
- /usr — mesma URL — "Secondary hierarchy"
- /var — mesma URL — "Variable data"
- /var/log — mesma URL — "This directory contains miscellaneous log files."
- /proc (anexo Linux 6.1.5) — mesma URL — "The proc filesystem is the de-facto standard Linux method for handling process and system information"
- /sys (anexo Linux 6.1.7) — mesma URL — "The sys filesystem is the location where information about devices, drivers, and some kernel features is exposed."
- hier(7) /proc — https://man7.org/linux/man-pages/man7/hier.7.html — "This is a mount point for the proc filesystem, which provides information about running processes and the kernel."
- hier(7) /usr — mesma URL — "It should hold only shareable, read-only data"

### Boot
- Firmware — https://www.freedesktop.org/software/systemd/man/latest/bootup.html — "Immediately after power-up, the system firmware will do minimal hardware initialization,"
- Carregador → kernel — mesma URL — "This boot loader will then invoke an OS kernel from disk (or the network)."
- initramfs — mesma URL — "Nowadays this is implemented as an "initramfs" — a compressed CPIO archive that the kernel extracts into a tmpfs."
- Passagem para o systemd — mesma URL — "the initrd hands over control to the host's system manager (such as systemd(1)) stored in the root file system"
- default.target — mesma URL — "Usually, default.target is simply an alias of graphical.target or multi-user.target,"
- PID 1 — https://docs.kernel.org/filesystems/ramfs-rootfs-initramfs.html — "the kernel checks to see if rootfs contains a file “init”, and if so it executes it as PID 1."
- Carregador de boot — https://www.gnu.org/software/grub/manual/grub/grub.html — "a boot loader is the first software program that runs when a computer starts."
- grub.cfg gerado — mesma URL — "typically automatically generated by grub-mkconfig"
- /etc/default/grub — mesma URL — "The file /etc/default/grub controls the operation of grub-mkconfig."
- GRUB em EFI — mesma URL — "PC EFI, PC coreboot, PowerPC, SPARC, and MIPS Lemote Yeeloong are all supported."

### systemd
- Tipos de unit — https://www.freedesktop.org/software/systemd/man/latest/systemd.unit.html — sufixos ".service", ".socket", ".device", ".mount", ".automount", ".swap", ".target", ".path", ".timer", ".slice", ".scope"
- Pastas — mesma URL — "/etc/systemd/system": "System units created by the administrator"; "/usr/lib/systemd/system": "System units installed by the distribution package manager"
- start — https://www.freedesktop.org/software/systemd/man/latest/systemctl.html — "Start (activate) one or more units specified on the command line."
- stop — mesma URL — "Stop (deactivate) one or more units specified on the command line."
- restart — mesma URL — "Stop and then start one or more units specified on the command line."
- reload — mesma URL — "Asks all units listed on the command line to reload their configuration."
- enable não inicia — mesma URL — "Note that this does not have the effect of also starting any of the units being enabled."
- get-default/set-default — mesma URL — "Return the default target to boot into." / "Set the default target to boot into."
- Runlevels × targets — https://man7.org/linux/man-pages/man8/runlevel.8.html — tabela: 0 "poweroff.target"; 1 "rescue.target"; "2, 3, 4" "multi-user.target"; 5 "graphical.target"; 6 "reboot.target"
- rescue = 1 — https://www.freedesktop.org/software/systemd/man/latest/systemd.special.html — "A short alias for this kernel command line option is "1", for compatibility with SysV."
- journalctl -u — https://www.freedesktop.org/software/systemd/man/latest/journalctl.html — "Show messages for the specified systemd unit UNIT"
- journalctl -f — mesma URL — "continuously print new entries as they are appended to the journal"
- journalctl -b — mesma URL — "Show messages from a specific boot."
- journalctl -p — mesma URL — "Filter output by message priorities or priority ranges."
- journalctl sem opção — mesma URL — "starting with the oldest entry collected."
- Timers — https://www.freedesktop.org/software/systemd/man/latest/systemd.timer.html — "A unit configuration file whose name ends in ".timer" encodes information about a timer controlled and supervised by systemd"
- systemctl rodado aqui: `systemctl --version` → "systemd 255"; `systemctl status` → "System has not been booted with systemd as init system (PID 1). Can't operate." (contêiner sem systemd; comandos conferidos só no manual)

### Logs
- rsyslogd — https://man7.org/linux/man-pages/man8/rsyslogd.8.html — "rsyslogd is a logging daemon."
- rsyslog.conf — mesma URL — "/etc/rsyslog.conf" "Default configuration file."

### Pacotes
- dpkg — https://man7.org/linux/man-pages/man1/dpkg.1.html — "dpkg is a medium-level tool to install, build, remove and manage Debian packages."
- apt como front-end — mesma URL — "The primary and more user-friendly front-end for dpkg as a CLI (command-line interface) is apt(8)"
- dpkg -i / -r / -P / -l / -L / -S — mesma URL — "Install the package." / "Remove an installed package." / "This removes everything, including conffiles," / "List packages matching given pattern." / "List files installed to your system from package-name." / "Search for a filename from installed packages."
- rpm -i / -U / -e / -qa / -ql / -qf — https://man7.org/linux/man-pages/man8/rpm.8.html — "Install new package(s) without considering upgrade scenarios." / "Install or upgrade package(s) to a newer version." / "Erase installed packages." / "Query all installed packages." / "List files in package." / "Query package owning installed FILE."
- DNF no RHEL 9 — https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/managing_software_with_the_dnf_tool/con_software-management-tools-in-red-hat-enterprise-linux-9_managing-software-with-the-dnf-tool — "in RHEL 9, yum is an alias for dnf which provides a certain level of compatibility with yum."
- dnf install/remove/search/info/list --installed — https://docs.redhat.com/en/documentation/red_hat_enterprise_linux/9/html/managing_software_with_the_dnf_tool/assembly_yum-commands-list_managing-software-with-the-dnf-tool — "dnf install package_name", "dnf remove package_name", "dnf search term", "dnf list --installed", "dnf info package_name"
- dnf upgrade / check-update — https://dnf.readthedocs.io/en/latest/command_ref.html — "Updates each package to the latest version that is both available and resolvable." / "Non-interactively checks if updates of the specified packages are available."
- apt (update/upgrade/install/remove/purge/search) — já ensinado e conferido na apostila 04; dpkg 1.22.6 e apt existem no contêiner (Ubuntu 24.04).

### Agendamento
- Campos do cron — https://man7.org/linux/man-pages/man5/crontab.5.html — "minute 0-59 / hour 0-23 / day of month 1-31 / month 1-12 / day of week 0-7 (0 or 7 is Sunday, or use names)"
- Passo — mesma URL — "Step values are also permitted after an asterisk," (exemplo "*/2")
- Dois campos de dia — mesma URL — "the command will be run when either field matches the current time."
- crontab -e/-l/-r — https://man7.org/linux/man-pages/man1/crontab.1.html — "Edits the current crontab using the editor specified by the VISUAL or EDITOR environment variables." / "Displays the current crontab on standard output." / "Removes the current crontab."
- at — https://manpages.debian.org/trixie/at/at.1.en.html — "at, batch, atq, atrm - queue, examine, or delete jobs for later execution" (man7.org/at.1 não abriu)
- crontab e at não existem no contêiner: horários conferidos no simulador scripts-D/cron_conferir.py, seguindo as regras do crontab(5).

### Discos e montagem
- mount — https://man7.org/linux/man-pages/man8/mount.8.html — "The mount command serves to attach the filesystem found on some device to the big file tree."
- umount — mesma URL — "Conversely, the umount(8) command will detach it again."
- fstab 6 campos — https://man7.org/linux/man-pages/man5/fstab.5.html — fs_spec "block special device, remote filesystem or filesystem image"; fs_file "the mount point (target)"; fs_vfstype "the type of the filesystem"; fs_mntops "the mount options"; fs_freq "used by dump(8)"; fs_passno "used by fsck(8) to determine the order in which filesystem checks are done at boot time."
- fs_passno — mesma URL — "The root filesystem should be specified with a fs_passno of 1." / "Other filesystems should have a fs_passno of 2." / "Defaults to zero (don’t check the filesystem) if not present."
- df — https://www.gnu.org/software/coreutils/manual/html_node/df-invocation.html — "df reports the amount of space used and available on file systems."
- du — https://www.gnu.org/software/coreutils/manual/html_node/du-invocation.html — "du reports the space needed to represent a set of files." / -s "Display only a total for each argument."
- lsblk — https://man7.org/linux/man-pages/man8/lsblk.8.html — "lsblk lists information about all available or the specified block devices."
- blkid — https://man7.org/linux/man-pages/man8/blkid.8.html — "attributes (tokens, NAME=value pairs) from the content metadata (e.g., LABEL or UUID fields)."
- Rodados aqui: df -h /, du -sh, lsblk, mount | head (saída em scripts-D/cap10-saida.txt). blkid sem root não mostrou nada útil.

### Rede (só administração)
- ip — https://man7.org/linux/man-pages/man8/ip.8.html — "ip - show / manipulate routing, network devices, interfaces and tunnels"; address "protocol (IP or IPv6) address on a device."; route "routing table entry."
- ss — https://man7.org/linux/man-pages/man8/ss.8.html — "ss is used to dump socket statistics. It allows showing information similar to netstat."; -t "Display TCP sockets."; -u "Display UDP sockets."; -l "Display only listening sockets"; -p "Show processes using sockets."; -n "Do not try to resolve service names."
- netstat obsoleto — https://man7.org/linux/man-pages/man8/netstat.8.html — "This program is mostly obsolete." "Replacement for netstat is ss." "Replacement for netstat -r is ip route."
- ifconfig — https://man7.org/linux/man-pages/man8/ifconfig.8.html — "Please use ip link command from iproute2 package to display link layer informations" (o manual não usa a palavra "obsoleto" para o ifconfig; o capítulo diz "antigo", sem citar "obsoleto")
- ip, ss, ifconfig e netstat não existem no contêiner: conferidos só no manual.

### Compactação
- gzip substitui o arquivo — https://www.gnu.org/software/gzip/manual/gzip.html — "Whenever possible, each file is replaced by one with the extension ‘.gz’"
- gzip -k — mesma URL — "Keep (don’t delete) input files during compression or decompression."
- gunzip — mesma URL — "gunzip takes a list of files on its command line and replaces each file whose name ends with ‘.gz’"
- tar -z — https://www.gnu.org/software/tar/manual/html_node/gzip.html — "Filter the archive through gzip."
- Rodados aqui (GNU tar 1.35, gzip): tar -czvf, tar -tzvf, tar -xzvf -C, gzip, gunzip, gzip -k (scripts-D/cap10-comandos.sh e cap10-saida.txt)

## 11 — Windows: administração (nada roda aqui; tudo conferido na Microsoft)

- Modo usuário × núcleo — https://learn.microsoft.com/en-us/windows-hardware/drivers/gettingstarted/user-mode-and-kernel-mode — "Applications operate in user mode. Core operating system components function in kernel mode."
- Espaço privado — mesma URL — "Since each application's virtual address space is private, one application can't modify another application's data."
- Núcleo compartilhado — mesma URL — "All code that runs in kernel mode shares a single virtual address space."
- Executivo — https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/ — "object management, memory management, process and thread management, input/output management, and configuration management."
- Kernel — mesma URL — "provides basic low-level operations such as scheduling threads or routing hardware interrupts."
- HAL — https://learn.microsoft.com/en-us/windows-hardware/drivers/kernel/windows-kernel-mode-hal-library — "Because this layer abstracts (hides) the low-level hardware details from drivers and the operating system, it's called the hardware abstraction layer (HAL)."
- Server Core — https://learn.microsoft.com/en-us/windows-server/administration/server-core/what-is-server-core — "a minimal installation option that's available when you deploy the Standard or Datacenter edition of Windows Server." / "there's no desktop in Server Core, by design." / "a smaller attack surface"
- Gerência do Server Core — mesma URL — "you manage Server Core remotely through the command line, PowerShell, a GUI tool like RSAT or Windows Admin Center."
- gpedit fora do Home — https://support.microsoft.com/en-us/help/13764 — "The Local Group Policy Editor is not availabe on Windows Home edition."
- BitLocker — https://learn.microsoft.com/en-us/windows/security/operating-system-security/data-protection/bitlocker/ — "BitLocker is a Windows security feature that provides encryption for entire volumes" ; edições: Windows Pro, Enterprise, Pro Education/SE, Education; "BitLocker provides maximum protection when used with a Trusted Platform Module (TPM)"
- Permissões padrão NTFS — https://learn.microsoft.com/en-gb/previous-versions/windows/it-pro/windows-server-2003/cc787794(v=ws.10) — "Folder permissions include Full Control, Modify, Read & Execute, List Folder Contents, Read, and Write."
- Herança e mover × copiar — https://learn.microsoft.com/en-us/troubleshoot/windows-client/windows-security/permissions-on-copying-moving-files — "By default, an object inherits permissions from its parent object, either at the time of creation or when it is copied or moved to its parent folder." / "The only exception to this rule occurs when you move an object to a different folder on the same volume. In this case, the original permissions are retained." / "When you copy or move an object to another volume, the object inherits the permissions of its new folder."
- Soma entre ACEs (vários grupos) — https://learn.microsoft.com/en-us/windows/win32/secauthz/how-dacls-control-access-to-an-object — "One or more access-allowed ACEs for trustees listed in the thread's access token explicitly grant all the requested access rights."
- Negação interrompe — mesma URL — "An access-denied ACE explicitly denies any of the requested access rights to one of the trustees"
- Descrições curtas das seis permissões padrão (conferido pelo revisor R2) — https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc732880(v=ws.10) — tabela "Special Permissions" × "Full Control | Modify | Read & Execute | List Folder Contents (folders only) | Read | Write": Modify marca "List Folder/Read Data", "Create Files/Write Data", "Traverse Folder/Execute File" e "Delete"; só Full Control marca "Change Permissions" e "Take Ownership"; Write marca "Create Files/Write Data", "Create Folders/Append Data", "Write Attributes", e não marca "List Folder/Read Data". Base da O103: negar Gravação não nega a leitura de dados que Modificar libera.
- Permissões especiais citadas — https://learn.microsoft.com/en-gb/previous-versions/windows/it-pro/windows-server-2003/cc787794(v=ws.10) — "Change Permissions: Allows or denies changing permissions of the file or folder" / "Take Ownership: Allows or denies taking ownership of the file or folder."
- Negação explícita primeiro — https://learn.microsoft.com/en-us/windows/win32/secauthz/order-of-aces-in-a-dacl — "All explicit ACEs are placed in a group before any inherited ACEs." / "Within the group of explicit ACEs, access-denied ACEs are placed before access-allowed ACEs."
- Compartilhamento × NTFS — https://learn.microsoft.com/en-au/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/cc754178(v=ws.10) — "Share permissions and NTFS permissions are independent in the sense that neither changes the other." / "The more restrictive permissions are then applied."
- Níveis de compartilhamento (Leitura, Alteração, Controle total) — mesma URL — usa "Grant Change permission", "Grant Read permission", "Full Control" (a página usa os nomes, sem definir cada um)
- Conta local — https://learn.microsoft.com/en-us/windows/security/identity-protection/access-control/local-accounts — "Local user and system accounts are defined locally on a device, and the device is the security authority."
- Convidado desabilitado — mesma URL — "By default, the Guest account is disabled and has a blank password."
- Administrador embutido — mesma URL — "Windows setup disables the built-in Administrator account and creates another local account that is a member of the Administrators group."
- Conta Microsoft — https://support.microsoft.com/topic/395203bf-9f1b-eb24-b042-5b8dae6c1d20 — "associated to an email address and password"; "settings and files can sync across various devices"
- Conta de domínio — https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/understanding-the-active-directory-logical-model — "Domain controllers that make up a domain are used to store user accounts and user credentials (such as passwords or certificates) securely."
- UAC — https://learn.microsoft.com/windows/security/application-security/application-control/user-account-control — "User Account Control (UAC) is a Windows security feature designed to protect the operating system from unauthorized changes." / "UAC triggers a consent prompt."
- Registro — https://learn.microsoft.com/en-us/troubleshoot/windows-server/performance/windows-registry-advanced-users — "A central hierarchical database" ; HKCU "Contains the root of the configuration information for the user who is currently logged on."; HKU "Contains all the actively loaded user profiles on the computer."; HKLM "Contains configuration information particular to the computer (for any user)."; HKCR "makes sure that the correct program opens when you open a file"; HKCC "Contains information about the hardware profile that is used by the local computer at system startup."
- HKCU dentro de HKU — mesma URL — "HKEY_CURRENT_USER is a subkey of HKEY_USERS."
- HKCR mescla — mesma URL — "The HKEY_CLASSES_ROOT key provides a view of the registry that merges the information from these two sources."
- Sigla HKCC (conferido em 22/12/2026): teste local no Windows 11, `reg query /?` lista "HKLM | HKCU | HKCR | HKU | HKCC" como abreviações aceitas pelo próprio reg.exe; a página de chaves predefinidas da Microsoft nomeia HKEY_CURRENT_CONFIG.
- Tipos de inicialização de serviço — https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/set-service — "Automatic - The service is started or was started by the operating system, at system start-up." / "AutomaticDelayedStart - Starts shortly after the system boots." / "Disabled - The service is disabled and cannot be started by a user or application." / "Manual - The service is started only manually, by a user, using the Service Control Manager, or by an application."
- services.msc (conferido em 22/12/2026): console existe e abre no Windows 11 (teste local); a página da Microsoft sobre integration services do Hyper-V também o cita.
- Logs do Visualizador de Eventos — https://learn.microsoft.com/id-id/previous-versions/windows/it-pro/windows-server-2008-R2-and-2008/dd349798(v=ws.10) — Application: "classified as error, warning, or information"; Security: "contains security-related events, which are called "audit events,""; System: "records system events that are sent by Windows and Windows system services"; Setup: "records events related to installing programs and services"
- eventvwr.msc — https://support.microsoft.com/en-us/help/13764 — "The Event Viewer is a Microsoft Management Console (MMC) snap-in that you can use to view and manage event logs."
- compmgmt.msc — mesma URL — "It includes tools for managing disks, services, devices, shared folders, and users"
- msconfig — mesma URL — "System Configuration is a system utility that allows you to troubleshoot issues with Windows startup."
- regedit — mesma URL — "The Registry Editor is a powerful tool used to view and modify the system registry."
- Gerenciamento de Disco — https://learn.microsoft.com/en-us/windows-server/storage/disk-management/overview-of-disk-management — "Disk Management is a system utility in Windows for advanced storage operations." / "Shrink a basic volume or partition" / "Change a drive letter or assign a new drive letter"
- diskmgmt.msc (conferido em 22/12/2026): console existe no Windows 11 (teste local); eventvwr.msc e compmgmt.msc também.
- ipconfig — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ipconfig — "Displays all current TCP/IP network configuration values" ; /all "Displays the full TCP/IP configuration for all adapters." ; /flushdns "Flushes and resets the contents of the DNS client resolver cache."
- ping — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/ping — "by sending Internet Control Message Protocol (ICMP) echo Request messages" ; /t "until interrupted" ; /n "The default is 4."
- tasklist — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/tasklist — "Displays a list of currently running processes on the local computer or on a remote computer."
- taskkill — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/taskkill — "Processes can be ended by process ID or image name." ; /f "Specifies that processes be forcefully ended." ; /t "Ends the specified process and any child processes started by it."
- sfc — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/sfc — "Scans and verifies the integrity of all protected system files and replaces incorrect versions with correct versions."
- chkdsk — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/chkdsk — "If used without parameters, chkdsk displays only the status of the volume and doesn't fix any errors." ; /f "Fixes errors on the disk." ; /r "Locates bad sectors and recovers readable information."
- gpupdate — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/gpupdate — "Updates Group Policy settings." ; /force "Reapplies all policy settings. By default, only policy settings that have changed are applied."
- net user — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/net-user — "allows you to add, modify, or delete user accounts" ; /add "Adds a new user account."
- PowerShell objetos e Verbo-Substantivo — https://learn.microsoft.com/powershell/scripting/discover-powershell — "it accepts and returns .NET objects, rather than text." / "The name of each cmdlet consists of a Verb-Noun pair. For example, Get-Process."
- Get-Help / Get-Command / Get-Member — mesma URL — "Get-Help. Invoking this command with the name of a command as an argument displays a help page"
- Verbos aprovados — https://learn.microsoft.com/powershell/module/microsoft.powershell.utility/get-verb — "It's recommended that PowerShell cmdlet and function names have the Verb-Noun format and include an approved verb."
- Get-Process — https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-process — "The Get-Process cmdlet gets the processes on a local computer."
- Get-Service + Where-Object — https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/get-service — "Get-Service | Where-Object {$_.Status -eq "Running"}"
- Stop-Process — https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.management/stop-process — "You can specify a process by process name or process ID (PID)" ; -Force "Stops the specified processes without prompting for confirmation."
- Política de execução — https://learn.microsoft.com/powershell/module/microsoft.powershell.security/set-executionpolicy — "Restricted. Doesn't load configuration files or run scripts. The default execution policy for Windows client computers." / "RemoteSigned. Requires that all scripts and configuration files downloaded from the Internet are signed by a trusted publisher. The default execution policy for Windows server computers." / "AllSigned. Requires that all scripts and configuration files are signed by a trusted publisher" / "Bypass. Nothing is blocked and there are no warnings or prompts." / "Beginning in PowerShell 6.0 for non-Windows computers, the default execution policy is Unrestricted"
- (about_Execution_Policies não abriu; usei a página do Set-ExecutionPolicy)
- Floresta — https://learn.microsoft.com/en-us/windows-server/identity/ad-ds/plan/understanding-the-active-directory-logical-model — "A forest is a collection of one or more Active Directory domains that share a common logical structure, directory schema" ; continuação (revisor R2): "directory configuration (site and replication information), and global catalog (forest-wide search capabilities)."
- Domínio — mesma URL — "A domain is a partition in an Active Directory forest."
- UO — mesma URL — "OUs are used to group objects for administrative purposes such as the application of Group Policy or delegation of authority."
- Controlador de domínio — mesma URL — "Domain controllers provide authentication services for users"
- Árvore — https://learn.microsoft.com/de-de/previous-versions/windows/it-pro/windows-server-2003/cc759073(v=ws.10) — "A domain tree represents a unique DNS namespace: it has a single root domain, known as the tree root domain"
- Floresta como limite — https://learn.microsoft.com/nl-nl/windows-server/identity/ad-ds/plan/appendix-a--reviewing-key-ad-ds-terms — (em holandês) "Elk forest is één exemplaar van de map en definieert een beveiligingsgrens."
- Ordem LSDOU — https://learn.microsoft.com/en-us/previous-versions/windows/desktop/policy/group-policy-hierarchy — "The local GPO is applied." / "GPOs linked to sites are applied." / "GPOs linked to domains are applied." / "GPOs linked to organizational units are applied."
- Quem vence — mesma URL — "when policy is applied, it overwrites policy that was applied earlier."
- Windows Update — https://learn.microsoft.com/windows/deployment/update/get-started-updates-channels-tools — feature updates "Released annually" ; quality updates "Provide security and reliability fixes" e "Released on the second Tuesday of each month ("Patch Tuesday")"
- WSUS — mesma URL — "Windows Server Update Services (WSUS) provides extensive control over updates and is natively available in the Windows Server operating system."
- Edições Home/Pro/Enterprise: só o que as páginas acima confirmam (gpedit ausente no Home, confirmado de novo em 22/12/2026 no Windows 11 Home; BitLocker no Pro/Enterprise/Education). Comparação geral de edições: NÃO CONFERIDO além disso.

## 12 — Virtualização e contêineres (Docker e Kubernetes não rodam aqui; tudo conferido na documentação)

- Tipo 1 nativo (Maziero, UFPR, cap. 32) — https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-32.pdf — "executa diretamente sobre o hardware do computador real, sem um sistema operacional subjacente." (exemplos: "o IBM OS/370, o VMware ESX Server e o ambiente Xen.")
- Tipo 2 convidado (Maziero) — mesma URL — "executa como um processo normal (ou um componente de núcleo) de um sistema operacional nativo subjacente" (exemplos: "o VMware Workstation, o KVM e o VirtualBox.")
- Tipo 1 e 2 (Red Hat) — https://www.redhat.com/en/topics/virtualization/what-is-a-hypervisor — "KVM, Microsoft Hyper-V, and VMware vSphere are examples of a type 1 hypervisor." / "VMware Workstation and Oracle VirtualBox are examples of a type 2 hypervisor."
- DIVERGÊNCIA: KVM é tipo 1 para a Red Hat e tipo II para Maziero. O capítulo ensina as duas visões; nenhuma questão depende disso.
- KVM no kernel — https://www.redhat.com/en/topics/virtualization/what-is-KVM — "an open source virtualization technology that turns Linux into a hypervisor." / "KVM was announced in 2006 and merged into the Linux kernel a year later."
- Xen tipo 1 — https://xenproject.org/projects/hypervisor/ — "Xen is an open-source type-1 hypervisor." / "Xen runs directly on the hardware."
- VirtualBox tipo 2 — https://docs.oracle.com/en/virtualization/virtualbox/7.1/user/Introduction.html — "Oracle VirtualBox is a so-called hosted hypervisor, sometimes referred to as a type 2 hypervisor."
- Snapshot — mesma URL — "With snapshots, you can save a particular state of a virtual machine for later use. At any later time, you can revert to that state"
- Clone completo × vinculado — mesma URL — "Full Clone: Copies all dependent disk images to the new VM folder. A full clone can operate fully without the source VM." / "Linked Clone: Creates new differencing disk images based on the source VM disk images."
- Hyper-V — https://learn.microsoft.com/en-us/virtualization/hyper-v-on-windows/reference/hyper-v-architecture — "The Microsoft hypervisor must have at least one parent, or root, partition, running Windows." / "The root partition then creates the child partitions which host the guest operating systems."
- Intel VT e AMD-V — mesma URL — "Hyper-V requires a processor that includes hardware assisted virtualization, such as is provided with Intel VT or AMD Virtualization (AMD-V) technology."
- Nome VT-x — https://edc.intel.com/content/www/us/en/design/platforms/core-processor-series-3-datasheet-volume-1-of-2/intel-virtualization-technology-intel-vt-for-intel-64-and-intel-archit/ — títulos de seção "Intel® VT-x Objectives" e "Intel® VT-x Key Features" (corpo da página não abriu)
- Virtualização completa (Maziero, cap. 33) — https://wiki.inf.ufpr.br/maziero/lib/exe/fetch.php?media=socm:socm-texto-33.pdf — "A virtualização de hardware (ou virtualização completa) permite executar um sistema operacional e/ou"
- Paravirtualização — mesma URL — "a paravirtualização, que se baseia em reescrever parte do sistema convidado para não usar essas"
- Suporte de hardware — mesma URL — "incorporaram um suporte básico à virtualização em seus processadores, através das tecnologias IVT"
- Migração (Maziero) — mesma URL — "Na migração, uma máquina virtual e seu sistema convidado são transferidos através da rede de um"
- Migração ao vivo — https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/manage/live-migration-overview — "It allows you to transparently move running Virtual Machines from one Hyper-V host to another without perceived downtime."
- Contêineres no Maziero — socm-texto-32.pdf — "o espaço de usuário do sistema operacional é dividido em áreas isoladas denominadas domínios ou contêineres."
- Contêiner compartilha o kernel — https://docs.docker.com/get-started/docker-overview/ — "every container on a machine shares that machine's kernel." / "A container is an ordinary process on your computer, such as a Node.js server, that runs in isolation."
- Imagem — mesma URL — "An image is a package of everything a container needs to start."
- Docker Hub — mesma URL — "Docker Hub (docker.io) is Docker's public registry and the default one."
- Namespaces e cgroups no Docker — https://docs.docker.com/engine/security/ — "Namespaces provide the first and most straightforward form of isolation." / "They implement resource accounting and limiting."
- Tipos de namespace — https://man7.org/linux/man-pages/man7/namespaces.7.html — "A namespace wraps a global system resource in an abstraction that makes it appear to the processes" ; tipos Cgroup, IPC, Network, Mount, PID, Time, User, UTS
- cgroups — https://man7.org/linux/man-pages/man7/cgroups.7.html — "Control groups, usually referred to as cgroups, are a Linux kernel feature which allow processes to be organized"
- Camadas — https://docs.docker.com/get-started/docker-concepts/building-images/understanding-image-layers/ — "It’s an ordered stack of layers, each one a set of filesystem changes: files added, changed, or deleted." / "two identical layers are the same layer, stored once." / "When Docker starts a container, it adds a thin writable layer on top of the image’s layers"
- FROM — https://docs.docker.com/reference/dockerfile/ — "The FROM instruction initializes a new build stage and sets the base image for subsequent instructions."
- RUN — mesma URL — "The RUN instruction will execute any commands to create a new layer on top of the current image."
- COPY — mesma URL — "The COPY instruction copies new files or directories from <src>."
- CMD — mesma URL — "If you list more than one CMD, only the last one takes effect." / "CMD will be overridden when running the container with alternative arguments."
- ENTRYPOINT — mesma URL — "An ENTRYPOINT allows you to configure a container that will run as an executable."
- EXPOSE — mesma URL — "The EXPOSE instruction doesn't actually publish the port."
- WORKDIR aparece no exemplo de Dockerfile sem explicação (instrução da mesma referência; não cobrada).
- docker run -d/-p/--name/-v/-i/-t/--rm — https://docs.docker.com/reference/cli/docker/container/run/ — "Run container in background and print container ID" / "Publish a container's port(s) to the host" / "Keep STDIN open even if not attached" / "Allocate a pseudo-TTY" / "Automatically remove the container and its associated anonymous volumes when it exits"
- Ordem hospedeiro:contêiner no -p — mesma URL — "This binds port 8080 of the container to TCP port 80 on 127.0.0.1 of the host." (exemplo "-p 127.0.0.1:80:8080/tcp")
- docker ps -a — https://docs.docker.com/reference/cli/docker/container/ls/ — "Show all containers (default shows just running)"
- docker images — https://docs.docker.com/reference/cli/docker/image/ls/ — "The default docker images will show all top level images, their repository and tags, and their size."
- docker stop — https://docs.docker.com/reference/cli/docker/container/stop/ — "The main process inside the container will receive SIGTERM, and after a grace period, SIGKILL."
- docker rm / -f — https://docs.docker.com/reference/cli/docker/container/rm/ — "Remove one or more containers" / "Force the removal of a running container (uses SIGKILL)"
- docker exec -it — https://docs.docker.com/reference/cli/docker/container/exec/ — "The docker exec command runs a new command in a running container." (exemplo "docker exec -it mycontainer sh")
- docker build -t — https://docs.docker.com/reference/cli/docker/buildx/build/ — -t "Image identifier (format: [registry/]repository[:tag])"; docker build é alias de docker buildx build
- Volumes — https://docs.docker.com/engine/storage/volumes/ — "Volumes are persistent data stores for containers, created and managed by Docker." / "the data is persisted even if the container using it is removed."
- Compose — https://docs.docker.com/compose/ — "Docker Compose is a tool for defining and running multi-container applications." (a página não cita o comando docker compose up; o capítulo não o cita)
- Pod — https://kubernetes.io/docs/concepts/workloads/pods/ — "Pods are the smallest deployable units of computing that you can create and manage in Kubernetes." / "a group of one or more containers, with shared storage and network resources"
- Cluster — https://kubernetes.io/docs/concepts/overview/components/ — "A Kubernetes cluster consists of a control plane and one or more worker nodes."
- kubelet — mesma URL — "Ensures that Pods are running, including their containers."
- kube-apiserver — mesma URL — "The core component server that exposes the Kubernetes HTTP API."
- etcd — mesma URL — "Consistent and highly-available key value store for all API server data."
- kube-scheduler — mesma URL — "Looks for Pods not yet bound to a node, and assigns each Pod to a suitable node."
- Deployment — https://kubernetes.io/docs/concepts/workloads/controllers/deployment/ — "A Deployment manages a set of Pods to run an application workload, usually one that doesn't maintain state."
- Service — https://kubernetes.io/docs/concepts/services-networking/service/ — "Expose an application running in your cluster behind a single outward-facing endpoint, even when the workload is split across multiple backends."
- IaaS/PaaS/SaaS: só frase de ligação; tema conferido na apostila 04.

## Conferências locais (scripts-D/)
- cap10-comandos.sh / cap10-saida.txt: tar -czvf, -tzvf, -xzvf -C; gzip (original some), gunzip, gzip -k; du -sh; df -h; lsblk; mount; systemctl --version (rodados em /tmp/grupoD, Ubuntu 24.04). Base de O100.
- cron_conferir.py / cron_saida.txt: simulador das regras do crontab(5); */15 8-18 * * 1-5 = 44 execuções por dia útil, última 18h45 (O096 e exemplo do capítulo); linhas de O097; 30 4 1,15 * 5 (regra do "ou").
- ntfs_conferir.py / ntfs_saida.txt: avaliação de ACL na ordem canônica (O103: Maria lê, executa e exclui, não grava) e interseção compartilhamento × NTFS (O101: Leitura).
- tail -f: `tail --help` local mostra "-f, --follow[={name|descriptor}]" e "output appended data as the file grows".
- extrair_svg.py: extrai os SVG para png-D/ (renderizados com soffice e olhados).
- gerar_q.py: gera q-D.json e confere posições da certa e alternativa mais longa.

## Capítulos 13 a 16 (completar pelo edital PGE-RS 2021, Fundatec, Analista de Informática)

Consultas em 16/12/2026. "Doutrina" marca o que está no texto como conhecimento comum da área, sem trecho literal aberto nesta sessão.

### Capítulo 13: sistemas operacionais de rede e Windows Server
- SO de rede × SO distribuído — UFPE, https://www.cin.ufpe.br/~fjclf/if677/aulas/09_SistemasDistribuidos.pdf — "Coleção de computadores, cada um executando seu próprio sistema operacional" / "Trabalham juntos para tornar os serviços e recursos de uns disponíveis aos outros" / "Tentam manter visão única e global dos recursos gerenciados".
- Server Core — https://learn.microsoft.com/en-us/windows-server/administration/server-core/what-is-server-core — "minimal installation option" disponível nas edições "Standard or Datacenter" / "smaller disk footprint, and therefore a smaller attack surface" / "no desktop in Server Core, by design" / gerenciado "remotely through the command line, PowerShell, a GUI tool like RSAT or Windows Admin Center" / o Server Manager não roda no Server Core.
- Windows Server (conferido em 22/12/2026): licenciamento — microsoft.com/licensing/guidance/Windows-Server-2025: Standard 2 OSEs, Datacenter ilimitados (por licenciamento dos núcleos físicos); sconfig e Server Core (learn.microsoft.com/windows-server/administration/server-core); RDP na porta 3389 por padrão (learn.microsoft.com, "change the listening port for Remote Desktop"); `mstsc /admin` e no máximo 2 sessões administrativas: só blog da Microsoft de 2008, NÃO CONFERIDO no texto do Windows Server 2025 (o capítulo avisa). Grupo de trabalho × domínio, tabela de funções, função × recurso, Install-WindowsFeature e NetWare histórico: conhecimento comum da área (doutrina), sem trecho literal. vMotion/ESXi: páginas da Broadcom/VMware renderizadas por JavaScript, NÃO VERIFICADO; por isso vMotion ficou fora do capítulo 12.

### Capítulo 14: discos no Windows e diagnóstico
- Discos básicos e dinâmicos — https://learn.microsoft.com/en-us/windows/win32/fileio/basic-and-dynamic-disks — definição de disco básico (partições primárias, estendidas e unidades lógicas) e de disco dinâmico (volumes simples, distribuídos, espelhados, faixas e RAID-5); MBR com até quatro partições primárias (ou três e uma estendida); GPT com até 128 partições; discos dinâmicos marcados como obsoletos, com indicação de Storage Spaces.
- sfc — https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/sfc — "Scans and verifies the integrity of all protected system files and replaces incorrect versions with correct versions" e a opção /scannow.
- Discos e diagnóstico (conferido em 22/12/2026): MBR ~2,2 TB (32 bits, setores de 512 bytes; Microsoft KB 2581408); GPT acima de 2 TB, até 128 partições primárias, cópia replicada e CRC; em PC com UEFI o disco do Windows precisa ser GPT; Windows 11 exige firmware UEFI (learn.microsoft.com, requisitos); chkdsk sem parâmetros só mostra estado, /r inclui /f; netstat -o mostra o PID; defrag em SSD envia retrim (TRIM); exFAT sem ACL e sem journaling, FAT32 até 4 GiB (comparação de sistemas de arquivos da Microsoft). Regras de conversão básico/dinâmico, diskpart, taskmgr/resmon/perfmon, DISM, modo de segurança, ferramentas de rede e roteiro de diagnóstico: doutrina, sem trecho literal.

### Capítulo 15: shell scripts
- Bash 5.2.21, saída local de `help test`: -d, -e, -f, -r, -w, -x, -z, -n e os comparadores -eq, -ne, -lt, -le, -gt, -ge.
- Bash 5.2.21, saída local de `help for`, `help case`, `help if` e `help while`: linhas de sintaxe usadas nas tabelas e no diagrama.
- Testes no terminal (16/12/2026): $0, $#, $@, $? e $$; o script backup.sh do capítulo (ramo de uso com saída 1 sem argumento) e a saída dos exemplos de for, while e case.
- Scripts (conferido em 22/12/2026): manual do Bash em gnu.org (texto completo baixado): $#, $?, $$, $0, testes -d/-e/-f/-z, -eq…, &&/||, case/esac, aspas simples, linha "#!"; "largely compatible with sh". PowerShell (learn.microsoft.com, about_Comparison_Operators, about_Automatic_Variables, about_Functions, about_Execution_Policies): operadores sem distinção de maiúsculas (-ceq distingue), $? e $LASTEXITCODE, param(), .ps1, política Restricted por padrão. Exemplo .ps1 rodado no Windows PowerShell 5.1 em 22/12/2026. cron: já conferido no capítulo 10.
- A página do manual do bash no gnu.org não abriu nesta sessão; por isso a conferência foi feita com o `help` do próprio bash.

### Capítulo 16: Android
- Arquitetura — https://developer.android.com/guide/platform — "The foundation of the Android platform is the Linux kernel." / a HAL "provides standard interfaces that expose device hardware capabilities to the higher-level Java API framework." / "each app runs in its own process and with its own instance of the Android Runtime (ART)" / DEX "a bytecode format designed specifically for Android" / bibliotecas nativas em C e C++ / Java API framework / apps do sistema.
- Componentes e segurança — https://developer.android.com/guide/components/fundamentals — activity "the entry point for interacting with the user. It represents a single screen with a user interface." / service "a general-purpose entry point for keeping an app running in the background" / broadcast receiver e "system-wide broadcast announcements" / content provider "manages a shared set of app data" / "An asynchronous message called an intent activates three of the four component types: activities, services, and broadcast receivers." / papel do manifesto / "multi-user Linux system in which each app is a different user" / ID de usuário Linux único por app / "Each process has its own virtual machine (VM)" / "principle of least privilege".
- Android (conferido em 22/12/2026): developer.android.com — ART no Android 5.0 (API 21) em diante; permissões em tempo de execução desde o Android 6.0 (API 23); "Kotlin-first"; AAB "is a publishing format" e o APK precisa ser assinado; callbacks do ciclo de vida da Activity; recriação em mudança de configuração; source.android.com — Android Security Bulletins mensais ("Monthly device updates") e Play Protect verificando apps "from other sources"; criptografia de arquivos. adb: doutrina.


## Versões e novidades conferidas em 22/12/2026

- Kernel Linux: mainline 7.4 (20/12/2026), estável 7.3.10, longterm 6.18/6.12/6.6 (kernel.org/releases.json). Escalonador: docs.kernel.org/scheduler/sched-eevdf.html — "began transitioning to EEVDF in version 6.6"; a página do CFS diz "CFS is making room for EEVDF".
- Docker Engine: 29.10.2 (10/12/2026). Windows Server 2025 (licenciamento acima). VirtualBox 7.1 (manual: "hosted hypervisor" = tipo 2; modos NAT, NAT Network, Bridged, Internal, Host-only; Guest Additions; imagens VDI/VMDK/VHD/HDD). Red Hat (O que é um hipervisor): VMware ESXi/vSphere = tipo 1; Workstation e VirtualBox = tipo 2. XCP-ng = tipo 1 (apostila 15, cap. 2).
- Novas seções do passo 2: capítulo 12 "VMware, VirtualBox e XCP-ng" (edital Câmara POA); capítulo 15 "Scripts no PowerShell". Estas duas seções ainda não têm questão própria no banco (não mudei ids nem a ordem; ver REVISAO.md).
- NÃO VERIFICADO: UDP 3389 do RDP; ano "1972" do monitor (mantido como atribuição de Maziero); texto literal de vMotion/ESXi.

## Questões novas e complemento (22/12/2026)

- O157 a O162 (PowerShell, cap. 15): fontes já registradas (learn.microsoft.com, about_*). Capítulo não alterado.
- O163 a O167 (VMware/VirtualBox, cap. 12): fontes já registradas e manual do VirtualBox 7.1, "Virtual Networking" — https://docs.oracle.com/en/virtualization/virtualbox/7.1/user/networkingdetails.html — "the virtual machine is invisible and unreachable from the outside internet. You cannot run a server this way unless you set up port forwarding" (NAT); rede interna "visible to selected virtual machines, but not to applications running on the host or to the outside world".

## Correções da auditoria (22/12/2026)

Páginas baixadas e lidas em 22/12/2026 (texto da página, buscado por termo). Trechos literais entre aspas.

### WSL e WSUS (capítulo 11; O177 a O180)
- https://learn.microsoft.com/en-us/windows/wsl/about: "allows you to run a Linux environment on your Windows machine, without the need for a separate virtual machine or dual booting"; "WSL 2 is the default distro type"; "run a Linux kernel inside of a lightweight utility virtual machine (VM)".
- https://learn.microsoft.com/en-us/windows/wsl/compare-versions: "WSL 1 used a translation layer"; "WSL 2 uses a Network Address Translation (NAT) service".
- https://learn.microsoft.com/en-us/windows/wsl/install: "wsl --install"; "wsl --list --online"; "wsl --set-version Ubuntu 2"; distribuição padrão Ubuntu.
- https://learn.microsoft.com/en-us/windows-server/administration/windows-server-update-services/get-started/windows-server-update-services-wsus: "at least one WSUS server on your network must be able to connect to Microsoft Update"; "is called an upstream server"; "Secure hash algorithm 256-bit (SHA-256)"; "Windows Update Agent (WUA)"; "Windows PowerShell cmdlets"; "WSUS is deprecated".
- https://learn.microsoft.com/en-us/windows-server/administration/windows-server-update-services/plan/plan-your-wsus-deployment: modos Autonomous (padrão) e Replica; servidor desconectado (exportar/importar); WID ou SQL Server; portas 80/443 (sincronização) e 8530/8531 (clientes); "Local storage of update files is the default option".
- https://learn.microsoft.com/en-us/windows-server/get-started/removed-deprecated-features-windows-server: "Windows Server 2028 removes the WSUS server role".

### Windows 8 e 10, PowerShell, MMC, dispositivos, rede e firewall (capítulo 11; O135, O181, O182)
- https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-8.1-and-8/hh857623(v=ws.11): "Client Hyper-V ... was introduced in Windows 8".
- https://learn.microsoft.com/en-us/windows-server/virtualization/hyper-v/get-started/install-hyper-v: "The Hyper-V role can't be installed on Windows 10 Home or Windows 11 Home."
- https://support.microsoft.com/en-us/windows/experience/configure-multiple-desktops-in-windows: Task View, Windows + Tab.
- https://learn.microsoft.com/en-us/lifecycle/products/windows-81 e .../windows-10-home-and-pro: fim do suporte em janeiro de 2023 e em 14/10/2025.
- https://learn.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_modules: importação automática "the first time you use a command"; $Env:PSModulePath.
- https://learn.microsoft.com/en-us/troubleshoot/windows-server/system-management-components/what-is-microsoft-management-console: "A snap-in is a tool that is hosted in MMC"; computadores locais e remotos.
- https://learn.microsoft.com/en-us/windows-hardware/drivers/install/using-device-manager: "yellow exclamation point"; guias General, Driver, Details, Events.
- https://learn.microsoft.com/en-us/windows-server/administration/windows-commands/netsh-interface: exemplo "netsh interface ipv4 set address name=\"LAN1\" source=static address=10.0.0.2 mask=255.255.255.0 gateway=10.0.0.1".
- https://learn.microsoft.com/en-us/powershell/module/nettcpip/new-netipaddress e .../test-netconnection.
- https://learn.microsoft.com/en-us/windows/security/operating-system-security/network-security/windows-firewall/: "enabled by default on all Windows editions"; "block all incoming traffic, unless solicited or matching a rule"; perfis domain, private e public.

### Linux: discos, hardware, rede, firewall (capítulo 10; O183 a O185)
- https://man7.org/linux/man-pages/man8/fdisk.8.html, parted.8.html (mklabel, mkpart), mkfs.8.html, mke2fs.8.html (mkfs.ext4), lspci.8.html, lsusb.8.html, lsmod.8.html ("/proc/modules"), modprobe.8.html, ifconfig.8.html (-a "even if down"), netstat.8.html (-l, -p).
- https://documentation.ubuntu.com/release-notes/18.04/: "ifupdown has been deprecated in favor of netplan.io"; /etc/netplan; systemd-networkd no servidor e NetworkManager no desktop.
- https://netplan.readthedocs.io/en/stable/netplan-yaml/ (gateway4, routes) e .../netplan-try/ ("automatically rolls it back").
- https://ubuntu.com/server/docs/how-to/security/firewalls/ e https://manpages.ubuntu.com/manpages/noble/man8/ufw.8.html: "ufw is disabled with a default incoming policy of deny ... and a default outgoing policy of allow".
- Que o ifconfig não mostra o gateway é inferência (a página descreve só a configuração das interfaces; rotas são do ip route / netstat -r).

### PATH (capítulo 15; O140, O173, O174)
- https://www.gnu.org/software/bash/manual/html_node/Command-Search-and-Execution.html: ordem função, builtin, $PATH; nome com barra é executado direto.
- https://www.gnu.org/software/bash/manual/html_node/Exit-Status.html: 127 (não encontrado) e 126 (não executável). Bourne-Shell-Variables.html: PATH separado por dois-pontos.
- Rodado no Git Bash: script na pasta atual chamado pelo nome deu "command not found", código 127; com ./ rodou. "A pasta atual em regra não está no PATH" é conhecimento elementar, não há página citada.

### Windows Server e AD (capítulo 13; O127, O170, O171)
- https://learn.microsoft.com/en-us/powershell/module/activedirectory/new-adorganizationalunit, new-aduser, add-adgroupmember, get-aduser, set-aduser.
- https://learn.microsoft.com/en-us/windows-server/get-started/hardware-requirements (bloco 2016 a 2022): processador 1,4 GHz 64 bits; 1 GB (Server Core) e 2 GB (Experiência Desktop); 32 GB de disco; Ethernet de 1 Gbit/s PCI Express. NÃO CONFERIDO na imagem da página: só no texto em markdown.
- https://learn.microsoft.com/en-us/windows/win32/winrm/installation-and-configuration-for-windows-remote-management: "The default HTTP port is 5985".

### Android 8 (capítulo 16; O175, O176) e hiperconvergência (capítulo 12; O166)
- https://developer.android.com/about/versions/oreo/android-8.0: canais de notificação, picture-in-picture, autofill.
- https://developer.android.com/about/versions/oreo/background: limites a serviços e broadcasts em segundo plano; android-8.0-changes: "Install unknown apps permission".
- https://support.google.com/android/answer/9075847: Wi-Fi em Settings, Network & internet (a página avisa que parte dos passos é do Android 12 ou superior).
- https://www.redhat.com/en/topics/hyperconverged-infrastructure/what-is-hyperconverged-infrastructure: "consolidates compute, storage and networking resources into a unified system".
- https://learn.microsoft.com/en-us/windows-server/storage/storage-spaces/storage-spaces-direct-overview: implantação hiperconvergente.

### NÃO CONFERIDO
- vMotion, VMFS e vCenter (BRDE 2025, Q27): não achei página oficial legível; ficaram fora.
- Números das questões reais citados nas pegadinhas: vêm de docs/auditorias/auditoria-09.md; as provas não foram reabertas nesta correção.
