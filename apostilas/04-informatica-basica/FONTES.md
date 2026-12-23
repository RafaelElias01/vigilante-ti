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

### 15 — Unidades de entrada e saída: monitor, mouse, impressoras e conexões (edital 8.3)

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

## Correções da auditoria de 22/12/2026 (feitas em 23/12/2026)

Fontes dos blocos e questões novos ou reescritos (I148 em diante e as antigas ajustadas), abertas em 23/12/2026. O que não pôde ser conferido está anotado em cada grupo e ficou fora do texto.

### Capítulos 01 a 04

Trechos curtos copiados da página para conferência (não vão para o texto do aluno). Algumas páginas vieram
de cópia em cache da ferramenta de busca; a data da cópia está anotada quando a ferramenta a informou.

#### Provas e gabarito (para as seções "Como a Fundatec cobrou" e as marcas)

| Fato | Fonte | Trecho / conta |
|---|---|---|
| Q33 do cargo: script.sh com x, falha pelo nome; alternativas `chmod a+x script.sh; script.sh`, `./.script.sh`, `.script.sh`, `./script.sh`, `../script.sh` | https://arquivos.qconcursos.com/prova/arquivo_prova/86091/fundatec-2021-pge-rs-analista-de-informatica-prova.pdf | resumo da página (não reproduzido no capítulo) |
| Q42 (definição: cmdlets), Q43 (WSL; distratores VMWare, VirtualBox, Xen, LXC), Q44 (INCORRETA sobre WSUS), Q46 (canais virtuais, T.120, porta 3389 → RDP); Q45 é engenharia de requisitos, por isso a marca do cap. 02 cita Q42, Q43, Q44 e Q46 (e não "Q42 a Q46") | mesma prova | resumo da página |
| Q44: a falsa é a de que todos os computadores precisam acessar o Microsoft Update | mesma prova | "Every computer on the network must reach Microsoft Update for WSUS to work" (resumo da ferramenta) |
| Gabarito definitivo do Analista de Informática: Q33 D, Q42 C, Q43 A, Q44 E, Q46 B; nenhuma anulada nesse cargo | https://www.pge.rs.gov.br/upload/arquivos/202202/17085257-626-edital-02-2022-gabaritos-definitivos.pdf | letras lidas no PDF oficial |
| Técnico Administrativo Q38 (compactação e backup), Q40 (Configurações > Sistema > Sobre); Técnico em Informática (extensões pelas Opções do Explorador) | `docs/auditorias/auditoria-04.md` e GUIA.md | não abri essas provas: só cito o assunto, sem formato nem gabarito |

#### Cap. 01 — Hardware e software

Nenhum fato técnico novo: o bloco "Como usar esta apostila" e as pegadinhas reaproveitam fatos já conferidos no
`FONTES.md` (volatilidade, UC/ULA, Mbps ÷ 8, KB/KiB, licenças, periféricos). A ordem de estudo vem do GUIA.md.

#### Cap. 02 — Windows

| Fato | Fonte | Trecho |
|---|---|---|
| Caminho Configurações > Sistema > Sobre (igual no 10 e no 11); clique direito em Iniciar > Configurações | https://support.microsoft.com/pt-br/windows/which-version-of-windows-operating-system-am-i-running-628bec99-476a-2c13-5296-9dd081cdd808 | "Clique com o botão direito do mouse em Iniciar e escolha Configurações", depois Sistema e Sobre |
| A tela mostra Especificações do dispositivo (processador, RAM instalada, 32 ou 64 bits) e Especificações do Windows (edição e versão) | mesma página (versão em inglês: cache de 22/12/2026) | "Tipo de processador", "Quantidade de RAM instalada", 32 bits ou 64 bits; edição e versão |
| Extensões pela janela de opções: aba de exibição, desmarcar "Hide extensions for known file types" | https://learn.microsoft.com/en-us/archive/technet-wiki/1784.windows-how-to-view-file-name-extensions (TechNet Wiki arquivado, domínio da Microsoft, mas texto de comunidade) | "clear the Hide extensions for known file types check box, and then click OK" |
| Nomes em português: Opções (ou Opções de Pasta), aba Modo de Exibição, "Ocultar as extensões dos tipos de arquivo conhecidos"; no Windows 10 pela guia Exibir > Opções | https://www.ninjaone.com/pt-br/blog/mostrar-extensoes-de-arquivo-windows/ (**fonte não oficial**, fabricante de software) | "Clique na guia Modo de Exibição em Opções do Explorador de Arquivos." / "Desmarque “Ocultar as extensões dos tipos de arquivo conhecidos”." |
| Windows 10: guia Exibir > Opções (Alterar pasta e opções de pesquisa); a Acer chama a aba de Exibir | https://community.acer.com/pt/kb/articles/15108-como-mostrar-arquivos-ocultos-no-windows-10-e-11 (fabricante) | "Selecione Exibir > Opções > Alterar pasta e opções de pesquisa" — por isso o texto diz "Modo de Exibição (em algumas traduções, Exibir)" |
| Windows 11/10: Exibir > Mostrar > Extensões de nome de arquivo | https://support.microsoft.com/en-us/windows/da4a4430-8e76-89c5-59f7-1cdbbc75cb01 (cache 22/12/2026) | "In File Explorer, select View > Show > File name extensions." |
| **M2 Lixeira**: de disquete ou unidade de rede, a exclusão não vai para a Lixeira | https://kb.iu.edu/d/ahag (Indiana University, página ARQUIVADA; **material de universidade, não da Microsoft**) | "If you are deleting items from a floppy disk or a network drive, you cannot make them delete to the Recycle Bin." |
| Shift + Delete sem Lixeira | já no `FONTES.md` (revisões de 15 e 22/12) | — |
| PowerShell: cmdlets no formato Verbo-Substantivo; Get-Verb lista verbos aprovados | https://learn.microsoft.com/en-us/training/modules/understand-command-syntax-windows-powershell/2-discover-structure-of-powershell-cmdlets (cache 13/10/2026) | "The common format that PowerShell cmdlets use is the Verb-Noun notation." / "run the Get-Verb command" |
| Get-Process, Get-Service, Get-Help | https://learn.microsoft.com/en-us/powershell/scripting/learn/ps101/02-help-system | "Get-Process is the cmdlet to determine what processes are running, and Get-Service is the cmdlet to retrieve a list of services." / "Get-Help is a multipurpose command that helps you learn how to use commands" |
| WSL: Linux no Windows sem VM separada nem dual boot | https://learn.microsoft.com/en-us/windows/wsl/about (cache 20/12/2026) | "run a Linux environment on your Windows machine, without the need for a separate virtual machine or dual booting" |
| RDP na porta 3389 por padrão | https://learn.microsoft.com/en-gb/windows-server/remote/remote-desktop-services/clients/change-listening-port (cache 30/11/2026) | "over the Remote Desktop Protocol (RDP), listening on port 3389 by default" |
| WSUS: distribuir atualizações; upstream; obsoleto mas com suporte | https://learn.microsoft.com/windows-server/administration/windows-server-update-services/get-started/windows-server-update-services-wsus (cache 24/11/2026) | "provides a way for IT administrators to deploy the latest Microsoft product updates" / "The WSUS server that acts as an update source is called an upstream server." / "WSUS is deprecated and is no longer adding new features. However, it continues to be supported" |
| Windows 8: tela Iniciar substitui o Menu Iniciar; blocos em vez de ícones; bloco mostra informação sem abrir; botão Iniciar removido | https://techcommunity.microsoft.com/blog/askperf/windows-8--windows-server-2012-start-screen-and-user-interface-part-1/375111 (blog da Microsoft) | "The Start screen replaces the Start menu from previous versions of Windows." / "In Windows 8 you launch applications using tiles, instead of icons." |
| Windows 8.1: botão Iniciar volta, mas não é o menu antigo; iniciar direto na área de trabalho; mais tamanhos de bloco | https://techcommunity.microsoft.com/blog/askperf/windows-8-1--windows-server-2012-r2---updated-shell-ui-changes/375418 (blog da Microsoft) | "The Start Button is back with Windows 8.1! Although it's not the actual start menu." / "the ability to boot directly to your desktop" |
| Fim do suporte do Windows 8.1 em 10/01/2023 | https://learn.microsoft.com/en-us/lifecycle/announcements/windows-8-1-end-support-january-2023 (cache 04/12/2026) | "Windows 8.1 will reach the end of support on January 10, 2023." |

#### Cap. 03 — Linux

| Fato | Fonte | Trecho / teste |
|---|---|---|
| Shebang `#!` indica o interpretador; `#!/usr/bin/env bash` acha o bash pelo PATH; `chmod` liga o bit de execução; `bash arquivo` executa o script | https://www.gnu.org/s/bash/manual/html_node/Shell-Scripts.html | "the remainder of the line specifies an interpreter for the program" / "made executable by using the chmod command to turn on the execute bit" |
| Nome sem barra: procura nas pastas do PATH; com barra: executa o arquivo indicado | https://www.gnu.org/s/bash/manual/html_node/Command-Search-and-Execution.html (cache 22/12/2026) | "Bash searches each element of $PATH for a directory containing an executable file by that name." |
| Pipe liga a saída de um comando à entrada do seguinte | https://www.gnu.org/s/bash/manual/html_node/Pipelines.html | "The output of each command in the pipeline is connected via a pipe to the input of the next command." |
| `>` cria ou zera o arquivo; `>>` acrescenta; descritor 2 = saída de erro | https://www.gnu.org/s/bash/manual/html_node/Redirections.html | "if it does exist it is truncated to zero size" / "opened for appending" / "standard error (file descriptor 2)" |
| `.` executa os comandos no shell atual | https://www.gnu.org/s/bash/manual/html_node/Bourne-Shell-Builtins.html | "Read and execute commands from the filename argument in the current shell context." |
| Testes feitos hoje (bash, como root, num contêiner): sem x, `./script.sh` dá permissão negada (também como root) e `bash script.sh` roda; com x, `script.sh` dá comando não encontrado e `./script.sh` roda; `../w2t/script.sh` e `. script.sh` rodam; `.script.sh` não encontrado; `./.script.sh` arquivo inexistente; `chmod +x` deixa `-rwxr-xr-x`; `echo a > t.txt; echo b >> t.txt` → a, b; `ls /naoexiste 2> erros.txt` grava o erro; `grep -i erro log.txt \| wc -l` → 2 | execução local | saídas conferidas |

#### Cap. 04 — Arquivos, pastas e backup

| Fato | Fonte | Trecho |
|---|---|---|
| Zip ocupa menos espaço e transfere mais rápido; Enviar para > Pasta compactada; Extrair Tudo | https://support.microsoft.com/en-us/windows/zip-and-unzip-files-8d28fa72-f2f9-712f-67df-f80cf89fd4e5 (cache 22/12/2026) | "take up less storage space and can be transferred to other computers more quickly" |
| Arquivo criptografado posto num zip sai sem criptografia; Windows não trabalha com arquivos compactados criptografados (7-Zip, WinRAR) | mesma página | o artigo avisa que arquivos criptografados ficam sem criptografia ao descompactar e que o Windows "does not support operations on encrypted archive files" |
| Lixeira em pen drive/pasta de rede | ver cap. 02 (fonte de universidade) | — |
| Tipos de backup, atributo de arquivamento, regra 3-2-1 | já no `FONTES.md` | o exemplo novo é conta: completo de domingo + diferencial de quarta = 2 cópias; com incremental, completo + seg + ter + qua = 4 |

#### O que não consegui conferir (e por isso não escrevi)

- **Fonte oficial da Microsoft para a Lixeira em pen drive e pasta de rede**: não achei; só respostas de comunidade
  (Microsoft Q&A, Tech Community) e a página arquivada da Indiana University. O texto diz "em geral" e não afirma
  que o Windows mostra aviso de exclusão permanente.
- Como abrir as Opções do Explorador **no Windows 11** (botão Ver mais): não achei fonte que nomeasse o caminho;
  o texto só dá o caminho do Windows 10 (guia Exibir > Opções) e o caminho Exibir > Mostrar do Windows 11.
- Rótulos exatos em português da janela de opções: só fonte não oficial (NinjaOne) e da Acer, que divergem no nome
  da aba (Modo de Exibição × Exibir); o texto menciona as duas.
- Se Sobre é o último item da lista de Sistema: não conferido; tirei essa frase.
- Data de lançamento do Windows 8 e fim do suporte do Windows 8 (sem o .1): não conferidos; não citados.
- Se o RDP usa TCP na porta 3389: a página da Microsoft só diz porta 3389; não escrevi TCP.
- Formato e gabarito das questões de Técnico Administrativo (Q38, Q40) e de Técnico em Informática: não abri essas provas.

### Capítulos 05 a 07

Acesso: 23/12/2026 (WebFetch; várias páginas vieram de cópia guardada pelo próprio WebFetch, com a data
da cópia anotada entre parênteses). Trechos curtos copiados das respostas.

#### 05 — Editores de texto

- Opções de colagem do Word (nomes em pt-BR, teclas K, M, U, T, padrão, onde mudar o padrão) —
  https://support.microsoft.com/pt-br/office/controlar-a-formata%C3%A7%C3%A3o-ao-colar-texto-20156a41-520e-48a6-8680-fb9ce15bf3d6 (cópia de 08/12/2026)
  - "Manter Formatação Original" (K); "Mesclar Formatação" (M): remove a maior parte da formatação direta, preserva negrito e itálico de partes, adota o estilo do parágrafo; "Imagem" (U), só com assinatura do Microsoft 365; "Manter Somente Texto" (T): tabelas viram parágrafos, gráficos descartados.
  - Padrão: "Arquivo > Opções > Avançado", seção "Recortar, copiar e colar".
- Mesma página em inglês (padrão e Ctrl para abrir o botão) — https://support.microsoft.com/office/control-the-formatting-when-you-paste-text-20156a41-520e-48a6-8680-fb9ce15bf3d6 (cópia de 18/12/2026)
  - "Word preserves the original formatting when you paste content into a document." / "Press Ctrl+V, then press Ctrl".
- Colar Especial, Ctrl + Alt + V, no Excel (pt-BR) — https://support.microsoft.com/pt-br/Excel/paste-options
  - "Atalho de teclado: Pressione Ctrl+Alt+V." / caminho "Página Inicial > Colar > Colar Especial".
- Mudança dos atalhos de colar no Word do Microsoft 365 — lista oficial atual: https://support.microsoft.com/office/95ef89dd-7142-4b50-afb2-f762f663ceb2
  - "Paste text only." Ctrl+Shift+V / "Paste the selected text formatting." Ctrl+Alt+V. (A página pt-BR, https://support.microsoft.com/pt-BR/Accessibility/word/keyboard-shortcuts-in-word, traz "Colar apenas o texto." Ctrl+Shift+V.)
  - Que Ctrl + Alt + V era o atalho de Colar Especial no Word antes da mudança: https://office-watch.com/2025/word-paste-text-only-shortcuts/ (site independente, não oficial): tabela com Paste Special em Ctrl + Alt + V e a troca para Paste Text Only em Ctrl + Shift + V.
- Colar especial no LibreOffice, Ctrl + Shift + V — https://help.libreoffice.org/latest/pt-BR/text/shared/04/01010000.html
  - "+Shift+V | Abre a caixa de diálogo Colar especial." (o Ctrl aparece só como "+", é um ícone na página)
- Localizar/Substituir no Writer — https://help.libreoffice.org/latest/pt/text/swriter/04/01020000.html ("Localizar e substituir | +H") e https://help.libreoffice.org/latest/pt-BR/text/shared/04/01010000.html ("+F | Ativa a barra de ferramenta Pesquisar.")
- Localizar e Substituir no Word em português (Ctrl + L e Ctrl + U) — https://sistemas.eel.usp.br/docentes/arquivos/5840003/168/TeclasdeAtalho.pdf (material de docente da USP, sem versão do Word)
  - "Localizar e substituir CTRL + L ou U"; "Negrito CTRL + N"; "Selecionar tudo CTRL + T".
  - A página da Microsoft em pt-BR (https://support.microsoft.com/pt-BR/Accessibility/word/keyboard-shortcuts-in-word) dá Ctrl+F (painel Navegação), Ctrl+H (Substituir) e Ctrl+G (Ir para): são as teclas do Word em inglês. O capítulo avisa isso.
- Ctrl + G à direita no Word em português — https://www.oficinadanet.com.br/tecnologia/31003-principais-atalhos-de-teclado-no-word-para-o-office-365-microsoft-365-em-portugues-do-brasil (artigo, não oficial): "Alinhar o texto à direita: Ctrl + G". O capítulo diz que não há página oficial.
- Mala direta no Word: guia Correspondências, Visualizar Resultados, lista = fonte de dados — https://support.microsoft.com/pt-br/office/usar-mala-direta-para-personalizar-cartas-d7686bb1-3077-4af3-926b-8c825e9505a3 (cópia de 02/12/2026; página mistura pt-PT e pt-BR)
  - legenda "na guia Correspondências"; "Visualizar Resultados"; "A sua lista de correio é uma origem de dados que contém as informações que Word utiliza para personalizar a sua carta."
- Planilha do Excel como fonte de dados — https://support.microsoft.com/pt-BR/Word/prepare-your-excel-data-source-for-a-word-mail-merge
  - "Se sua fonte de dados for uma planilha existente do Excel, basta preparar os dados para uma mala direta." / "campo de mala direta".
- Nome do botão "Iniciar Mala Direta" (pt-BR) — https://tecnoblog.net/responde/como-fazer-mala-direta-no-word/ (artigo, não oficial): opção "Iniciar Mala Direta" na aba de correspondência.
- Writer: Ferramentas > Assistente de mala direta — https://help.libreoffice.org/latest/pt-BR/text/swriter/00/00000406.html
  - "Escolha Ferramentas - Assistente de mala direta".
- Questão da Fundatec (Analista Jurídico Q20, opções de colagem; nove questões de Informática dos outros cargos com 3 de lacuna e 3 com figura): tirado de docs/auditorias/auditoria-04.md (não reabri a prova).

#### 06 — Planilhas

- MÉDIASE (Excel) — https://support.microsoft.com/pt-br/Excel/functions/averageif-function (cópia de 10/11/2026)
  - "MÉDIASE(intervalo; critérios; [intervalo_média])"; "Se omitido, será usado o intervalo."; critérios como ">32"; "MÉDIASE retornará o #DIV/0! valor de erro." quando nenhuma célula atende.
- MÉDIASE (Calc) — https://help.libreoffice.org/latest/pt-BR/text/scalc/01/func_averageif.html
  - "=MÉDIASE(Intervalo; Critério [; Intervalo_media ])"; sem célula que atenda, "a função retorna o erro #DIV/0!".
- MÉDIASES (Excel) — https://support.microsoft.com/pt-br/Excel/functions/averageifs-function
  - "MÉDIASES(intervalo_média, intervalo_critérios1, critérios1, ...)"; até 127 pares.
- SOMASE (Excel) — https://support.microsoft.com/pt-br/Excel/functions/sumif-function
  - "SOMASE(intervalo; critérios; [intervalo_soma])"; exemplo =SOMASE(A2:A5;">160000";B2:B5).
- SOMASES (Calc) — https://help.libreoffice.org/latest/pt-BR/text/scalc/01/func_sumifs.html
  - "SOMASES(Func_Intervalo; Intervalo1; Criterio1[; Intervalo2; Criterio2]...)" (intervalo da soma primeiro; até 127).
- CONT.SES (Excel) — https://support.microsoft.com/pt-br/Excel/functions/countifs-function
  - "CONT.SES(intervalo_critérios1, critérios1, [intervalo_critérios2, critérios2]…)"; intervalos com o mesmo número de linhas e colunas; conta só quando todos os critérios da posição são atendidos.
- CONT.SES (Calc) — https://help.libreoffice.org/latest/pt-BR/text/scalc/01/func_countifs.html
  - "Retorna a contagem de células que conferem critérios em vários intervalos."
- CONT.SE com comparação e & com célula — https://support.microsoft.com/pt-br/Excel/get-started/use-the-countif-function-in-microsoft-excel
  - exemplo ">55"; "<>"&B4 (vira "<>75"); ">=32". (A página pt-BR mostra os nomes de Portugal, CONTAR.SE, nos exemplos.)
- PROCH (Excel) — https://support.microsoft.com/pt-br/Excel/functions/hlookup-function (cópia de 08/12/2026)
  - "PROCH(valor_procurado; matriz_tabela; núm_índice_linha; [procurar_intervalo])"; H de Horizontal, busca na linha superior; "Se FALSO, PROCH encontrará uma correspondência exata."; sem valor, #N/D.
- PROCH (Calc) — https://help.libreoffice.org/latest/pt-BR/text/scalc/01/04060109.html
  - "=PROCH(Procura; Matriz; Índice [; Ordenado])"; pesquisa na primeira linha e retorna a linha indicada.
- Alça de preenchimento (Excel): https://support.microsoft.com/pt-BR/Excel/get-started/automatically-number-rows-in-excel ("digite 1 e 2 nas primeiras duas células"; "Arraste a alça de preenchimento") e https://support.microsoft.com/en-US/excel/get-started/fill-data-automatically-in-worksheet-cells (valor repetido como 2, 2, 2, 2 precisa de uma só célula).
- Excel copia número sozinho; Ctrl faz a série; datas e dias reconhecidos continuam — https://ittrainingcontent.iu.edu/training/exldm/files/pc/using-the-auto-fill-feature.c.html (Indiana University, material de universidade; cópia de 25/11/2026)
  - "When dragging single selected values, Excel normally copies them unless it recognizes time or date values." / "if you hold down the Control key while dragging, Excel extends the series with consecutive numbers."
- Calc faz série com número sozinho; tecla para não fazer série; padrão aritmético com duas células — https://help.libreoffice.org/latest/pt-BR/text/scalc/guide/calc_series.html
  - "As células são preenchidas com números em ordem crescente." / "Mantenha pressionada a tecla se não pretende preencher as células com diferentes valores." (o nome da tecla é ícone e some do texto; a página em inglês também. Escrevi Ctrl, que é a tecla do Windows nessa frase da Ajuda; ver "não conferido").
  - Guia de Introdução ao Calc (pt-BR): https://documentation.libreoffice.org/assets/Uploads/Documentation/pt-br/GS50/PDF/GS5005-Introducao-ao-Calc-ptbr.pdf — "Se a célula original contiver um texto, esse texto será automaticamente copiado." / "Se a célula original contiver um número, uma série será criada."
- Questões da Fundatec citadas (Analista Jurídico Q18 MÉDIASE em figura; Q19 CONT.SE com "menor que"; PROCH no Técnico em Informática): tirado de docs/auditorias/auditoria-04.md e do GUIA (não reabri as provas).

##### Contas no LibreOffice Calc 24.2.7.2 sem tela

Script de conferência (fora do repositório; openpyxl monta `w3.xlsx`; `soffice --headless --convert-to csv` calcula). Saída completa em `calcW3/resultados.txt`. Resultados:

- Capítulo (A1:D7 = Ana TI 8 Manhã; Beto RH 6 Tarde; Caio TI 9 Tarde; Duda RH 4 Manhã; Eva TI 7 Manhã; Fábio Jurídico 10 Tarde; F1 = 7):
  CONT.SE(C2:C7;">7") 3; CONT.SE(C2:C7;"<7") 2; CONT.SE(B2:B7;"<>TI") 3; CONT.SE(C2:C7;"<="&F1) 3; SOMASE(B2:B7;"TI";C2:C7) 24; SOMASE(C2:C7;">=8") 27; MÉDIASE TI 8; MÉDIASE RH 5; MÉDIASE(C2:C7;"<9") 6,25; MÉDIASE "Contábil" #DIV/0!; MÉDIA(C2:C7) 7,333 (SOMA 44); CONT.SES(B2:B7;"TI";C2:C7;">=8") 2; SOMASES(C2:C7;B2:B7;"TI";D2:D7;"Manhã") 15; MÉDIASES(C2:C7;B2:B7;"TI";C2:C7;">7") 8,5.
- PROCH do capítulo (H1:L3): PROCH("Obras";I1:L3;3;0) 750; PROCH("RH";I1:L3;2;0) 7; PROCH("Obras";H1:L3;3;0) 750; PROCH("Cultura";I1:L3;2;0) #N/A (#N/D).
- Figura de precedência trocada: =3+2*3^2-6/3 → 19 (a antiga, =2+3*2^2-4/2 → 12, ficou só na questão I054, conferida de novo: 12).
- I228: MÉDIASE TI 15; MÉDIA 13; SOMASE 45; CONT.SE 3; MÉDIASE Protocolo 10.
- I229: CONT.SE "<7" 3; "<=7" 4; ">7" 2; SOMASE "<7" 15,5; CONT.VALORES 6.
- I230 (Secretaria em A): SOMASES(C;A;"Obras";C;">500") 1900; SOMASE Obras 2350; CONT.SES 2; SOMASES com o intervalo da soma no fim → #VALUE! (#VALOR!).
- I233 (3, 5, 8, 5, 2; C1 = 5): ">=5" 3; "<>5" 3; "<"&C1 2; MÉDIASE ">10" #DIV/0!.
- I235: PROCH("Toner";B1:E3;3;0) 310; PROCH("Clipe";...;2;0) #N/A; PROCH("Toner";...;2;0) 6.
- I236 (Turno em B, Setor em C): CONT.SES(C;"TI";D;">=8") 3; MÉDIASES(D;C;"TI";B;"Manhã") 7,5; CONT.SE TI 4; MÉDIASE TI 8,5; CONT.SES ">8" 2; SOMASES 15.
- Exemplo do capítulo 06 com a mesma tabela: MÉDIASE RH = (6 + 4) ÷ 2 = 5.

#### 07 — Apresentações

- Ícones do LibreOffice (Impress laranja-avermelhado com slide, título, lista e gráfico; Draw amarelo-alaranjado com círculo, triângulo e quadrado; Writer azul com texto e figura; Calc verde com grade e barras; folha com o canto superior direito dobrado): conferido olhando os próprios arquivos de ícone instalados com o LibreOffice 24.2.7.2 desta máquina, /usr/share/icons/hicolor/256x256/apps/libreoffice-impress.png, -draw.png (128x128), -writer.png e -calc.png. Não há página de texto oficial descrevendo as cores.
- Tela inicial do LibreOffice com botões Documento de texto, Planilha, Apresentação, Desenho — https://help.libreoffice.org/latest/pt-BR/text/shared/guide/startcenter.html
  - "aparece quando não houver documentos abertos no LibreOffice"; botões "Documento de texto", "Planilha", "Apresentação", "Desenho".
- Cor de marca do PowerPoint — https://cdn-dynmedia-1.microsoft.com/is/content/microsoftcorp/microsoft/mscle/documents/presentations/FY26_Microsoft_365_trademark_guidelines.pdf
  - "POWERPOINT R196 G62 B28 HEX #C43E1C".
- Placas de letra nos ícones do Office — https://microsoft.design/articles/redesigning-the-office-app-icons-to-embrace-a-new-world-of-work/ ("decouple the letter and the symbol"; Word com "W" azul) e https://dezeen.com/2025/10/06/microsoft-office-icons-rebrand (a Microsoft decidiu "maintain the icons' letter plates").
- Questão da Fundatec (Técnico Administrativo Q39, ícone do Impress em figura): tirado de docs/auditorias/auditoria-04.md.
- Correção da figura do slide mestre: só posição dos textos (text-anchor="middle" no centro de cada caixa), conferida em PNG gerado pelo LibreOffice.

#### Não conferido / evitado

- Letra P no ícone do PowerPoint: nenhuma página aberta escreve "P"; as fontes oficiais confirmam a placa de letra e a cor de marca. Escrevi a letra P (é a inicial e aparece no ícone), sem página que a descreva em texto.
- Tecla Ctrl no Calc para copiar sem série: a Ajuda tem a frase, mas o nome da tecla é um ícone que sumiu na extração (pt-BR e en-US). O fórum ask.libreoffice.org recusou o acesso. Mantido como Ctrl.
- Ctrl + L e Ctrl + U no Word em português: só material da USP (sem versão), não página oficial. O capítulo diz isso.
- Ctrl + Alt + V como Colar Especial no Word antes da mudança: só site independente (office-watch.com) e a página oficial do Excel. O capítulo diz "antes da mudança recente".
- Nomes dos botões Selecionar Destinatários, Inserir Campo de Mesclagem e Concluir e Mesclar: não achei página pt-BR com esses nomes; o capítulo não os usa (descreve os passos).
- Meses/dias da semana na alça do Calc: não afirmado (o Guia só diz que texto é copiado).
- Não reabri as provas da Fundatec: os números das questões vêm do relatório de auditoria.

### Capítulos 08 a 12

Cada linha: fato novo ou corrigido — URL — trecho curto (até 25 palavras) ou conta.
Observação: várias páginas vieram do cache da ferramenta de leitura (cópia de dias antes); o conteúdo foi aberto hoje.

#### Cap. 08 — Redes e internet

- DHCP começa por broadcast — RFC 2131, seção 3.1 — https://www.rfc-editor.org/rfc/rfc2131 — "The client broadcasts a DHCPDISCOVER message on its local physical subnet."
- DHCPOFFER com endereço livre — RFC 2131 — "Each server may respond with a DHCPOFFER message that includes an available network address in the 'yiaddr' field."
- DHCPREQUEST por broadcast; servidores não escolhidos entendem recusa — RFC 2131 — "The client broadcasts a DHCPREQUEST message..."; "Those servers not selected by the DHCPREQUEST message use the message as notification..."
- DHCPACK com os parâmetros — RFC 2131 — "responds with a DHCPACK message containing the configuration parameters for the requesting client."
- Origem 0.0.0.0 antes de ter IP — RFC 2131 — "DHCP messages broadcast by a client prior to that client obtaining its IP address must have the source address field in the IP header set to 0."
- Destino 255.255.255.255 — RFC 2131 — "MUST be broadcast to the 0xffffffff IP broadcast address" (conta: 0xffffffff = 255.255.255.255, os 32 bits em 1).
- Concessão por tempo limitado — RFC 2131 — "DHCP assigns an IP address to a client for a limited period of time."
- ping do Windows: ICMP, -n (padrão 4), -t (até Ctrl+C), -l (padrão 32 bytes) — https://learn.microsoft.com/pt-br/windows-server/administration/windows-commands/ping — "enviando mensagens de solicitação de eco do protocolo ICMP"; "/n ... O padrão é 4."; "/t Especifica que o ping continue enviando ... até ser interrompido".
- Modelo de saída do ping (Reply from ... bytes=32 time=... TTL=...) — mesma página da Microsoft (exemplo em inglês na própria página pt-BR).
- ping do Linux: -c para depois de N pedidos; sem -c segue até SIGINT; 1 pedido por segundo — man ping(8), iputils — https://man7.org/linux/man-pages/man8/ping.8.html — "-c count Stop after sending count ECHO_REQUEST packets."; "or if the program is terminated with a SIGINT, a brief summary is displayed"; "wait for one second between each packet".
- Q29 da prova do cargo (DHCP) e gabarito oficial D — gabarito definitivo PGE-RS — https://www.pge.rs.gov.br/upload/arquivos/202202/17085257-626-edital-02-2022-gabaritos-definitivos.pdf — linha 21–40 do Analista de Informática: "B C D E D C B E D D ..." (29 = D).
- Técnico em Informática cobrou ping -n/-t — relatório da auditoria (docs/auditorias/auditoria-04.md, item A2). Não reabri a prova do Técnico.

#### Cap. 09 — Navegadores

- Firefox: F5/Ctrl+R recarrega; Ctrl+F5/Ctrl+Shift+R ignora o cache; Esc para; Ctrl+Shift+P janela privativa; Ctrl+Shift+Del "Apagar histórico recente" — https://support.mozilla.org/pt-BR/kb/atalhos-teclado-execute-tarefas-comuns-rapidamente — "Recarregar página (ignorar cache) | Ctrl + F5 Ctrl + Shift + R"; "Apagar histórico recente | Ctrl + Shift + Del".
  - Correção: a tabela do capítulo dizia "Limpar histórico recente"; a página pt-BR da Mozilla diz "Apagar histórico recente".
- Chrome: F5/Ctrl+R; Shift+F5/Ctrl+Shift+R ignorando o cache (Ctrl+F5 não aparece na lista) — https://support.google.com/chrome/answer/157179?hl=pt-br — "Atualizar a página atual, ignorando o conteúdo armazenado em cache: Shift + F5 ou Ctrl + Shift + r".
- Edge: Shift+F5 e Ctrl+Shift+R — https://support.microsoft.com/en-us/microsoft-edge/keyboard-shortcuts-in-microsoft-edge-50d3edab-30d9-c7e4-21ce-37fe2713cfad — "Shift+F5 | Reload the current tab, ignoring cached content".
- Painéis das Configurações do Firefox (Geral, Início, Pesquisa, Privacidade e Segurança, Sincronização) e o que cada um ajusta; versões novas com mais painéis — https://support.mozilla.org/pt-BR/kb/firefox-options-preferences-and-settings — índice com "Geral", "Início", "Pesquisa", "Privacidade e Segurança", "Sincronização", e também "Conta e sincronização", "Senhas e preenchimento automático", "Aparência", "Downloads", "Abas e navegação". Abrir: "Clique no menu" e selecione "Configurações".
- about:preferences é o endereço da tela de Configurações — Bugzilla da Mozilla, bug 1697522 — https://bugzilla.mozilla.org/show_bug.cgi?id=1697522 — título: "Move about:preferences to about:settings and redirect the former to the latter" (bug ainda aberto).
- about:config traz preferências avançadas que não estão nos painéis — https://support.mozilla.org/kb/about-config-editor-firefox — "Many of these preferences are advanced settings that are not present in the Settings panels."
- Q37 do Técnico Administrativo (recarregar no Firefox) e painéis do Firefox no Técnico em Informática — relatório da auditoria (itens da tabela da Fundatec e A2). Não reabri as provas.

#### Cap. 10 — Correio eletrônico

- Spam: e-mails não solicitados, em geral para muitas pessoas — TRF3, citando a Cartilha do CERT.br — https://www.trf3.jus.br/seti/seguranca-da-informacao/dicas-da-seguranca-da-informacao/destaques-da-seguranca-da-informacao/spam — "Spam é o termo usado para se referir aos e-mails não solicitados, que geralmente são enviados para um grande número de pessoas". (A página cartilha.cert.br/spam/ não abriu hoje.)
- Phishing (definição e "digite o endereço") — já no FONTES.md da apostila (fascículo Phishing e Golpes do CERT.br); não reabri hoje.
- Analista Jurídico Q17 anulada — gabarito definitivo PGE-RS (URL acima) — linha 1–20 do Analista Jurídico: "A D D A D E E A B A E C E E B C * E D A" (17 = *). O motivo (spam e phishing serviam) vem da auditoria do projeto; não li a decisão dos recursos.
- Spam pela forma × phishing pelo objetivo: conclusão a partir das duas definições acima (não é texto de fonte).

#### Cap. 11 — Segurança

- Irretratabilidade = não repúdio — Prefeitura de São Paulo, OT 013 Diretrizes Básicas de Segurança da Informação — https://bibliotecahmg.tecnologia.prefeitura.sp.gov.br/books/ot-013-diretrizes-basicas-de-seguranca-da-informacao/page/consideracoes-iniciais — "Irretratabilidade: também conhecida como não-repúdio, é a capacidade de provar a ocorrência de determinado evento ou ação". (Fonte de órgão público municipal; não achei o termo "irretratabilidade" nos glossários do GSI e do ITI.)
- Não repúdio na assinatura — glossário do ITI — https://www.gov.br/iti/pt-br/centrais-de-conteudo/glossario — "Garantia que o emissor de uma mensagem ou a pessoa que executou determinada transação de forma eletrônica" [não possa negar a autoria].
- Hash: entrada de tamanho arbitrário, saída fixa, sem volta — glossário do ITI (mesma URL) — "Resultado da ação de algoritmos que fazem o mapeamento de uma sequência de bits de tamanho arbitrário" [para uma sequência de tamanho fixo].
- Hash de tamanho fixo e uso na assinatura digital — Glossário do GSI (Portaria GSI/PR 93/2021, cópia no TSE) — https://sintse.tse.jus.br/documentos/2021/Out/19/diario-oficial-da-uniao-secao-1/gabinete-de-seguranca-institucional-portaria-no-93-de-18-de-outubro-de-2021-aprova-o-glossario-de-se — "resultado único e de tamanho fixo, gerado por uma função de resumo"; o verbete diz que o hash pode ser usado para gerar assinaturas digitais.
- SHA-256 = 256 bits = 64 dígitos hexadecimais — conta em Python: len(hashlib.sha256(b'x').hexdigest()) = 64; 32 bytes x 8 = 256 bits.
- Validade, revogação e LCR — glossário do ITI — "Revogação de Certificados: Encerramento da validade de um certificado digital antes do prazo previsto."; "Validade do Certificado: Período de tempo em que o certificado está com sua data de validade operacional."; LCR "Lista assinada digitalmente por uma Autoridade Certificadora, publicada periodicamente".
- Ransomware: definição, chegada por e-mail e vulnerabilidades, pagar não garante, backup — https://cartilha.cert.br/ransomware/ — "O pagamento do resgate não garante que você conseguirá restabelecer o acesso aos dados."
- Q31 (E) e Q32 (C) do Analista de Informática — gabarito definitivo (URL acima), linha 21–40. Conteúdo das questões (Q32: EXCETO, exceção disponibilidade; Q31: afirmativas I–IV sobre validade) conforme a apostila 05, caps. 05 e 06, e a auditoria.
- Técnico Administrativo Q36 (prevenção de malware) — auditoria do projeto.

#### Cap. 12 — Nuvem e colaboração

- Zoom: entrar pelo link; no portal web, "Ingressar em uma reunião" e "Digite o ID da reunião"; aplicativo sem conta; botão "Compartilhar tela" (janela ou área de trabalho) — guia oficial do Zoom — https://www.zoom.com/pt/industry/education/resources/parent-student-guide/ — "Digite o ID da reunião ou nome do link pessoal."; "É possível acessar reuniões usando o aplicativo, sem ter uma conta Zoom."
- Zoom: exigir senha, Sala de Espera, só o anfitrião compartilha a tela, não divulgar link/ID/senha — https://www.zoom.com/pt/products/virtual-meetings/resources/securing-your-meetings — "gere um ID de reunião aleatório e exija uma senha para participar"; "a Sala de Espera é uma maneira eficaz de filtrar quem está tentando entrar".
- Zoom, Teams e Meet como SaaS — classificação pela definição do NIST já citada no capítulo (SP 800-145), não por texto do Zoom.
- Q38 do Técnico Administrativo (compactação e backup) — auditoria do projeto.

#### O que não consegui conferir (e por isso não escrevi ou deixei como está)

- Texto das provas de Técnico Administrativo, Analista Jurídico e Técnico em Informática: não reabri; usei só o assunto e o formato registrados na auditoria. Por isso descrevo essas questões em termos gerais.
- Motivo oficial da anulação da Q17 do Analista Jurídico: o gabarito confirma a anulação; o motivo (spam e phishing serviam) vem da auditoria. No capítulo 10 isso está atribuído à auditoria.
- Saída do ping no Windows em português: a documentação da Microsoft só mostra o exemplo em inglês; o capítulo mostra o modelo em inglês e avisa que no Windows em português as palavras aparecem traduzidas, sem escrevê-las.
- Ctrl + F5 no Chrome: não aparece na ajuda do Google; o capítulo não afirma que funciona nem que não funciona, só que a ajuda lista Shift + F5 e Ctrl + Shift + R.
- Não há página da Mozilla Support que cite about:preferences pelo nome; usei o bug 1697522 do Bugzilla da Mozilla.
- Pasta Spam no Outlook (questão I262): apoiada no que o capítulo já trazia (Lixo Eletrônico no Outlook, Spam no Gmail), conferido em revisão anterior; não reabri a página da Microsoft hoje.
- Não consegui renderizar os SVGs como imagem (não há rsvg nem Chromium aqui); conferi a largura dos textos por conta (caracteres × tamanho da fonte) com um script.

### Capítulos 13 e 14

Trechos curtos (até 25 palavras), copiados da página aberta hoje. Onde a página é em inglês, o trecho fica em inglês.

#### 13 — Arquitetura e organização de computadores (item 8.1)

- Estrutura × função; quatro funções; quatro componentes; partes da CPU — slides Arquitetura de Computadores, CIn/UFPE — https://www.cin.ufpe.br/~lfsc/cursos/arquiteturadecomputadores/unidade%201/aula%201%20-%20introducao.pdf — acesso 23/12/2026
  - "Estrutura é a forma com que os componentes estão inter-relacionados." / "Função é a operação de cada componente individual como parte da estrutura."
  - "Processamento de Dados", "Armazenamento de Dados", "Transferência de Dados", "Controle"; "Existem quatro componentes estruturais principais:"
  - "Interconexão da CPU: algum mecanismo que oferece comunicação entre unidade de controle, ALU e registradores."
- Núcleos e threads (Hyper-Threading, dois contextos por núcleo) — Intel, What Is Hyper-Threading? — https://www.intel.com/content/www/us/en/gaming/resources/hyper-threading.html — acesso 23/12/2026
  - "Intel® Hyper-Threading Technology is a hardware innovation that allows more than one thread to run on each core."
  - "the CPU exposes two execution contexts per physical core"
- Clock, base × turbo — Intel, CPU Speed: What Is CPU Clock Speed? — https://www.intel.com/content/www/us/en/gaming/resources/cpu-clock-speed.html — acesso 23/12/2026
  - "A CPU with a clock speed of 3.2 GHz executes 3.2 billion cycles per second."
  - "the Max Turbo Frequency refers to the maximum speed the processor can achieve using Intel® Turbo Boost Technology."
- Cache L1 (instruções e dados), L2 por núcleo, L3 compartilhada; controlador de memória no processador; ponto a ponto — Intel, White Paper Nehalem — https://www.intel.com/pressroom/archive/reference/whitepaper_Nehalem.pdf — acesso 23/12/2026
  - "New L2 cache per core for very low latency (256 KB per core for handling data and instruction)."
  - "New fully inclusive, fully shared 8MB L3 cache (all applications can use entire cache)."
  - "each processor has its own dedicated memory that it accesses directly."
- Opcode, operandos e tipos de instrução — material Conjunto de Instruções, IFRN — https://docente.ifrn.edu.br/givanaldorocha/disciplinas/organizacao-e-arquitetura-de-computadores-licenciatura-em-informatica/conjunto-de-instrucoes — acesso 23/12/2026
  - "Código de operação (Op code):"; "Referência a operando fonte:"; "Controle de fluxo do programa."; "Ex: desvio para x se resultado for zero."; "Movimentação de dados (E/S)."; "Conversão"
- Modos de endereçamento — slides EA869, FEEC/Unicamp — https://www.dca.fee.unicamp.br/~leopini/DISCIPLINAS/EA869/2018-1/i2-enderecamento-modos.pdf — acesso 23/12/2026
  - Imediato: "o operando, uma constante ou literal, é especificado diretamente no campo de endereço-base da instrução."
  - Indireto: "O endereço efetivo está contido na posição de memória cujo endereço é referenciado no campo do operando."
  - Relativo: "O endereço efetivo é calculado pela adição do conteúdo do registrador PC com um deslocamento"
- AMD64 como extensão de 64 bits compatível; 16 registradores gerais — AMD64 Architecture Programmer's Manual, vol. 1 — https://docs.amd.com/api/khub/documents/OdDzCKsU4uf~KbI1htdPvA/content — acesso 23/12/2026
  - "The AMD64 architecture is a simple yet powerful 64-bit, backward-compatible extension of the" [x86]; "while supporting legacy 16-bit and 32-bit applications"; registradores "RAX, RBX, RCX, RDX, RDI, RSI, RBP, RSP, and R8–R15"
- ARM é RISC — Arm, What is RISC? — https://www.arm.com/glossary/risc — acesso 23/12/2026
  - "a type of microprocessor architecture that utilizes a small, highly-optimized set of instructions"; RISC como "an alternative to the Complex Instruction Set Computing (CISC) architecture"
- RISC-V aberto e sem royalties — RISC-V International, About — https://riscv.org/about/ — acesso 23/12/2026
  - "As an open standard, anyone may leverage RISC-V as a building block in their open or proprietary solutions and services."; "an open, royalty-free ISA"
- Barramentos de dados, endereços e controle; 2^n endereços — notas EA075, FEEC/Unicamp (tópico 5) — https://www.dca.fee.unicamp.br/cursos/EA075/2s2019/notas/topico5.pdf — acesso 23/12/2026
  - "Para um tamanho de n bits, é possível representar 2n endereços distintos" (2n = 2 elevado a n)
  - "a CPU precisa colocar os endereços válidos no barramento de endereços"; "um pino de controle da direção de fluxo dos dados (leitura ou escrita)"
  - Conta: 2^32 = 4.294.967.296 = 4 GiB; 2^36 = 2^30 × 64 = 64 GiB; 2^64 B = 16 EiB (conferido em Python).
- Serial × paralelo; PCIe ponto a ponto com linhas; ponte norte e ponte sul, PCH; síncrono × assíncrono; arbitragem — notas EA075, FEEC/Unicamp (tópico 9) — https://www.dca.fee.unicamp.br/cursos/EA075/2s2019/notas/topico9.pdf — acesso 23/12/2026
  - "Quando um barramento reserva somente uma linha para transmissão de dados, dizemos que é um barramento serial."
  - "é um barramento ponto a ponto, onde cada periférico possui um canal exclusivo e bidirecional"
  - "a ponte norte faz a comunicação da CPU com as memórias e periféricos de alta velocidade"
  - "Numa transmissão síncrona, todas as suas operações sincronizadas por um relógio central"
  - "Arbitragem de barramento significa escolher entre dois ou mais dispositivos que solicitam"
- Taxas por linha das gerações PCIe 1.0 a 6.0 — apresentação SNIA SDC 2022, D. Das Sharma (Intel; diretoria da PCI-SIG) — https://snia.org/sites/default/files/SDC/2022/SNIA-SDC22-DasSharma-PCIe%206.0-Specification-and-Beyond-Enabling-Storage.pdf — acesso 23/12/2026
  - Tabela: 2,5 / 5,0 / 8,0 / 16,0 / 32,0 / 64,0 GT/s; "8 GB/s per lane/direction" no PCIe 6.0.
  - pcisig.com não abriu (site bloqueado neste ambiente).
- PCIe 2.0 e 3.0 x16 — Intel, Gaming Motherboard Buying Guide — https://www.intel.com/content/www/us/en/gaming/resources/how-to-choose-a-motherboard.html — "A PCIe 2.0 ×16 link has a theoretical, bidirectional peak bandwidth of 16 GB/s"; "a PCIe 3.0 ×16 link has a peak of 32 GB/s."
- Linhas, dobra por geração, compatibilidade para trás — Kingston, PCIe Gen 3 × Gen 4 — https://www.kingston.com/unitedkingdom/en/blog/pc-performance/pcie-gen-4-explained — acesso 23/12/2026
  - "PCIe devices use "lanes" for transmitting and receiving data."; "PCIe Gen 4 doubles the data rate of PCIe Gen 3."; "will function normally at PCIe Gen 3 speeds."
  - Contas da tabela do capítulo (por sentido): 1.0: 2,5 GT/s com 8b/10b = 250 MB/s × 16 = 4 GB/s; 2.0: 500 MB/s × 16 = 8 GB/s (bate com os 16 GB/s bidirecionais da Intel); 3.0: ≈1 GB/s × 16 ≈ 16 GB/s (bate com 32 GB/s bidirecionais); 4.0: 2 × 16 = 32; 5.0: 64; 6.0: 8 × 16 = 128 GB/s. Exemplo: 4.0 x4 = 4 × 2 = 8 GB/s = 3.0 x8.
- Mantidos da versão anterior (já no FONTES.md): ciclo de instrução e PC (MC404, Unicamp) e E/S programada, interrupção e DMA (EEL770, UFRJ). As frases desses slides que estavam entre aspas no texto foram reescritas com palavras próprias (M3).

#### 14 — Montagem, manutenção e diagnóstico (itens 8.2 e 8.3)

- Método de solução de problemas em 7 passos (M5) — CompTIA, Troubleshooting Methodology — https://www.comptia.org/blog/troubleshooting-methodology — acesso 23/12/2026
  - "Identify the problem"; "Establish a theory of probable cause"; "Test the theory to determine the cause"; "Establish a plan of action to resolve the problem and identify potential effects"; "Implement the solution or escalate as necessary"; "Verify full system functionality and, if applicable, implement preventive measures"; "Document findings, actions, outcomes and lessons learned"
- Formatos ATX, micro-ATX, mini-ITX; chipset; slots PCIe; M.2; SATA 6 Gb/s; conectores de energia; painel traseiro; UEFI × CSM — Intel, Gaming Motherboard Buying Guide — https://www.intel.com/content/www/us/en/gaming/resources/how-to-choose-a-motherboard.html — acesso 23/12/2026
  - "ATX (12” × 9.6”): The current standard for full-size motherboards."; micro-ATX 9.6 × 9.6 in, "featuring two full-size (×16) expansion slots and four DIMM slots."; "Mini-ITX (6.7” × 6.7”)"
  - "The chipset is a silicon backbone integrated into the motherboard that works with specific CPU generations."
  - "M.2 is a compact form factor that fits small expansion devices (16-110mm long)."; "SATA 3.0 interface supports data transfer speeds up to 6Gbit/s."
  - "8- or 4-pin 12V CPU power connector"; "24-pin power connector"; "Motherboards group external ports on their back panel"
  - Conta: 12 × 9,6 pol = 30,5 × 24,4 cm; 9,6 pol = 24,4 cm; 6,7 pol = 17,0 cm.
- Conector principal de 24 pinos — Intel, ATX Version 3 Power Supply Design Guide — https://edc.intel.com/content/www/us/en/design/ipla/software-development-platforms/client/platforms/alder-lake-desktop/atx-version-3-0-multi-rail-desktop-platform-power-supply-design-guide/2.1a/main-power-connector-required/ — "Housing: 24 Pin Molex Mini-Fit Jr."
- Soquete AM5 com DDR5 — AMD, Socket AM5 Chipset — https://www.amd.com/en/products/processors/chipsets/am5.html — página fala em "AMD Socket AM5" e "fast DDR5 memory".
- TDP (M5 em parte) — Intel, Thermal Design Power — https://www.intel.com/content/www/us/en/support/articles/000055611/processors.html — acesso 23/12/2026 — "TDP stands for Thermal Design Power, in watts, and refers to the power consumption under the maximum theoretical load."; uso para "thermal solution selection".
- Canal duplo, DIMM × SO-DIMM, DDR3 × DDR4 não intercambiáveis — Intel, How to Choose RAM — https://www.intel.com/content/www/us/en/gaming/resources/how-much-ram-gaming.html — acesso 23/12/2026
  - "it's recommended to install at least one pair of RAM modules in symmetrical slots."; "The modules must have the same capacity, and ideally the same speed."
  - "DIMM (Dual in-line memory module) sticks are larger RAM modules, designed for desktop motherboards."; SO-DIMM para "laptops, mini PCs, and some Mini-ITX small form factor (SFF) motherboards."
- Slots A2 e B2 — Corsair, Which RAM slots should I use — https://corsair.com/explorer/diy-builder/memory/which-ram-slots-should-i-use — "placing one stick of RAM in slot two (A2) and the second stick in slot four (B2)"; "check your motherboard manual" (fabricante de memória).
- DDR4: 288 pinos, chanfro em outro lugar, 1,2 V, incompatível com DDR3 — Kingston, DDR4 Overview (página id) — https://kingston.com/id/memory/ddr4-overview — "The key notch on a DDR4 module is in a different location from the key notch on a DDR3 module."; "Setiap modul memiliki 288 pin." (contra 240 do DDR3)
- DDR5: chanfro no centro, 1,1 V, on-die ECC — Kingston, DDR5 Overview — https://www.kingston.com/en/memory/ddr5-overview — acesso 23/12/2026 — "The key location (notch in the centre) moves to prevent them from being installed into incompatible sockets."; "At 1.1V, DDR5 consumes ~20% less power than DDR4"; on-die ECC "cannot correct errors outside of the chip"
- ECC (M5) — Kingston, What Is ECC in Memory and SSD? — https://www.kingston.com/en/blog/servers-and-data-centers/what-is-ecc-memory-ssd-enterprise — acesso 23/12/2026
  - "If a single bit error is detected, the memory controller automatically corrects it using the ECC bits."; "If a multibit error is detected, the memory controller flags it"
  - Tipos de pente de servidor citados na página: RDIMM, LRDIMM e MRDIMM (base do "ECC registrados (RDIMM)" do capítulo).
  - "For ECC to function properly, both the CPU and the motherboard must support ECC mode."; "Enterprise server platforms generally require the use of ECC-class memory modules."
- M.2 é formato; SATA ou NVMe; chave M; 6 Gb/s — Kingston, 2 Types of M.2 SSDs — https://www.kingston.com/en/blog/pc-performance/two-types-m2-vs-ssd — "M.2 is a form factor of SSDs."; "An M.2 SSD that has only the M key, as pictured, will be an NVMe SSD."; "maximum data transfer rate of 6Gbps"
- Nome 2280 — Kingston, Types of SSD Form Factors — https://www.kingston.com/en/blog/pc-performance/ssd-form-factors — "with the “22” representing the width in mm, and the last two digits representing the length." (logo, 80 mm)
- NVMe feito para flash por PCIe; SATA/AHCI herdados do HD — Kingston, Understanding SSD Technology — https://www.kingston.com/en/ssd/what-is-nvme-ssd-technology — NVMe "is designed specifically for SSDs with flash technology"; AHCI para "spinning disk technology"
  - Conta: 6 Gb/s ÷ 8 = 0,75 GB/s; PCIe 4.0 x4 ≈ 8 GB/s.
- RAID 0, 1, 5, 10: mínimo, tolerância, capacidade (M5) — Intel, RAID levels (artigo 000005867) — https://www.intel.com/content/www/us/en/support/articles/000005867.html — acesso 23/12/2026
  - RAID 0: "None - if one disk fails all data will be lost"; RAID 1: "the usable space of a RAID 1 array as the maximum size of one hard drive"
  - RAID 5: "the size of the smallest drive multiplied by one less than the number of drives"; RAID 10: "uses four hard drives to create a combination of RAID levels 0 and 1."
- RAID 6: mínimo 4, duas falhas, capacidade — HPE, RAID 6 configuration — https://hpe.com/psnow/resources/ebooks/a00112781en_us_v8/GUID-D4EED7E4-284D-4CF5-AB75-D39B75CDAFF4.html — "A minimum of four physical drives is required."; "It allows any two drives in the storage array to fail without loss of data."
- RAID 10: uma falha por par, 50% útil — Western Digital, RAID 10 guide — https://www.westerndigital.com/solutions/raid/raid-10-guide — "1 drive per mirrored pair (up to N/2)"; "If both drives within a single pair fail before replacement, that mirror breaks"; "RAID 10 inherently yields only 50% usable capacity"
  - IBM (https://www.ibm.com/docs/P9ESS/p9ebk/raidten.htm) confirma "If one disk in each mirrored pair fails, the array is still functional, operating in degraded mode." (mas diz que seus controladores aceitam RAID 10 com 2 discos; o capítulo segue o mínimo de 4 da Intel e da Dell).
- RAID e backup; RAID 5 com 1 falha; RAID 6 com 2 — Dell, RAID Made Simple — https://www.dell.com/support/contents/en-gm/article/product-support/self-support-knowledgebase/data-storage-backup-and-recovery/raid-explained-boost-speed-and-protect-your-data — "Even with RAID 1 protection, maintain backups of critical data on external drives or cloud storage."; RAID 5 "fault tolerance of one drive failure"; RAID 6 "can handle two simultaneous drive failures"
  - Contas: 4 × 2 TB: RAID 0 = 8; RAID 5 = 3 × 2 = 6; RAID 6 = 2 × 2 = 4; RAID 10 = 8 ÷ 2 = 4. Questões: 6 × 3 TB em RAID 5 = 15 TB; 4 × 4 TB em RAID 6 = 8 TB.
- Limpar o CMOS (jumper 1–2 → 2–3, bateria, 1–5 min) — Intel, How to Clear CMOS — https://www.intel.com/content/www/us/en/support/articles/000025368/processors.html — "Move the jumper from the default position 1–2 to position 2–3 to clear CMOS."; "Wait 1–5 minutes"; "restores the BIOS default settings"
- Senhas do firmware — Dell, System Password, Admin Password e HDD Password — https://www.dell.com/support/kbdoc/en-us/000132226/dell-system-prompts-for-a-hard-drive-hdd-or-bios-password — "The System Password prevents your computer from booting entirely without the correct password."; "The Admin Password protects your BIOS settings from unauthorized changes."; "The Hard Drive Password locks specific hard drives or SSDs."
- Setup, UEFI × CSM, Secure Boot, ordem de boot: as páginas da Microsoft já listadas no FONTES.md (seção "Setup do firmware") continuam valendo; não foram reabertas hoje.

#### Não conferido (e por isso não escrito como fato)
- Número de pinos do DDR5 e tensão do DDR3: não achei na página oficial aberta; o capítulo não traz esses números.
- Página da PCI-SIG (pcisig.com): bloqueada neste ambiente; as taxas vieram da apresentação SNIA de um diretor da PCI-SIG e da Kingston.
- Nome SMT da AMD para o equivalente ao Hyper-Threading: não conferido; tirado do texto.
- Acerto e falha de cache (hit/miss) e princípio da localidade: não achei página que abrisse com a definição; o capítulo não trata disso (o banco do concurso já tem questão de mapeamento direto).
- Doutrina mantida sem trecho literal (da versão anterior): arquitetura × organização, Harvard, IR, pipeline e previsão de desvio, E/S mapeada × isolada, manutenção de notebook e celular, hot swap, gerência fora de banda e janela de manutenção. O capítulo 14 acrescentou, também como doutrina, que um processador de geração nova pode exigir atualização do BIOS e que o SSD NVMe em placa de expansão costuma usar x4.

### Capítulo 15

Todas as páginas abaixo foram abertas em 23/12/2026 (WebFetch). Trechos curtos copiados das respostas; contas feitas em Python.

#### Monitor de vídeo: conectores
- VGA analógico, só vídeo; DVI só vídeo; HDMI e DisplayPort vídeo e áudio; USB-C leva vídeo, áudio e dados; nem toda porta USB-C dá vídeo — Dell, Understanding Video Cables — https://www.dell.com/support/kbdoc/en-us/000143545/video-cables-and-their-capabilities — "It sends an analog signal rather than a digital one"; "Video only, no audio."; DVI: "Video only, you'll need a separate cable for audio."; HDMI/DisplayPort: "Carries both video and audio"; USB-C: "Not every USB-C port supports video."; "Look for a DisplayPort or Thunderbolt icon next to the port."
- DVI-D × DVI-I — Dell, artigo SLN67698 — https://www.dell.com/support/article/au/en/audhs1/SLN67698 — "DVI-D provides a digital only signal, while DVI-I can support digital and analog signals."
- HDMI: vídeo e áudio de vários canais num cabo — HDMI Licensing Administrator — https://www.hdmi.org/blog/detail/151 — "uncompressed high-definition video and multi-channel audio in a single cable"
- DisplayPort pelo USB-C (modo alternativo), áudio e vídeo — VESA — https://www.displayport.org/displayport-over-usb-c/ — "leverages the Alternate Mode Functional Extension of the USB Type-C interface"; "Full DisplayPort audio/video (A/V) performance"
- Placa de vídeo dedicada: usar a saída da placa; firmware desliga as integradas — Dell, artigo 000133328 — https://www.dell.com/support/kbdoc/en-py/000133328/identifying-the-correct-video-connectors-to-use-on-your-computer-to-prevent-no-video — "most computers disable the onboard video ports in the systems BIOS"; "you may experience a No Video issue"

#### Monitor de vídeo: tela e ficha técnica
- TN, IPS, VA, OLED — HP Tech Takes, Monitor panel types — https://www.hp.com/us-en/tech-takes/monitors/glossary/panel-types.html — TN "known for fast pixel response and low cost"; IPS "the most common panel type for everyday, business, and creative monitors"; VA "higher contrast and deeper blacks"; OLED "produce[s] its own light instead of relying on a backlight", "near-perfect blacks"
- TN mais antigo e barato; IPS maior ângulo; VA contraste; tempo de resposta; taxa de atualização; 16:9 e 21:9; 1080p é altura e 4K é largura — Intel, What to Look for in a Gaming Monitor — https://www.intel.com/content/www/us/en/gaming/resources/everything-you-need-to-know-about-gaming-monitors.html — "Oldest and most affordable LCD panel type."; "Widest viewing angles."; "Response time measures the time it takes a single pixel to change color in milliseconds."; "widescreen (16:9) and some ultrawide (21:9...)"; "1080p and 1440p refer to height, while 4K refers to width."
- Monitor "LED" é LCD com luz de fundo LED; OLED sem luz de fundo — Tom's Hardware (revista técnica, não oficial) — https://www.tomshardware.com/reviews/lcd-led-led-oled-panel-difference,5394.html — "LED is just a different type of backlight"; "There's no need to block a backlight."
- Tamanho na diagonal, em polegadas; moldura fora — Lenovo, glossário — https://www.lenovo.com/us/en/glossary/how-big-is-my-monitor/ — "typically measured in inches diagonally from one corner to the opposite corner"; "the overall dimensions include the bezel width"
- Taxa de atualização (60 Hz = 60 vezes) e caminho da resolução no Windows 11: fontes já no FONTES.md (Microsoft, conferência de 22/12/2026); texto mantido.
- Contas (Python): 24 × 2,54 = 60,96 cm; 1920/1080 = 16/9 = 1,7778; 2560/1440 = 1,7778.

#### Mouse
- Óptico com LED; laser com diodo laser, rastreia vidro e mesa brilhante — Lenovo, glossário — https://lenovo.com/gb/en/glossary/optical-vs-laser-mouse — "An optical mouse uses an LED to illuminate the surface beneath it."; "A laser mouse uses a laser diode instead of an LED"; "challenging surfaces like glass or high-gloss desks"
- Mecânico (bolinha e duas rodinhas ligadas a discos furados), óptico com LED/fotodiodo e chip de imagem, DPI e faixas típicas — TecMundo (portal de tecnologia, não oficial) — https://www.tecmundo.com.br/mouse/2012-como-funciona-o-mouse-.htm — "Junto à bolinha existem duas pequenas rodas"; "rodas maiores e cheias de furos nas bordas"; "o número de pontos por polegada (dpi)"; "uma resolução de 400 ou 800 dpi" (e 1600 em mouses de jogo)
- Diagnóstico: pilha, distância do receptor, gabinete bloqueando, interferência, limpar o sensor — Logitech Support, artigo 360023371213 — https://support.logi.com/hc/articles/360023371213 — "Low or dead batteries can affect mouse movement."; "Move the mouse closer to the USB receiver"; "the receiver signal gets blocked by the computer case"; "cleaning the mouse sensor on the bottom with compressed air or a Q-tip"
- Receptor USB (tirar e esperar 10 s), outra porta USB, pilhas — Microsoft Suporte pt-BR — https://support.microsoft.com/pt-BR/Windows/Hardware/input-devices/mouse-and-keyboard-problems-in-windows — "desconectar o receptor sem fio USB, aguardar por cerca de 10 segundos"; "Tente usar uma porta USB diferente no seu computador."

#### Impressoras
- Etapas da laser (M5): carga, exposição, revelação, transferência, fusão, limpeza — HP Tech Takes, Laser printers — https://www.hp.com/us-en/tech-takes/printers/glossary/laser-printers.html — "Charging: A rotating cylinder called the drum receives an even electrical charge"; "Exposing: A laser beam sweeps across the drum"; "Developing: Toner particles are attracted"; "Transferring: ... an opposite charge pulls the toner off the drum"; "Fusing: ... heated rollers in the fuser"; "Cleaning: Leftover toner is cleared from the drum"
- Sétima etapa (apagamento) em outros autores — BCcampus, Graphic Design and Print Production Fundamentals, 6.4 — https://opentextbc.ca/graphicdesign/chapter/6-4-electrophotographic-process/ — "an LED array exposes the length of the drum"
- Matricial (agora sem aspas): 9 agulhas, original e até quatro cópias, papel contínuo — Epson LX-350 (já no FONTES.md, mantido). Impacto × sem impacto, tambor, toner, fusor: Infopédia e IFRN (já no FONTES.md); o texto do aluno foi reescrito sem as citações.

#### USB
- USB 3.0 = USB 3.1 Gen 1 (5 Gbps); Gen 2 = 10 Gbps — USB-IF, USB 3.1 Language Usage Guidelines — https://www.usb.org/sites/default/files/usb_3_1_language_product_and_packaging_guidelines_final_0.pdf — "USB 3.1 Gen 1 and USB 3.0 terms are synonymous"
- USB 3.2 Gen 1/Gen 2/Gen 2x2 = 5/10/20 Gbps; USB 3.2 não é conector — USB-IF, USB 3.2 Language Usage Guidelines — https://www.usb.org/sites/default/files/usb_3_2_language_product_and_packaging_guidelines_final.pdf — Gen 2x2 "SuperSpeed USB 20Gbps"; "USB 3.2 is not USB Type-C™, USB Standard-A, Micro-USB, or any other USB cable or connector."
- USB 3.2 absorveu as 3.x; duas pistas de 10 = 20 — USB-IF — https://usb.org/usb-32-0 — "The USB 3.2 specification absorbed all prior 3.x specifications."; "up to two lanes of 10Gbps operation to realize a 20Gbps data transfer rate"
- USB4 20 e 40 Gbps — USB-IF, USB4 Language Usage Guidelines — https://www.usb.org/sites/default/files/usb4_language_product_and_packaging_guidelines_final__0.pdf — "USB4® identifies two transfer rates, USB4® 20Gbps at 20Gbps and USB4® 40Gbps at 40Gbps."
- USB4 versão 2.0 = 80 Gbps — USB-IF, anúncio de 2022 — https://usb.org/sites/default/files/2022-10/USB-IF%20USB%2080Gbps%20Announcement_FINAL_v2.pdf — "USB4® Version 2.0 specification, a major update to enable USB 80Gbps performance"
- USB4: cabo certificado de 80 Gbps; compatível com USB 3.2, 2.0 e Thunderbolt 3 — USB-IF — https://usb.org/usb4 — "up to 80 Gbps operation over 80 Gbps certified cables"; "Compatibility with existing USB 3.2, USB 2.0, and Thunderbolt 3 hosts and devices is supported."
- Rótulos USB 5Gbps a 80Gbps; nomes antigos fora da embalagem — USB-IF, Data Performance Language Usage Guidelines (jan/2024) — https://www.usb.org/sites/default/files/usb_data_performance_language_usage_guidelines_jan_2024.pdf — "Marketing name: USB 5Gbps"; "these terms are not intended to be used in product names, messaging, packaging"
- USB 1.1 = 1,5 e 12 Mb/s — Microchip Developer Help (fabricante) — https://developerhelp.microchip.com/xwiki/bin/view/applications/usb/speeds-specs/ — USB 1.1 "Low-Speed" e "Full-Speed", "1.5 Mbits/sec" e "12 Mbits/sec"
- USB 2.0 = 480 Mb/s (Hi-Speed); USB 3.0 porta azul; aparelho SuperSpeed em porta 2.0 vai a high speed — Microsoft Learn, USB FAQ introductory — https://learn.microsoft.com/windows-hardware/drivers/usbcon/usb-faq--introductory-level — "USB 2.0 defines a new data rate, high-speed USB (480 Mbps)"; "the port is typically blue"; "A SuperSpeed device that is connected a USB 2.0 port, operates at high speed."
- Conta (Python): 5000/480 = 10,4.

#### USB: conectores, energia e troca a quente
- Type-C é conector; não é USB 3.2, USB4 nem USB PD — USB-IF, USB Type-C Language Guidelines (2023) — https://www.usb.org/sites/default/files/usb_type-c_language_product_and_packaging_guidelines_20230320.pdf — "USB Type-C® is a type of connector."; "USB Type-C® is not USB 3.2 or USB4®"; "USB Type-C® is not USB Power Delivery"
- Tipos A, B, Mini, Micro, C — TE Connectivity (fabricante), FAQ — https://www.te.com/en/faqs/usb-connectors.html — Type-A "Largest; common in PCs and peripherals."; Mini "largely legacy"; Micro "more mechanically delicate than USB Type‑C"; Type-C "Reversible"
- Tipo B para o periférico — DigiKey (distribuidor) — https://www.digikey.com/en/articles/a-basic-guide-to-usb — "designed for peripheral device connection to computers"
- USB PD: 100 W antes (20 V, 5 A); 28/36/48 V até 140/180/240 W; negociação — USB-IF — https://www.usb.org/usb-charger-pd — "USB PD was limited to 100W using a solution based on 20V using USB Type-C cables rated at 5A."; "New 28V, 36V, and 48V fixed voltages enable up to 140W, 180W and 240W"; "negotiate for only the power they require"
- Troca a quente e 127 aparelhos — Ajuda do Mac OS 9 hospedada na Univ. of Wisconsin–Eau Claire (não é página oficial atual) — https://www.chem.uwec.edu/chem101/System%209Folder/Help/Mac%20Help/eq/pgs/eqUsbBnf.htm — "You can plug and unplug devices while your computer is turned on."; "up to 127 devices"

#### Pen drive, HD e SSD externos
- FAT32 arquivo máximo 4 GiB; exFAT e NTFS 2^64−1 bytes — Microsoft Learn, File System Functionality Comparison — https://learn.microsoft.com/en-us/windows/win32/fileio/filesystem-functionality-comparison — "Maximum file size | 2^64–1 bytes | 2^64–1 bytes | 4 GiB"
- exFAT sucessor do FAT32, 64 bits — Microsoft Learn, exFAT specification — https://learn.microsoft.com/en-us/windows/win32/fileio/exfat-specification — "The exFAT file system is the successor to FAT32"; "uses 64 bits to describe file size"
- HD portátil alimentado pelo cabo USB — Seagate, data sheet Portable Drive — https://www.seagate.com/content/dam/seagate/en/content-fragments/products/datasheets/portable-drive-esk-2-5/portable-drive-2-5-DS1985-4-2508US-en_US.pdf — "The drive is powered from the USB cable, so there is no need for an external power supply."
- HD de mesa com adaptador na tomada; exFAT de fábrica para Mac e Windows; ejetar antes de desconectar — Seagate, manual Expansion Desktop pt-BR — https://www.seagate.com/content/dam/seagate/pdfs/content/seagate/br/pt/manuals/expansion-desktop-hdd/expansion-desktop-hdd-pt_BR.pdf — "Conecte o cabo de alimentação ao Seagate Expansion."; "exFAT (Extended File Allocation Table)"; "Sempre ejete um drive de armazenamento do computador antes de desconectá-lo fisicamente."
- Remover Hardware com Segurança — Microsoft Suporte — https://support.microsoft.com/pt-BR/windows/hardware/safely-remove-hardware-in-windows — "Para evitar perder dados, remova sempre em segurança os dispositivos de hardware"
- Contas (Python): 4 GiB = 4 × 2^30 = 4.294.967.296 bytes ≈ 4,29 GB; 6 GB e 8 GB passam desse limite.

#### Placa de rede
- Interface entre o cabo e o computador; placa já instalada na placa-mãe × placa adicional (exemplo da placa de vídeo) — IMD/UFRN, Arquitetura de Computadores, aula 05 — https://hmateriais.imd.ufrn.br/materialV2/assets/download/arquitetura-de-computadores/05-placa-mae-e-componentes-de-computadores-ARQUITETURA-DE-COMPUTADORES-IMD.pdf — "serve de interface entre o cabo de rede e o computador"; "Em alguns computadores, ela já vem instalada na placa-mãe"; "utilizar uma placa de vídeo adicional"
- LED de link: presença de portadora, não garante comunicação; checar cabo, parceiro, driver — Intel Ethernet Adapters User Guide — https://edc.intel.com/content/www/us/en/design/products/ethernet/adapters-and-devices-user-guide/common-problems-and-solutions — "represents the presence of a carrier signal"; "Check that the cable is securely attached at both points."; "Make sure the proper (and latest) driver is loaded."
- Wi-Fi 4/5/6 = 802.11n/ac/ax — Wi-Fi Alliance — https://www.wi-fi.org/news-events/newsroom/wi-fi-alliance-introduces-wi-fi-6 — "Wi-Fi 6 to identify devices that support 802.11ax technology"

#### FireWire e Bluetooth
- IEEE 1394b: 800, 1600 e 3200 Mbps; 63 dispositivos; isócrono para tempo real — Indiana University KB — https://kb.iu.edu/d/ahxe — "IEEE 1394b provides speeds of 800, 1600, and 3200 Mbps."; "Isochronous data transfer is especially useful for devices that require transferring large amounts of data in real time." (A frase antiga sobre comunicação direta entre aparelhos sem o computador saiu: a página não a confirma.)
- Piconet (M5): até oito aparelhos, um mestre e os outros escravos; scatternet com aparelho-ponte em duas ou mais piconets — GTA/UFRJ, relatório técnico (Priess, Rezende, Pirmez, Carmo) — https://www.gta.ufrj.br/ftp/gta/TechReports/PRPC03.pdf — "que pode conter ate oito dispositivos"; "Um dos dispositivos assume o papel de mestre e os outros se comportam como escravos."; "participa de duas ou mais piconets". Conta: 8 − 1 mestre = 7 escravos ativos.
- Bluetooth clássico, LE, FHSS, 79 canais: Bluetooth SIG (já no FONTES.md); o texto do aluno e o comentário da I143 foram reescritos sem as frases em inglês.

#### Não conferido (não escrito, ou mantido do texto antigo sem fonte nova)
- Mantidos do texto antigo, sem fonte nova hoje: impressora térmica, CMYK, defeitos típicos das impressoras, cabeça térmica × piezoelétrica, cores dos conectores P2, CD a 44,1 kHz/16 bits (doutrina já listada no FONTES.md).
- Não escrevi (sem fonte): número de pinos e cor do VGA; RJ-45 da placa de rede; nomes central/periférico do Bluetooth atual; "24 agulhas" da matricial (saiu do texto); comunicação direta entre aparelhos FireWire (saiu).
- Diagnóstico de monitor sem imagem (ordem de checagem) e a frase "monitor que mostra aviso de sem sinal está funcionando": dedução prática, sem página oficial.
