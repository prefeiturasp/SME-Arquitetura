///<reference types="cypress" />


describe('SGP', () => {

    beforeEach(() => {

      //Insira o link da Aplicação a ser testada

      cy.visit('https://hom-perfmon.sme.prefeitura.sp.gov.br/')

    })


    // Cenário: Seleção de turma no filtro principal 
    
    // Caso de Teste 03 - Selecionar no filtro principal uma turma de Educação Infantil ("2022 - EI - 7A - CEMEI CAPAO REDONDO")
    // Dado que estou na tela inicial do SGP
    // Ao selecionar no filtro de turma os dados: 
    // Ano: 2022 / Modalidade: Educação Infantil / DRE: DIRETORIA REGIONAL DE EDUCACAO CAMPO LIMPO / UE: CEMEI CAPAO REDONDO / Turma: EI - 7A - INFANTIL UNIFICADO
    // Então o filtro de turmas é selecionado no seguinte formato: "2022 - EI - 7A - CEMEI CAPAO REDONDO"
  
    it('CT03 - Selecionar Turma de Infantil no filtro principal',()=>{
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

      cy.xpath('//*[@id="VALOR_1"]',{timeout:4000}).click() // clique na seleção da listagem "Educação Infantil"
      cy.wait(4000)

      cy.xpath('//*[@id="sgp-select-filtro-principal-dre"]/div/div/div[1]',{timeout:4000}).click() // clique no campo DRE
      cy.wait(4000)

      cy.xpath('//*[@id="VALOR_108200"]',{timeout:4000}).click()  // clique na seleção da listagem "DIRETORIA REGIONAL DE EDUCACAO CAMPO LIMPO"
      cy.wait(4000)

      cy.xpath('//*[@id="sgp-select-filtro-principal-ue"]/div/div/div[1]',{timeout:4000}).click() //clique no campo UE 
      cy.wait(10000)

      cy.xpath('//*[@id="VALOR_019493"]',{timeout:4000}).click() //clique na seleção da listagem "CEMEI CAPAO REDONDO"
      cy.wait(4000)

      cy.xpath('//*[@id="sgp-select-filtro-principal-turma"]/div/div/div[1]',{timeout:4000}).click() //clique no campo turma
      cy.wait(4000)

      cy.xpath('//*[@id="VALOR_2386236"]',{timeout:4000}).click() //clique na seleção da listagem "EI - 7A - INFANTIL UNIFICADO"

      cy.xpath('//*[@id="sgp-button-filtro-principal-aplicar"]').click()

      // validação
      cy.wait(4000)
      cy.xpath('//*[@id="containerFiltro"]/form/div/i[2]')//.should("contain.text","2022 - EI - 7A - CEMEI CAPAO REDONDO")


    })  


  })


