describe('Sauce Demo Automation', () => {

  // Scenario 1: Login & Logout
  it('should login and logout successfully', () => {
    cy.visit('https://saucedemo.com')

    // Login
    cy.get('[data-test="username"]').type('standard_user')
    cy.get('[data-test="password"]').type('secret_sauce')
    cy.get('[data-test="login-button"]').click()

    // Assert successful login
    cy.get('[data-test="title"]').should('be.visible').and('contain', 'Products')

    // Logout
    cy.get('#react-burger-menu-btn').click()
    cy.get('[data-test="logout-sidebar-link"]').click()

    // Final Assert
    cy.get('[data-test="login-button"]').should('be.visible')
  })

  // Scenario 2: Incorrect Credentials
  it('should show an error for incorrect credentials', () => {
    cy.visit('https://saucedemo.com')

    cy.get('[data-test="username"]').type('wrong_user')
    cy.get('[data-test="password"]').type('wrong_password')
    cy.get('[data-test="login-button"]').click()

    // Assert error message
    cy.get('[data-test="error"]').should('be.visible')
      .and('contain', 'Username and password do not match')
  })
})
