# Padrões

As regras que este repositório segue. O agente lê este arquivo antes de mudar algo, e o `revisor-de-codigo` confere o diff contra ele. Uma regra nova entra aqui quando a mesma correção aparece duas vezes (skill `github-fazer-retrospectiva`). Os termos seguem o [glossário](documentacoes/glossario.md).

## Régua de qualidade

| O que | Exigência |
| --- | --- |
| Código ou conteúdo que vai para a `main` | Produção: testado, revisado e coerente com o glossário |
| Protótipo ou experimento | Fica fora da `main`, numa branch própria; a decisão que ele tomou vira tarefa ou ADR, e o resto é apagado |

## Regras

- Nenhum token, senha ou chave no código: o widget usa só a API pública do GitHub.
- O usuário fica na constante `USER`, no topo do `widget.js`.
- Nenhuma marca registrada no widget: o símbolo é o genérico de branch, não o logo do GitHub.
- O widget é "testado" no app Claude, nas famílias que a mudança toca; aqui só se confere sintaxe e texto.
- `widget.js` e `widget.json` mudam juntos quando hosts ou atualizações mudam.
- Afirmação no README, ou em outro documento, sobre o que o widget mostra é conferida contra o `widget.js`, por família: pequena, média, grande, extra grande, extra larga e Tela Bloqueada (circular, retangular e em linha).
- PR que afirma comportamento do widget ou usa termo do glossário passa pelo agente `revisor-de-codigo` antes de abrir, mesmo sendo só documentação. O PR registra isso numa linha do corpo: "Revisado pelo `revisor-de-codigo`".
- Imagem publicada no repositório é recortada na área do widget (do fundo da tela só pode sobrar o que aparece nos cantos arredondados), sem operadora, notificações, alarme ou outro dado pessoal, e sai sem metadados: só ficam os blocos técnicos de imagem e cor do PNG (`IHDR`, `IDAT`, `IEND`, `iCCP`, `cICP`, `pHYs`, `gAMA`, `cHRM` e `iDOT`), sem `tEXt`, `zTXt`, `iTXt` (inclusive XMP), `eXIf` nem `tIME`. O PR registra isso numa linha do corpo: "Imagens recortadas e sem metadados ou dado pessoal".
- Regra nova diz como o cumprimento é conferido e onde fica registrado, por exemplo uma linha no corpo do PR; o `revisor-de-codigo` confere isso no PR que a cria. As regras anteriores a esta ficam como estão.

## Diagramas

| Regra | Como conferir |
| --- | --- |
| O diagrama de arquitetura é Mermaid, em arquivo `.md` de `documentacoes/diagramas/<tipo>/`; só as pastas de tipo ficam ali (`contexto`, `conteineres`, `processos`, `sequencias`, `estados`, `dados`, `linhas-do-tempo`) | `ls documentacoes/diagramas` |
| Cada arquivo traz o título, a pergunta que o diagrama responde, o bloco Mermaid, a legenda e a linha "Última conferência: AAAA-MM-DD"; os rótulos seguem o glossário e ficam em português | A skill `documentacao-criar-diagramas` cria no formato; o `revisor-de-codigo` confere o diff |
| Todo diagrama está na tabela do `README.md` de `documentacoes/diagramas/`, por assunto | O `revisor-de-codigo` |
| Mudou a arquitetura ou o processo que um diagrama mostra: o mesmo PR atualiza o diagrama e a data | O item "Diagramas conferidos" do corpo do PR |

## Portas sem volta

Mudanças que não se desfazem com um revert pedem revisão atenta e são marcadas no PR, com o rótulo `revisão: porta sem volta` e a seção "Porta sem volta". Os tipos estão na tabela da skill `github-planejar-qa`; aqui ficam só os exemplos deste repositório: publicar uma versão (tag e release).
