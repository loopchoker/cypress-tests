describe('QAuto Registration and Custom Login', () => {
  const redBorderColor = 'rgb(220, 53, 69)';
  const validPassword = 'TestPassword1';

  const getUniqueEmail = (prefix = 'qa.auto') =>
    `${prefix}.${Date.now()}.${Math.floor(Math.random() * 10000)}@example.com`;

  beforeEach(() => {
    cy.visit('/', {
      auth: {
        username: 'guest',
        password: 'welcome2qauto',
      },
    });

    // open Registration modal window via Sign up OR  Log in -> Registration
    cy.contains('button', 'Sign up').click();
    cy.contains('.modal-title', 'Registration').should('be.visible');
  });

  context('Field "Name" validation', () => {
    it('shows required error and red border when Name is empty', () => {
      cy.get('#signupName').focus().blur();

      cy.contains('Name required').should('be.visible');
      cy.get('#signupName').should('have.css', 'border-color', redBorderColor);
      cy.get('.modal-footer button.btn-primary').should('be.disabled');
    });

    it('shows invalid error for non-English characters or invalid symbols', () => {
      cy.get('#signupName').type('Іван').blur();
      cy.contains('Name is invalid').should('be.visible');
      cy.get('#signupName').should('have.css', 'border-color', redBorderColor);

      cy.get('#signupName').clear().type('John123').blur();
      cy.contains('Name is invalid').should('be.visible');
    });

    it('shows length error when Name is shorter than 2 or longer than 20 characters', () => {
      cy.get('#signupName').type('A').blur();
      cy.contains('Name has to be from 2 to 20 characters long').should('be.visible');
      cy.get('#signupName').should('have.css', 'border-color', redBorderColor);

      cy.get('#signupName').clear().type('A'.repeat(21)).blur();
      cy.contains('Name has to be from 2 to 20 characters long').should('be.visible');
      cy.get('#signupName').should('have.css', 'border-color', redBorderColor);
    });

    it('accepts valid Name with 2..20 English letters and trims spaces', () => {
      cy.get('#signupName').type('  Alex  ').blur();
      cy.get('#signupName').should('not.have.css', 'border-color', redBorderColor);
    });
  });

  context('Field "Last name" validation', () => {
    it('shows required error and red border when Last name is empty', () => {
      cy.get('#signupLastName').focus().blur();

      cy.contains('Last name required').should('be.visible');
      cy.get('#signupLastName').should('have.css', 'border-color', redBorderColor);
      cy.get('.modal-footer button.btn-primary').should('be.disabled');
    });

    it('shows invalid error for non-English characters or invalid symbols', () => {
      cy.get('#signupLastName').type('Коваленко').blur();
      cy.contains('Last name is invalid').should('be.visible');
      cy.get('#signupLastName').should('have.css', 'border-color', redBorderColor);
    });

    it('shows length error when Last name is outside 2..20 characters', () => {
      cy.get('#signupLastName').type('B').blur();
      cy.contains('Last name has to be from 2 to 20 characters long').should('be.visible');
      cy.get('#signupLastName').should('have.css', 'border-color', redBorderColor);

      cy.get('#signupLastName').clear().type('B'.repeat(21)).blur();
      cy.contains('Last name has to be from 2 to 20 characters long').should('be.visible');
      cy.get('#signupLastName').should('have.css', 'border-color', redBorderColor);
    });

    it('accepts valid Last name with 2..20 English letters', () => {
      cy.get('#signupLastName').type('  Smith  ').blur();
      cy.get('#signupLastName').should('not.have.css', 'border-color', redBorderColor);
    });
  });

  context('Field "Email" validation', () => {
    it('shows required error when Email is empty', () => {
      cy.get('#signupEmail').focus().blur();

      cy.contains('Email required').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', redBorderColor);
    });

    it('shows incorrect error for invalid email format', () => {
      cy.get('#signupEmail').type('invalid-email').blur();

      cy.contains('Email is incorrect').should('be.visible');
      cy.get('#signupEmail').should('have.css', 'border-color', redBorderColor);
    });
  });

  context('Field "Password" and "Re-enter password" validation', () => {
    it('validates empty and weak/invalid passwords', () => {
      cy.get('#signupPassword').focus().blur();
      cy.contains('Password required').should('be.visible');
      cy.get('#signupPassword').should('have.css', 'border-color', redBorderColor);

      // too short / w/o big letter or digit
      cy.get('#signupPassword').clear().type('short1').blur();
      cy.contains(
        'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
      ).should('be.visible');
      cy.get('#signupPassword').should('have.css', 'border-color', redBorderColor);

      // to lengthy (> 15 symbols)
      cy.get('#signupPassword').clear().type('ValidPass12345678').blur();
      cy.contains(
        'Password has to be from 8 to 15 characters long and contain at least one integer, one capital, and one small letter'
      ).should('be.visible');
    });

    it('validates empty and mismatched Re-enter password', () => {
      cy.get('#signupPassword').type(validPassword, { sensitive: true });
      cy.get('#signupRepeatPassword').focus().blur();

      cy.contains('Re-enter password required').should('be.visible');
      cy.get('#signupRepeatPassword').should('have.css', 'border-color', redBorderColor);

      cy.get('#signupRepeatPassword').type('DifferentPass1', { sensitive: true }).blur();
      cy.contains('Passwords do not match').should('be.visible');
      cy.get('#signupRepeatPassword').should('have.css', 'border-color', redBorderColor);
    });
  });

  context('Successful registration and custom login()', () => {
    it('creates a new account with unique email and logs in via custom login() command', () => {
      const uniqueEmail = getUniqueEmail('qauto.user');

      cy.get('#signupName').type('Serhii');
      cy.get('#signupLastName').type('Horbachov');
      cy.get('#signupEmail').type(uniqueEmail);
      cy.get('#signupPassword').type(validPassword, { sensitive: true });
      cy.get('#signupRepeatPassword').type(validPassword, { sensitive: true });

      cy.get('.modal-footer button.btn-primary')
        .contains('Register')
        .should('be.enabled')
        .click();

      cy.url().should('include', '/panel/garage');

      // exit acc and check custom login()
      cy.get('#userNavDropdown').click();
      cy.contains('button', 'Logout').click();

      cy.login(uniqueEmail, validPassword);
      cy.contains('Garage').should('be.visible');
    });
  });
});