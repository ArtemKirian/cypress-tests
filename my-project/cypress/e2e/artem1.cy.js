import "cypress-real-events";
import loginPage from "./loginPage";
import buyPage from "./buyPage";
Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('Request failed with status code 400')) {
    return false;
  }
});
const resizeObserverErr = /ResizeObserver loop completed with undelivered notifications/;
Cypress.on('uncaught:exception', (err) => {
  if (resizeObserverErr.test(err.message)) {
    return false;
  }
});
describe('Проверка сайта Синево', () => {
  beforeEach(() => {
    loginPage.openSite();
    loginPage.cityClick();
    loginPage.userClick();
    loginPage.userLogin()
  })
  it('Авторизироваться на сайте', () => {
    buyPage.buyClick()
  })
})

