# Meu GitHub (widget)

Widget do app Claude para iPhone e iPad que mostra suas contribuições públicas no GitHub: pull requests, issues, commits e repositórios, num visual de órbitas.

## Como usar
1. Abra `widget.js` e troque `USER` (no topo) pelo seu usuário do GitHub.
2. No app Claude (iOS 26.4 ou mais novo), peça para criar um widget da Tela de Início com este código.
3. Adicione "Widgets" do Claude à Tela de Início e escolha o widget.

## O que ele mostra
- Pull requests, issues e commits, com abertos e fechados.
- Repositórios públicos (inclui forks).
- Versões para Tela Bloqueada e iPad.

## Limites
- Usa a API pública do GitHub, sem login: só dados públicos.
- Sem discussions, repositórios privados e conquistas, porque o GitHub não oferece isso na API pública.

## Arquivos
- `widget.js`: o código do widget.
- `widget.json`: nome e configuração (host `api.github.com`).
