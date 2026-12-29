describe('Contact section', () => {
  beforeEach(() => cy.visit('/'));

  it('renders contact links', () => {
    cy.get('#contact').should('exist').and('contain.text', 'LinkedIn').and('contain.text', 'GitHub');
    cy.get('#contact a[href="https://github.com/ibtriz"]').should('have.attr', 'target', '_blank');
  });

  it('uses safe rel attributes for external links', () => {
    cy.get('a[target="_blank"]').each($link => {
      expect(($link.attr('rel') || '').split(/\s+/)).to.include('noopener');
    });
  });

  it('translates the contact message', () => {
    cy.get('.language button[aria-label="English"]').click();
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.get('#contact').should('be.visible');
  });
});
