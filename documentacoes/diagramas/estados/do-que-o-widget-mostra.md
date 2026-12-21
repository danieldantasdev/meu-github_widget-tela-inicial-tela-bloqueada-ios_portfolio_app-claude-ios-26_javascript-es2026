# Do que o widget mostra

- **Pergunta que responde:** que situações o widget percorre enquanto carrega os números?
- **Tipo:** estados
- **Assunto:** dados do widget
- **Descreve:** `codigos-fontes/widget.js`
- **Última conferência:** 2026-12-21

```mermaid
stateDiagram-v2
    [*] --> Buscando
    Buscando --> ComDados : consultas respondem
    Buscando --> SemDados : consulta falha
    SemDados --> SemDados : nova atualização falha
    SemDados --> ComDados : nova atualização responde
    ComDados --> ComDados : atualização a cada 60 minutos ou Atualizar

    state "Buscando no GitHub" as Buscando
    state "Sem dados agora" as SemDados
    state "Números na tela" as ComDados
```

**Legenda:** cada caixa é o que a pessoa vê no lugar dos números. Os textos "Buscando no GitHub" e "Sem dados agora" (nomes literais do `widget.js`) aparecem só nas versões grande, extra grande e extra larga; na versão pequena, na média e na Tela Bloqueada, as duas situações mostram apenas "–". A situação inicial é a do widget recém-adicionado, ainda sem números guardados. A falha de uma consulta é sinalizada pelo app Claude ao widget. Ficou de fora o que acontece quando uma atualização falha depois de o widget já ter números.
