class ProductComparison {
  searchIphone = `input[placeholder="Пошук товарів"]`
  compBtn = `[class="vi i-catalog vi__compare"]`
  searchProd = `input[placeholder="Пошук товарів"]`
  searchBtn = `[class="search-form__submit-button"]`
  priceProd = `[class="v-pb__cur discount"]`
  deleteBtn = `[class="vi i-shared vi__close remove-icon"]`
  comparBtn = `[class="compare-button compare-list__buttons-compare disabled"]`
  menuBtn = `[class="mh-burger__btn"]`
  compPage = `[class="mh-button mh-compare"]`
  clearBtn = `[class*="buttons-clear"]`

  prodComppage(){
    this.buySearch()
    this.addProduct()
    this.comparisonBtn()
    this.priceComp()
    this.clearButton()
  }
  buySearch() {
    cy.get(this.searchIphone).type(`Iphone 16 Pro Max`)
    cy.get(this.searchBtn).first().click()
    cy.wait(5000)
  }
  addProduct() {
    cy.get(`[data-product-id="19685457"]`)
      .contains(`1TB White`)
      .parents(`[data-product-id="19685457"]`)
      .find(this.compBtn)
      .click()
    cy.wait(5000)
    cy.get(this.searchProd).type(`Samsung S25 Ultra`)
    cy.get(this.searchBtn).click()
    cy.get(`[data-product-id="21556042"]`)
      .contains('12/1TB Titanium Black')
      .parents(`[data-product-id="21556042"]`)
      .find(this.compBtn)
      .click()
    cy.wait(4000)
  }
  priceComp() {
    let priceSamsung;
    let priceIphone;
    cy.get(this.priceProd).last().then(($price) => {
      priceSamsung = $price.text();
      cy.log(priceSamsung);
    })
    cy.get(this.priceProd).first().then(($price) => {
      priceIphone = $price.text();
      cy.log(priceIphone);

      if (priceSamsung < priceIphone) {
        cy.log(`Так, як айфон дорожче, ми його прибираємо`)
        cy.get(this.deleteBtn).first().click()
      }
    })
    cy.wait(7000)
    cy.get(this.comparBtn).should(`be.disabled`);

  }
  comparisonBtn(){
    cy.get(this.menuBtn).click()
    cy.wait(2000)
    cy.get(this.compPage).first().click()
    cy.wait(4000)
    cy.contains(`Додано товарів: 2`).should('be.visible')
    cy.contains(`iPhone 16 Pro Max`).should('exist')
    cy.contains(`Samsung Galaxy S25 Ultra`).should('exist')

  }
  clearButton(){
    cy.get(this.clearBtn).click()
    cy.wait(2000)
  }

}
export default new ProductComparison