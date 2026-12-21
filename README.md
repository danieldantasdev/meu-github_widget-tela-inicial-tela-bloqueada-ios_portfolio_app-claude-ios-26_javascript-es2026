# Meu GitHub (widget)

Widget do app Claude para iPhone e iPad que mostra as suas contribuições públicas no GitHub: pull requests, issues, commits e repositórios, num visual de órbitas.

O sol dourado leva um símbolo de branch, e cada tipo é um planeta: rosa para pull requests, branco para issues, lilás para commits e dourado para repositórios. Os planetas mudam de lugar a cada 4 horas.

## O que ele mostra

- Pull requests e issues, com abertos e fechados. Nas versões extra larga e extra grande, dois anéis mostram a porcentagem fechada.
- Commits e repositórios públicos (inclui forks).
- Versões para a Tela de Início (pequena, média, grande e extra grande), a Tela Bloqueada (circular, retangular e em linha) e o iPad (extra larga).
- Dados atualizados a cada cerca de 1 hora.

## Como fica

Tela de Início, no iPhone:

![Widget pequeno: pull requests em destaque, com issues, commits e repositórios embaixo e o sol com o símbolo de branch ao lado](documentacoes/imagens/widget-inicio-pequeno.png)

![Widget médio: PRs, issues, commits e repositórios em quatro números, com o sol e os planetas em órbita à direita](documentacoes/imagens/widget-inicio-medio.png)

![Widget grande: total de contribuições no topo e uma linha por tipo, com abertos e fechados](documentacoes/imagens/widget-inicio-grande.png)

![Widget extra grande: as mesmas linhas do grande e, embaixo, dois anéis de porcentagem de PRs e issues fechados](documentacoes/imagens/widget-inicio-extra-grande.png)

Tela Bloqueada, nas versões retangular (à esquerda) e circular (à direita):

![Tela Bloqueada: o retangular mostra PRs, issues e commits, e o circular mostra o número de pull requests](documentacoes/imagens/widget-tela-bloqueada.png)

Tela de Início, no iPad, na versão extra larga:

![Widget na versão extra larga, no iPad: à esquerda o total de contribuições e, embaixo, dois anéis de porcentagem de PRs e issues fechados; no alto, ao centro, o sol com os planetas em órbita; à direita uma linha por tipo, com abertos e fechados](documentacoes/imagens/widget-ipad-extra-larga.png)

## Como usar

1. Abra [`codigos-fontes/widget.js`](codigos-fontes/widget.js) e troque a constante `USER`, no topo, pelo seu usuário do GitHub.
2. No app Claude (iOS 26.4 ou mais novo), peça para criar um widget da Tela de Início com este código e a configuração de [`codigos-fontes/widget.json`](codigos-fontes/widget.json).
3. Adicione os "Widgets" do Claude à Tela de Início ou à Tela Bloqueada e escolha o widget.

O código usa funções do app Claude (`VStack`, `HStack`, `Text`, `Icon`, `Gauge` e outras) e não roda em Node nem no navegador.

## Limites

- Usa a API pública de busca do GitHub (`api.github.com`), sem login e sem token: só dados públicos.
- Sem discussions, repositórios privados e conquistas do perfil, porque a API pública não oferece esses dados.
- A marca do GitHub é registrada; por isso o widget usa um símbolo genérico de branch.

## Fluxo de trabalho

1. Toda mudança começa por uma tarefa (issue) no GitHub Project deste repositório.
2. A branch segue `{tipo}/{resumo}/{número-da-issue}`.
3. Commits no formato `{tipo}({escopo}): mensagem no presente`.
4. O PR leva `Closes #N`.

Detalhes em [CONTRIBUTING.md](CONTRIBUTING.md).

## Documentação do projeto

| Arquivo | Para quê |
| --- | --- |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Como contribuir: tarefa, branch, commit, PR e merge |
| [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) | Código de conduta |
| [SECURITY.md](SECURITY.md) | Como relatar falhas de segurança |
| [SUPPORT.md](SUPPORT.md) | Onde pedir ajuda |
| [GOVERNANCE.md](GOVERNANCE.md) | Como as decisões são tomadas |
| [MAINTAINERS.md](MAINTAINERS.md) | Quem mantém o projeto |
| [ROADMAP.md](ROADMAP.md) | Direção do projeto |
| [CHANGELOG.md](CHANGELOG.md) | Histórico de mudanças por versão |
| [documentacoes/registros-de-decisao-de-arquitetura](documentacoes/registros-de-decisao-de-arquitetura/README.md) | Registros de decisão de arquitetura |
| [documentacoes/diagramas](documentacoes/diagramas/README.md) | Os diagramas de arquitetura, em Mermaid |
| [documentacoes/glossario.md](documentacoes/glossario.md) | Os termos do projeto, uma palavra por ideia |
| [PADROES.md](PADROES.md) | A régua de qualidade e as regras de código ou de texto |
| [LICENSE](LICENSE) | Licença (AGPL-3.0) |
