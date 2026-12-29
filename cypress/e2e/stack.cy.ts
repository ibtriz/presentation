describe('Technical expertise', () => {
  beforeEach(() => cy.visit('/'));

  it('renders the updated expertise categories', () => {
    cy.get('#expertise').should('exist');
    cy.get('#expertise .panel').should('have.length', 5);
    cy.get('#expertise').should('contain.text', 'Quality Engineering').and('contain.text', 'Backend Development').and('contain.text', 'Data Engineering').and('contain.text', 'Cloud & DevOps').and('contain.text', 'Observability');
  });

  it('includes representative tools in each category', () => {
    cy.get('#expertise').should('contain.text', 'Robot Framework').and('contain.text', 'Spring Boot').and('contain.text', 'Python').and('contain.text', 'AWS').and('contain.text', 'Datadog');
  });

  it('clarifies that technologies have different experience levels', () => {
    cy.get('#expertise .note').should('contain.text', 'diferentes níveis de experiência');
  });
});
