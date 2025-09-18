class AlloFavorite {
  searchIphone = `input[placeholder="Пошук товарів"]`
  addFavor = `[class="vi i-catalog vi__favorite"]`
  closeBtn = `[class="v-modal__close-btn"]`
  searchBtn = `[class="search-form__submit-button"]`
  clearFav = `[class="wishlist-meta-button__delete"]`

  favoritePage(){
    this.buySearch()
    this.selectProd1()
    this.selectProd2()
    this.favoriteList()
  }
  buySearch() {
    cy.get(this.searchIphone).type(`Iphone 16 Pro Max`)
    cy.get(this.searchBtn).first().click()
    cy.wait(10000)
  }
  selectProd1() {
    cy.get(`[data-product-id="19604724"]`)
      .contains('Apple iPhone 16 Pro Max')
      .parents(`[data-product-id="19604724"]`)
      .find(this.addFavor)
      .click({force: true})
      .wait(5000)
    cy.wait(5000)
    this.closeButton()
  }
  selectProd2() {
    cy.get(`input[placeholder="Пошук товарів"]`).type(`Xiaomi 15 Ultra`)
    cy.get(this.searchBtn).click()
    cy.wait(5000)
    cy.get(`[data-product-id="21919672"]`)
      .contains('Xiaomi 15 Ultra')
      .parents(`[data-product-id="21919672"]`)
      .find(this.addFavor)
      .click({force: true})
      .wait(5000)
    cy.wait(5000)
    this.closeButton()
  }
  favoriteList() {
    cy.get(`[aria-label="Обране"]`).click()
    cy.contains('Оформити замовлення').should('be.enabled')
    cy.get(this.clearFav).click()
    cy.wait(5000)
    cy.contains('Ваш список бажань пустий.').should('be.visible')
  }
  closeButton() {
    cy.get('body').then(($body) => {
      if ($body.find(this.closeBtn).length > 0) {
        cy.get(this.closeBtn).should('be.visible').click();
        cy.log('Окно найдено и закрыто');
      } else {
        cy.log('Окно не появилось — продолжаем тест');
      }
    });
  }

}
export default new AlloFavorite;