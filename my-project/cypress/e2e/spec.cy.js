//todo С before() — подготовка перед всеми тестами один раз:
/*
describe('Пример с before', () => {
  before(() => {
    cy.visit('https://example.cypress.io');
  });

  it('Проверка заголовка', () => {
    cy.get('h1').should('contain', 'Kitchen Sink');
  });

  it('Проверка кнопки', () => {
    cy.get('.navbar-brand').should('be.visible');
  });
});
//before() выполнится один раз перед всеми тестами.

// // Код чище, меньше повторов.
 */

/*
//todo С beforeEach() — подготовка перед КАЖДЫМ тестом:
describe('Пример с beforeEach', () => {
  beforeEach(() => {
    cy.visit('https://example.cypress.io');
  });

  it('Проверка заголовка', () => {
    cy.get('h1').should('contain', 'Kitchen Sink');
  });

  it('Проверка кнопки', () => {
    cy.get('.navbar-brand').should('be.visible');
  });
});
// beforeEach() запустится перед каждым тестом заново.

// Хорошо для тестов, которые не должны зависеть друг от друга.
 */


/*
describe("Начинаем", () => {
  it("Проверка базы", () => {
    cy.visit("https://example.cypress.io/commands/actions");
    cy.get(`input[type='email']`)
    .type("test@example.com")
    .should("have.value", `test@example.com`); // проверка действительно ли введено


  });
});

 */
// describe("Начинаем 2", () => {
//   it("Пароль", () => {
//     cy.visit(`https://example.cypress.io/commands/actions`);
//     cy.get(`input[type="password"]`)
//     .type("mypassword123")
//     .should("have.value", "mypassword123");
//     cy.contains(`checkbox`)
//     .click()
//     cy.wait(2000)
//     cy.get(`[id="pendo-close-guide-c4554035"]`)
//     .click({ force: true });
//   })
// })

/*
describe("Задача 5", () => {
  it("Проверка apples", () => {
    cy.visit(`https://example.cypress.io/commands/actions`);
    cy.get(`[class="form-control action-select"]`)
    .select("apples")
    .should("have.value", "fr-apples");

  })
})



describe("Задача 6", () => {
  it("Проверка", () => {
    cy.visit("https://example.cypress.io/");
    cy.get(`[class="navbar-brand"]`).should("be.visible");

  })
})

 */
