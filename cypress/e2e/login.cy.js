// Exemplo de teste simples de login

describe("Login Tests", () => {

  it('Login com sucesso', () => {
    cy.visit("/login");
    cy.get('#user').type('fabio@gmail.com');
    cy.get('#password').type('12345678');
    cy.get('#btnLogin').click();
    cy.get('#swal2-title').should('have.text', 'Login realizado')
  });
});