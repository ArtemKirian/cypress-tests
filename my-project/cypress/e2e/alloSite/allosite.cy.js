
import "cypress-real-events";
import AlloLogin from './alloLogin';
import AlloBuypage from './alloBuy';
import AlloFilter from './alloFilter';
import AlloFavorite from './alloFavorite';
import UserSettings from './userSettings';
import ProductComparison from './productComparison';
describe(`Проверка сайта`, () =>{
  beforeEach(() => {
    AlloLogin.openSite()
    AlloLogin.userLogin()
  })
    it('Проверка на покупку товара', () => {
      AlloBuypage.alloBuy()
    })
  it(`Проверка сайта на фильтрацию каталога`, () => {
    AlloFilter.filterCatalog()
 })
   it(`Проверка функционала кнопки "Желаемое"`, () => {
     AlloFavorite.favoritePage()
   })
  it(`Проверка сравнения товаров`, () => {
    ProductComparison.prodComppage()
  })

})

describe(`Проверка функционала настроек пользователя`, () => {
  beforeEach(() => {
    AlloLogin.openSite()
    AlloLogin.userLogin()
  })

  it(`Проверка функционала настройки пользователя`, () => {
    UserSettings.userInform()
  })

  afterEach(() => {
    UserSettings.userInfret()
  })
})