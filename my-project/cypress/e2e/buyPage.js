class BuyPage {
  closeIcon = "[class='modal__close-icon']"
  homeCategories = `[class="home-categories__item-title"]`
  cartPackage = `[class="box-packages_cart-package-cross-sale"]`
  addCartButton = `[class="button_primary_hyper_blue rubricator_btn_add-cart"]`
  buttonHyper = `[class="button_primary_hyper_blue"]`
  buttonTrash = `[class="button_icon_tertiary button_icon_tertiary--cart-trash"]`


   buyClick(){
    cy.get(this.closeIcon)
      .click({force: true});
    cy.get(this.homeCategories)
      .contains("Вибрати аналіз")
      .click({force: true});
    cy.contains(`ТОП аналізів`)
      .click({force: true});
    cy.get(this.cartPackage)
      .contains("4018")
      .parents(this.cartPackage)
      .find(this.addCartButton)
      .click({force: true});
    cy.wait(5000);
    cy.get(this.buttonHyper)
      .scrollIntoView()
      .should('be.enabled');
    cy.get(this.buttonTrash)
      .click()
    cy.get(this.buttonHyper)
      .last()
      .click();
    cy.get(this.buttonHyper)
      .should('be.disabled');

  }
}
export default new BuyPage();