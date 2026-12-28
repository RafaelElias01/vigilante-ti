# Vigilante TI

Vigia concursos públicos de **nível superior em TI para tecnólogo** no **RS, SC e PR**,
avisa os novos e publica um site: a página inicial resume cada concurso, e a página de cada um traz salário, carga horária, inscrição, taxa e prova.

Página: https://rafaelelias01.github.io/vigilante-ti/

## Aviso de vaga nova

Quando aparece vaga nova, a rodada diária abre uma issue neste repositório, atribuída ao dono, e o GitHub o avisa
por e-mail (conforme *Settings → Notifications* da conta). Quem acompanha pelo *Watch* também recebe.

## Como usar

Precisa do Node 22 ou mais novo. `npm ci` só é necessário para o teste visual.

```bash
npm test          # testes (sem internet)
npm run ensaio    # rodada de ensaio com páginas salvas, sem internet
npm run vigiar    # rodada real: gera saida/relatorio.md e a página em saida/site/
npm run visual    # teste de celular/tema escuro/acessibilidade da página
```

O GitHub roda o vigia **todo dia às 06:00 (Brasília)** e atualiza a página. Para desligar:
aba *Actions* do repositório → *publicar* → *Disable workflow*.

**Atenção:** o GitHub desliga sozinho o agendamento após 60 dias sem commit no repositório. Ele
avisa por e-mail; para religar: aba *Actions* → *publicar* → *Enable workflow*.

## Quem entra nas apostilas

PDFs, simulados, banco, provas reais, Método CORTA e cronograma pedem para entrar. Digita uma vez e o aparelho lembra.

No [Painel](https://rafaelelias01.github.io/vigilante-ti/apostilas/painel.html) (link no rodapé do site) o administrador:

1. **ativa** na primeira vez: senha de hoje, login e senha novos, código do GitHub;
2. **cria** um convidado: escreve o nome, toca em *Criar* e em *Copiar convite*;
3. **exclui** ou dá **senha nova**: um toque e uma confirmação.

Cada mudança leva uns 4 minutos para aparecer. O painel foi ativado em 27/12/2026: cada pessoa entra com o próprio login.
Não há servidor: a lista de acessos é um arquivo público sem nomes nem senhas, na branch `acessos`. Não apague essa branch.

- Esqueceu a senha: no painel, *Esqueci a senha* e o código de recuperação.
- Perdeu os dois: apague a branch `acessos` e ative de novo com a senha única. Os convidados são recriados, e as
  apostilas publicadas depois da primeira ativação precisam ser geradas outra vez.
- Celular perdido ou código do GitHub vazado: apague o código em *GitHub → Settings → Developer settings →
  Fine-grained tokens* e troque a senha no painel.

## Como funciona

1. Lê a lista da região Sul do PCI Concursos (`/concursos/sul/`) e fica só com RS, SC e PR.
2. Abre a notícia de quem cita TI ou diz só "Vários Cargos" (no máximo 200 por rodada, 1,5 s entre pedidos).
3. Aplica a regra: ficam de fora vaga de professor ou instrutor, de nível médio ou técnico,
   de engenheiro e a que a notícia diz exigir bacharelado. O resto aparece como
   "cita tecnólogo" ou "conferir diploma no edital".
4. Guarda em `dados/estado.json` o que já viu e gera o relatório e a página.

As palavras que contam como TI ficam em `config/vigia.json` (`palavrasTI`).

**O vigia lê um site agregador e pode errar. Confira sempre o edital oficial.**

## Pastas

| Caminho | O que é |
|---|---|
| `src/cli.mjs` | linha de comando (rede, disco, data de Brasília) |
| `src/vigia.mjs` | núcleo: filtra UF e TI, lembra o que viu, limite por rodada |
| `src/fontes/pci.mjs` | leitor do HTML do PCI Concursos |
| `src/filtro.mjs` | decide se um cargo é de TI |
| `src/classifica.mjs` | regra do tecnólogo (nada de bacharelado, médio ou professor) |
| `src/detalhes.mjs` | tira da notícia salário, carga horária, taxa etc. |
| `src/pagina.mjs` | monta a página pública |
| `src/editais.mjs` | usa os dados conferidos no edital no lugar dos da notícia |
| `config/editais.json` | dados do cargo de TI lidos à mão no edital oficial |
| `config/previstos.json` | seção "Vão abrir": concurso anunciado e sem edital, mantido à mão com fonte oficial; apagar o item quando o edital sair |
| `apostilas/` | apostilas numeradas e simulados; `publicado/` é o que aparece na página |
| `apostilas/modelo/painel.html` | painel do administrador (criar e excluir convidados) |
| `.github/workflows/acessos.yml` | confere e grava a lista de acessos que o painel manda |
| `visual/visual.mjs` | teste visual (celular, tema escuro, acessibilidade) |
| `src/relatorio.mjs` | monta o relatório em Markdown |
| `config/vigia.json` | estados, fontes, palavras, pausa e limite |
| `test/` | testes (`node --test`) e trechos reais das páginas em `test/fixtures/` |
| `dados/`, `saida/` | gerados a cada rodada; fora do git |
