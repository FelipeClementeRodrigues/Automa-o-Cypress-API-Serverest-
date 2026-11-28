describe('API do Serverest', () => {
    const PASSWORD = 'teste'
    
    const email = `teste-${Date.now()}@exemple.com`
    const user = {
        nome: 'Automação Cypress Udemy',
        email,
        password: PASSWORD,
        administrador: 'true'
    }

    context('USUARIO', () => {
        it('Criar Usuário', () => {
            return cy.api({
                method: 'POST',
                url: '/usuarios',
                body: user,
                failOnStatusCode: false
            }).then(({ status, body }) => {
                expect(status).to.eq(201)
                expect(body.message).to.eq('Cadastro realizado com sucesso')
                Cypress.expose('id', body._id)
            })
        })

        it('Teste de falha - Criar Usuário', () => {
            return cy.api({
                method: 'POST',
                url: '/usuarios',
                body: user,
                failOnStatusCode: false
            }).then(({ status, body }) => {
                expect(status).to.eq(400)
                expect(body.message).to.eq('Este email já está sendo usado')
            })
        })

        it('Listar usuários', () => {
            return cy.busca_user('').then(({ status }) => {
                expect(status).to.eq(200)
            })
        })

        it('Buscar usuário por id', () => {
            return cy.busca_user(Cypress.expose('id')).then(({ status }) => {
                expect(status).to.eq(200)
            })
        })

        it('Atualiza usuário', () => {
            return cy.api({
                method: 'PUT',
                url: `/usuarios/${Cypress.expose('id')}`,
                body: user,
                failOnStatusCode: false
            }).then(({ status, body }) => {
                expect(status).to.eq(200)
                expect(body.message).to.eq('Registro alterado com sucesso')
            })
        })
    })

    context('PRODUTO', () => {
        it('Realiza Login no sistema', () => {
            return cy.api({
                method: 'POST',
                url: '/login',
                body: { email, password: PASSWORD }
            }).then(({ status, body }) => {
                expect(status).to.eq(200)
                expect(body.message).to.eq('Login realizado com sucesso')
                Cypress.expose('token', body.authorization)
            })
        })

        it('Cadastro de Produto', () => {
            return cy.fixture('produtos').then(({ cria_produto }) => {
                const product = {
                    ...cria_produto,
                    nome: `${cria_produto.nome} ${Date.now()}`
                }

                return cy.cria_produto(product).then(({ status, body }) => {
                    expect(status).to.eq(201)
                    expect(body.message).to.eq('Cadastro realizado com sucesso')
                    Cypress.expose('idproduto', body._id)
                })
            })
        })

        it('Listar produtos', () => {
            return cy.busca_produto('').then(({ status }) => {
                expect(status).to.eq(200)
            })
        })

        it('Buscar produto por id', () => {
            return cy.busca_produto(Cypress.expose('idproduto')).then(({ status }) => {
                expect(status).to.eq(200)
            })
        })

        it('Atualiza produto', () => {
            return cy.fixture('produtos').then(({ atualiza_produto }) => {
                const product = {
                    ...atualiza_produto,
                    nome: `${atualiza_produto.nome} ${Date.now()}`
                }

                return cy.atualiza_produto(product).then(({ status, body }) => {
                    expect(status).to.eq(200)
                    expect(body.message).to.eq('Registro alterado com sucesso')
                })
            })
        })
    })

    context('CARRINHO', () => {
        it('Cadastra carrinho', () => {
            return cy.cria_carrinho().then(({ status, body }) => {
                expect(status).to.eq(201)
                expect(body.message).to.eq('Cadastro realizado com sucesso')
                Cypress.expose('idcarrinho', body._id)
            })
        })

        it('Busca carrinho', () => {
            return cy.busca_carrinho('').then(({ status }) => {
                expect(status).to.eq(200)
            })
        })

        it('Busca carrinho id', () => {
            return cy.busca_carrinho(Cypress.expose('idcarrinho')).then(({ status }) => {
                expect(status).to.eq(200)
            })
        })

        it('Cancela compra', () => {
            return cy.cancela_compra().then(({ status, body }) => {
                expect(status).to.eq(200)
                expect(body.message).to.include('Registro excluído com sucesso')
            })
        })
    })

    context('EXCLUIR', () => {
        it('Excluir produto', () => {
            return cy.api({
                method: 'DELETE',
                url: `/produtos/${Cypress.expose('idproduto')}`,
                headers: {
                    authorization: Cypress.expose('token')
                },
                failOnStatusCode: false
            }).then(({ status, body }) => {
                expect(status).to.eq(200)
                expect(body.message).to.eq('Registro excluído com sucesso')
            })
        })

        it('Excluir usuário', () => {
            return cy.delete_user().then(({ status, body }) => {
                expect(status).to.eq(200)
                expect(body.message).to.eq('Registro excluído com sucesso')
            })
        })
    })
})
