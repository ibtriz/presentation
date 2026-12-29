describe('About and professional perspective', () => {
  beforeEach(() => cy.visit('/'));

  it('explains the customer-centered and data-informed QA background', () => {
    cy.get('#about').should('be.visible');
    cy.get('#about .copy p').should('have.length', 3);
    cy.get('#about .panel').should('have.length', 4);
  });

  it('shows the four professional principles', () => {
    cy.get('#about .panel').should('have.length', 4);
    cy.get('#about').should('contain.text', 'Experiência do cliente').and('contain.text', 'Decisões orientadas por dados').and('contain.text', 'Visão sistêmica').and('contain.text', 'Evolução contínua');
  });

  it('provides the English version when selected', () => {
    cy.get('.language button[aria-label="English"]').click();
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.get('#about .copy p').should('have.length', 3);
    cy.get('#about .panel').should('have.length', 4);
  });
});
