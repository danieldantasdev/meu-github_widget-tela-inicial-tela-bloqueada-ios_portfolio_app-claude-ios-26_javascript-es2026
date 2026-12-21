# Da carga dos dados

- **Pergunta que responde:** como o widget carrega os números e quando ele se atualiza?
- **Tipo:** sequência
- **Assunto:** dados do widget
- **Descreve:** `codigos-fontes/widget.js`, `codigos-fontes/widget.json`
- **Última conferência:** 2026-12-21

```mermaid
sequenceDiagram
    actor Pessoa
    participant App as App Claude
    participant Widget as Widget
    participant API as API do GitHub

    Note over App,Widget: a cada 60 minutos, na atualização periódica
    App->>Widget: carregar
    par pull requests
        Widget->>API: consulta de pull requests
    and issues
        Widget->>API: consulta de issues
    and pull requests abertos
        Widget->>API: consulta de pull requests abertos
    and issues abertas
        Widget->>API: consulta de issues abertas
    and commits
        Widget->>API: consulta de commits
    and repositórios
        Widget->>API: consulta de repositórios públicos
    end
    API-->>Widget: total de cada consulta
    Widget->>Widget: guarda os números no estado
    App->>Widget: desenhar
    Widget-->>App: desenho com sol e planetas

    Note over App,Widget: a cada 4 horas, na linha do tempo do widget
    App->>Widget: desenhar, sem nova consulta
    Widget-->>App: planetas em outro lugar da órbita

    Pessoa->>App: toca em Atualizar
    App->>Widget: atualizar
    Widget->>API: as mesmas seis consultas
    API-->>Widget: total de cada consulta
    Widget->>Widget: guarda os números no estado
    App->>Widget: desenhar
    Widget-->>App: desenho com os números novos
```

**Legenda:** setas cheias são mensagens; setas tracejadas, respostas. O bloco "par" mostra as seis consultas feitas ao mesmo tempo, uma por ramo. A posição dos planetas depende do bloco de 4 horas em que o desenho acontece, então um desenho da atualização periódica que cruza a fronteira do bloco também os move. O botão Atualizar não aparece na versão pequena nem na Tela Bloqueada. Ficou de fora o caso de erro, que está no diagrama de estados.
