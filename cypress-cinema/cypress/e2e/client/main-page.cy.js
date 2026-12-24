describe('Проверка главной страницы кинотеатра', () => {
  it('Главная страница корректно отображается', () => {
    cy.visit('https://qamid.tmweb.ru/client/index.php');

    cy.get('.page-nav').should('be.visible');
    cy.get('.movie').should('have.length.greaterThan', 0);
    cy.get('.movie__title').should('exist');
  });
});