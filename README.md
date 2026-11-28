# Testes de API - ServeRest

Projeto de automação de testes da API [ServeRest](https://serverest.dev), desenvolvido com Cypress. O objetivo é validar os principais fluxos de usuários, produtos e carrinhos, incluindo operações bem-sucedidas e uma tentativa de cadastro com email duplicado.

## Cenários cobertos

- Cadastro, listagem, busca, atualização e exclusão de usuários.
- Login e validação de cadastro duplicado.
- Cadastro, listagem, busca, atualização e exclusão de produtos.
- Criação, consulta e cancelamento de carrinhos.

Os testes usam dados dinâmicos para evitar conflitos com registros já existentes.

## Requisitos

- Node.js e npm.
- Acesso à internet para chamar a API pública da ServeRest.

## Como executar

Instale as dependências:

```bash
npm install
```

Execute todos os testes em modo headless:

```bash
npm test
```

Outras opções:

```bash
npm run cy:run
npm run cy:open
```

## Estrutura

- `cypress/e2e/API.cy.js`: cenários automatizados da API.
- `cypress/support/commands.js`: comandos Cypress reutilizáveis.
- `cypress/fixtures/`: dados usados nos testes.
- `cypress.config.js`: configuração do Cypress, URL base e relatórios.

Os relatórios são gerados em `cypress/reports/` após a execução dos testes.
