# Vigilante TI

Vigia concursos públicos com cargo de **TI (Tecnologia da Informação)** no **RS, SC e PR**
e avisa os novos. Uso pessoal.

## Como usar

Precisa do Node 20 ou mais novo (não tem dependências para instalar).

```bash
npm test          # testes (sem internet)
npm run ensaio    # rodada de ensaio com páginas salvas, sem internet
npm run vigiar    # rodada real: lê o site e gera saida/relatorio.md
```

Rode `npm run vigiar` uma vez por dia. A cada rodada ele abre no máximo 40 notícias
(1,5 s entre pedidos); o que faltar fica "pendente" para a rodada seguinte. Na primeira
vez, então, leva umas 4 rodadas para olhar tudo.

## Como funciona

1. Lê a lista da região Sul do PCI Concursos (`/concursos/sul/`) e fica só com RS, SC e PR.
2. Se o resumo já cita TI, marca como TI. Se diz só "Vários Cargos", abre a notícia e
   procura os cargos de TI na lista de cargos.
3. Guarda em `dados/estado.json` o que já viu: cada concurso é avisado uma vez só.
4. Escreve `saida/relatorio.md` com os novos e todos os de TI com inscrição aberta.

As palavras que contam como TI ficam em `config/vigia.json` (`palavrasTI`), sem acento e
em minúsculas. Para tirar algo (ex.: vagas de professor), ponha a palavra em `palavrasExcluir`.

**O vigia lê um site agregador e pode errar. Confira sempre o edital oficial.**

## Pastas

| Caminho | O que é |
|---|---|
| `src/cli.mjs` | linha de comando (rede, disco, data de Brasília) |
| `src/vigia.mjs` | núcleo: filtra UF e TI, lembra o que viu, limite por rodada |
| `src/fontes/pci.mjs` | leitor do HTML do PCI Concursos |
| `src/filtro.mjs` | decide se um cargo é de TI |
| `src/relatorio.mjs` | monta o relatório em Markdown |
| `config/vigia.json` | estados, fontes, palavras, pausa e limite |
| `test/` | testes (`node --test`) e trechos reais das páginas em `test/fixtures/` |
| `dados/`, `saida/` | gerados a cada rodada; fora do git |
