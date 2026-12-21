# Código-fonte do widget

- `widget.js`: o código do widget, no formato do app Claude. A constante `USER`, no topo, define o usuário do GitHub.
- `widget.json`: nome, hosts permitidos (`api.github.com`) e atualizações (a cada 60 minutos e a cada 4 horas).

Não roda em Node nem no navegador: o código usa funções do app Claude. Explicação completa no [README da raiz](../README.md).
