# Fontes da Apostila 04 — Informática Básica

Atalhos, menus, comandos, funções, portas e definições foram conferidos em fonte oficial sempre que ela
abriu (ajuda da Microsoft e do LibreOffice em português, páginas man do Linux, RFCs e registro da IANA,
Cartilha de Segurança do CERT.br, glossários do GSI e do ITI, NIST SP 800-145). Cada item traz a URL e um
trecho curto da página. O que não pôde ser conferido está anotado em cada grupo, como "não conferido".
Todas as fórmulas de planilha dos exemplos e das questões foram calculadas no LibreOffice Calc (modo
headless), pelos autores e de novo pelo revisor; as contas (bits, bytes, velocidades, IPs) em Python.

## Versões de referência

| Item | Versão usada |
|---|---|
| Windows | 10 e 11 (diferenças avisadas no capítulo 02; páginas de suporte relidas em 22/12/2026) |
| Microsoft Office | Microsoft 365 / Office 2021 e 2024 em português do Brasil |
| LibreOffice | Ajuda on-line atual em pt-BR (versão 26.8 da Ajuda, consultada em 22/12/2026); PROCX exige 24.8 ou mais nova |
| Linux | genérico, comandos GNU e apt do Debian/Ubuntu |

## Cuidado com a página de atalhos do Word em português

A página de atalhos da Microsoft em português mistura teclas da versão em inglês (por exemplo, Ctrl + A
para Abrir e para Selecionar tudo; Ctrl + R para alinhar à direita). A apostila usa os atalhos do Word
instalado em português (Ctrl + G para alinhar à direita, Ctrl + Q à esquerda) e avisa isso no capítulo 05.
Esse ponto foi conferido em artigo sobre o Microsoft 365 em português, não em página da Microsoft.

## Fontes conferidas — Grupo A (capítulos 01, 02, 03; questões I001–I030)

### 01-hardware-e-software

- Prefixos binários (KiB, MiB, GiB; aprovados pela IEC em dez/1998) — https://www.physics.nist.gov/cgi-bin/cuu/Info/Units/binary.html
  - "one kibibit  1 Kibit = 2^10 bit = 1024 bit" / "one kilobit  1 kbit = 10^3 bit = 1000 bit"
- Mbps = megabits por segundo — Glossário Anatel: https://informacoes.anatel.gov.br/legislacao/glossario-anatel?catid=13&faqid=3684
  - "Abreviação de Megabits por segundo."
- Contas conferidas em python3 -I: 100/8 = 12,5; 600×8/100 = 48 s; 300×8/50 = 48 s; 10^12/2^30 = 931,32; 2.048.000/1.000 = 2.048; 2.048.000/1.024 = 2.000; diferenças KB/KiB 2,4%, MB/MiB 4,86%, GB/GiB 7,37%, TB/TiB 9,95%.
- Hierarquia de memória (ordem, custo × capacidade, latências) — https://users.ime.usp.br/~song/mac344/slides04-cache-memory.pdf (slides IME-USP)
  - "Registradores: nível mais alto, são memórias rápidas dentro ao processador."
  - "Infelizmente, a memória rápida é custosa e de pequena capacidade."
- RAM, ROM, PROM/EPROM/EEPROM, SRAM (cache) × DRAM (principal), flash — https://www.cin.ufpe.br/~can/Arquivos/4%20-%20MEMO%20ARQ.pdf (apostila CIn-UFPE)
  - "As memórias estáticas (SRAM) são bem mais rápidas, porém mais caras."
  - "EPROM (Erasable PROM): PROM apagável (regravável), utilizando luz ultravioleta;"
  - "FLASH EEPROM: EEPROM de alta velocidade, eletricamente regravável."
- Quatro liberdades do software livre — https://www.gnu.org/philosophy/free-sw.pt-br.html
  - "A liberdade de executar o programa como você desejar, para qualquer propósito (liberdade 0)."
- Software livre pode ser vendido — https://www.debian.org/intro/free.pt.html
  - "Usuários(as) podem não apenas distribuir o software, como podem até mesmo vendê-lo."
- Freeware, shareware, privativo, domínio público — https://www.gnu.org/philosophy/categories.pt-br.html
  - "para pacotes que permitem redistribuição mas não modificação (e seu código-fonte não está disponível)"
  - "Shareware é software que vem com permissão para redistribuir cópias"
- Open source — https://opensource.org/osd : "Open source doesn't just mean access to the source code."
- UEFI — https://learn.microsoft.com/windows-hardware/drivers/bringup/uefi-in-windows
  - "UEFI is a general framework for boot loaders based on a standard UEFI specification"
- Requisitos do Windows 11 — https://support.microsoft.com/pt-br/windows/requisitos-de-sistema-do-windows-11-86c11283-ea52-4782-9efd-7674389a7ba3
  - "1 Ghz ou mais rápido, com 2 ou mais núcleos e que conste na nossa lista de CPUs aprovadas"; RAM "4 GB."; "Trusted Platform Module (TPM) versão 2.0."; firmware "UEFI", "compatível com Inicialização Segura"

Não conferido em fonte oficial (escrito como conhecimento geral, sem número ou nome específico):
- Funções de UC e ULA, clock em GHz, barramento de dados/endereços/controle, exemplos PCI Express/SATA/USB, classificação dos periféricos, HD com partes móveis × SSD.
- "Checagem inicial do hardware" pela BIOS/UEFI: não usei a sigla POST porque não abri fonte para ela.

### 02-windows

- Atalhos (página com abas Windows 11 e Windows 10, mesma tabela) — https://support.microsoft.com/pt-BR/help/12445/windows-keyboard-shortcuts
  - Win+E "Abra o Explorador de Arquivos"; Win+D "Mostrar e ocultar a área de trabalho."; Win+L "Bloquear o computador."
  - Win+R "Abra a caixa de diálogo Executar."; Win+V "Abra o histórico da área de transferência."; Win+I "Abra Configurações."
  - Win+Shift+S "Selecione uma região da tela para fazer uma captura de tela para a área de transferência."
  - Win+X "Abra o menu Link Rápido."; Win+Tab "Abra a Visão de tarefas."; Alt+Tab "Alterne entre janelas abertas."
  - Ctrl+Shift+Esc "Abra o Gerenciador de Tarefas."; Alt+F4 "Fechar a janela ativa."; F2 "Renomeie o item selecionado."; F5 "Atualize a janela ativa."
  - Shift+Delete "Eliminar permanentemente o item selecionado sem movê-lo para a Reciclagem."; Delete / Ctrl+D "Apagar o item selecionado e movê-lo para a Lixeira."
  - Ctrl+Shift+N "Crie uma nova pasta."; Alt+Enter "Mostrar as propriedades do item selecionado."; Ctrl+Esc "Abra o menu Iniciar."
  - Alt+P "Mostrar ou ocultar o painel de visualização."; Alt+Shift+P "Mostrar ou ocultar o painel de detalhes."; Alt+D "Selecione a barra de endereços."; Ctrl+F "Selecione a caixa de pesquisa."
  - Alt+seta para cima "Mover-se um nível acima no caminho da pasta."; Backspace / Alt+seta esquerda "Navegue até a pasta anterior."
  - Ctrl+T "Abra uma nova guia e alterne para ela."; Ctrl+W "Fecha a guia ativa."; Win+número "Abra a aplicação afixada na barra de tarefas na posição indicada pelo número."
  - Ctrl+C/X/V/Z/Y/A conferidos na mesma página.
- Histórico da área de transferência — https://support.microsoft.com/pt-br/windows/apps/using-the-clipboard
  - "Seu histórico da área de transferência se limita a 25 entradas copiadas." / "Suas limitações de tamanho são de 4 MB por item."
  - "O histórico da área de transferência é limpo sempre que você reinicia o computador, exceto os itens fixados."
- Barra de tarefas — https://support.microsoft.com/pt-br/windows/experience/personalization/customize-the-taskbar-in-windows
  - "Por padrão, a barra de tarefas é centralizada no Windows 11." / "Não há configurações para mover uma barra de tarefas para a parte superior ou lateral da tela."
- Menu Iniciar — https://support.microsoft.com/pt-br/windows/personalizar-o-menu-iniciar-do-windows-fde6f576-0fc0-0813-6b0d-d3ec1d244c50
  - "Todos os aplicativos mostra uma lista em ordem alfabética de todos os aplicativos instalados"; aba Windows 10 fala em "blocos".
- Explorador de Arquivos — https://support.microsoft.com/pt-br/windows/experience/fileexplorer/file-explorer-in-windows
  - Acesso rápido renomeado Início no Windows 11 22H2; "Explorador de Arquivos tem um novo menu de contexto simplificado"; comandos antigos em "Mostrar mais opções".
- Guias no Explorador (Windows 11, atualização de 2022) — https://blogs.windows.com/windowsexperience/2022/10/18/making-the-everyday-easier-with-new-experiences-available-in-windows-11/
  - "So, we're releasing Tabs to File Explorer that let you organize your files and switch between your folders with ease."
- Bibliotecas — https://learn.microsoft.com/pt-br/windows/client-management/client-tools/windows-libraries
  - "As bibliotecas são contêineres virtuais para o conteúdo dos usuários." / "A biblioteca é uma exibição dessas pastas."
- Caracteres reservados e maiúsculas — https://learn.microsoft.com/en-us/windows/win32/fileio/naming-a-file
  - "Use a backslash (\) to separate the components of a path." / "consider the names OSCAR, Oscar, and oscar to be the same"
- Gerenciador de Tarefas, Configurações × Painel de Controle — https://support.microsoft.com/pt-br/windows/experience/system-configuration-tools-in-windows
  - "Use o atalho de teclado CTRL+SHIFT+ESC." / "Muitas das configurações no Painel de Controle estão em processo de migração para o aplicativo Configurações"
- Contas — https://support.microsoft.com/pt-br/windows/security/identity-signin/manage-user-accounts-in-windows
  - "Os administradores podem alterar configurações, instalar software e acessar todos os arquivos."
  - "É mais seguro ter menos administradores e usar contas de usuário padrão para atividades diárias."
- Fim do suporte do Windows 10 — https://support.microsoft.com/pt-pt/windows/deployment/updates-lifecycle/windows-10-support-has-ended-on-october-14-2025
  - "Windows 10 chegou ao fim do suporte a 14 de outubro de 2025." / "as atualizações de segurança já não são fornecidas."

Não conferido / retirado:
- Faixa de opções (ribbon) do Explorador no Windows 10: não achei fonte oficial clara; retirei do texto.
- Itens apagados de pendrive ou pasta de rede não irem para a Lixeira: só achei fonte arquivada da Indiana University (kb.iu.edu/d/ahag, sobre Windows antigo) e respostas de comunidade; NÃO afirmei no capítulo.
- Ícones da barra do Windows 10 à esquerda: não abri a aba do Windows 10 da página; está na tabela comparativa como conhecimento geral (a página oficial só confirma que o Windows 11 é centralizado por padrão).
- Exibição de nomes traduzidos (Usuários, Documentos) com caminho real C:\Users\...\Documents: conhecimento geral, sem fonte aberta.
- Nomes de botões da barra de comandos do Windows 11: não usados.

### 03-linux

- O que é Linux / GPL v2 — https://kernel.org/doc/html/latest/admin-guide/README.html
  - "Linux is a clone of the operating system Unix, written from scratch by Linus Torvalds"
  - "It is distributed under the GNU General Public License v2"
- Diretórios — https://man7.org/linux/man-pages/man7/hier.7.html
  - /etc "Contains configuration files which are local to the machine."; /dev "Special or device files, which refer to physical devices."
  - /tmp "This directory contains temporary files which may be deleted with no notice"; /var "files which may change in size, such as spool and log files."
  - /root "usually the home directory for the root user (optional)."; /bin "executable programs which are needed in single user mode"
- Caminhos absolutos/relativos, . e .. — https://man7.org/linux/man-pages/man7/path_resolution.7.html
  - "Pathnames starting with a '/' character are called absolute pathnames." / "which refer to the directory itself and to its parent directory"
- cd — https://man7.org/linux/man-pages/man1/cd.1p.html ("cd — change the working directory"; sem operando usa HOME; "-" usa OLDPWD)
- pwd — https://man7.org/linux/man-pages/man1/pwd.1.html : "pwd - print name of current/working directory"
- ls — https://man7.org/linux/man-pages/man1/ls.1.html : -a "do not ignore entries starting with ."; -l "use a long listing format"; -h "print sizes like 1K 234M 2G etc."
- mkdir — https://man7.org/linux/man-pages/man1/mkdir.1.html : -p "no error if existing, make parent directories as needed"
- rmdir — https://man7.org/linux/man-pages/man1/rmdir.1.html : "rmdir - remove empty directories"
- rm — https://man7.org/linux/man-pages/man1/rm.1.html : "By default, rm does not remove directories."; -r "remove directories and their contents recursively"; -f; -i "prompt before every removal"
- cp — https://man7.org/linux/man-pages/man1/cp.1.html : "-R, -r, --recursive copy directories recursively"
- mv — https://man7.org/linux/man-pages/man1/mv.1.html : "mv - move (rename) files"
- touch — https://man7.org/linux/man-pages/man1/touch.1.html : "A FILE argument that does not exist is created empty"
- cat — https://man7.org/linux/man-pages/man1/cat.1.html : "cat - concatenate files and print on the standard output"
- less — https://man7.org/linux/man-pages/man1/less.1.html : "less - display the contents of a file in a terminal" (sai com q)
- grep — https://man7.org/linux/man-pages/man1/grep.1.html : -i "Ignore case distinctions in patterns and input data"; -v "select non-matching lines"; -r; -n; -c
- find — https://man7.org/linux/man-pages/man1/find.1.html : -name "Base of file name ... matches shell pattern pattern."; -iname "Like -name, but the match is case insensitive."; -type d / f
- man — https://man7.org/linux/man-pages/man1/man.1.html : "man - an interface to the system reference manuals"
- ps — https://man7.org/linux/man-pages/man1/ps.1.html : "To see every process on the system using BSD syntax: ps ax / ps axu"
- kill — https://man7.org/linux/man-pages/man1/kill.1.html : "If no signal is specified, the TERM signal is sent."; KILL "(number 9)" "cannot be caught"
- df — https://man7.org/linux/man-pages/man1/df.1.html : "df - report file system space usage"; -h "print sizes in powers of 1024"
- du — https://man7.org/linux/man-pages/man1/du.1.html : "du - estimate file space usage"; -s "display only a total for each argument"
- tar — https://man7.org/linux/man-pages/man1/tar.1.html : -c "Create a new archive."; -x "Extract files from an archive."; -t "List the contents"; -z "Filter the archive through gzip(1)."
- chmod — https://man7.org/linux/man-pages/man1/chmod.1.html : "derived by adding up the bits with values 4, 2, and 1."; "A combination of the letters ugoa"; -R "change files and directories recursively"
- chown — https://man7.org/linux/man-pages/man1/chown.1.html : "chown root:staff /u"
- sudo — https://man7.org/linux/man-pages/man8/sudo.8.html : "allows a permitted user to execute a command as the superuser or another user, as specified by the security policy."
- apt — https://manpages.debian.org/trixie/apt/apt.8.en.html : update "download package information from all configured sources"; upgrade "install available upgrades of all packages currently installed"; autoremove "remove packages that were automatically installed to satisfy dependencies"
- apt purge — https://manpages.debian.org/unstable/apt/apt-get.8.en.html : "packages are removed and purged (any configuration files are deleted too)."
- Conferido no terminal (Debian, bash): chmod 754 → -rwxr-xr--; 640 → -rw-r-----; 750 → -rwxr-x---; 755, 644, 700, 600, 777, 751, 664, 660 também; rmdir em pasta com conteúdo falha ("Directory not empty"); rm sem -r falha em pasta; cp sem -r omite pasta; tar -czvf e tar -tzf; root com UID 0 em /etc/passwd e pasta /root; prompt \$ mostra # para root e $ para usuário comum.

Não conferido:
- Seção PROMPTING do bash(1) não abriu (página cortada); o comportamento # / $ foi conferido só no terminal.
- Comando whoami (usado apenas como alternativa errada na I022) não foi aberto no man.

## Fontes conferidas — Grupo B (capítulos 04, 05, 06; questões I031–I060)

### 04 — Arquivos, pastas e backup

- Caracteres reservados, nomes de dispositivo, fim com espaço/ponto, maiúsculas: https://learn.microsoft.com/nl-nl/windows/win32/fileio/naming-a-file
  (página em holandês; não abri a versão pt-br). Trecho: "< > : \" / \\ | ? *" / "CON, PRN, AUX, NUL, COM1 ... LPT1" / "Zo zijn NUL.txt en NUL.tar.gz beide gelijk aan NUL" / "Beëindig geen bestands- of mapnaam met een spatie of een punt".
- Extensões (.docx, .xlsx, .pptx, .pdf, .txt, .csv, .exe, .jpg, .png, .mp3, .mp4) e caminho para mostrar extensões no Windows 11: https://support.microsoft.com/pt-br/windows/extens%C3%B5es-de-nome-de-arquivo-comuns-no-windows-da4a4430-8e76-89c5-59f7-1cdbbc75cb01
  Trecho: "Exibir>Mostrar>extensões de nome de arquivo"; ".csv: Arquivo de valores separados por vírgula"; ".exe: Arquivo de programa executável".
- .odt/.ods/.odp e OpenDocument = zip com XML, formato padrão do LibreOffice: https://help.libreoffice.org/latest/hi/text/shared/00/00000021.html
  Trecho: "By default, LibreOffice loads and saves files in the OpenDocument file format." / "stored as compressed zip archives that contain XML files".
- Compactar (Enviar para > Pasta compactada) e Extrair Tudo: https://support.microsoft.com/en-us/windows/zip-and-unzip-files-8d28fa72-f2f9-712f-67df-f80cf89fd4e5
  Trecho: "select Show more options > Send to > Compressed (zipped) folder" / "select Extract All...". (Página em inglês; os rótulos em português "Enviar para > Pasta compactada" e "Extrair Tudo" não foram conferidos numa página pt-br.)
- Atalhos do Windows (Ctrl+C/X/V/Z, F2, Delete, Shift+Delete, Ctrl+Shift+N, Alt+Enter, Ctrl/Shift ao arrastar): https://support.microsoft.com/pt-BR/help/12445/windows-keyboard-shortcuts
  Trecho: "Eliminar permanentemente o item selecionado sem movê-lo para a Reciclagem." / "Quando você soltar o arquivo, crie uma cópia nesse local."
- Arrastar: mesma unidade move, outra unidade copia, Ctrl+Shift cria atalho: https://devblogs.microsoft.com/oldnewthing/20041112-00/?p=37323 (blog oficial da Microsoft, Raymond Chen)
  Trecho: "are on the same drive" → "a move"; "are on different drives" → "a copy"; Ctrl+Shift "creates a shortcut".
- Tipos de backup, atributo de arquivamento e o que é preciso para restaurar: https://learn.microsoft.com/en-us/previous-versions/windows/it-pro/windows-server-2003/cc784306(v=ws.10)
  Trecho: "An incremental backup backs up only those files that have been created or changed since the last normal or incremental backup." / "the archive attribute is not cleared" (diferencial).
- Diferencial (acumulado) e restauração: https://snia.org/education/online-dictionary/term/cumulative-incremental-backup
  Trecho: "only the latest full backup and the latest cumulative incremental backup are required."
- Regra 3-2-1: https://www.cisa.gov/back-business-data
  Trecho: "3 copies of important files" / "2 different types of storage media (like a hard drive and the cloud)" / "1 copy stored off-site".
- Mídias desconectadas, locais diferentes, testar cópias, nuvem com https: https://cartilha.cert.br/guardiao/fasciculo-backup-egc.pdf
  Trecho: "Não deixe as mídias conectadas o tempo todo" / "Armazene as cópias em locais diferentes" / "TESTE SUAS CÓPIAS".

Não conferido / evitado:
- https://cartilha.cert.br/backup/ não abriu (erro do site); usei o fascículo PDF do CERT.br.
- Não afirmei que o Windows oculta extensões "por padrão" (a página da Microsoft não diz isso); o texto diz só que o Explorador "pode esconder".
- O caminho do Windows 10 para mostrar extensões não foi conferido; o capítulo cita só o do Windows 11.
- Ctrl+Delete e Alt+arrastar não foram usados (sem fonte).

### 05 — Editores de texto: Word e Writer

- Atalhos do Word (pt-BR): https://support.microsoft.com/pt-br/office/atalhos-de-teclado-do-word-95ef89dd-7142-4b50-afb2-f762f663ceb2
  Trechos: "Criar um novo documento. | Ctrl+O"; "Abrir um documento. | Ctrl+A"; "Salvar o documento. | Ctrl+B"; "Aplicar formatação em negrito ao texto. | Ctrl+N"; "Aplicar formatação de sublinhado ao texto. | Ctrl+S"; "Centralizar o texto. | Ctrl+E"; "Alinhar o texto à esquerda. | Ctrl+Q"; "Justificar o parágrafo. | Ctrl+J"; "Inserir uma quebra de página. | Ctrl+Enter"; "Aplicar espaçamento simples ao parágrafo. | Ctrl+1"; "Aplicar o estilo Título 1. | Ctrl+Alt+1"; "Inserir um comentário. | Ctrl+Alt+M"; "Ativar ou desativar o controle de alterações. | Ctrl+Shift+E"; "F12 apenas: exibe a caixa de diálogo Salvar como."; "F7 apenas: exibe o painel de tarefas Editor".
  ATENÇÃO: a página pt-br tem incoerências de tradução — "Selecionar todo o conteúdo" aparece com Ctrl+A (o mesmo de Abrir), "Centralizar o parágrafo" aparece com Ctrl+H e "Substituir" também com Ctrl+H (valores do Word em inglês). Por isso NÃO usei atalho do Word para Selecionar tudo, Localizar ou Substituir; o capítulo cita Substituir pela guia Página Inicial.
- Atalhos do Writer: https://help.libreoffice.org/latest/pt-BR/text/swriter/04/01020000.html
  Trechos: "Alinhamento centralizado | +E"; "Alinha à esquerda | +L"; "Alinhamento justificado | +J"; "Aplica o estilo de parágrafo Título 1 | +1"; "Localizar e substituir | +H"; "Ortografia | F7"; "Quebra manual de página | +Enter"; "Quebra de coluna em textos com várias colunas | +Shift+Enter". (Na página o Ctrl aparece só como "+", porque é um ícone.)
- Atalhos gerais do LibreOffice: https://help.libreoffice.org/latest/pt-BR/text/shared/04/01010000.html
  Trechos: "+N Cria um novo documento."; "+O Abre um documento."; "+S Salva o documento atual."; "+B Aplica o atributo "Negrito""; "+U ... "Sublinhado""; "+P Imprime o documento."
- Anotação (comentário) no Writer, Ctrl+Alt+C: https://help.libreoffice.org/latest/pt-BR/text/shared/01/04050000.html
  Trecho: "Inserir - Anotação"; atalho "+Option + Alt + C" (Ctrl/Option perdido na extração).
- Registrar alterações no Writer: https://help.libreoffice.org/latest/pt-BR/text/shared/01/02230100.html
  Trecho: "Escolha Editar - Registrar alterações - Registrar." (sem atalho na página; o capítulo não cita atalho).
- Quebra manual e estilo de página no Writer: https://help.libreoffice.org/latest/pt/text/swriter/01/04010000.html
  Trecho: "Selecione Inserir - Mais quebras - Quebra manual"; "Selecione o estilo de página para a página seguinte à da quebra manual."
- Sumário no Writer: https://help.libreoffice.org/latest/pt-BR/text/swriter/guide/indices_toc.html
  Trecho: "Inserir - Sumário e Índice - Sumário, Índice ou bibliografia"; "Atualizar índice ou sumário".
- Exportar PDF no Writer: https://help.libreoffice.org/latest/pt-BR/text/shared/01/ref_pdf_export.html
  Trecho: "Escolha Arquivo - Exportar como - Exportar como PDF."
- Rodapé e número de página no Writer: https://help.libreoffice.org/latest/pt/text/swriter/guide/footer_pagenumber.html
  Trecho: "Escolha Inserir - Campo - Número de página."
- Sumário no Word: https://support.microsoft.com/pt-br/office/inserir-um-sum%C3%A1rio-882e8564-0edb-435e-84b5-1d8552ccf0c0
  Trecho: "aplique estilos de título às seções que você deseja listar"; "Atualizar Campo".
- Quebra de seção no Word: https://support.microsoft.com/pt-br/office/inserir-uma-quebra-de-se%C3%A7%C3%A3o-eef20fd8-e38c-4ba6-a027-e503bdf8375c
  Trecho: "Próxima Página", "Contínua", "Página par", "Página Ímpar"; seções com "formatação, como colunas, cabeçalhos e rodapés, bordas de página".
- Salvar como, .docx padrão, Controlar Alterações, Modo de Leitura: https://support.microsoft.com/pt-br/word/basic-tasks-in-word
  Trecho: "Na guia Arquivo, clique em Salvar como."; "O Word salva automaticamente no formato de arquivo .docx."; "selecione Examinar e, no grupo Acompanhamento, selecione Controlar Alterações".
- PDF no Word: https://support.microsoft.com/office/d85416c5-7d77-4fd6-a216-6f4bf7c7c110 (inglês)
  Trecho: "choose Save As or Save a Copy" ... file type "PDF".
- Cabeçalho/rodapé/número de página no Word (guia Inserir, Alt+N): https://support.microsoft.com/pt-br/Accessibility/word/use-a-screen-reader-to-create-headers-or-footers-in-word
  Trecho: "Para inserir um número de página, pressione Alt+N, N, U."
- Word abre e salva .odt: título do artigo https://support.microsoft.com/en-gb/office/use-word-to-open-or-save-a-document-in-the-opendocument-text-odt-format-20e5189f-86f8-4d8f-ae74-ea06b7df3b0e (só o título da busca, página não aberta).

Não conferido / evitado:
- Orientação paisagem por seção: a página da Microsoft sobre quebra de seção não cita orientação; troquei a figura e a questão para "cabeçalho diferente / colunas".
- Atalho do Writer para Salvar como (Ctrl+Shift+S), para Registrar alterações e F11 (Estilos): não confirmados; não usados.
- Nome do menu do Writer 24.x para controle de alterações: a Ajuda atual diz "Registrar alterações"; o capítulo avisa que é o nome da Ajuda atual.
- Que o Writer salva .docx: conhecimento geral, sem página aberta.

### 06 — Planilhas: Excel e Calc

- Referência a outra planilha no Excel e F4: https://support.microsoft.com/pt-br/Excel/create-or-change-a-cell-reference
  Trecho: "o nome da planilha seguido de um ponto de exclamação"; "=Planilha2!B2"; "Pressione F4 para alternar entre os tipos de referências."
- Referência a outra planilha no Calc: https://help.libreoffice.org/latest/pt-BR/text/scalc/guide/cellreferences.html
  Trecho: "=Planilha2.A1"; "='Planilha com espaços no nome'.A1"; "o nome da planilha é precedido por um "$" para designar que se trata de uma referência absoluta".
- Precedência dos operadores: https://support.microsoft.com/pt-br/office/operadores-de-c%C3%A1lculo-e-preced%C3%AAncia-no-excel-48be406d-4975-4d31-b2b8-7af9e0e2878a
  Trecho: "Negação (como em –1)" / "Porcentagem" / "Exponenciação" / "=5+2*3 ... resulta no valor de 11".
- PROCV (Excel): https://support.microsoft.com/pt-br/office/fun%C3%A7%C3%A3o-procv-0bbc8083-26fe-4963-8ab8-93a18ad188a1
  Trecho: "PROCV(valor_procurado; matriz_tabela; núm_índice_coluna; [intervalo_pesquisa])".
- PROCV (Calc): https://help.libreoffice.org/latest/pt-BR/text/scalc/01/04060109.html
  Trecho: "Se Ordenado é definido como FALSO ou 0, deve haver um valor exato".
- PROCX (Excel 365/2021, não no 2016/2019): https://support.microsoft.com/pt-br/office/fun%C3%A7%C3%A3o-procx-b7fd680e-6d10-43e6-84f9-88eae8bf5929
  Trecho: "O PROCX não está disponível no Excel 2016 e Excel 2019."
- XLOOKUP/PROCX no Calc desde 24.8: https://help.libreoffice.org/latest/es/text/scalc/01/func_xlookup.html
  Trecho: "Esta función está disponible a partir de la versión 24.8 de LibreOffice."
- CONCATENAR, CONCAT e &: https://support.microsoft.com/pt-br/office/fun%C3%A7%C3%A3o-concatenar-8f8ae884-2ca8-4f7a-b093-75d702bea31d
  Trecho: "essa função foi substituída pela função CONCAT" / "ainda esteja disponível para compatibilidade".
- Nomes CONT.NÚM, CONT.VALORES, CONT.SE no Calc pt-BR: https://help.libreoffice.org/latest/pt-BR/text/scalc/01/04060181.html
  Trecho: "=CONT.NÚM(2;4;6;"oito")" resulta 3; CONT.VALORES conta valores não vazios.
- SOMA, SOMASE, ARRED no Calc pt-BR: https://help.libreoffice.org/latest/pt-BR/text/scalc/01/04060106.html — Trecho: "ARRED(Número [; Cont])".
- HOJE: https://support.microsoft.com/pt-br/office/fun%C3%A7%C3%A3o-hoje-5eb3078d-a82c-4736-8930-2f51a028fdd9 — Trecho: "A função HOJE retorna o número de série da data atual."
- AGORA: https://help.libreoffice.org/latest/pt-BR/text/scalc/01/func_now.html — Trecho: "Retorna a data e a hora do sistema do computador."
- Erros #DIV/0!, #REF!, #NOME?, #VALOR!, #N/D: https://support.microsoft.com/pt-br/Excel/how-to-avoid-broken-formulas-in-excel
  Trecho: "Sem aspas ao redor do texto, a fórmula poderá mostrar o erro #NOME?"; "você verá o erro #REF! se a fórmula fizer referência a células que foram excluídas"; lista "#VALOR!, #REF!, #NÚM, #N/D, #DIV/0!, #NOME? e #NULO!".
- #DIV/0! por zero ou vazia: https://support.microsoft.com/pt-BR/Excel/how-to-correct-a-div-0-error — Trecho: "contém 0 ou está vazia".
- Formatação condicional no Excel: https://support.microsoft.com/pt-br/Excel/conditional-formatting-compatibility-issues-for-excel — Trecho: "Na guia Página Inicial, no grupo Estilos, clique na seta ao lado de Formatação Condicional."
- Filtro no Excel: https://support.microsoft.com/pt-br/excel/quick-start-filter-data-by-using-an-autofilter — Trecho: "Na guia Dados, no grupo Classificar e Filtrar, clique em Filtrar."
- Formatação condicional no Calc: https://help.libreoffice.org/latest/pt-BR/text/scalc/01/05120000.html — Trecho: "Escolha Formatar - Condicional - Condição."
- Autofiltro no Calc: https://help.libreoffice.org/latest/pt-BR/text/scalc/01/12040100.html — Trecho: "Escolha Dados - Autofiltro."

Fórmulas conferidas no LibreOffice Calc 24.2.7.2 headless (xlsx montado com openpyxl, convertido para CSV; scripts em calcB/):
- Tabela do capítulo (C2:C7 = 8,5,9,6,7,"férias"): SOMA 35; MÉDIA 7; MÁXIMO 9; MÍNIMO 5; CONT.NÚM 5; CONT.VALORES 6; CONT.SE "TI" 3; SOMASE "TI" 24; SE(C3>=6) "Abaixo"; E(...) VERDADEIRO; OU(...) FALSO; PROCV("Diego";...;3;0) 6; PROCV("Zeca") #N/A (#N/D em pt-BR); ARRED(7,456;1) 7,5; A2&" - "&B2 "Ana - TI"; CONCATENAR "Ana (TI)"; C2/0 #DIV/0!; C7*2 #VALUE! (#VALOR!).
- Precedência: =2+3*4 → 14; =(2+3)*4 → 20; =10-2^2 → 6; =-2^2 → 4; =2+3*2^2-4/2 → 12; =(2+3)*2^2-4/2 → 18; =(2+3*2)^2-4/2 → 62; =(((2+3)*2)^2-4)/2 → 48; =(2+3*2^2-4)/2 → 5; =50%*10 → 5.
- Questões: I053 CONT.NÚM 3 / CONT.VALORES 5; I055 SOMASE Obras 2000, CONT.SE ">400" 3, SOMASE ">=350" 2800; I056 SE aninhado com 5 → "Recuperação" (4,9 → "Reprovado"); I058 PROCV(107;...;3;0) Ouvidoria, PROCV(105;...;2;0) #N/A, PROCV(105;...;2;1) Rui; I060 MÉDIA com 4,"n/d",8,vazia,0 → 4; ARRED(1234,5;-2) 1200; E(V;F) FALSO; OU(V;F) VERDADEIRO.
- Cópia de fórmulas (I052 e figura): conferido com openpyxl Translator: =A1+$B1+C$1 de D2 para F5 → =C4+$B4+E$1; =$A3*B$2... e =$A2*B$1 de B2 → C3 =$A3*C$1, D4 =$A4*D$1.

Não conferido / evitado:
- Erros no Calc aparecem em inglês no CSV (#N/A, #VALUE!); os nomes pt-BR (#N/D, #VALOR!, #NOME?) foram conferidos na página do Excel pt-br; não abri página do Calc com a lista em pt-BR.
- Precedência do Calc: não abri página da Ajuda; conferi só pelos resultados no Calc headless (iguais aos do Excel nos exemplos).
- Menus de gráfico (Inserir) e o caminho "Dados > Classificar" do Calc não foram abertos em página oficial; o texto é genérico.
- ARRED(2,675;2): evitado (resultado depende de ponto flutuante).

## Fontes — Grupo C (capítulos 07, 08, 09; questões I061–I090)

Conferido em 15/12/2026 com WebFetch (páginas oficiais). Trechos curtos copiados das respostas.

### 07-apresentacoes (PowerPoint e Impress)

- Atalhos de apresentação do PowerPoint — https://support.microsoft.com/pt-br/Accessibility/powerpoint/use-keyboard-shortcuts-to-deliver-powerpoint-presentations
  - F5: "Iniciar uma apresentação desde o começo." Shift+F5: "Iniciar uma apresentação do slide atual."
  - Alt+F5: "Inicie a apresentação no Modo de Exibição do Apresentador." B ou ponto: "Exibir um slide preto vazio..."; W ou vírgula: slide branco; Esc: "Encerre a apresentação."; número + Enter vai ao slide.
- Atalhos de criação do PowerPoint — https://support.microsoft.com/pt-BR/Accessibility/powerpoint/use-keyboard-shortcuts-to-create-powerpoint-presentations
  - Ctrl+M: "Inserir um novo slide."; Ctrl+Shift+D: "Fazer uma cópia do slide selecionado."
- Atalhos do Impress (Ajuda do LibreOffice, pt) — https://help.libreoffice.org/latest/pt/text/simpress/guide/keyboard.html
  - "Para iniciar uma apresentação de slides a partir do slide atual, prima Shift+F5." F5 do início; Esc encerra; número + Enter.
  - A página NÃO traz atalho de tela preta/branca para o Impress (por isso o capítulo só cita B/W para o PowerPoint).
- Guia do Impress 7.0 em pt-BR — https://books.libreoffice.org/assets/Uploads/Documentation/pt-br/IG70/IG70GuiaDoImpress.pdf
  - Visualizações: "Normal, Estrutura de tópicos, Notas e Organizador de slides"; "Exibir > Slide mestre"; F5 primeiro slide, Shift+F5 slide atual; "Ocultar slide"; Console do apresentador (slide atual, próximo, anotações, cronômetro); painéis "Transição de slides" e "Animação" na Barra lateral; "Cria apresentações no formato ODP".
- Modos de exibição do PowerPoint — https://support.microsoft.com/pt-br/powerpoint/training/choose-the-right-view-for-the-task-in-powerpoint
  - Normal: "o modo de edição em que você trabalhará com mais frequência"; Classificação de Slides: "exibe todos os slides ... em miniaturas"; Estrutura de Tópicos: "exibe somente o texto nos slides"; Leitura, Apresentação, Apresentador.
- Slide mestre — https://support.microsoft.com/pt-br/powerpoint/training/what-is-a-slide-master-in-powerpoint (guia Exibir > Slide Mestre; tema tem um mestre e layouts relacionados).
- Layout — https://support.microsoft.com/pt-br/powerpoint/what-is-a-slide-layout ("Os espaços reservados são os contêineres de linha pontilhada em layouts de slide").
- Tema × modelo — https://support.microsoft.com/pt-br/powerpoint/understand-the-difference-between-powerpoint-templates-and-themes ("conjunto predefinido de cores, fontes e efeitos visuais"; "Eles estão na guia Design").
- Animação × transição — https://support.microsoft.com/pt-BR/PowerPoint/the-difference-between-animations-and-transitions ("Uma animação é um efeito especial que se aplica a um único elemento em um slide").
- Transições (guia Transições) — https://support.microsoft.com/pt-br/powerpoint/training/add-change-or-remove-transitions-between-slides
- Ocultar slide — https://support.microsoft.com/en-us/office/hide-or-show-a-slide-8313e1ec-3e20-4464-952f-387931554d69 ("A hidden slide remains in the file; it is merely hidden when you run Slide Show view.")
- Formatos — https://support.microsoft.com/pt-BR/PowerPoint/file-formats-that-are-supported-in-powerpoint (.ppsx: "Uma apresentação que sempre abre no modo de exibição de Apresentação de Slides em vez de no modo de exibição Normal."; .potx modelo; .pptm VBA; .odp)
- Anotações do orador — https://support.microsoft.com/pt-br/powerpoint/training/add-speaker-notes-to-your-slides ("visíveis em seu monitor, mas não são visíveis para o público")
- PDF no PowerPoint (Arquivo > Exportar, tipo PDF) — https://support.microsoft.com/es-ES/Office/collab-files/save-or-convert-to-pdf-or-xps-in-office-desktop-apps (página em espanhol; a pt-BR não abriu com esse conteúdo)
- PDF no LibreOffice — https://help.libreoffice.org/latest/pt/text/shared/01/ref_pdf_export.html ("Choose File - Export As - Export as PDF.")
- Inserir: tabela https://support.microsoft.com/en-us/PowerPoint/training/add-a-table-to-a-slide ("On the Insert tab, select Table."); imagens https://support.microsoft.com/pt-br/powerpoint/basic-tasks-for-creating-a-powerpoint-presentation ("Na guia Inserir, selecione Imagens"); vídeo https://support.microsoft.com/pt-BR/PowerPoint/training/insert-a-video-from-youtube-or-another-site ("Na guia Inserir da faixa de opções, selecione Vídeo"); Impress áudio/vídeo https://help.libreoffice.org/latest/pt/text/shared/01/moviesound.html ("Insert - Audio or Video").
- Não conferido: caminhos exatos de Inserir > Imagem e Inserir > Tabela no Impress (o capítulo só diz "menu Inserir"); a ajuda em pt (Portugal) usa "diapositivo", os nomes pt-BR vieram do Guia do Impress pt-BR (versão 7.0, não 24.x).

### 08-redes-e-internet

- Portas (registro IANA, buscas por serviço) — https://www.iana.org/assignments/service-names-port-numbers?search=...
  - ftp-data 20/tcp "File Transfer [Default Data]"; ftp 21/tcp "File Transfer Protocol [Control]"; ssh 22 "The Secure Shell (SSH) Protocol"; smtp 25 "Simple Mail Transfer"; domain 53 tcp/udp "Domain Name Server"; http 80 "World Wide Web HTTP"; pop3 110 "Post Office Protocol - Version 3"; imap 143/tcp "Internet Message Access Protocol"; https 443/tcp "http protocol over TLS/SSL"; submission 587 "Message Submission" (RFC 6409).
  - Observação: para 22, 25 e 80 a página aberta mostrava as linhas udp; os mesmos números constam como tcp no registro (ftp e domain foram conferidos em tcp). O download direto do CSV da IANA foi recusado pelo proxy.
- Portas padrão por esquema — https://www.rfc-editor.org/rfc/rfc9110 ("If the port subcomponent is empty or not given, TCP port 443 (the reserved port for HTTP over TLS) is the default.")
- Faixas privadas — https://www.rfc-editor.org/rfc/rfc1918 ("172.16.0.0 - 172.31.255.255 (172.16/12 prefix)")
- Camadas TCP/IP — https://www.rfc-editor.org/rfc/rfc1122.txt ("Application Layer", "Transport Layer", "Internet Layer", "Link Layer")
- IPv6 128 bits — https://rfc-editor.org/rfc/rfc8200.html ("IPv6 increases the IP address size from 32 bits to 128 bits")
- Notação IPv6 e "::" — https://www.rfc-editor.org/info/rfc4291 ("2001:DB8:0:0:8:800:200C:417A" "may be represented as" "2001:DB8::8:800:200C:417A")
- URL — https://www.rfc-editor.org/rfc/rfc3986 ("foo://example.com:8042/over/there?name=ferret#nose" / "scheme authority path query fragment")
- DHCP — https://rfc-editor.org/info/rfc2131 ("provides a framework for passing configuration information to hosts")
- DNS — https://www.rfc-editor.org/info/rfc1034 ("introduces domain style names, their use for Internet mail and host address support")
- LAN/WAN/MAN — https://www.cisco.com/c/en/us/products/switches/what-is-a-lan-local-area-network.html ("connects devices that are in a single, limited area"; "a wide area network (WAN) or metropolitan area network (MAN) covers larger geographic areas") e https://www.cisco.com/c/en/us/products/switches/what-is-a-wan-wide-area-network.html ("the Internet the world's largest WAN")
- Contas (python3 -I): 100 Mbps / 8 = 12,5 MB/s; 500 MB → 40 s; 4.000/12,5 = 320; 4.000/10 = 400; ipaddress.is_private: 172.20.5.1 True; 172.32.0.1, 172.15.9.9, 200.18.5.4, 8.8.8.8 False; compressão IPv6 conferida.
- Não conferido em fonte oficial: definição de PAN (Bluetooth), funções de modem e placa de rede/MAC, ponto de acesso, intranet/extranet e "banda larga" — conteúdo conceitual geral, escrito de forma genérica. O fascículo Redes do CERT.br no gov.br pediu login.

### 09-navegadores-e-busca

- Atalhos do Chrome (pt-BR) — https://support.google.com/chrome/answer/157179?hl=pt-br
  - Ctrl+T, Ctrl+Shift+T ("Reabrir guias fechadas anteriormente..."), Ctrl+W/Ctrl+F4, Ctrl+H ("Abrir a página do histórico em uma nova guia"), Ctrl+J, Ctrl+D, Ctrl+Shift+N, F5/Ctrl+R, "Shift + F5 ou Ctrl + Shift + r" (ignorando cache), Ctrl+L/Alt+D/F6, Ctrl+Shift+Delete.
- Atalhos do Edge (pt-BR, "novo Microsoft Edge") — https://support.microsoft.com/pt-br/edge/keyboard-shortcuts-in-microsoft-edge
  - "Ctrl+Shift+N | Abrir uma nova janela InPrivate"; Ctrl+Shift+R e Shift+F5 recarregam ignorando o cache; F5/Ctrl+R.
  - CONFLITO: a página em inglês (https://support.microsoft.com/en-us/edge/microsoft-edge-keyboard-shortcuts) retornou "Ctrl + Shift + P | Open a new InPrivate Browsing window"; a versão francesa e a pt-BR (novo Edge) dizem Ctrl+Shift+N. O capítulo usa Ctrl+Shift+N para o Edge e nenhuma questão depende do atalho do Edge.
- Atalhos do Firefox — https://support.mozilla.org/en-US/kb/keyboard-shortcuts-perform-firefox-tasks-quickly/revision/297519
  - "New Private Window" Ctrl+Shift+P; "Reload (override cache)" Ctrl+F5 ou Ctrl+Shift+R; Ctrl+H "History sidebar"; Ctrl+J; Ctrl+D; Ctrl+L/Alt+D/F6.
- Modo anônimo do Chrome — https://support.google.com/chrome/answer/95464?hl=pt-BR ("as organizações que gerenciam sua rede, como a escola, o empregador ou o provedor"; "O Chrome retém os favoritos salvos e os arquivos baixados")
- InPrivate do Edge — https://support.microsoft.com/en-US/edge/browse-inprivate-in-microsoft-edge ("without saving browsing history, cookies, site data, or form entries on your device"; downloads e favoritos são mantidos)
- Navegação privativa do Firefox — https://support.mozilla.org/en-US/kb/private-browsing-use-firefox-without-history ("Private Browsing does not make you anonymous on the Internet."; "doesn't protect you from keyloggers or spyware")
- Conexão segura no Chrome — https://support.google.com/chrome/answer/95617?hl=pt-BR ("Mesmo em uma conexão segura, tome cuidado ao compartilhar informações..."; "Não seguro")
- Pop-ups no Chrome — https://support.google.com/chrome/answer/95472/block-or-allow-pop-ups-in-chrome-computer?hl=en ("By default, Google Chrome blocks pop-ups")
- Cartilha CERT.br — https://cartilha.cert.br/livro/cartilha-seguranca-internet.pdf ("Cookies são pequenos arquivos que são gravados em seu computador..."; "Plug-ins, complementos e extensões são programas geralmente desenvolvidos por terceiros"; "Caso a página falsa utilize conexão segura, um novo certificado será apresentado")
- Fascículo Privacidade CERT.br — https://cartilha.cert.br/guardiao/fasciculo-privacidade-egc.pdf ("Use conexões seguras, como https para acesso a sites")
- Operadores do Google — https://support.google.com/websearch/answer/2466433?hl=pt-BR
  - Documentados: aspas, site:, hífen (-), before:, after:, filetype: (ex.: "documento sobre efeito fotoelétrico filetype:pdf"); "site:nytimes.com funciona, mas site: nytimes.com não".
  - OR e intitle: NÃO aparecem nessa página nem em https://developers.google.com/search/docs/monitor-debug/search-operators?hl=pt-br (que documenta filetype:, imagesize:, site:, src:). O capítulo só diz que não constam na ajuda oficial; nenhuma questão usa OR ou intitle:.
- Não conferido em fonte oficial: definição de cache do navegador (escrita de forma geral). O cadeado: resolvido em 22/12/2026 (ver a seção do fim deste arquivo; o Chrome trocou o cadeado por outro ícone em 2023).

## Fontes — Grupo D (capítulos 10, 11 e 12; questões I091–I120)

Observação geral: o domínio cartilha.cert.br bloqueia acesso direto por curl neste ambiente e as páginas HTML /malware/ e /criptografia/ não abriram pelo WebFetch. Foram usados o livro em PDF (versão 4.0, 2012; o texto extraído cobre só parte do livro) e os fascículos atuais em PDF (cartilha.cert.br/guardiao/…), que abriram.

### 10 — Correio eletrônico

- Formato usuário@domínio — RFC 5322, seção 3.4.1 — https://www.rfc-editor.org/rfc/rfc5322.html — "addr-spec = local-part "@" domain"
- Para, Cc, Cco — RFC 5322, seção 3.6.3 — mesma URL — "contains addresses of recipients of the message whose addresses are not to be revealed to other recipients"
- SMTP: transferência e relay — RFC 5321 — https://www.rfc-editor.org/rfc/rfc5321.html — "The objective of the Simple Mail Transfer Protocol (SMTP) is to transfer mail reliably and efficiently."
- Porta 587 (submissão) e 25 (relay) — RFC 6409 — https://www.rfc-editor.org/rfc/rfc6409.html — "Message relay is unaffected, and continues to use SMTP over port 25."
- Portas 465, 993 e 995 com TLS — RFC 8314 — https://www.rfc-editor.org/rfc/rfc8314.html — "imaps" … "(default port 993)"; "pop3s" … "(default port 995)"; submissions "(default port 465)"
- POP3, porta 110, baixa e apaga — RFC 1939 — https://www.rfc-editor.org/rfc/rfc1939.html — "normally, mail is downloaded and then deleted."
- IMAP, pastas no servidor, portas 143/993 — RFC 9051 — https://www.rfc-editor.org/rfc/rfc9051.html — "allows a client to access and manipulate electronic mail messages on a server"
- Responder / Responder a todos / Encaminhar e anexos — Microsoft Support — https://support.microsoft.com/pt-PT/Outlook/reply-to-or-forward-an-email-message — "Todos os anexos incluídos na mensagem original são incluídos automaticamente quando reencaminhar"; "Os anexos não estão incluídos."
- Arquivo grande como link do OneDrive — https://support.microsoft.com/pt-br/outlook/mail/add-pictures-or-attach-files-to-emails-in-outlook — "se o arquivo for muito grande para compartilhar como um anexo tradicional"
- Limite de 25 MB no Gmail e link do Drive — https://support.google.com/mail/answer/6584?hl=en-uk — "For personal Gmail accounts, the limit is 25 MB."
- Pastas do Outlook (Caixa de entrada, Rascunhos, Itens Enviados, Itens Excluídos/Eliminados, Arquivo) — https://support.microsoft.com/pt-BR/Outlook/working-with-message-folders-in-outlook-com — "é guardada uma cópia de todas as mensagens que envia na pasta Itens Enviados"
- Pasta Lixo Eletrônico — https://support.microsoft.com/pt-BR/Outlook/filter-junk-email-and-spam-in-outlook — "podem ser movido automaticamente para a pasta Lixo Eletrônico."
- Lixeira do Gmail, 30 dias — https://support.google.com/mail/answer/7401?hl=pt-br — "Após 30 dias: A mensagem é excluída permanentemente."
- Spam (definição) — Cartilha CERT.br, livro — https://cartilha.cert.br/livro/cartilha-seguranca-internet.pdf — "Spam é o termo usado para se referir aos e-mails não solicitados"
- Phishing, sinais e conduta — fascículo Phishing e Golpes — https://cartilha.cert.br/guardiao/fasciculo-phishing-golpes-egc.pdf — "Acesse o site digitando o endereço (URL) diretamente no navegador"
- NÃO conferido em fonte oficial: nome exato da pasta "Spam" do Gmail em página própria (só aparece no título "Denunciar spam no Gmail"); o Thunderbird ser da Mozilla foi afirmado como conhecimento geral.

### 11 — Segurança da informação

- Confidencialidade, integridade, disponibilidade, autenticidade — Glossário GSI (Portaria GSI/PR nº 93/2021, cópia do DOU no TSE) — https://sintse.tse.jus.br/documentos/2021/Out/19/diario-oficial-da-uniao-secao-1/gabinete-de-seguranca-institucional-portaria-no-93-de-18-de-outubro-de-2021-aprova-o-glossario-de-se — "propriedade pela qual se assegura que a informação esteja acessível e utilizável, sob demanda"
- Não repúdio na assinatura digital — mesmo glossário — "não repúdio, princípio em que não há dúvidas quanto ao remetente"
- Vírus depende do hospedeiro — Cartilha, livro, cap. 4 — https://cartilha.cert.br/livro/cartilha-seguranca-internet.pdf — "o vírus depende da execução do programa ou arquivo hospedeiro"
- Worm — fascículo Códigos Maliciosos — https://cartilha.cert.br/guardiao/fasciculo-codigos-maliciosos-egc.pdf — "Propaga-se automaticamente pelas redes, explorando vulnerabilidades nos sistemas e aplicativos instalados"
- Bot/botnet — fascículo e livro — "possui mecanismos de comunicação com o invasor que permitem que ele seja remotamente controlado."; "Possui processo de infecção e propagação similar ao do worm"
- Cavalo de troia — livro — "necessitam ser explicitamente executados para que sejam instalados no computador"
- Ransomware — https://cartilha.cert.br/ransomware/ — "Ransomware é um tipo de código malicioso que torna inacessíveis os dados armazenados em um equipamento"; infecção por e-mail e por vulnerabilidades; procura outros dispositivos conectados; pagar não garante.
- Spyware, keylogger, screenlogger, adware, backdoor, rootkit — livro e fascículo — "Captura e armazena as teclas digitadas."; "Pode ser usado tanto de forma legítima quanto maliciosa, dependendo de como é instalado"; "Pode ser incluído pela ação de outros códigos maliciosos"; "os rootkits atualmente têm sido também utilizados e incorporados por outros códigos maliciosos"
- Phishing, pharming, boato — livro — "Pharming é um tipo específico de phishing que envolve a redireção da navegação do usuário para sites falsos"; "por meio de alterações no serviço de DNS"; "Um boato, ou hoax, é uma mensagem que possui conteúdo alarmante ou falso"
- Engenharia social — fascículo Phishing e Golpes — "Engenharia social é o termo usado quando uma pessoa tenta convencer outra a executar ações"
- Senhas, gerenciador, verificação em duas etapas — fascículo Autenticação — https://cartilha.cert.br/guardiao/fasciculo-autenticacao-egc.pdf — "escolha, por exemplo, três palavras aleatórias"; "A verificação em duas etapas adiciona uma segunda camada de proteção"
- Fatores (sabe, tem, é) — Glossário GSI, AUTENTICAÇÃO DE MULTIFATORES — "utilização de dois ou mais fatores de autenticação para concessão de acesso a um sistema"
- Firewall — Glossário GSI — "ferramenta para evitar acesso não autorizado, tanto na origem quanto no destino"; antivírus e firewall pessoal ativos — fascículo Códigos Maliciosos (recomendações).
- Chave simétrica, pública, privada, assinatura digital, certificado, AC — Glossário ITI — https://www.gov.br/iti/pt-br/centrais-de-conteudo/glossario — "Algoritmo de criptografia que usa somente uma chave, tanto para cifrar como para decifrar."; "usada para criar assinaturas digitais e para decifrar mensagens ou arquivos cifrados com a chave pública"; "Entidade que emite, renova ou revoga certificados digitais"
- Alteração posterior detectável (integridade) — Lei 14.063/2020, art. 4º — https://www.planalto.gov.br/ccivil_03/_ato2019-2022/2020/lei/l14063.htm — "qualquer modificação posterior é detectável"
- Backup — fascículo Backup — https://cartilha.cert.br/guardiao/fasciculo-backup-egc.pdf — "Armazene as cópias em locais diferentes"; "Não deixe as mídias conectadas o tempo todo"; "Tenha pelo menos 2 cópias dos dados."
- NÃO conferido: as páginas HTML da Cartilha (/malware/, /criptografia/) não abriram; a parte do livro sobre "requisitos básicos de segurança" e criptografia (cap. 7 e 9) não veio no texto extraído — por isso os pilares e a criptografia foram conferidos no glossário do GSI e no do ITI. A frase sobre o screenlogger ("grava a tela nos cliques do mouse") vem do resumo do livro e do fascículo, sem trecho literal curto anotado.

### 12 — Computação em nuvem e trabalho colaborativo

- Definição, 5 características, IaaS/PaaS/SaaS, 4 modelos de implantação — NIST SP 800-145 — https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication800-145.pdf — "a model for enabling ubiquitous, convenient, on-demand network access"; "provisioned for exclusive use by a specific community of consumers"
- Mesmos modelos no glossário do GSI — URL do glossário acima — "infraestrutura de nuvem dedicada para uso exclusivo de uma comunidade"
- Papéis Leitor / Comentador / Editor; Restrito e Qualquer pessoa com o link — https://support.google.com/drive/answer/2494822?hl=pt-BR — "qualquer pessoa que tenha o link pode usar o arquivo, sem fazer login na Conta do Google."
- OneDrive: Pode editar / Pode revisar / Pode exibir; Qualquer pessoa; expiração e senha — https://support.microsoft.com/pt-BR/onedrive/share-files-and-folders-in-microsoft-onedrive — "Definir data de expiração"; "Definir senha"
- Lixeira do OneDrive 30/93 dias — https://support.microsoft.com/pt-br/office/excluir-ou-restaurar-arquivos-e-pastas-no-onedrive-949ada80-0026-4db3-a953-c99083e6a84f — "os itens na reciclagem são automaticamente eliminados 30 dias após terem lá sido colocados."
- Histórico de versões no Google Docs — https://support.google.com/docs/answer/190843?hl=pt-BR — "No canto superior direito, clique em "Última edição""; "Restaurar esta versão"; "Nomear esta versão"
- Coautoria no Excel/Microsoft 365, Salvamento Automático — https://support.microsoft.com/pt-br/Excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring — "pode ver as alterações feitas por outras pessoas rapidamente, em apenas alguns segundos."
- Google Meet: Apresentar agora — https://support.google.com/meet/answer/9308856?hl=pt-BR — "Você pode apresentar uma guia, uma janela específica ou a tela inteira em uma reunião."
- Teams: link de convite, ID da reunião, web — https://www.microsoft.com/pt-br/microsoft-teams/join-a-meeting — "em qualquer dispositivo (Windows, iOS, Android ou Linux) ou na Web"
- Sincronização × backup: a ideia de que a sincronização replica exclusões/alterações foi deduzida da definição de sincronização e da nota da Microsoft sobre arquivos apagados da nuvem; nenhuma página oficial abriu com a frase "sincronização não é backup". O fascículo Backup do CERT.br até lista a sincronização como uma das formas de backup — por isso o capítulo fala em "cópia separada, de outro momento" e não afirma que a sincronização nunca serve como backup.
- NÃO conferido: página do NIST em csrc.nist.gov (foi usado o PDF oficial em nvlpubs.nist.gov).


### 13 — Arquitetura e organização de computadores (edital 8.1)

Conferido em 15/12/2026.

- Ciclo de instrução, PC, CISC × RISC — slides MC404, Unicamp — https://ic.unicamp.br/~rodolfo/mc404/slides/organizacao-basica-de-computadores.pdf — "Solicita a leitura da memória enviando o endereço da instrução (PC)"; "O processador decodifica o dado como instrução"; "O processador executa a instrução"; "O processador tem um registrador especial, chamado PC, que indica onde está a próxima instrução na memória"; "É comum arquiteturas CISC possuírem instruções com mais sub-ações"; "É comum arquiteturas RISC possuírem mais registradores"; "É comum arquiteturas CISC serem implementadas total ou parcialmente com microinstruções"
- E/S programada, por interrupção e DMA; controlador e driver — slides EEL770, UFRJ — https://www.gta.ufrj.br/~cruz/courses/eel770/slides/14_entrada_saida.pdf — "Espera dispositivo ficar pronto"; "Executa outro processo até ser chamado por interrupção"; "Acesso Direto à Memória"; "Converte sinais entre processador e dispositivo"; "Lidam com as peculiaridades de cada dispositivo"
- Doutrina, sem trecho literal anotado: arquitetura × organização, Harvard, registrador IR, pipeline e previsão de desvio, x86 como CISC e ARM/RISC-V/MIPS como RISC, E/S mapeada em memória × isolada (IN/OUT). Conteúdo clássico de livros-texto de arquitetura (Stallings, Patterson e Hennessy), escrito com palavras próprias.

### 14 — Montagem, manutenção e diagnóstico (edital 8.2)

- Descarga eletrostática, desligar e desconectar, bipes, sintomas "não liga" e "liga mas não dá tela", pasta térmica, encaixe de memória, tensão da fonte — minicurso de manutenção, UFES — https://www.inf.ufes.br/~zegonc/material/Introducao_a_Computacao/Minicurso_Manutencao_%20_Computadores.pdf — "A energia eletrostática pode causar danos ao seu computador"; "Desligue o computador e desconecte todos os periféricos;"; "Cada computador tem um sistema de bips diferente"; "Limpe a pasta térmica e coloca a nova(coloque pouca);"; "Um tipo de memória só encaixa no slot do mesmo tipo."; "Ligar a fonte com uma voltagem diferente da sua instalação elétrica pode queimar todos os componentes"
- Notebook: teclado com líquido, baterias, upgrade, adaptadores sem fio — material Manutenção e Suporte em Hardware II, IFPB — https://estudante.ifpb.edu.br/media/cursos/109/disciplina/Manuten%C3%A7%C3%A3o_e_Suporte_em_Hardware_II.pdf — "problemas com o teclado: mau contato e derramamento de líquidos"; "upgrade de processador"; "Instalação de adaptadores wireless: drivers"
- Doutrina, sem trecho literal anotado: o método em seis passos de solução de problemas, a tabela de sintomas além dos dois da UFES (bateria CMOS, superaquecimento, lentidão), a ordem de montagem, Gerenciador de Dispositivos, bateria estufada, manutenção por software de tablet e smartphone (modo de segurança, restauração de fábrica) e o bloco de servidores (RAID, hot swap, fonte redundante, memória ECC, gerência fora de banda, janela de manutenção). Escrito com palavras próprias a partir de conhecimento geral de suporte técnico.

### 15 — Impressoras, FireWire, Bluetooth e placa de som (edital 8.3)

- Impacto × sem impacto; matricial; jato de tinta; laser — Infopédia — https://www.infopedia.pt/$impressora-(informatica) — "Existem impressoras de impacto e impressoras sem impacto, estas deixam marcas sem tocar no papel."; "imprimem os caracteres progressivamente usando uma matriz retangular de agulhas finas"
- Matricial: 9 agulhas, várias vias, papel contínuo — Guia do usuário Epson LX-350 — https://files.support.epson.com/htmldocs/lx350_/lx350_ug7/html/featu_1.htm — "uma impressora de matriz de pontos com 9 agulhas"; "formulários de várias vias (com um original e até quatro cópias)"; "papel contínuo"
- Laser: tambor, toner, fusor — IFRN, aula de impressora laser — https://docente.ifrn.edu.br/jeangaldino/disciplinas/2015.1/manutencao-perifericos/aula-impressora-laser — "uma espécie de tambor (ou cilindro) revestido por um material que permite a aplicação de uma carga eletrostática"; "um material em pó muito fino e pigmentado chamado toner"; "um mecanismo formado por dois cilindros de nome fusor (ou fuser, em inglês)"
- FireWire — Indiana University Knowledge Base — https://kb.iu.edu/d/ahxe — "a high-speed serial bus, developed by Apple and Texas Instruments"; "speeds of 100, 200, and 400 Mbps"; "up to 63 external devices"; "hot swapping"; "isochronous data transfer"; "iLink or Lynx"
- Bluetooth — Bluetooth SIG, Tech Overview — https://www.bluetooth.com/learn-about-bluetooth/tech-overview/ — "streams data over 79 channels in the 2.4GHz unlicensed industrial, scientific, and medical (ISM) frequency band"; "Frequency-Hopping Spread Spectrum (FHSS)"; "designed for very low power operation"; "mainly used to enable wireless audio streaming"; "point-to-point, broadcast and mesh"
- Placa de som: conversão analógico/digital, amostragem e bits — hardware.com.br — https://www.hardware.com.br/artigos/fatiando-som/amp/ — "Um estágio muito importante na aquisição de áudio é a conversão analógico/digital."
- Doutrina, sem trecho literal anotado: jato de tinta térmica × piezoelétrica, as seis etapas da laser, os defeitos típicos de cada impressora, impressora térmica, CMYK, FireWire 800 e ligação em cadeia, piconet com até sete ativos e scatternet, pareamento, CD a 44,1 kHz e 16 bits, cores dos conectores P2 e o cálculo de níveis (2 elevado ao número de bits).

## Conferência de 22/12/2026 (revisão Opus, passo 2)

Páginas baixadas com curl e lidas no texto bruto (busca do termo no texto inteiro antes de concluir).

- Barra de tarefas do Windows 11 (relida) — https://support.microsoft.com/pt-br/windows/experience/personalization/customize-the-taskbar-in-windows
  - "Não há configurações para mover uma barra de tarefas para a parte superior ou lateral da tela." (continua valendo; capítulo 02 e I017 sem mudança)
- Menu Iniciar atual — https://support.microsoft.com/pt-br/windows/personalizar-o-menu-iniciar-do-windows-fde6f576-0fc0-0813-6b0d-d3ec1d244c50
  - "Todos : aplicativos instalados que podem ser exibidos no modo de exibição de categoria, grade ou lista." / "incluindo Categoria, Grade e Lista"
- Windows 10 ESU — https://support.microsoft.com/en-us/windows/windows-10-consumer-extended-security-updates-esu-program-33e17de9-36b3-43bb-874d-6c53d2e4bf42
  - "Both enrollment options provide extended security updates through October 12, 2027."
  - Empresas: https://learn.microsoft.com/en-us/windows/whats-new/extended-security-updates — "can receive security updates for a maximum of three years after end of support"; "The price doubles every consecutive year"
- Compactar no Windows 11 (relido) — https://support.microsoft.com/pt-br/windows/compactar-e-descompactar-arquivos-zip-8d28fa72-f2f9-712f-67df-f80cf89fd4e5
  - "Mostrar mais opções > Enviar para pasta > Comprimida (zipada)"; "Extrair tudo"; "Windows 11, versão 24H2 suporta ZIP, RAR. Formatos de arquivo 7z e TAR."
- Atalhos do Word em pt-BR (relida) — https://support.microsoft.com/pt-br/office/atalhos-de-teclado-do-word-95ef89dd-7142-4b50-afb2-f762f663ceb2
  - Continua com teclas do inglês: "Alinhar o parágrafo à direita. Ctrl+R" e até "Centralizar o parágrafo. Ctrl+H". O Ctrl + G do Word em português segue sem página oficial; fica por decisão do dono (CLAUDE.md do projeto) e com o aviso do capítulo 05.
- Writer: registrar alterações — https://help.libreoffice.org/latest/pt-BR/text/shared/guide/redlining_enter.html
  - "escolha Editar - Registrar alterações . Em seguida, escolha Gravar ." (o capítulo dizia "Registrar"; corrigido)
- Writer: anotação — https://help.libreoffice.org/latest/pt-BR/text/shared/01/04050000.html
  - "Utilize o comando Inserir - Anotação ou a combinação de teclas Comando + Opção Ctrl + Alt + C"
- Calc: F4 alterna referências — https://help.libreoffice.org/latest/pt-BR/text/scalc/04/01020000.html
  - linha da tabela: "Reorganiza as referências relativas ou absolutas (por exemplo, A1, $A$1, $A1, A$1) no campo de entrada." | "F4" (conferido no HTML da tabela, não só no texto extraído)
- PROCX no Calc — https://help.libreoffice.org/latest/pt-BR/text/scalc/01/func_xlookup.html — "Esta função está disponível desde o LibreOffice 24.8."
- PROCX no Excel — https://support.microsoft.com/pt-br/office/fun%C3%A7%C3%A3o-procx-b7fd680e-6d10-43e6-84f9-88eae8bf5929 — "Aplica-se a Excel para Microsoft 365 ... Excel 2024 ... Excel 2021"; "O PROCX não está disponível no Excel 2016 e Excel 2019."
- Impress: abas dos modos — Guia do Impress 26.2 — https://books.libreoffice.org/en/IG262/IG26201-IntroducingImpress.html — "Click on a tab at the top of the Workspace. If tabs are not displayed, then go to View > Views Tab Bar on the Menu bar."
- Impress: Organizador de slides em pt-BR — https://help.libreoffice.org/latest/pt-BR/text/simpress/01/03100000.html — "Organizador de slides Exibe versões em miniatura dos slides para que possam ser facilmente reordenados." / "Escolha Exibir - Organizador de slides"
- Chrome: o cadeado virou outro ícone — https://blog.chromium.org/2023/05/an-update-on-lock-icon.html — "we will be replacing the lock icon in Chrome's address bar with a new "tune" icon"; "scheduled to launch in Chrome 117, which releases in early September 2023"; motivo: o cadeado era lido como sinal de site confiável ("Does not imply "trustworthy"").
  - Ajuda atual do Chrome (https://support.google.com/chrome/answer/95617?hl=pt-BR) fala em "símbolo de status de segurança à esquerda do endereço da Web" e não usa a palavra cadeado.
- Edge: atalhos (página en-US) — https://support.microsoft.com/en-us/microsoft-edge/keyboard-shortcuts-in-microsoft-edge-50d3edab-30d9-c7e4-21ce-37fe2713cfad — "Alt + D Select the URL in the address bar to edit"; "Ctrl + Shift+ Delete Open clear browsing data options"; "Shift + F5 Reload the current tab, ignoring cached content"; F6 no Edge é "Move focus to next pane" (por isso o capítulo cita F6 só para Chrome e Firefox).
- Google Docs: histórico de versões (relido) — https://support.google.com/docs/answer/190843?hl=pt-BR — "No canto superior direito, clique em "Última edição" ."; "Você precisa ter permissão de editor para procurar versões anteriores de um arquivo."
- Gmail: 25 MB (relido) — https://support.google.com/mail/answer/6584?hl=pt-BR — "Para contas pessoais do Gmail, o limite é de 25 MB."
- OneDrive (relido) — https://support.microsoft.com/pt-br/office/compartilhar-arquivos-e-pastas-do-onedrive-9fcc2f7d-de0c-4cec-93b0-a82024800c07
  - "Para documentos do Word, use Pode revisar para permitir que alguém adicione comentários e sugestões."
  - Data de expiração e senha: "Observação Disponível apenas para assinantes do Microsoft 365."
  - "Qualquer pessoa permite que qualquer pessoa que receba a ligação abra o item sem iniciar sessão."
- Setup do firmware (capítulo 14, conteúdo novo) — https://learn.microsoft.com/pt-br/windows-hardware/manufacture/desktop/boot-to-uefi-mode-or-legacy-bios-mode
  - "Inicialize o computador e pressione a tecla do fabricante para abrir os menus. Teclas comuns usadas: Esc, Delete, F1, F2, F10, F11 ou F12 . Em tablets, os botões comuns são Volume para cima ou Volume para baixo"
  - "selecione Ligar/Desligar ( )> e segure Shift ao selecionar Reiniciar . Selecione Solucionar problemas > Opções avançadas > Configurações de firmware UEFI"
  - "Em geral, instale o Windows usando o modo UEFI mais recente , pois ele inclui mais recursos de segurança do que o modo BIOS herdado."; "Por exemplo, selecione UEFI: Unidade USB ou BIOS: Rede/LAN"
  - Inicialização Segura — https://support.microsoft.com/pt-br/windows/windows-11-e-inicializa%C3%A7%C3%A3o-segura-a8ff1202-c0d9-42f5-940f-843abef64fad — "permitindo que apenas software confiável e assinado digitalmente seja executado durante o processo de inicialização"; caminho "Configurações , selecione Sistema , escolha Recuperação ... Reiniciar agora em Inicialização avançada"; "você precisará alternar o modo de inicialização do computador de um habilitado como BIOS "Herdado" (também conhecido como modo "CSM") para UEFI"
- USB (capítulo 15, conteúdo novo)
  - USB original e 480 Mb/s — https://www.usb.org/faq — "Does USB support data rates besides 12 Mb/s and 1.5 Mb/s? Yes. The new hi-speed data transfer rate is 480 Mb/s."
  - USB 3.2 — https://www.usb.org/usb-32-0 — "USB 3.2 identifies three transfer rates – 20Gbps, 10Gbps, and 5Gbps."
  - USB4 — https://www.usb.org/usb4 — "up to 80 Gbps operation over 80 Gbps certified cables"; "Backwards compatibility with all previous versions of USB"; "the resulting connection scales to the best mutual capability of the devices being connected"
  - Rótulos de velocidade — https://usb.org/sites/default/files/usb_performance_logo_usage_guidelines_20240621.pdf (PDF, lido com pdftotext) — "USB 5Gbps, USB 10Gbps, USB 20Gbps, USB 40Gbps, and USB 80Gbps Packaging Logos"; "indicates the port's signaling capability (i.e. 5Gbps, etc.)"
  - Não conferido literalmente: a ligação do nome "USB 2.0" com 480 Mb/s (a FAQ diz "new hi-speed data transfer rate", sem o número da versão) e "USB-C é o formato do conector" (o site da USB-IF lista "USB Type-C® Cables and Connectors", sem frase que defina). Os dois são o uso corrente do próprio site da USB-IF.
- Monitor (capítulo 15, conteúdo novo)
  - Taxa de atualização — https://support.microsoft.com/pt-br/windows/alterar-a-taxa-de-atualiza%C3%A7%C3%A3o-da-tela-no-windows-c8ea729e-0678-015c-c415-f806f04aae5a — "Por exemplo, uma tela de 60 Hz atualizará a tela 60 vezes por segundo."
  - Resolução — https://support.microsoft.com/pt-br/windows/alterar-a-resolu%C3%A7%C3%A3o-de-tela-no-windows-5effefe3-2eac-e306-0b5d-2073b765876b — "Role para Escala e layout . Em Resolução da tela , selecione a resolução marcada ( Recomendada )." (a página traduz o caminho como "Exibição do sistema"; o capítulo diz "Sistema, na parte de vídeo" para não depender do rótulo exato)
- Restaurar versão no Excel com coautoria — https://support.microsoft.com/pt-br/Excel/get-started/collaborate-on-excel-workbooks-at-the-same-time-with-co-authoring — "Se quiser restaurá-la para a versão atual, aguarde até que já ninguém esteja a cocriar" (frase do capítulo 12 confirmada)
- Não abriram nesta conferência (404 ou bloqueio; não contornado): página pt-BR da Microsoft "Salvar como PDF" do PowerPoint (o caminho Arquivo > Exportar continua conferido só na página em espanhol); página pt-BR "Alinhar ou justificar texto no Word"; wiki.documentfoundation.org (proteção anti-robô).
