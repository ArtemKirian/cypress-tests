const user = [
  {type: `text`, value: `artemkiran997@gmail.com`},
  {type: `password`, value: `hatehate32`}
]
class AlloLogin {
  profileBtn = `[aria-label="Профіль"]`
  userEntry = `[class="a-button a-button--block a-button--outline a-button--lg a-button--base"]`
  openSite() {
    cy.visit(`https://allo.ua/`)
  }

  userLogin() {
    cy.get(this.profileBtn).click()
    cy.wait(3000)
    cy.get(this.userEntry).click()
    user.forEach((userData) => {
      if ( userData.type ) {
        cy.get(`[type=${userData.type}]`)
          .last()
          .type(`${userData.value}`)
      }

    })
    cy.contains(`Увійти`).click()
    cy.wait(10000)
  }
}
export default new AlloLogin();