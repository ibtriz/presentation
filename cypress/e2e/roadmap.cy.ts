describe('Currently exploring', () => {
  beforeEach(() => cy.visit('/'));

  it('replaces the old progress roadmap with learning areas', () => {
    cy.get('#exploring').should('exist');
    cy.get('#exploring .panel').should('have.length', 4);
    cy.get('#exploring .panel h3').should('have.length', 4);
    cy.get('#exploring .panel p').should('have.length', 4);
  });

  it('does not display fabricated progress percentages', () => {
    cy.get('#exploring').should('not.contain.text', '%').and('not.contain.text', '100%');
  });

  it('translates learning areas to English', () => {
    cy.get('.language button[aria-label="English"]').click();
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.get('#exploring .panel').should('have.length', 4);
  });
});
