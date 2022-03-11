///<reference types="cypress" />


describe('SGP', () => {

    beforeEach(() => {

      //Insira o link da Aplicação a ser testada

      cy.visit('https://hom-perfmon.sme.prefeitura.sp.gov.br/')

    })


    // Cenário: Seleção de turma no filtro principal 
    
    // Caso de Teste 01 - Selecionar no filtro principal uma turma de Ensino Fundamental ("2022 - EF - 1A - EMEF MAXIMO DE MOURA SANTOS, PROF.")
    // Dado que estou na tela inicial do SGP
    // Ao selecionar no filtro de turma os dados: 
    // Ano: 2022 / Modalidade: Ensino Fundamental / DRE: DIRETORIA REGIONAL DE EDUCACAO JACANA/TREMEMBE / UE: EMEF MAXIMO DE MOURA SANTOS, PROF. / Turma: EF - 1A - 1º Ano
    // Então o filtro de turmas é selecionado no seguinte formato: "2022 - EF - 1A - EMEF MAXIMO DE MOURA SANTOS, PROF."

    it.only('CT01 - Selecionar Turma de Ensino Fundamental no filtro principal',()=>{
      cy.wait(500)
      cy.get('#usuario',{timeout:8000}).type('RF-usuario')
      cy.get('#senha',{timeout:8000}).type('Senha{enter}')
      cy.wait(8000)

      cy.xpath('//*[@id="containerFiltro"]/form/div/i[2]',{timeout:4000}).click()  // clique no filtro de turma

      cy.xpath('//*[@id="sgp-select-filtro-principal-anoletivo"]',{timeout:4000}).click() // clique no campo ano letivo

      cy.xpath('//*[@id="VALOR_2022"]',{timeout:4000}).click() // clique na seleção da listagem 2022
      cy.wait(4000)
      
      cy.xpath('//*[@id="sgp-select-filtro-principal-modalidade"]/div/div/div',{timeout:4000}).click() // clique no campo modalidade 
      cy.wait(4000)

      cy.xpath('//*[@id="VALOR_5"]',{timeout:4000}).click() // clique na seleção da listagem "Ensino Fundamental"
      cy.wait(4000)

      cy.xpath('//*[@id="sgp-select-filtro-principal-dre"]/div/div/div[1]',{timeout:4000}).click() // clique no campo DRE
      cy.wait(4000)

      cy.xpath('//*[@id="VALOR_108800"]',{timeout:4000}).click()  // clique na seleção da listagem "DIRETORIA REGIONAL DE EDUCACAO JACANA/TREMEMBE"
      cy.wait(4000)

      cy.xpath('//*[@id="sgp-select-filtro-principal-ue"]/div/div/div[1]',{timeout:4000}).click() //clique no campo UE 
      cy.wait(10000)

      cy.xpath('//*[@id="VALOR_094765"]',{timeout:4000}).click() //clique na seleção da listagem "EMEF MAXIMO DE MOURA SANTOS, PROF."
      cy.wait(4000)

      cy.xpath('//*[@id="sgp-select-filtro-principal-turma"]/div/div/div[1]',{timeout:4000}).click() //clique no campo turma
      cy.wait(4000)

      cy.xpath('//*[@id="VALOR_2366013"]',{timeout:4000}).click() //clique na seleção da listagem "1A"

      cy.xpath('//*[@id="sgp-button-filtro-principal-aplicar"]',{timeout:4000}).click()

      // validação
      cy.wait(4000)
      cy.xpath('//*[@id="containerFiltro"]/form/div/i[2]')//.should("contain.text","2022 - EF - 1A - EMEF MAXIMO DE MOURA SANTOS, PROF.")


    })  

  
  })


