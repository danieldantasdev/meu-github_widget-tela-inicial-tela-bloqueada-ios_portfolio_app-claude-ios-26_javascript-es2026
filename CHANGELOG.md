# Histórico de mudanças

Todas as mudanças relevantes deste projeto ficam registradas aqui. O formato segue a ideia do [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/), e as versões seguem o [Versionamento Semântico](https://semver.org/lang/pt-BR/).

Cada versão corresponde a uma milestone `vX.Y.Z · Tema` e a uma release no GitHub. Seções usadas: **Adicionado**, **Alterado**, **Corrigido**, **Removido**, **Obsoleto** e **Segurança**.

## [Não lançado]

## [0.1.4] · ADRs e glossário do widget - 2026-12-21

### Adicionado

- ADR002 (símbolo de branch no lugar do logo do GitHub) e ADR003 (só a API pública do GitHub, sem token).
- Termos Tela de Início, Tela Bloqueada, pequena, média, grande, consulta, carga e estado no glossário.

## [0.1.3] · Diagramas do widget - 2026-12-21

### Adicionado

- Pasta `documentacoes/diagramas/` com o índice e a seção "Diagramas" no `PADROES.md`.
- Diagramas de contexto, de sequência (carga dos dados) e de estados do widget.

## [0.1.2] · Roadmap em dia - 2026-12-21

### Adicionado

- Regra no `PADROES.md`: imagem publicada é recortada na área do widget, sem dado pessoal e sem metadados, com registro no corpo do PR.
- Regra no `PADROES.md`: regra nova diz como o cumprimento é conferido e onde fica registrado (por exemplo, uma linha no corpo do PR).

### Alterado

- `ROADMAP.md` sem a v0.2.0 em andamento; privados, discussions e conquistas do perfil registrados como fora do escopo.

## [0.1.1] · Prints do widget - 2026-12-21

### Adicionado

- Prints do widget no README (Tela de Início no iPhone e Tela Bloqueada), em `documentacoes/imagens/`.
- Print do widget extra largo no iPad no README.
- Termos "extra grande" e "extra larga" no glossário.
- Regra no `PADROES.md`: afirmação sobre o que o widget mostra é conferida contra o `widget.js`, por família.
- Regra no `PADROES.md`: PR que afirma comportamento do widget ou usa termo do glossário passa pelo `revisor-de-codigo` antes de abrir e registra isso no corpo.

### Corrigido

- README deixa de dizer que os anéis de porcentagem são só do iPad.

## [0.1.0] · Estrutura inicial - 2026-12-21

### Adicionado

- Estrutura inicial do repositório: README, CLAUDE.md, licença, guias de contribuição, conduta, segurança, suporte e governança, modelos de issue e de PR, e proteção local da `main`.
- Termos widget, planeta, sol e contribuições no glossário; regras do widget no `PADROES.md`.

### Alterado

- README da raiz descreve o widget (o que mostra, como usar e limites); `codigos-fontes/README.md` descreve só os arquivos; `CLAUDE.md` e `PADROES.md` preenchidos.
