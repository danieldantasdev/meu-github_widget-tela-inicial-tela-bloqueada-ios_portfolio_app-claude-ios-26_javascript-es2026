# ADR003: só a API pública do GitHub, sem token

- **Situação:** Aceito
- **Data:** 2026-12-21
- **Tarefa:** #20

## Contexto

A API pública de busca do GitHub (`api.github.com`) não traz repositórios privados, discussions nem as conquistas do perfil. Para mostrá-los seria preciso um token com acesso à conta. O widget roda no aparelho, e o `PADROES.md` proíbe token, senha ou chave no código.

## Opções consideradas

1. **Só a API pública, sem login:** simples, sem segredo, e o widget funciona para qualquer usuário. Mostra só dados públicos.
2. **Um GitHub Action com token nos secrets que grava um `stats.json` público, lido pelo widget:** traria privados, discussions e conquistas, mas exige token, possivelmente uma branch de dados, lista de conquistas mantida à mão e manutenção do Action. A entrevista da tarefa #4 chegou a decidir só a contagem de privados, as conquistas à mão e um token fine-grained somente leitura, e foi encerrada antes de decidir onde fica o arquivo.
3. **Token dentro do `widget.js`:** descartado de saída, por expor a chave a quem copiar o código.

## Decisão

O widget usa só a API pública do GitHub, sem login e sem token. Privados, discussions e conquistas do perfil ficam fora do escopo, e a opção 2 foi encerrada sem fazer, por decisão do Daniel em 2026-12-21 (tarefa #4).

## Consequências

- O widget só mostra dados públicos, e o README diz isso na seção "Limites".
- Nenhum segredo existe no repositório, o que simplifica o uso por terceiros.
- A atualização é a cada 60 minutos.
- Quem quiser retomar a opção 2 parte das decisões já registradas no comentário de encerramento da tarefa #4.
