describe('Achievements and professional development', () => {
  beforeEach(() => cy.visit('/'));

  it('shows completed, in-progress and professional-development entries', () => {
    cy.get('#achievements .achievement').should('have.length', 3);
    cy.get('#achievements').should('contain.text', 'GitHub Foundations').and('contain.text', 'AWS Cloud Practitioner').and('contain.text', 'AWS She Builds Mentorship Program');
  });

  it('distinguishes a certification from a mentorship program', () => {
    cy.get('#achievements .achievement').eq(0).should('contain.text', 'concluído');
    cy.get('#achievements .achievement').eq(1).should('contain.text', 'em andamento');
    cy.get('#achievements .achievement').eq(2).should('contain.text', 'desenvolvimento profissional');
  });

  it('translates achievement statuses to English', () => {
    cy.get('.language button[aria-label="English"]').click();
    cy.get('#achievements').should('contain.text', 'completed').and('contain.text', 'in progress').and('contain.text', 'professional development');
  });
});
