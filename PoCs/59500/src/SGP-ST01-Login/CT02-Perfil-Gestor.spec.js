///<reference types="cypress" />


describe('SGP', () => {

    beforeEach(() => {

      //Insira o link da Aplicação a ser testada

      cy.visit('https://hom-perfmon.sme.prefeitura.sp.gov.br/')

    })

    // Cenário: Login no SGP com diferentes perfis (ADM, Gestor, Professor)     

    // Caso de Teste 02 - Login válido com perfil de Gestão (CP, AD, Diretor)
    // Resultado esperado: Usuário logado no sistema com seu perfil logado
    
    // Dado que o usuário com perfil de Gestor está na tela de Login do SGP
    // Quando informar login e senha corretos
    // Então o usuário tem acesso ao sistema 
    // E fica logado com o seu perfil selecionado
    // E ao sair do sistema o usuário pode se logar com outro perfil normalmente

    it('CT02 - Login com Perfil de Gestor',()=>{
      cy.get('#usuario',{timeout:8000}).should('be.empty') 
      // Perfil CP
      cy.get('#usuario',{timeout:8000}).type('RF-CP')
      cy.get('#senha',{timeout:8000}).type('Senha{enter}')

      // validação
      cy.get('.position-relative').should("contain.text","CP")

      cy.contains("Sair").click()

      // Perfil AD
      cy.get('#usuario',{timeout:8000}).type('RF-AD')
      cy.get('#senha',{timeout:8000}).type('Senha{enter}')

      // validação
      cy.get('.position-relative').should("contain.text","AD")

      cy.contains("Sair").click()

      // Perfil Diretor
      cy.get('#usuario',{timeout:8000}).type('RF-Diretor')
      cy.get('#senha',{timeout:8000}).type('Senha{enter}')

      // validação
      cy.get('.position-relative',{timeout:4000}).should("contain.text","Diretor")
      cy.contains("Sair").click()  

    }) 

  
  })


