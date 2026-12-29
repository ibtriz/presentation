describe('About and professional perspective', () => {
  beforeEach(() => cy.visit('/'));

  it('explains the customer-centered and data-informed QA background', () => {
    cy.get('#about').should('exist').and('contain.text', 'experiência do cliente').and('contain.text', 'dados para apoiar decisões').and('contain.text', 'visão sistêmica');
  });

  it('shows the four professional principles', () => {
    cy.get('#about .panel').should('have.length', 4);
    cy.get('#about').should('contain.text', 'Experiência do cliente').and('contain.text', 'Decisões orientadas por dados').and('contain.text', 'Visão sistêmica').and('contain.text', 'Evolução contínua');
  });

  it('provides the English version when selected', () => {
    cy.get('.language button[aria-label="English"]').click();
    cy.get('#about').should('contain.text', 'Customer experience').and('contain.text', 'Data-driven decisions').and('contain.text', 'Systems thinking');
  });
});
