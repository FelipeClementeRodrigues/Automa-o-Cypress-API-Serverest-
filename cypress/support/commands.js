Cypress.Commands.add('busca_user', (id) => {
    cy.api({
        method: 'GET',
        url: `/usuarios/${id}`
    }).then((response) => { return response })
})

Cypress.Commands.add('delete_user', () => {
    cy.api({
        method: 'DELETE',
        url: `/usuarios/${Cypress.expose('id')}`,
        failOnStatusCode: false
    }).then((response) => { return response })
})

Cypress.Commands.add('cria_produto', (prod) => {
    cy.api({
        method: 'POST',
        url: '/produtos',
        body: prod,
        headers: {
            authorization: Cypress.expose('token')
        },
        failOnStatusCode: false
    }).then((response) => { return response })
})

Cypress.Commands.add('busca_produto', (id = '') => {
    cy.api({
        method: 'GET',
        url: `/produtos/${id}`,
        failOnStatusCode: false
    }).then((response) => { return response })
})


Cypress.Commands.add('atualiza_produto', (atualiza_prod) => {
    cy.api({
        method: 'PUT',
        url: `/produtos/${Cypress.expose('idproduto')}`,
        body: atualiza_prod,
        headers: {
            authorization: Cypress.expose('token')
        },
        failOnStatusCode: false
    }).then((response) => { return response })
})

Cypress.Commands.add('cria_carrinho', () => {
    cy.api({
        method: 'POST',
        url: '/carrinhos',
        body: {
            "produtos": [{
                "idProduto": Cypress.expose('idproduto'),
                "quantidade": 1
            }],
        },
        headers: {
            authorization: Cypress.expose('token')
        },
        failOnStatusCode: false
    }).then((response) => { return response })
})

Cypress.Commands.add('busca_carrinho', (id = '') => {
    const url = id
        ? `/carrinhos/${id}`
        : '/carrinhos'

    cy.api({
        method: 'GET',
        url,
        failOnStatusCode: false
    }).then((response) => { return response })
})

Cypress.Commands.add('cancela_compra', () => {
    cy.api({
            method: 'DELETE',
            url: '/carrinhos/cancelar-compra',
            headers: {
                authorization: Cypress.expose('token')
            },  
            failOnStatusCode: false
    }).then((response) => { return response })
})