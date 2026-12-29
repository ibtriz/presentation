describe('Currently exploring', () => {
  beforeEach(() => cy.visit('/'));

  it('replaces the old progress roadmap with learning areas', () => {
    cy.get('#exploring').should('exist');
    cy.get('#exploring .panel').should('have.length', 4);
    cy.get('#exploring').should('contain.text', 'Backend Engineering').and('contain.text', 'Engenharia de Dados').and('contain.text', 'Cloud & DevOps').and('contain.text', 'Engenharia de IA');
  });

  it('does not display fabricated progress percentages', () => {
    cy.get('#exploring').should('not.contain.text', '%').and('not.contain.text', '100%');
  });

  it('translates learning areas to English', () => {
    cy.get('.language button[aria-label="English"]').click();
    cy.get('#exploring').should('contain.text', 'Backend Engineering').and('contain.text', 'Data Engineering').and('contain.text', 'AI Engineering');
  });
});
