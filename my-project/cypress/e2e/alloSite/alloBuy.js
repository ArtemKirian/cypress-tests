class AlloBuypage {
  startMenu = `[aria-label="Відкрити меню"]`
  catalogBtn = `[class="mh-button mh-catalog-btn"]`
  zooProd = `[href="https://allo.ua/ua/zootovary/"]`
  zooProddog = `[href="https://allo.ua/ua/zootovary-dlja-sobak/"]`
  zooPhdog = `[href="https://allo.ua/ua/protivoparazitarnye-sredstva-dlja-sobak/"]`
  pharmProd1 = `[data-product-id="17950534"]`
  pharmProd2 = `[data-product-id="17952207"]`
  buyBtn = `[type="button"]`
  comebackBtn = `[class="comeback"]`
  placeAnorder = `[class="order-now"]`
  removeBtn = `[class="vi i-shared vi__close remove"]`

  alloBuy() {
    this.selectProd()
    this.buyProd1()
    this.buyProd2()
    this.clearPack()
  }
  selectProd() {
    cy.get(this.startMenu).click()
    cy.get(this.catalogBtn).click()
    cy.get(this.zooProd).first().click()
    cy.get(this.zooProddog).first().click()
    cy.get(this.zooPhdog).last().click()
  }
  buyProd1() {
    cy.get(this.pharmProd1)
      .contains(`SUPERIUM Panacea`)
      .parents(this.pharmProd1)
      .find(this.buyBtn)
      .click()
    cy.wait(2000)
    cy.get(this.comebackBtn).click()
  }
  buyProd2() {
    cy.get(this.pharmProd2)
      .contains(`Протипаразитарні краплі на холку`)
      .parents(this.pharmProd2)
      .find(this.buyBtn)
      .click()
    cy.wait(5000)
    cy.get(this.placeAnorder).should('be.enabled')
  }
  clearPack() {
    cy.get(this.removeBtn).first().click()
    cy.wait(5000)
    cy.get(this.removeBtn).first().click()
    cy.wait(5000)
    cy.contains(`Ваш кошик порожній`).should('be.visible')
  }

}
export default new AlloBuypage();