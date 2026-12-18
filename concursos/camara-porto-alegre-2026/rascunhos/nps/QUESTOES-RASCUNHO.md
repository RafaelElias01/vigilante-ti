# Questões inéditas — NPS e RADIUS

**Rascunho para revisão do Claude.** Questões de apoio, não integradas ao banco oficial nem publicadas. Revisar nível, redação e aderência ao edital antes de usar.

### 1. NPS

Qual alternativa descreve corretamente o Network Policy Server (NPS)?

A) Um protocolo de roteamento dinâmico.
B) A implementação Microsoft de um servidor RADIUS no Windows Server.
C) Uma extensão do LDAP para consultas SQL.
D) Um sistema operacional cliente.
E) Um método de criptografia para Wi-Fi.

**Gabarito: B.** NPS é uma função do Windows Server que pode atuar como servidor ou proxy RADIUS; não é, por si só, um protocolo.

### 2. Cliente RADIUS

Em uma arquitetura com ponto de acesso sem fio e NPS, qual elemento costuma ser configurado como cliente RADIUS no NPS?

A) O usuário que digita a senha.
B) O ponto de acesso que encaminha as solicitações de autenticação.
C) O diretório LDAP.
D) O computador do administrador que abriu o console.
E) O cabo Ethernet.

**Gabarito: B.** O cliente RADIUS é o equipamento de acesso que troca mensagens RADIUS com o servidor.

### 3. Autenticação e autorização

Qual distinção entre autenticação e autorização está correta?

A) Autenticação registra o uso; autorização cifra a senha.
B) Autenticação verifica a identidade; autorização decide se e sob quais condições haverá acesso.
C) São termos sinônimos para consulta LDAP.
D) Autenticação define a porta do serviço; autorização define o endereço IP.
E) Autorização ocorre somente depois que a sessão termina.

**Gabarito: B.** São etapas diferentes: comprovar credenciais não significa automaticamente que uma política permitirá a conexão.

### 4. Access-Request

Qual é a finalidade de uma mensagem RADIUS `Access-Request`?

A) Solicitar ao servidor uma decisão sobre uma tentativa de acesso.
B) Registrar que a sessão foi encerrada.
C) Enviar uma consulta DNS recursiva.
D) Criar uma conta no Active Directory.
E) Negociar uma conexão Telnet.

**Gabarito: A.** O equipamento cliente RADIUS encaminha uma solicitação ao servidor para que a tentativa seja avaliada.

### 5. Access-Accept

Que resposta indica que o servidor RADIUS aceitou a solicitação de acesso?

A) `Access-Reject`
B) `Access-Challenge`
C) `Access-Accept`
D) `Accounting-Request`
E) `LDAP-Search`

**Gabarito: C.** `Access-Accept` comunica que a solicitação foi aceita conforme as decisões de autenticação e autorização.

### 6. Portas

Quais portas UDP são as referências-base de RADIUS para autenticação/autorização e accounting, respectivamente?

A) 53 e 67
B) 80 e 443
C) 1812 e 1813
D) 389 e 636
E) 20 e 21

**Gabarito: C.** A referência-base é UDP 1812 para RADIUS e UDP 1813 para accounting; instalações antigas podem usar portas legadas.

### 7. Proxy RADIUS

Quando configurado como proxy RADIUS, qual é a função do NPS?

A) Converter toda mensagem RADIUS em consulta SQL.
B) Encaminhar solicitações a outros servidores RADIUS conforme as regras configuradas.
C) Substituir o ponto de acesso como meio físico.
D) Criar túneis DNS para os clientes.
E) Converter LDAP em Telnet.

**Gabarito: B.** O proxy encaminha solicitações para um ou mais servidores RADIUS de destino, conforme a política de encaminhamento.

### 8. NPS, RADIUS, 802.1X e LDAP

Qual alternativa relaciona corretamente os conceitos?

A) NPS é um protocolo; RADIUS é uma base de diretório; LDAP é um método de acesso Wi-Fi.
B) NPS é servidor RADIUS da Microsoft; 802.1X controla acesso à rede e pode usar RADIUS; LDAP acessa serviços de diretório.
C) RADIUS e LDAP são nomes do mesmo protocolo.
D) 802.1X substitui necessariamente o Active Directory.
E) NPS é um algoritmo de criptografia utilizado pelo Telnet.

**Gabarito: B.** Os componentes podem participar da mesma solução, mas têm papéis diferentes: NPS implementa servidor/proxy RADIUS, 802.1X controla acesso à rede e LDAP consulta diretórios.
