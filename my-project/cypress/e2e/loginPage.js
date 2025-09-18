class LoginPage {
  headerButton = "[class='Header_button_secondary_white_blue__pRxRK']"
  phoneInput = `input[class*="phoneInput"]`
  phoneNumber = "663278409"
  checkBox = ".checkbox"
  loginButton = `[class="button_primary_hyper_blue "]`
  openSite (){
    cy.visit('https://www.synevo.ua/');
  }

  cityClick(){
    cy.wait(2000);
    cy.contains("Так")
      .click({force: true});
  }
  userClick(){
    cy.get(this.headerButton)
      .click({force: true});
  }
  userLogin (){
    cy.get(this.phoneInput).type(this.phoneNumber);
    cy.contains(`Далі`)
      .click({force: true})
    cy.wait(15000);
    cy.get(this.checkBox)
      .first()
      .click({force: true});
    cy.get(this.checkBox)
      .last()
      .click({force: true});
    cy.get(this.loginButton)
      .click();
  }
}
export default new LoginPage();
