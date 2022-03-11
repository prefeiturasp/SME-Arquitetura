///<reference types="cypress" />


describe('SGP', () => {

    beforeEach(() => {

      //Insira o link da Aplicação a ser testada

      cy.visit('https://hom-perfmon.sme.prefeitura.sp.gov.br/')

    })

    // Cenário: Login no SGP com diferentes perfis (ADM, Gestor, Professor)
   
    // Caso de Teste 01 - Login válido com perfil de ADM SME
    // Resultado esperado: Usuário logado no sistema com seu perfil logado
    
    // Dado que o usuário com perfil de ADM (Adm SME/COPED) está na tela de Login do SGP
    // Quando informar login e senha corretos
    // Então o usuário tem acesso ao sistema 
    // E fica logado com o seu perfil selecionado

    it.only('CT01 - Login com Perfil ADM SME',()=>{
      cy.get('#usuario',{timeout:8000}).should('be.empty') 
      cy.get('#usuario',{timeout:8000}).type('RF-ADM SME')
      cy.get('#senha',{timeout:4000}).type('Senha{enter}')
      
      // carregamento da aplicação
      cy.wait(6000)

      // Validação
      cy.get('.position-relative').should("contain.text","Adm SME/COPED")
      cy.contains("Sair").click()  
         

    })  

    
  })


