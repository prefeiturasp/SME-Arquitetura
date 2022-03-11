///<reference types="cypress" />


describe('SGP', () => {

    beforeEach(() => {

      //Insira o link da Aplicação a ser testada

      cy.visit('https://hom-perfmon.sme.prefeitura.sp.gov.br/')

    })


    // Cenário: Seleção de turma no filtro principal 
    
    // Caso de Teste 02 - Selecionar no filtro principal uma turma de EJA ("2022 - EJA - 4A - EMEF DIAS GOMES")
    // Dado que estou na tela inicial do SGP
    // Ao selecionar no filtro de turma os dados: 
    // Ano: 2022 / Modalidade: Educação de Jovens e Adultos / DRE: DIRETORIA REGIONAL DE EDUCACAO GUAIANASES / UE: EMEF DIAS GOMES / Turma: EJA - 4A - EJA FINAL I
    // Então o filtro de turmas é selecionado no seguinte formato: "2022 - EJA - 4A - EMEF DIAS GOMES"
  
    it('CT02 - Selecionar Turma de EJA no filtro principal',()=>{
      cy.wait(500)
      cy.get('#usuario').type('RF-usuario')
      cy.get('#senha').type('Senha{enter}')
      cy.wait(8000)

      cy.xpath('//*[@id="containerFiltro"]/form/div/i[2]',{timeout:4000}).click()  // clique no filtro de turma

      cy.xpath('//*[@id="sgp-select-filtro-principal-anoletivo"]',{timeout:4000}).click() // clique no campo ano letivo

      cy.xpath('//*[@id="VALOR_2022"]',{timeout:4000}).click() // clique na seleção da listagem 2022
      cy.wait(4000)
      
      cy.xpath('//*[@id="sgp-select-filtro-principal-modalidade"]/div/div/div',{timeout:4000}).click() // clique no campo modalidade 
      cy.wait(4000)

      cy.xpath('//*[@id="VALOR_3"]',{timeout:4000}).click() // clique na seleção da listagem "Educação de Jovens e Adultos"
      cy.wait(4000)

      cy.xpath('//*[@id="sgp-select-filtro-principal-dre"]/div/div/div[1]',{timeout:4000}).click() // clique no campo DRE
      cy.wait(4000)

      cy.xpath('//*[@id="VALOR_108500"]',{timeout:4000}).click()  // clique na seleção da listagem "DIRETORIA REGIONAL DE EDUCACAO GUAIANASES"
      cy.wait(4000)

      cy.xpath('//*[@id="sgp-select-filtro-principal-ue"]/div/div/div[1]',{timeout:4000}).click() //clique no campo UE 
      cy.wait(10000)

      cy.xpath('//*[@id="VALOR_019437"]',{timeout:4000}).click() //clique na seleção da listagem "EMEF DIAS GOMES"
      cy.wait(4000)

      cy.xpath('//*[@id="sgp-select-filtro-principal-turma"]/div/div/div[1]',{timeout:4000}).click() //clique no campo turma
      cy.wait(4000)

      cy.xpath('//*[@id="VALOR_2358201"]',{timeout:4000}).click() //clique na seleção da listagem "1A"

      cy.xpath('//*[@id="sgp-button-filtro-principal-aplicar"]').click()

      // validação
      cy.wait(4000)
      cy.xpath('//*[@id="containerFiltro"]/form/div/i[2]')//.should("contain.text","2022 - EJA - 4A - EMEF DIAS GOMES")


    })  
  

  })


