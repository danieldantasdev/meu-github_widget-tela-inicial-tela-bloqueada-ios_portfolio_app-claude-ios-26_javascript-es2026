# O widget e o GitHub

- **Pergunta que responde:** quem está ao redor do widget e de onde vêm os números que ele mostra?
- **Tipo:** contexto
- **Assunto:** dados do widget
- **Descreve:** `codigos-fontes/widget.js`, `codigos-fontes/widget.json`
- **Última conferência:** 2026-12-21

```mermaid
flowchart LR
    pessoa(["Pessoa<br/>dona do widget"])
    subgraph iphone["iPhone ou iPad"]
        app["App Claude<br/>(Tela de Início e Tela Bloqueada)"]
        widget["Widget<br/>widget.js e widget.json"]
    end
    api[("API pública de busca do GitHub<br/>api.github.com")]

    pessoa -->|"vê e, em algumas versões, toca em Atualizar"| app
    app -->|"executa"| widget
    widget -->|"pede contagens, sem login"| api
```

**Legenda:** o contorno arredondado é uma pessoa; o retângulo, um sistema ou programa; o cilindro, um sistema de fora. A caixa "iPhone ou iPad" agrupa o que roda no aparelho. O único host que o widget acessa é `api.github.com`, o que está em `hosts` do `widget.json`. O botão Atualizar não aparece na versão pequena nem na Tela Bloqueada. Ficaram de fora de propósito os dados que a API pública não oferece (privados, discussions e conquistas).
