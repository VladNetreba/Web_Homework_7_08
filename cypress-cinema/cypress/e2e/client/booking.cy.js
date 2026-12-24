describe('Бронирование билета', () => {
  it('Получение названия зала из админки и бронирование места', () => {

    Cypress.on('uncaught:exception', (err) => {
      if (err.message.includes('showPopup is not defined')) {
          return false;
      }
    });

    // Загружаем селекторы
    cy.fixture('selectors').then((selectors) => {

      // Открываем административную панель
      cy.visit('http://qamid.tmweb.ru/admin');

      // Загружаем данные авторизации
      cy.fixture('loginData').then((users) => {
        cy.get(selectors.admin.email).type(users.happyPath.email);
        cy.get(selectors.admin.password).type(users.happyPath.password);
        cy.get(selectors.admin.loginButton).click();
      });

      // Получаем название зала
      cy.get(selectors.admin.hall)
        .invoke('attr', 'data-hall-name')
        .then((hallName) => {

          cy.log(`Получено название зала: ${hallName}`);
          expect(hallName).to.equal('Зал 10');

          // Работаем с клиентской страницей на HTTPS
          cy.origin(
            'https://qamid.tmweb.ru',
            { args: { hallName, selectors } },
            ({ hallName, selectors }) => {

              cy.visit('/client/index.php');

              // Выбираем другой день
              cy.get(selectors.client.day)
                .first()
                .click();

              // Выбираем фильм, зал и сеанс
              cy.contains(selectors.client.movieTitle, 'Need for Speed')
                .closest(selectors.client.movie)
                .contains(selectors.client.hallTitle, hallName)
                .closest(selectors.client.hall)
                .find(selectors.client.seanceTime)
                .contains('20:00')
                .click();

              // Проверяем открытие схемы зала
              cy.url().should('include', '/hall.php');

              // Выбираем первое свободное обычное место
              cy.get(selectors.client.freeSeat)
                .first()
                .click();

              // Проверяем, что выбрано ровно одно место
              cy.get(selectors.client.selectedSeat)
                .should('have.length', 1);

              // Подтверждаем бронирование
              cy.get(selectors.client.bookingButton).click();

              // Проверяем переход на страницу оплаты
              cy.url().should('include', '/payment.php');
            }
          );
        });
    });
  });
});