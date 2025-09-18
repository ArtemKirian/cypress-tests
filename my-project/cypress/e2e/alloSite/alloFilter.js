class AlloFilter {
  searchIphone = `input[placeholder="Пошук товарів"]`
  searchBtn = `[class="is-marked"]`
  innoFilt = `[data-id="innowow"]`
  showProd = `[class="f-popup__message"]`
  haveFilt = `[data-id="allo_pickup"]`
  minmaxPrice = `input[class="f-range__form-input"]`
  showPrice = `[class="f-popup__btn"]`
  sortFilt = '[class="sort-by__select"]'

  filterCatalog() {
  this.buySearch()
  this.filterPopular()
  this.filterPrice()
  this.currentSort()
}
  buySearch() {
    cy.get(this.searchIphone).type(`Iphone 16 Pro Max`)
    cy.get(this.searchBtn).first().click()
    cy.wait(5000)
  }
  filterPopular(){
    cy.get(this.innoFilt).click()
    cy.wait(1000)
    cy.get(this.showProd).click()
    cy.wait(4000)
    cy.get(`[data-product-id="22285768"]`).should('be.visible')
    cy.wait(1000)
    cy.get(this.haveFilt).click()
    cy.wait(1000)
    cy.get(this.showProd).click()
    cy.wait(4000)
    cy.get(`[data-product-id="22285768"]`).should('not.exist')
  }
  filterPrice(){
  cy.get(this.minmaxPrice).first().type('{selectAll}{backspace}').type(`70000`)
  cy.wait(2000)
  cy.get(this.minmaxPrice).last().type('{selectAll}{backspace}').type(`80000`)
  cy.wait(5000)
  cy.get(this.showPrice).click()
  cy.wait(4000)
  cy.get(`[data-product-id="19685459"]`).should('not.exist')
}
  currentSort() {
    cy.get(this.sortFilt).realHover();
    cy.contains('від дорогих до дешевих').click({force: true});
    cy.wait(4000)
    cy.contains(`Скинути фільтри`).click({force: true})
    cy.wait(5000)
    cy.get(`[data-product-id="19685459"]`).should('be.visible')
  }
}
export default new AlloFilter;