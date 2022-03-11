///<reference types="cypress" />


describe('SGP', () => {

    beforeEach(() => {

      //Insira o link da Aplicação a ser testada

      cy.visit('https://hom-perfmon.sme.prefeitura.sp.gov.br/')

    })

    // Cenário: Login no SGP com diferentes perfis (ADM, Gestor, Professor)    
    
    // Caso de Teste 03 - Login válido com perfil de Professor
    // Resultado esperado: Usuário logado no sistema com seu perfil logado
    
    // Dado que o usuário com perfil de Professor está na tela de Login do SGP
    // Quando informar login e senha corretos
    // Então o usuário tem acesso ao sistema 
    // E fica logado com o seu perfil selecionado

    it('CT03 - Login com Perfil Professor',()=>{
      cy.get('#usuario',{timeout:8000}).should('be.empty') 
      cy.get('#usuario',{timeout:4000}).type('RF-Professor')
      cy.get('#senha',{timeout:4000}).type('Senha{enter}')

      // Validação
      cy.get('.position-relative').should("contain.text","Professor")
      cy.contains("Sair").click()  

    }) 
  
  })


