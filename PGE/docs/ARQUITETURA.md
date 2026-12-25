# Arquitetura: de um concurso (PGE/RS) para vários editais

Proposta do Opus, 15/12/2026. **Nada foi aplicado**: este arquivo é o único criado. Base: leitura de README, ESTADO, RETOMAR, `professor-fundatec/SKILL.md`, `gerar-caderno.mjs`, `modelo/sorteio.mjs`, apostila 02 (capítulos, banco, FONTES, 3 revisões), programa 2021, `material/estilo-fundatec/`, `material/fontes/`, `ferramentas/`, a lista de concursos do vigilante (`config/editais.json`, só leitura) e o projeto HCPA (só leitura, como modelo de processo).

## 0. Resumo

1. **Três camadas, três pastas:** `modulos/` (conteúdo por assunto, serve a qualquer concurso), `concursos/<id>/` (edital, programa, mapa item → capítulo, prazos) e `gerado/` (caderno, simulado, PDF; fora do git). O perfil da banca fica em `bancas/<banca>/perfil.json` e aponta para o `ESTILO.md` que já existe.
2. **"Apostila" passa a ser o caderno de um concurso** (numerado pela trilha daquele concurso). **"Módulo" é o conteúdo** (sem número). Assim, "Apostila 08 BD" da PGE e "Apostila 03 BD" de outro concurso saem do mesmo módulo.
3. **`COBERTURA.md` vira dado** (`cobertura.json` por concurso). O `.md` é gerado, e o validador recusa item do programa sem destino.
4. **Versões** (ITIL v3 x ITIL 4) ficam em capítulos separados dentro do mesmo módulo. O concurso escolhe o capítulo pela sua cobertura.
5. **4 ou 5 alternativas:** toda questão continua com 5 e ganha `descartavel` (índice da errada que sai quando a banca usa 4). O gerador tira a alternativa e a linha correspondente do comentário.
6. **Uma skill por banca não.** Continua uma skill (`professor-fundatec`, depois `professor-banca`), que lê `concurso.json` e `bancas/<banca>/perfil.json`.
7. **Binários de terceiros (provas, PDFs de fontes) não entram no git público.** Entram `manifest.tsv` com URL e sha256 e um script para baixar de novo.
8. **A revisão (Sonnet escreve, 2 Opus conferem) vira registro com hash** (`revisao.json`). O validador avisa quando o conteúdo mudou depois da última conferência.
9. **O mínimo para o 2º concurso são 5 etapas pequenas** (seção 13, E1 a E5), cada uma com prova de que nada quebrou. Cronograma web, vídeos, banco consolidado e vigia de vários concursos ficam para depois.
10. **Candidato natural a 2º concurso:** IFFar. É da mesma banca (Fundatec), tem prova provável em 31/01/2027 e o vigilante registra que aceita tecnólogo. Não exige perfil de banca novo, mas provavelmente terá 4 alternativas (as provas Fundatec de 2026 vieram com 4).

---

## 1. O que hoje prende o projeto à PGE

| Onde | O que está fixo | Efeito ao entrar o 2º concurso |
|---|---|---|
| `apostilas/NN-assunto/` | número = ordem da PGE | outro concurso tem outra ordem; já há 3 numerações (apostila 08 BD, fontes `07-bancos-dados`, ordem da SKILL) |
| `modelo/sorteio.mjs` `validarBanco` | exige 5 alternativas | banca com 4 (Fundatec 2026, outras) não passa |
| `gerar-caderno.mjs` | título "Exercícios no estilo da banca (Fundatec)", saída `apostilas/saida/<pasta>.html` | caderno de outra banca sai com o rótulo errado; saídas de concursos diferentes se sobrescrevem |
| `SKILL.md` "Entradas fixas" | programa 2021 da PGE e prova PGE 2021 com caminhos fixos | o subagente lê o programa errado |
| Regra "capítulo começa listando os itens do programa" | número do item da PGE dentro do conteúdo | capítulo reaproveitado mostra o item de outro edital |
| `ferramentas/vigiar-edital.mjs` | URL, consultas e textos da PGE no código | um vigia por concurso = cópia de script |
| `01-portugues/` | PDF e Simulado gerados dentro da pasta do conteúdo | gerado misturado com a fonte |
| `material/` | cerca de 200 MB de PDFs e textos de terceiros sem `.gitignore` | vai para o git público de forma permanente (seção 8) |
| Simulado | `sorteio.mjs` existe, mas o gerador do simulado está no vigilante-ti, não aqui | o simulado da 02 não pode ser gerado nesta pasta |

O que já funciona e **fica como está**: o formato do banco (`id, capitulo, enunciado, alternativas, correta, comentario`), o HTML restrito dos capítulos, `FONTES.md` com as seções Confirmado e PENDENTE, a regra de revisão efetiva, `ESTILO.md` (545 questões) e `manifest.tsv` com sha256.

## 2. Princípios

1. **Apostila primeiro.** Nenhuma etapa desta proposta pode parar a escrita da próxima apostila por mais de uma sessão. Campo novo é sempre **opcional**, e as 184 questões prontas não são reescritas.
2. **Conteúdo não conhece concurso.** Capítulo e questão não citam o número do item de edital nem o nome do órgão. Quem liga item a capítulo é o `cobertura.json` do concurso. A exceção é o módulo de escopo "órgão" (ex.: legislação da PGE/RS).
3. **O edital manda.** Versão, número de alternativas, matérias e requisito vêm do `concurso.json`, conferido no edital oficial. O perfil da banca só dá o padrão quando o edital é omisso.
4. **Dado em JSON, texto em Markdown/HTML, código em Node sem dependência.** Sem YAML (precisa de biblioteca), sem banco de dados, sem servidor.
5. **Gerado não é editado e não entra no git.** Exceção: o `COBERTURA.md` de cada concurso, pequeno e útil de ler no GitHub, entra no git, e o validador falha se ele estiver desatualizado (como o `publicado/` do vigilante).
6. **Uma fonte da verdade por fato.** Prova real fica num lugar só (pasta da banca); o concurso só a referencia por id.
7. **Tudo dentro de `vigilante-ti/PGE`** (regra do dono): sem pasta fora, sem ler o vigilante em tempo de execução. Dados copiados de lá são reconferidos no edital.
8. **Cada mudança estrutural vem com prova automática** (hash ou validador) e pode ser desfeita com um `git revert`.

## 3. Árvore de pastas: hoje e proposta

| Hoje | Proposta | Observação |
|---|---|---|
| `apostilas/01-portugues/` | `modulos/portugues/` | sem número; o número vem da trilha |
| `apostilas/02-governanca-gestao-ti/` | `modulos/governanca-gestao-ti/` | |
| `apostilas/NN-.../capitulos/*.html` | `modulos/<m>/capitulos/*.html` | ids de capítulo **não mudam** (`02-itil-v3`) |
| `apostilas/NN-.../questoes.json` | `modulos/<m>/questoes.json` | mesmo formato, campos novos opcionais |
| `apostilas/NN-.../FONTES.md`, `REVISAO*.md` | `modulos/<m>/FONTES.md`, `modulos/<m>/revisoes/REVISAO*.md` + `revisao.json` | os relatórios antigos ficam como histórico, sem reescrever caminhos |
| (não existe) | `modulos/<m>/modulo.json` | título, pasta de fontes, versão de cada capítulo (só quando houver versão) |
| `apostilas/01-portugues/Apostila-*.pdf`, `Simulado-*.html`, `apostilas/saida/` | `gerado/<concurso>/` | fora do git |
| `apostilas/gerar-caderno.mjs` | `ferramentas/gerar.mjs` + `apostilas/gerar-caderno.mjs` como atalho fino | o atalho mantém o comando antigo funcionando |
| `apostilas/modelo/sorteio.mjs` | `ferramentas/lib/sorteio.mjs` | |
| `edital/*` | `concursos/pge-rs-analista-informatica/edital/*` | |
| (não existe) | `concursos/<id>/concurso.json`, `programa-<ano>.json`, `cobertura.json`, `COBERTURA.md` (gerado) | |
| `provas_antigas/2021_..._prova.pdf` | `material/estilo-fundatec/provas/2021_pge-rs_analista-informatica_prova.pdf` | junta com as outras 19 da banca; o `txt/` dela já está lá |
| `material/estilo-fundatec/` | **fica onde está** | o perfil aponta para ele; próxima banca = `material/estilo-<banca>/` |
| (não existe) | `bancas/fundatec/perfil.json` | pequeno; o `ESTILO.md` continua sendo a análise |
| `material/fontes/<NN-assunto>/` | **fica onde está** | `modulo.json` aponta para a subpasta (ex.: BD = `07-bancos-dados`) |
| `ferramentas/vigiar-edital.ps1` / `.mjs` | **mesmo caminho**; o `.mjs` passa a ler `concursos/*/concurso.json` | a tarefa do Windows não muda |
| `ferramentas/estado-vigia.json` | `ferramentas/estado-vigia/<id>.json` (fora do git) | lê o arquivo antigo uma vez como ponto de partida |
| (não existe) | `ferramentas/conferir.mjs`, `baixar.mjs`, `ambiente.mjs` | validador, download pelo manifest, checagem do PC |
| `.claude/skills/professor-fundatec/` | idem (E4 troca as "entradas fixas" por "leia o `concurso.json`"); depois vira `professor-banca` | |
| `README.md`, `ESTADO.md`, `RETOMAR.md` | idem, com uma seção por concurso no ESTADO | |

Proposta final, em árvore:

```
PGE/                               (pasta local mantém o nome; o repositório no GitHub pode ter outro)
├─ README.md  ESTADO.md  RETOMAR.md  .gitignore  .gitattributes
├─ docs/ARQUITETURA.md
├─ modulos/                        CONTEÚDO REUTILIZÁVEL
│  ├─ portugues/                   modulo.json  capitulos/  questoes.json  FONTES.md  revisao.json  revisoes/
│  ├─ governanca-gestao-ti/
│  ├─ bancos-de-dados/             (próxima apostila já nasce aqui)
│  └─ legislacao-pge-rs/           (escopo "orgao": só a PGE usa)
├─ concursos/                      DADOS DO CONCURSO
│  ├─ pge-rs-analista-informatica/ concurso.json  programa-2021.json  cobertura.json  COBERTURA.md  edital/
│  └─ iffar-analista-ti-python/    (2º concurso, se o dono escolher)
├─ bancas/
│  └─ fundatec/perfil.json
├─ material/                       TERCEIROS (git: só LEIAME, FONTES.md, manifest.tsv, ESTILO.md)
│  ├─ estilo-fundatec/             ESTILO.md  LEIAME.md  manifest.tsv  provas/ (local)  txt/ (local)
│  └─ fontes/                      LEIAME.md  manifest.tsv  extra.json  <NN-assunto>/FONTES.md (+ binários locais)
├─ ferramentas/
│  ├─ gerar.mjs  conferir.mjs  baixar.mjs  ambiente.mjs  vigiar-edital.mjs  vigiar-edital.ps1
│  ├─ lib/ (sorteio.mjs, validar.mjs, html.mjs)
│  └─ test/ (node --test; testes escrevem só em pasta temporária)
├─ apostilas/gerar-caderno.mjs     (atalho que chama ferramentas/gerar.mjs)
└─ gerado/                         FORA DO GIT: <concurso>/NN-<modulo>.html, simulado, PDF, banco consolidado
```

## 4. Esquemas de dados (exemplos)

Tudo em JSON (Node lê sem biblioteca). Valores marcados "conferir" ainda não foram lidos no edital oficial.

### 4.1 `concursos/pge-rs-analista-informatica/concurso.json`

```json
{
  "id": "pge-rs-analista-informatica",
  "orgao": "Procuradoria-Geral do Estado do RS",
  "cargo": "Analista de Informática",
  "banca": "fundatec",
  "situacao": "aguardando-edital",
  "edicaoBase": "2021",
  "programa": "programa-2021.json",
  "alternativas": 5,
  "alternativasNota": "2021: 5 (A a E). Provas Fundatec de 2026 vieram com 4: conferir no edital novo.",
  "aceitaTecnologo": "conferir",
  "requisitoBase": "curso superior com habilitação na área de processamento eletrônico de dados ou equivalente (edital 01/2021)",
  "provaObjetiva": null,
  "materias": [
    { "nome": "Língua Portuguesa", "questoes": 16, "modulos": ["portugues"] },
    { "nome": "Noções de Direito e Legislação", "questoes": 8, "modulos": ["legislacao-pge-rs"] },
    { "nome": "Conhecimentos Específicos", "questoes": 26 }
  ],
  "minimos": "50% em cada matéria e 60% do total na objetiva; 60% na discursiva (edital 2021)",
  "versoes": { "ITIL": "v3", "COBIT": "4.1", "PMBOK": "5", "CMMI-DEV": "1.3", "PostgreSQL": "9", "Python": "3.7", "Java": "JDK 7" },
  "trilha": [
    { "n": 1, "modulo": "portugues" },
    { "n": 2, "modulo": "governanca-gestao-ti" },
    { "n": 8, "modulo": "bancos-de-dados" }
  ],
  "provasReferencia": ["fundatec:2021_pge-rs_analista-informatica"],
  "vigia": {
    "ativo": true,
    "pagina": "https://www.pge.rs.gov.br/concurso-publicos",
    "consultas": ["PGE RS concurso edital servidores", "PGE RS edital publicado Fundatec analista tecnologia da informação"],
    "filtroTitulo": "PGE"
  },
  "conferidoEm": "2026-12-15",
  "fonte": "edital/edital-01-2021-servidores.pdf"
}
```

`trilha.n` preserva a numeração que o dono já usa ("Apostila 08 BD") e permite buracos enquanto o módulo não existe.

### 4.2 Segundo concurso (ilustrativo; dados do vigilante, conferidos **lá** em 09/12/2026, reconferir no edital antes de gravar)

```json
{
  "id": "iffar-analista-ti-python",
  "orgao": "Instituto Federal Farroupilha (RS)",
  "cargo": "Analista de Tecnologia da Informação (Desenvolvedor Python)",
  "banca": "fundatec",
  "situacao": "edital-publicado",
  "programa": "programa-2026.json",
  "alternativas": "conferir",
  "aceitaTecnologo": "sim (conferir no edital)",
  "provaObjetiva": "31/01/2027 (data provável)",
  "trilha": [
    { "n": 1, "modulo": "portugues" },
    { "n": 2, "modulo": "desenvolvimento-software" },
    { "n": 3, "modulo": "bancos-de-dados" }
  ],
  "vigia": { "ativo": false }
}
```

### 4.3 `programa-2021.json` (itens do edital)

```json
{
  "concurso": "pge-rs-analista-informatica",
  "edicao": "2021",
  "fonte": "edital/programa-especificos-analista-informatica-2021.txt",
  "conferidoEm": "2026-12-15",
  "itens": [
    { "id": "E1.1", "materia": "Conhecimentos Específicos",
      "texto": "Governança de TI: fundamentos, objetivos, componentes, melhores práticas e modelos de governança de TI." },
    { "id": "E1.2", "materia": "Conhecimentos Específicos",
      "texto": "Conceitos e fundamentos de ITIL versão 3, ISO/IEC 20.000, CobiT versão 4.1, PMBOK 5.",
      "termos": ["ITIL", "ISO/IEC 20000", "COBIT", "PMBOK"] },
    { "id": "E3.5", "materia": "Conhecimentos Específicos",
      "texto": "Webservices: REST, SOAP, JSON, GraphQL e SOAP (UDDI e WSDL), XML Schema. Conceitos e fundamentos de SOA. Microsserviços.",
      "termos": ["REST", "SOAP", "JSON", "GraphQL", "UDDI", "WSDL", "XML Schema", "SOA"] }
  ]
}
```

O prefixo identifica a matéria (`P` = Português, `D` = Direito, `E` = Específicos), para não colidir com a numeração de cada bloco. `termos` são as siglas que o programa cita pelo nome (regra da SKILL: "precisa aparecer na apostila ou constar como fora"). O validador procura cada termo no texto dos capítulos mapeados.

### 4.4 `cobertura.json` (item do programa → capítulo)

```json
{
  "concurso": "pge-rs-analista-informatica",
  "programa": "programa-2021.json",
  "itens": {
    "E1.1": { "status": "coberto", "capitulos": ["governanca-gestao-ti/01-governanca-de-ti"] },
    "E1.2": { "status": "coberto", "capitulos": [
      "governanca-gestao-ti/02-itil-v3", "governanca-gestao-ti/03-iso-iec-20000",
      "governanca-gestao-ti/04-cobit-4-1", "governanca-gestao-ti/05-pmbok-5"] },
    "E1.4": { "status": "parcial", "capitulos": ["governanca-gestao-ti/07-kanban-lean-okr"],
              "nota": "Business Model Canvas só pelos 9 blocos" },
    "E7.2": { "status": "fora", "nota": "módulo bancos-de-dados ainda não escrito" }
  }
}
```

Regras do validador: (a) todo item do programa tem entrada; (b) todo capítulo citado existe; (c) status ∈ {coberto, parcial, fora}; `parcial` e `fora` exigem `nota`; (d) cada `termo` do item aparece no texto de algum capítulo mapeado, senão o item não pode ser `coberto`; (e) `COBERTURA.md` gerado bate com o commitado.

O gerador usa esse arquivo para **inserir no topo de cada capítulo do caderno** "Itens do programa (PGE/RS 2021): E1.2". Com isso a regra de rastreabilidade da SKILL continua valendo, e o capítulo fica neutro.

### 4.5 `modulos/governanca-gestao-ti/modulo.json`

```json
{
  "id": "governanca-gestao-ti",
  "titulo": "Governança e Gestão de TI",
  "escopo": "geral",
  "fontes": "material/fontes/01-governanca-gestao-ti",
  "prefixoId": "G",
  "capitulos": {
    "02-itil-v3": { "versao": "ITIL v3 (2011)" },
    "04-cobit-4-1": { "versao": "COBIT 4.1" },
    "05-pmbok-5": { "versao": "PMBOK 5" }
  }
}
```

**Versões:** quando outro edital pedir ITIL 4, entra o capítulo `10-itil-4` no mesmo módulo, com as questões dele. O concurso escolhe pela cobertura. Se `concurso.versoes.ITIL = "v3"` e a cobertura apontar para um capítulo com `versao: "ITIL 4"`, o validador avisa. A caixa de atenção sobre a versão mais nova continua dentro do capítulo, como hoje.

### 4.6 `bancas/fundatec/perfil.json`

```json
{
  "id": "fundatec",
  "nome": "Fundatec",
  "estilo": "material/estilo-fundatec/ESTILO.md",
  "provas": "material/estilo-fundatec/manifest.tsv",
  "alternativasPadrao": 5,
  "alternativasObservado": { "2021-2025": 5, "2026": 4 },
  "rotuloCaderno": "Exercícios no estilo da banca (Fundatec)",
  "formatosAlvo": { "direta": 0.60, "situacao": 0.12, "assertivas": 0.12, "codigo": 0.08, "lacuna": 0.04, "vf": 0.04 },
  "negacaoAlvo": 0.08,
  "comandos": {
    "lacuna": "Assinale a alternativa que preenche corretamente a lacuna do trecho acima.",
    "assertivas": "Quais estão corretas?"
  },
  "proibido": ["todas as anteriores", "nenhuma das anteriores"],
  "limites": { "corretaMaisLonga": 0.30, "letraMax": { "5": 0.30, "4": 0.35 } }
}
```

Os números de `formatosAlvo` são arredondados da seção 4 do `ESTILO.md` (n = 545). Perfil de banca nova (FURB, IBAM, IESES, FAU, FAFIPA, Legalle) **só nasce depois de um `ESTILO.md` feito com provas reais dela**. Sem isso, o perfil fica vazio e a skill avisa que não há base de estilo.

### 4.7 Questão do banco

Campos atuais (obrigatórios, sem mudança) e novos (opcionais):

```json
{
  "id": "G013",
  "capitulo": "02-itil-v3",
  "enunciado": "Segundo a ITIL v3 (edição 2011), ...",
  "alternativas": ["...", "...", "...", "...", "..."],
  "correta": 1,
  "comentario": "Fato: ...\nPor que as demais estão erradas:\n- <texto da alternativa> — motivo\n...",

  "descartavel": 4,
  "formato": "direta",
  "negacao": false,
  "versao": "ITIL v3 (2011)",
  "dificuldade": 2,
  "origem": "autoral",
  "estilo": "fundatec"
}
```

- `descartavel`: índice de uma errada (≠ `correta`) que sai quando o concurso tem 4 alternativas. O gerador remove a alternativa e a linha `- <texto>` do comentário. O validador confere que essa linha existe uma vez. Em assertivas I a IV, a alternativa descartável é uma das combinações erradas.
- `formato` ∈ {direta, situacao, assertivas, codigo, lacuna, vf, associacao, partes}, a mesma classificação do `ESTILO.md`. O validador calcula a proporção e compara com `formatosAlvo` (só aviso).
- `origem` ∈ {autoral, adaptada}. Questão **real** de prova não fica neste arquivo (ver 4.8).
- `modulo` não precisa ser campo: é a pasta. O `id` precisa ser único **no projeto todo** (prefixo por módulo: `P` Português, `G` Governança, `B` BD...).

### 4.8 Índice de questões reais (`material/estilo-fundatec/indice-questoes.json`, no git)

```json
{
  "id": "fundatec:2021_pge-rs_analista-informatica:30",
  "banca": "fundatec", "ano": 2021, "orgao": "PGE/RS", "cargo": "Analista de Informática",
  "numero": 30, "alternativas": 5,
  "assunto": "governanca-gestao-ti/02-itil-v3",
  "formato": "direta",
  "gabarito": null, "anulada": false,
  "texto": "local: txt/2021_pge-rs_analista-informatica_prova.txt"
}
```

O índice (metadados e classificação) é público e alimenta "o que mais cai" por assunto, banca e ano. O texto integral fica local (seção 8). `gabarito: null` quando não houve gabarito oficial obtido (hoje só o BRDE 2025 tem).

**Filtrar o banco para um concurso:**

```
para cada módulo da trilha:
  capítulos = os citados na cobertura daquele módulo (ou todos, se o módulo inteiro for mapeado)
  questões = questoes.json do módulo com capitulo ∈ capítulos
  n = concurso.alternativas, senão perfil.alternativasPadrao
  se n = 4: usa só questões com `descartavel` e aplica o corte; as outras saem do caderno com aviso
reais = indice-questoes.json com assunto ∈ capítulos (e banca = concurso.banca, se pedido)
```

## 5. Estilo por banca: uma skill, vários perfis

- A **skill é uma só.** Na E4, `professor-fundatec` troca as "Entradas fixas" por: ler `concursos/<id>/concurso.json` → `programa-*.json` → `cobertura.json` → `bancas/<banca>/perfil.json` → o `ESTILO.md` apontado → provas de referência. Argumento: `montar <modulo> --concurso <id>` / `revisar <modulo> --concurso <id>`.
- O que é Fundatec no texto da SKILL (5 alternativas, formatos, distratores) sai da skill e passa a vir do perfil e do `ESTILO.md`. As regras do aluno (resposta embaixo, fato antes do erro, viés, honestidade, fontes do edital) **continuam na skill**, porque valem para toda banca.
- O nome `professor-banca` entra só quando houver a 2ª banca. Enquanto o 2º concurso for Fundatec, renomear não traz ganho e quebra a regra salva na memória ("SEMPRE usar o skill professor-fundatec").
- Banca nova = (1) baixar provas reais dela com o mesmo método do `LEIAME.md` (manifest, sha256, sem contornar WAF); (2) Opus faz o `ESTILO.md`; (3) `perfil.json`. Não há skill nova.

## 6. Banco de questões central

- **Não existe um arquivo central editado à mão.** Cada módulo mantém seu `questoes.json`, e só um agente mexe em cada módulo. O "banco central" é **gerado**: `ferramentas/gerar.mjs --banco` junta os módulos e o índice de reais em `gerado/banco.json`, com os campos derivados (`modulo`, `versao` herdada do capítulo).
- O simulado interativo (decisão pendente no ESTADO; a sugestão de lá é interativo) lê esse banco filtrado pelo concurso e usa `sorteio.mjs` (que já embaralha e distribui por capítulo). Hoje o gerador do simulado está no vigilante-ti. Trazer uma cópia adaptada fica para a E6, **sem** importar do vigilante em tempo de execução.

## 7. Fluxo de produção e de revisão

Estados de um módulo, registrados em `modulos/<m>/revisao.json`:

```
rascunho ─► escrito (Sonnet; conferir.mjs passa) ─► opus1 ─► opus2 (sem ver o opus1) ─► dono aprovou (antes/depois) ─► publicado
```

```json
[
  { "etapa": "escrito", "data": "2026-12-15", "modelo": "sonnet", "relatorio": "revisoes/REVISAO.md", "hash": "3f9a…" },
  { "etapa": "opus1", "data": "2026-12-15", "relatorio": "revisoes/REVISAO-OPUS.md", "hash": "a71c…",
    "naoConfirmado": 12, "veredito": "nao" },
  { "etapa": "opus2", "data": "2026-12-15", "relatorio": "revisoes/REVISAO-OPUS-2.md", "hash": "c02e…",
    "naoConfirmado": 0, "divergenciasGabarito": 0, "veredito": "sim" },
  { "etapa": "dono", "data": null, "nota": "antes/depois mostrado; aguardando 'aprovado'" }
]
```

- `hash` = sha256 de `questoes.json` + `capitulos/*.html`, **com CRLF convertido em LF antes** (dois PCs, Windows; ver seção 12). Se o hash atual for diferente do último `opus2`, o `conferir.mjs` avisa: "conteúdo mudou depois da revisão". Correção pequena não precisa de duas passadas, mas o que mudou precisa ser conferido e registrado.
- **Revisão é do módulo, não do concurso.** Usar o módulo em outro concurso exige só a **conferência de cobertura** (1 Opus): itens do programa novo x capítulos, versões e termos citados. Ver a decisão D5.

**Checklist automático** (`ferramentas/conferir.mjs [modulo|--concurso id|--tudo]`; sai com código 1 se houver erro; aviso não bloqueia). Ele reaproveita o `validarBanco` e a lógica do `valida.js` que o 2º Opus escreveu fora do repositório.

| Alvo | Verificação | Tipo |
|---|---|---|
| Banco | JSON válido; `id` único no projeto; 5 alternativas distintas; `correta` 0–4; campos obrigatórios | erro |
| Banco | cita posição ou letra (regex atual de `sorteio.mjs`); "todas/nenhuma das anteriores" | erro |
| Banco | comentário começa com "Fato:"; em "Por que as demais estão erradas", cada errada **atual** aparece por inteiro e a correta não; em I a IV e V/F, cada item comentado | erro |
| Banco | `descartavel` ≠ `correta` e a linha dele existe uma vez no comentário | erro |
| Banco | correta é a mais longa (com empate) em mais de 30%; letra acima do limite do perfil (calculado também na versão de 4) | erro |
| Banco | mínimo de 5 questões por capítulo; capítulo existe | erro |
| Banco | proporção de formatos longe do `formatosAlvo`; versão citada no enunciado diferente de `concurso.versoes` | aviso |
| Capítulo | exatamente um `<h2>`; sem script/style/img/`style=`; tabelas com até 3 colunas; `div.atencao`/`div.resumo` com `<li>` | erro |
| Concurso | itens do programa com id único; cobertura completa; capítulos existem; termos encontrados; `COBERTURA.md` atualizado | erro |
| Revisão | hash atual = hash do último `opus2`; `naoConfirmado` = 0 no `opus2` | aviso (erro no `--publicar`) |

Os testes ficam em `ferramentas/test/*.test.mjs` (`node --test`, sem Vitest, sem internet), com um banco de exemplo "estragado" de propósito, como o Opus fez, gravado só em pasta temporária. Regra global: código novo passa pelo `/code-review` antes do push, e o resultado do review é mostrado ao dono.

## 8. Fontes e provas de terceiros: o que vai para o git público

| Material | Hoje | Git público | Local + manifest |
|---|---|---|---|
| Capítulos, questões autorais, comentários, FONTES.md, REVISAO*.md | git | **sim** (definir licença do texto; sugestão: CC BY-NC-SA 4.0) | |
| Edital e programa (ato público do órgão) | git | **sim** (PDF pequeno + texto) | |
| `ESTILO.md`, `LEIAME.md`, índice de questões reais (metadados) | git | **sim** (análise própria com citações curtas para estudo) | |
| PDFs das provas Fundatec (origem: QConcursos) e `txt/` | git (sem `.gitignore`) | não | **sim**: o `LEIAME.md` já tem URL + sha256; virar `manifest.tsv` |
| Fontes livres (RFC, NIST, Scrum Guide CC BY-SA, PostgreSQL, Pro Git CC BY-NC-SA...) | git | não (tamanho: cerca de 169 MB hoje, até 19 MB por arquivo; cresce a cada concurso) | **sim**: `manifest.tsv` já tem URL, licença e sha256 |
| Fontes "uso pessoal / não redistribuir" (XP, Dynamo, InfoQ) | `.gitignore` | **nunca** | sim |
| Prova que exige navegador (Fundatec atrás de WAF) | | não | manifest com `como: manual-chrome` e o roteiro de cliques do ESTADO |
| Gerado (caderno, simulado, PDF) | git (`saida/`, PDF na pasta 01) | não; publicar por Actions (reaproveitar o `apostilas.yml` do vigilante) | `gerado/` |

`ferramentas/baixar.mjs [--faltando|--conferir]` lê os manifests, baixa com `fetch` (no PC com proxy funcionou: `vigia.log` de 15/12, Node 24.21; se o outro PC falhar, usar `curl.exe`, que lê `HTTPS_PROXY`), confere o sha256 e **nunca** adivinha URL nem contorna bloqueio. Sem `pdftotext` no PC, o script avisa e não gera `.txt`.

**Ponto irreversível:** o que for para o GitHub público fica no histórico e em clones. A limpeza (`git rm --cached` + `.gitignore`) precisa acontecer **antes do primeiro push**. O repositório local já tem 3 commits; conferir com `git ls-files material provas_antigas | wc -l` se os binários já estão neles e, se estiverem, reescrever esses commits locais antes do push, o que é barato enquanto não houver remoto (decisão D2).

## 9. Vigia de edital por concurso e rotina "edital saiu"

- `vigiar-edital.mjs` passa a percorrer `concursos/*/concurso.json` com `vigia.ativo = true` (URL, consultas e filtro saem do código). O estado fica em `ferramentas/estado-vigia/<id>.json`. `ALERTA-EDITAL.txt` mantém o nome e diz qual concurso. O `.ps1` não muda de caminho, então a **tarefa do Windows continua igual**.
- Papel de cada projeto: o **vigilante-ti descobre** concursos novos (PCI). Este vigia acompanha só concurso **anunciado e sem edital** (hoje só a PGE). Concurso com edital publicado fica com `vigia.ativo = false`.

**Rotina "edital saiu"** (checklist; cada passo grava num arquivo versionado):

1. Baixar o edital no **site oficial** (manchete é só pista) para `concursos/<id>/edital/`, com URL e sha256.
2. Conferir no PDF: requisito (aceita tecnólogo?), vagas, taxa, datas, **número de alternativas**, matérias e número de questões, mínimos. Data que vem de tabela é conferida na imagem da página. Gravar em `concurso.json` com `conferidoEm`.
3. Extrair o programa para `programa-<ano>.json` (texto do PDF, conferido à mão; há palavras quebradas, como "Micros erviços").
4. Comparar com o programa anterior: itens novos, removidos e versões mudadas. Na primeira vez, à mão; depois, `ferramentas/comparar-programas.mjs` (evolução).
5. Atualizar `cobertura.json`: item novo entra como `fora` e vira fila de capítulo. Atualizar `versoes`.
6. Se o número de alternativas mudou, gerar com o corte de `descartavel` e rodar `conferir.mjs --concurso <id>`.
7. Recalcular o cronograma até a data da prova (quando existir), `vigia.ativo = false`, atualizar ESTADO, RETOMAR e memória.

## 10. Vídeos e cronograma web (evolução, depois do 2º concurso)

- **Vídeos são do assunto:** `modulos/<m>/videos.json` = `[{titulo, url, canal, duracao, capitulos: [...], conferidoEm}]`. Ficam só os links; download apenas se o dono pedir (regra do ESTADO). O concurso herda os vídeos pela trilha.
- **Cronograma é do concurso:** `concursos/<id>/cronograma.json` = `{dataProva, inicio, minutosPorDia, folgas, pesos}`. Os pesos vêm do número de questões por matéria no edital e da frequência por assunto no índice de questões reais. `ferramentas/gerar-cronograma.mjs` gera uma página única em `gerado/<id>/cronograma.html` com tarefas "ler capítulo X", "fazer as questões de X", "vídeo Y" e "simulado".
- **Progresso nos 2 PCs:** o HCPA resolveu isso de dois jeitos, com `progresso.json` e servidor local (Python) e com um artifact do claude.ai com progresso na nuvem. Aqui, sem Python e sem servidor, a sugestão é o artifact (mesmo progresso nos dois PCs) e, como reserva, `localStorage` com exportar/importar JSON. A decisão fica para quando o cronograma for feito.

## 11. Dois PCs e retomada

- `ferramentas/ambiente.mjs` mostra: `COMPUTERNAME`, se a porta 3129 responde (proxy Px), versão do Node, se o `pdftotext` existe, se a tarefa "Vigia edital PGE-RS" existe neste PC e **quais arquivos dos manifests faltam** (→ `node ferramentas/baixar.mjs --faltando`). Ele não altera proxy nem grava credencial.
- `.gitattributes` com `* text=auto eol=lf` para `.json/.md/.html/.mjs`, para que o hash da revisão não mude entre PCs.
- Tarefa agendada: o comando `schtasks` que a cria fica escrito no README (seção "Outro PC"), para o outro PC recriá-la se o dono quiser. Hoje ela só existe no PC com proxy.
- `RETOMAR.md` continua único na raiz, com a linha "Concurso em foco: <id>". `ESTADO.md` ganha uma seção por concurso e uma seção "Módulos" (tabela módulo → estado da revisão, gerada a partir de `revisao.json` na evolução).
- **Não renomear a pasta local `PGE`.** A memória do Claude é ligada ao caminho (`c--Users-...-vigilante-ti-PGE`), a tarefa do Windows aponta para ele e o `.git/info/exclude` do vigilante também. O nome do repositório no GitHub pode ser outro.

## 12. Riscos e o que NÃO fazer

| Risco | Como evitar |
|---|---|
| Binário de terceiro no git público | limpeza antes do 1º push (D2); `conferir.mjs --publicar` recusa arquivo acima de 1 MB fora de `edital/` |
| Mover pastas enquanto um subagente escreve apostila | E3 só com nenhum agente rodando; a próxima apostila (BD) nasce já em `modulos/` |
| Hash de revisão diferente entre PCs (CRLF) | normalizar LF no cálculo + `.gitattributes` |
| Comparação "antes/depois" falhar pelo `<title>` (hoje é o nome da pasta) | comparar o HTML sem a linha do `<title>` |
| Reaproveitar módulo com a versão errada (ITIL v3 x 4) | `versao` no `modulo.json` + aviso do validador + conferência de cobertura |
| Perfil de banca inventado | perfil só com `ESTILO.md` feito de provas reais |
| Relatórios antigos (`REVISAO-OPUS*.md`) com caminhos antigos | são histórico: não reescrever; o `modulo.json` registra o nome antigo (`antes: "apostilas/02-governanca-gestao-ti"`) |

**Não fazer:**
- Criar skill por concurso, banco de dados, servidor, YAML ou dependência npm.
- Reescrever as 184 questões prontas para o esquema novo. Os campos novos entram quando a questão for mexida.
- Ler `config/editais.json` do vigilante em tempo de execução ou sincronizar apostilas entre os dois projetos (regra do dono: não misturar).
- Juntar todas as questões num arquivo só editado à mão (conflito entre agentes).
- Fazer cronograma, vídeos e simulado multi-concurso antes de existir o 2º concurso de verdade.
- Renomear a pasta local `PGE` ou o caminho do `vigiar-edital.ps1`.
- Push com testes vermelhos ou sem `/code-review`; `git stash` em subagente.

## 13. Migração em etapas pequenas e reversíveis

Cada etapa = 1 commit local (ou poucos), sem push até o dono mandar. Desfazer = `git revert` do commit da etapa. **E1 a E5 são o mínimo para o 2º concurso.**

| Etapa | O que muda | O que roda para provar que nada quebrou |
|---|---|---|
| **E0** (feita) | este documento | |
| **E1 Linha de base e limpeza do git** | `ferramentas/conferir.mjs` (só lê; layout atual); `.gitattributes`; `.gitignore` para binários de `material/` e `provas_antigas/` (se D2 = recomendação) + `git rm --cached`; manifest das provas a partir do `LEIAME.md`; `baixar.mjs --conferir` | `conferir.mjs` passa nas 184 questões (ou lista os defeitos reais, sem afrouxar a regra); `baixar.mjs --conferir` = todos os sha256 batem; guardar no scratchpad o sha256 de `apostilas/saida/*.html` gerados agora (linha de base); `git ls-files` sem PDF de terceiro |
| **E2 Dados da PGE, sem mover nada** | `concursos/pge-rs-analista-informatica/` com `concurso.json`, `programa-2021.json` (do `.txt`, conferido à mão), `cobertura.json` (02 completo; o resto `fora`), `COBERTURA.md` gerado; `bancas/fundatec/perfil.json` | `conferir.mjs --concurso pge-rs-analista-informatica` passa; `COBERTURA.md` da 02 resolve a pendência "Falta COBERTURA.md" do ESTADO; saída do gerador idêntica à linha de base |
| **E3 Mover para `modulos/`** | `git mv apostilas/01-portugues modulos/portugues` (e a 02), `edital/` → `concursos/pge…/edital/`, prova PGE 2021 → `material/estilo-fundatec/provas/`, `sorteio.mjs` → `ferramentas/lib/`; PDF e simulado da 01 → `gerado/`; `modulo.json` com `antes`; atualizar caminhos em SKILL, RETOMAR, ESTADO, README e FONTES.md (só os links vivos) | gerador produz HTML igual à linha de base (sem o `<title>`); busca (Grep) por `apostilas/0[12]-`, `provas_antigas/` e `edital/` (os três padrões) só acha relatórios históricos; `node apostilas/gerar-caderno.mjs 02-governanca-gestao-ti` (comando antigo) ainda funciona pelo atalho; tarefa do Windows: rodar `ferramentas/vigiar-edital.ps1` à mão e ver a linha nova no `vigia.log` |
| **E4 Gerador e skill por concurso** | `ferramentas/gerar.mjs --concurso <id> [--modulo m]`: numeração pela trilha, rótulo do perfil, cabeçalho "Itens do programa" vindo da cobertura, `nAlternativas` (corte por `descartavel`); `validarBanco(questoes, {alternativas})` com padrão 5; `revisao.json` da 01 e da 02 a partir dos relatórios; SKILL: "Entradas fixas" → "leia o `concurso.json`" | para a PGE, diferença em relação à linha de base = só o cabeçalho de itens inserido (diff conferido); teste com banco de exemplo de 4 alternativas (alternativa e linha do comentário removidas); `node --test ferramentas/test/`; `/code-review` |
| **E5 Segundo concurso** | `concursos/<id2>/` com edital oficial baixado e conferido, `concurso.json`, `programa-*.json`, `cobertura.json` (o que os módulos existentes já cobrem; o resto `fora` = fila); conferência de cobertura por 1 Opus | `conferir.mjs --tudo` passa nos dois concursos; caderno da PGE inalterado (hash da E4); `gerado/<id2>/` sai com as apostilas que já servem; `COBERTURA.md` do 2º mostra a fila |
| E6 (evolução) | simulado interativo por concurso (`sorteio.mjs` + banco gerado), índice de questões reais, `comparar-programas.mjs`, vigia lendo `concurso.json` | testes + `/code-review`; vigia: `vigia.log` com uma linha por concurso ativo |
| E7 (evolução) | `professor-banca` + perfil e `ESTILO.md` da 2ª banca; `videos.json`; cronograma web; `ambiente.mjs` | idem |

Sobre não atrasar as apostilas: E1 a E3 cabem em uma sessão e são mecânicas (Sonnet implementa, Haiku confere hashes e contagens). A próxima apostila (BD) pode começar logo depois da E3, já em `modulos/bancos-de-dados/`. Se o dono quiser começar a BD **antes**, ela vai para `apostilas/08-bancos-de-dados/` como hoje e é movida na E3, desde que nenhum agente esteja rodando nessa hora. E4 e E5 podem rodar em paralelo com a escrita da BD, porque mexem em `ferramentas/` e `concursos/`, não na pasta do módulo.

## 14. Decisões do dono

| # | Decisão | Recomendação | Custo de errar |
|---|---|---|---|
| **D1** | Qual é o 2º concurso (e se entra agora) | **IFFar (Fundatec)**: mesma banca (sem perfil novo), prova provável em 31/01/2027 (antes da PGE), cargo de Python e tecnólogo aceito segundo o vigilante. Testa de verdade a regra das 4 alternativas. Os outros (FURB, IBAM, IESES, FAFIPA, FAU, Legalle) exigem banca nova e ficam para depois | Baixo na arquitetura (o concurso é só uma pasta de dados). O custo real é de estudo: tempo dividido entre dois programas a 6 semanas de uma prova |
| **D2** | O que vai para o GitHub público | **Só o que é nosso + edital + análises + manifests.** PDFs e textos de provas e fontes ficam locais, refeitos com `baixar.mjs`. A orientação anterior ("tudo") vale para o nosso material; a exceção de terceiro passa de "só os marcados 'não redistribuir'" para "todo binário de terceiro" | **Irreversível depois do push** (histórico público, clones, cerca de 200 MB crescendo por concurso, possível pedido de remoção por direito autoral das provas). Antes do push, o custo é de minutos |
| **D3** | Mover `apostilas/NN-*` para `modulos/<slug>` agora | **Mover agora (E3)**, com 2 módulos e 184 questões, com prova por hash e atalho do comando antigo | Se não mover: 3 numerações convivendo e mais confusão a cada concurso; mover depois custa proporcionalmente ao número de apostilas. Se mover mal: um `git revert` |
| **D4** | Como tratar banca ou edital com 4 alternativas | **Sempre escrever 5 e marcar `descartavel`** (custo: 1 campo por questão nova; nas 184 antigas, só quando um concurso de 4 alternativas as usar) | Se a PGE 2027 vier com 4 alternativas e nada estiver marcado, todo o banco precisa ser revisado às pressas, com comentários quebrados ("Por que as demais" citando alternativa que sumiu) |
| **D5** | A revisão de 2 Opus vale para todos os concursos? | **Sim, por módulo (hash).** Concurso novo exige só 1 Opus de **conferência de cobertura** (itens, versões, termos citados). Nova revisão dupla só no que mudar ou for escrito para ele | Revisar tudo por concurso multiplica o custo de Opus por N concursos. Não conferir a cobertura deixa passar versão errada (ITIL v3 x 4, PMBOK 5 x 7) ou item do edital sem capítulo |

Decisões menores, que podem esperar: licença do texto (sugestão CC BY-NC-SA 4.0), nome do repositório no GitHub (a pasta local continua `PGE`), cronograma em artifact ou em HTML local, e quando renomear a skill para `professor-banca` (sugestão: na 2ª banca).
