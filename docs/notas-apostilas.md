# Notas por apostila

Ler antes de mexer numa apostila. Saiu do `CLAUDE.md` em 22/12/2026. Aqui fica só o que pega quem edita;
a fonte de cada fato está no `FONTES.md` da pasta e a história das revisões no `REVISAO.md`.

## Muda com o tempo: conferir antes de confiar

| Apostila | O que muda | Situação conhecida |
|---|---|---|
| 03 Direito | Valores de dispensa de licitação (Lei 14.133, art. 75), todo 1º de janeiro | 2027: Portaria MGI 10.379/2026, conferida no DOU; o ato agora é portaria do MGI; conferir em janeiro de 2028 |
| 05 Segurança | Tipos de certificado da ICP-Brasil | Res. CG 211/2024 tirou A1, A2 e S1–S4 |
| 05 Segurança | PNSI (Política Nacional de Segurança da Informação) | Decreto 12.572/2025 revogou o 9.637/2018 |
| 05 Segurança | OWASP Top 10 e NIST SP 800-61 | edição 2025; rev. 3 de 2025 |
| 09 Sistemas Operacionais | Escalonador do Linux | EEVDF no lugar do CFS desde o 6.6 |
| 09 Sistemas Operacionais | WSUS | sem recursos novos; o Windows Server 2028 remove a função |

## Fontes divergem: a apostila já escolheu um lado

| Apostila | Ponto | O que a apostila faz |
|---|---|---|
| 05 Segurança | Contagens da ISO 27002:2022 (37/8/14/34, 11 novos) | só há fonte secundária: a norma é paga; não citar cópia integral |
| 06 Banco de Dados | DTL e TCL | são o mesmo grupo de comandos |
| 06 Banco de Dados | CAP dos relacionais tradicionais | a banca (2021, q. 38) marcou C e A; "na partição, C ou A" vale para sistema distribuído: o cap. 12 ensina os dois |
| 06 Banco de Dados | Backup "diferencial" | tem sentido oposto no RMAN (Oracle); explicado no cap. 14 |
| 07 Redes | Camadas do TCP/IP, sub-rede zero, janela inicial | topo do `FONTES.md` |
| 09 Sistemas Operacionais | KVM: tipo 1 (Red Hat) ou tipo II (Maziero) | ensina os dois; nenhuma questão depende |
| 09 Sistemas Operacionais | Nomes que variam entre autores | topo de cada grupo do `FONTES.md` |

## Como cada uma foi conferida (repetir ao mudar)

- **01 Português:** 17 capítulos desde 15/12/2026 (entraram 05 fonologia e 06 formação de palavras; os antigos 05–15 viraram 07–17).
- **02 Raciocínio Lógico:** sem fonte externa (exceto unidades de medida); contas em Python. Desde 23/12/2026 a ordem dos 14 capítulos segue a amostra de 39 questões da FCC da auditoria (números primeiro, lógica formal no fim); o que se diz da FCC cita só essa contagem.
- **03 Direito Constitucional, Administrativo e Legislação do RS** (pasta `03-direito-administrativo`): cada regra de lei com trecho literal no `FONTES.md`.
- **04 Informática Básica:** fórmulas calculadas no LibreOffice Calc sem tela (headless).
- **05 Segurança:** aprofunda o cap. 11 da 04 sem repetir.
- **06 Banco de Dados:** segue o item 7 do edital PGE-RS 01/2021 (tabela de cobertura no topo do `FONTES.md`). SQL rodado no PostgreSQL 16; PL/SQL do Oracle e MySQL só conferidos na documentação. Cada capítulo abre com um "mapa do capítulo" em SVG.
- **07 Redes:** contas de sub-rede e IPv6 com o módulo `ipaddress` do Python.
- **09 Sistemas Operacionais:** contas (escalonamento, páginas, TLB, banqueiro, disco, RAID, i-node, cron) em simuladores Python; comandos Linux num contêiner.
- **10 Algoritmos e Programação:** pseudocódigo estilo VisuAlg, Python 3, C11 e Java 17; todo código foi rodado. Orientação a objetos aprofunda o cap. 7 da 08 sem repetir.
- **14 a 17** (só do concurso da Câmara de Porto Alegre 2026, banca FCC; nasceram como prévias): 14 Ruby, Rails, Vue, React e XML-RPC; 15 NPS, RADIUS e XCP-ng; 16 LDAP, Apache, Nginx, TELNET e CVS; 17 XP e mapeamento objeto-relacional. O código da 14 foi executado em 22/12/2026 com ferramentas fora do repositório (versões em `14-ruby-rails-web/FONTES.md`).
