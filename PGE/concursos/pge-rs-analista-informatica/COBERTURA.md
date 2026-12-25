# Cobertura do programa: Procuradoria-Geral do Estado do RS (PGE/RS), Analista de Informática (Tecnologia da Informação)

> GERADO por `node ferramentas/gerar-cobertura.mjs pge-rs-analista-informatica` a partir de `cobertura.json` e do programa. Nao editar a mao.

Programa: edital 2021 (edital/programa-especificos-analista-informatica-2021.txt). O edital novo ainda nao foi publicado; confira quando sair.
Itens: 45 (coberto 3, parcial 2, fora 40).

| Item | Programa (trecho) | Status | Capitulos | Nota |
|---|---|---|---|---|
| E1.1 | Governança de TI: fundamentos, objetivos, componentes, melhores práticas e modelos de governança de TI. | coberto | `governanca-gestao-ti/01-governanca-de-ti` |  |
| E1.2 | Conceitos e fundamentos de ITIL versão 3, ISO/IEC 20.000, CobiT versão 4.1, PMBOK 5. | coberto | `governanca-gestao-ti/02-itil-v3`<br>`governanca-gestao-ti/03-iso-iec-20000`<br>`governanca-gestao-ti/04-cobit-4-1`<br>`governanca-gestao-ti/05-pmbok-5` |  |
| E1.3 | Desenvolvimento de Software empregando as metodologias ágeis XP e SCRUM: Características, Manifesto ágil, Val… | parcial | `governanca-gestao-ti/06-manifesto-agil-xp-scrum` | Scrum (Guia 2020: papéis, eventos, artefatos), Manifesto (4 valores e princípios) e XP só em valores, práticas, papéis e ciclo curto. Faltam as fases/atividades metodológicas do XP e o artefato "documentação". |
| E1.4 | Gestão ágil: Scrum, Kanban, cultura Lean, metodologia OKR, Business Model Canvas, Project Model Canvas, Propo… | coberto | `governanca-gestao-ti/06-manifesto-agil-xp-scrum`<br>`governanca-gestao-ti/07-kanban-lean-okr`<br>`governanca-gestao-ti/08-canvas-proposicao-de-valor-management-3-0`<br>`governanca-gestao-ti/09-devops` | Cada item nomeado tem seção própria; Lean, Project Model Canvas e Management 3.0 em nível de definição e lista (sem aprofundar). |
| E2.1 | Conceitos, definições, sistemas de informação, informática e produtos. | fora | — | módulo engenharia-software ainda não escrito |
| E2.2 | Modelos de processos de software: cascata, espiral, prototipagem, evolutivo e incremental. | fora | — | módulo engenharia-software ainda não escrito |
| E2.3 | Normas NBR ISO/IEC 9126, 12207 e 15504: conceitos, estrutura, modelos, emprego e uso. | fora | — | módulo engenharia-software ainda não escrito |
| E2.4 | Engenharia de requisitos: requisitos de software (funcionais, não funcionais, de usuários e de sistema), requ… | fora | — | módulo engenharia-software ainda não escrito |
| E2.5 | Levantamento de Requisitos, Análise, Projeto, Desenvolvimento, Testes e Implantação, utilizando os conceitos,… | fora | — | módulo engenharia-software ainda não escrito |
| E2.6 | Capacitação em processo de software: modelos CMM, CMMI e MPS.BR. CMMIDEVv1.3 ou superior: níveis de maturidad… | fora | — | módulo engenharia-software ainda não escrito |
| E2.7 | Qualidade de Software: princípios, características, Testes de Software, Testes de Verificação e Validação, ca… | fora | — | módulo engenharia-software ainda não escrito |
| E3.1 | Linguagens e tecnologias de marcação e estilos: XML, HTML5, CSS3. | fora | — | módulo desenvolvimento-software ainda não escrito |
| E3.2 | Aspectos e fundamentos de linguagens de programação: orientação a objetos, paradigmas: funcional, declarativo… | fora | — | módulo desenvolvimento-software ainda não escrito |
| E3.3 | Identificar, interpretar, implementar, compilar, executar e depurar programas nas linguagens de programação:… | fora | — | módulo desenvolvimento-software ainda não escrito |
| E3.4 | Desenvolvimento em JavaScript front-end e back-end. Frameworks (NodeJS, VueJS, EmberJS, Bootstrap): sintaxe,… | fora | — | módulo desenvolvimento-software ainda não escrito |
| E3.5 | Webservices: REST, SOAP, JSON, GraphQL e SOAP (UDDI e WSDL), XML Schema. Conceitos e fundamentos de SOA. Micr… | fora | — | módulo desenvolvimento-software ainda não escrito |
| E3.6 | Framework Spring. Apache Maven. | fora | — | módulo desenvolvimento-software ainda não escrito |
| E3.7 | Sistemas de versionamento de código: Conceitos, padrões de gerenciamento de branches, sistema de controle de… | fora | — | módulo desenvolvimento-software ainda não escrito |
| E3.8 | Entrega de software: Cultura DevOps, Continuous Integration (CI), Continuous Delivery (CD), Pipeline para Dep… | parcial | `governanca-gestao-ti/09-devops` | Cultura DevOps, CI, entrega e implantação contínuas, pipeline e IaC em nível conceitual; ambientes de build e testes automatizados e ferramentas de pipeline não tratados. O módulo desenvolvimento-software ainda não foi escrito. |
| E3.9 | Desenvolvimento orientado a testes: Test Driven Development (TDD), Behaviour Driven Development (BDD). Testes… | fora | — | TDD só citado numa linha do capítulo de XP (06); BDD, tipos de teste e ferramentas (PHPUnit, MOCHA, UNITJS) ausentes. Módulo desenvolvimento-software não escrito. |
| E4.1 | Normas ABNT NBR ISO/IEC série 27000 (27001, 27002, 27011, etc.): Técnicas de segurança, Códigos de prática pa… | fora | — | ISO/IEC 27001 só aparece numa linha da tabela de modelos (capítulo 01 de governança); a série 27000 não é tratada. Módulo seguranca-informacao não escrito. |
| E4.2 | Conceitos básicos de segurança e fundamentos de criptografia. Serviços de Segurança. Autenticação. Criptograf… | fora | — | módulo seguranca-informacao ainda não escrito |
| E4.3 | Golpes na Internet: Furto de identidade (Identity theft), Fraude de antecipação de recursos (Advance fee frau… | fora | — | módulo seguranca-informacao ainda não escrito |
| E5.1 | Conceitos básicos, fundamentos de rede de computadores, tipos de redes, topologias lógica e física, ativos e… | fora | — | módulo redes ainda não escrito |
| E5.2 | Administração de Redes: Administração de usuários: grupos, permissões, controle de acesso (LDAP, Samba e Acti… | fora | — | módulo redes ainda não escrito |
| E5.3 | Cabeamento de redes e cabeamento estruturado: fundamentos, tipos de cabos de rede (par trançado e fibra ótica… | fora | — | módulo redes ainda não escrito |
| E5.4 | Modelos OSI/ISO e TCP/IP: camadas, fundamentos, arquitetura, classes de endereçamento IP, máscara de rede e s… | fora | — | módulo redes ainda não escrito |
| E5.5 | Protocolos TCP/IP: HTTP, SMTP, FTP, SSH, Telnet, SNMP, POP3, IMAP, DNS, Ping, DHCP, TCP, UDP, IP (IPv4 e IPv6… | fora | — | módulo redes ainda não escrito |
| E5.6 | Redes LAN, MAN e WAN: conceitos, definições, arquitetura, componentes e topologias. Redes sem fio, domésticas… | fora | — | módulo redes ainda não escrito |
| E5.7 | Equipamento de comunicação de dados e redes: modem, repetidor, hub, ponte, switch e roteadores. | fora | — | módulo redes ainda não escrito |
| E5.8 | Segurança de redes: Fundamentos, Segurança física e lógica, Firewall, DMZ, Filtragem de conteúdo e pacotes, V… | fora | — | módulo redes ainda não escrito |
| E5.9 | Fundamentos, configuração, identificação, compartilhamento e gerenciamento de servidores de impressão, arquiv… | fora | — | módulo redes ainda não escrito |
| E5.10 | Instalação, configuração, monitoramento de servidores de: Impressão, Arquivos, Banco de Dados, Rede, Comunica… | fora | — | módulo redes ainda não escrito |
| E6.1 | Fundamentos e organização de Sistemas Operacionais: multiprogramação, concorrência, gerência de processador,… | fora | — | módulo sistemas-operacionais ainda não escrito |
| E6.2 | Sistemas operacionais Windows 8, Windows 2008 Server, Linux Ubuntu 18, Android 8 Oreo, ou versões superiores:… | fora | — | módulo sistemas-operacionais ainda não escrito |
| E7.1 | Sistemas de Banco de Dados Relacionais: fundamentos, características, componentes, funcionalidades, vantagens… | fora | — | módulo bancos-de-dados ainda não escrito |
| E7.2 | Projeto de Banco de Dados: modelos conceitual, lógico e físico. Formas normais. | fora | — | módulo bancos-de-dados ainda não escrito |
| E7.3 | Modelo relacional e Diagrama Entidade-Relacionamento (DER): conceitos, características, propriedades e restri… | fora | — | módulo bancos-de-dados ainda não escrito |
| E7.4 | SGBDs Oracle 11g, MySQL Community Server 5 e PostgreSQL 9, ou versões superiores: Linguagem de Consulta Estru… | fora | — | módulo bancos-de-dados ainda não escrito |
| E7.5 | Bancos de dados não-relacionais: NoSQL. Conceitos e fundamentos. Teorema CAP. Transações ACID e BASE. Tipos d… | fora | — | módulo bancos-de-dados ainda não escrito |
| E7.6 | Conceitos de BigData e Data Warehouse: Data Mining, OLTP, OLAP. Fundamentos de Aprendizagem de Máquina: Tipos… | fora | — | módulo bancos-de-dados ainda não escrito |
| E8.1 | Organização e arquitetura de computadores: estrutura e função, interconexão, barramentos, componentes de hard… | fora | — | módulo sistemas-computacao ainda não escrito |
| E8.2 | Hardware: fundamentos, conceituação, características, componentes de hardware, funções e funcionamento dos co… | fora | — | módulo sistemas-computacao ainda não escrito |
| E8.3 | Diagnóstico e montagem de computadores: configuração do BIOS, placa mãe, memória, processador, unidades de en… | fora | — | módulo sistemas-computacao ainda não escrito |
| E9 | Compreender e interpretar manuais, tutoriais, documentações, telas de sistemas e especificações escritas em l… | fora | — | módulo ingles-tecnico ainda não escrito |
