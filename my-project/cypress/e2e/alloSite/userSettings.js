const userInform = [
  {value: `У мене є автомобіль`},
  {value: `У мене є діти`},
]
const otherinf = [
  {value: `7-15 років`},
  {value: `Собака`},
  {value: `Кібер спорт`},
  {value: `Працюю`},
]
class UserSettings {
  profileBtn = `[aria-label="Профіль"]`
  persInf = `[class="personal-info__text"]`
  reName = `[class="personal-info__section-wrap"]`
  penEdit = `[class="pen vi i-customer-account vi__pen"]`
  firstName = `input[id="firstname"]`
  secBtn = `[class*="button--secondary"]`
  addAdress = `[class="blue-link personal-info__add-new"]`
  typeCity = `input[id="city"]`
  selectCity = `[title="Київ"]`
  typeStreet = `input[id="street"]`
  houseNum = `input[id="house"]`
  apartNum = `input[id="apartment"]`
  saveBtn = `[class="a-button a-button--sm a-button--secondary"]`
  actualAdr = `[class="personal-info__block personal-info__section address"]`
  closeBtn = `[class="vi i-shared vi__close"]`
  secInfbtn = `[class="personal-info__additional-header"]`
  typeDay = `input[id="day"]`
  monthBday = `[class="custom_select_selected_element"]`
  selectMonth = `[data-value="4"]`
  typeYear = `input[id="year"]`
  saveBtn = `[type="button"]`
  selectSex = `[data-code="1"]`
  marialStat = `[data-code="131810"]`
  checkBox = `[class="profile-checkbox profile__item profile-checkbox--1"]`
  selectChbox = `[class="vi i-shared vi__check vi__checkbox"]`
  activChbox = `[class="vi i-shared vi__check vi__checkbox vi__checkbox--active"]`
  otherChbox = `[class="profile-checkbox__item"]`
  typeBrand = `input[id="favorite_brand"]`
  brandPuma = `[title="Puma"]`
  typeFeed = `input[id="favorite_pet_brand"]`
  dogFeed = `[title="Леопольд"]`
  brandFeed = `[class="profile-autocomplete profile__item"]`

  userInform(){
    this.userEnt()
    this.userProf(`Ярослав`)
    this.userLoc(`Київ`, `Голосіївська`, `30`, `14`)
    this.secInfent()
    this.userSecinf()
    this.secInfus()
    this.otherInf()
    this.favorBrand()
    this.favorFeed()
  }
  userInfret(){
    this.userProfret()
    this.userLocret()
    this.secInfret()
    this.othInfret()
    this.favBrandret()
    this.favFeedret()
  }
  userEnt(){
    cy.get(this.profileBtn).click()
    cy.contains(`Особиста інформація`).click({force: true})
    cy.wait(5000)
  }
  userProf(userName){
    cy.get(this.persInf).should('contain.text', 'Артем')
    cy.get(this.reName)
    .contains(`Ім'я`)
    .parents(this.reName)
    .find(this.penEdit).first().click()
    cy.wait(1000)
    cy.get(this.firstName).type(`{selectAll}{backspace}${userName}`)
    cy.get(this.secBtn).click()
    cy.wait(5000)
    cy.get(this.persInf).should('contain.text', 'Ярослав')
  }

  userLoc(city, street, numHouse, numApart){
    cy.get(this.addAdress).click()
    cy.wait(3000)
    cy.get(this.typeCity).type(`${city}`)
    cy.wait(5000)
    cy.get(this.selectCity).click()
    cy.get(this.typeStreet).type(`${street}`)
    cy.get(this.houseNum).type(`${numHouse}`)
    cy.get(this.apartNum).type(`${numApart}`)
    cy.get(this.saveBtn).first().click()
    cy.wait(5000)
    cy.contains(`Київ, Голосіївська, 30, 14`).should(`be.visible`)

  }
  secInfent(){
    cy.get(this.secInfbtn).click()
  }
  userSecinf(){
    cy.get(this.penEdit).last().click()
    cy.get(this.typeDay).type(`{selectAll}{backspace}23`)
    cy.get(this.monthBday).click()
    cy.get(this.selectMonth).click()
    cy.get(this.typeYear).type(`{selectAll}{backspace}2001`)
    cy.get(this.saveBtn).first().click()
    cy.get(this.selectSex).click()
    cy.get(this.marialStat).click()

  }
  secondInf(value){
      return cy.get(this.checkBox)
        .contains(value)
        .parents(this.checkBox)
        .find(this.selectChbox)

  }
  secInfus(){
    userInform.forEach((item) => {
      this.secondInf(item.value).click({force: true})
    })
  }
  otherInfo(value){
    return cy.get(this.otherChbox)
      .contains(value)
      .parents(this.otherChbox)
      .find(this.selectChbox)

  }
  otherInf(){
    otherinf.forEach((item) => {
      this.otherInfo(item.value).click({force: true})
    })
  }
  favorBrand(){
    cy.get(this.typeBrand).type(`Puma`)
    cy.wait(2000)
    cy.get(this.brandPuma).click({force: true})
    cy.wait(1000)
  }
  favorFeed(){
    cy.get(this.typeFeed).type(`Леопольд`)
    cy.wait(2000)
    cy.get(this.dogFeed).click({force: true})
    cy.wait(5000)
  }
  userProfret(){
    cy.get(this.reName)
      .contains(`Ім'я`)
      .parents(this.reName)
      .find(this.penEdit).first().click()
    cy.get(this.firstName).type(`{selectAll}{backspace}Артем`)
    cy.get(this.secBtn).click()
    cy.wait(5000)
    cy.get(this.persInf).should('contain.text', 'Артем')
  }
  userLocret(){
    cy.get(this.actualAdr)
      .contains(`Київ, Голосіївська, 30, 14`)
      .parents(this.actualAdr)
      .find(this.closeBtn)
      .click()
    cy.wait(5000)
    cy.contains(`Київ, Голосіївська, 30, 14`).should(`not.exist`)
  }
  secInfre(value){
    return cy.get(this.checkBox)
      .contains(value)
      .parents(this.checkBox)
      .find(this.activChbox)

  }
  secInfret(){
    userInform.forEach((item) => {
      this.secInfre(item.value).click({force: true})
    })
  }
  otherInfret(value){
    return cy.get(this.otherChbox)
      .contains(value)
      .parents(this.otherChbox)
      .find(this.activChbox)

  }
  othInfret(){
    otherinf.forEach((item) => {
      this.otherInfret(item.value).click({force: true})
      cy.wait(5000)
    })
  }
  favBrandret(){
    cy.get(this.brandFeed)
      .contains(`Puma`)
      .parents(this.brandFeed)
      .find(this.closeBtn)
      .click()
  }
  favFeedret(){
    cy.get(this.brandFeed)
      .contains(`Леопольд`)
      .parents(this.brandFeed)
      .find(this.closeBtn)
      .click()

  }
}

export default new UserSettings()