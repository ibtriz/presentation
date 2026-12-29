describe('Hero section', () => {
  beforeEach(() => cy.visit('/'));

  it('presents the portfolio identity and current engineering direction', () => {
    cy.get('main#home h1').should('be.visible').and('contain.text', 'Be');
    cy.get('.hero .role').should('contain.text', 'QA Engineer').and('contain.text', 'Backend').and('contain.text', 'Data Engineering');
  });

  it('communicates customer experience, data-informed decisions and systems thinking', () => {
    cy.get('.hero .lead').should('contain.text', 'experiência do cliente').and('contain.text', 'análise de dados');
    cy.get('.hero .chips').should('contain.text', 'visão sistêmica');
  });

  it('provides working in-page calls to action', () => {
    cy.get('.hero a[href="#contact"]').should('be.visible').click();
    cy.location('hash').should('eq', '#contact');
    cy.get('.hero a[href="#projects"]').should('have.length', 1);
  });

  it('renders content without depending on an animation', () => {
    cy.get('.hero h1').should('be.visible');
    cy.get('.hero .lead').should('be.visible');
  });
});
