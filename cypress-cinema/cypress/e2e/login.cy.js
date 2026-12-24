describe('Авторизация администратора', () => {
  beforeEach(() => {
    cy.visit('http://qamid.tmweb.ru/admin');
    cy.fixture('loginData').as('users');
  });

  it('Успешная авторизация', function () {
    cy.get('input[name="email"]').type(this.users.happyPath.email);
    cy.get('input[name="password"]').type(this.users.happyPath.password);
    cy.get('input.login__button').click();

    cy.get('.conf-step__title').should('be.visible');
  });

  it('Неуспешная авторизация', function () {
    cy.get('input[name="email"]').type(this.users.sadPath.email);
    cy.get('input[name="password"]').type(this.users.sadPath.password);
    cy.get('input.login__button').click();

    cy.contains('Ошибка авторизации!').should('be.visible');
  });
});