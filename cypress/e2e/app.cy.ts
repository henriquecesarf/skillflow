describe('SkillFlow App', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('logs in with demo credentials and navigates to dashboard', () => {
    cy.get('input[type="email"]').clear().type('admin@skillflow.dev');
    cy.get('input[type="password"]').clear().type('admin123');
    cy.contains('button', 'Acessar dashboard').click();

    cy.url().should('eq', Cypress.config().baseUrl + '/');
    cy.contains('SkillFlow Dashboard').should('be.visible');
  });

  it('navigates between protected routes', () => {
    cy.get('input[type="email"]').clear().type('admin@skillflow.dev');
    cy.get('input[type="password"]').clear().type('admin123');
    cy.contains('button', 'Acessar dashboard').click();

    cy.contains('a', 'Tarefas').click();
    cy.contains('Nova tarefa').should('be.visible');

    cy.contains('a', 'Usuários').click();
    cy.contains('Dados consumidos da API REST pública JSONPlaceholder').should('be.visible');
  });
});
