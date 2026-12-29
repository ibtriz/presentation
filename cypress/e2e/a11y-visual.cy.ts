describe('Accessibility and responsive layout', () => {
  beforeEach(() => cy.visit('/'));

  it('sets document language and a meaningful page title', () => {
    cy.get('html').should('have.attr', 'lang', 'pt-BR');
    cy.title().should('contain', 'Be').and('contain', 'Backend');
  });

  it('keeps a visible keyboard focus indicator', () => {
    cy.get('a.logo').focus().should('have.css', 'outline-style', 'solid');
  });

  it('keeps external links safe', () => {
    cy.get('a[target="_blank"]').each($link => {
      expect(($link.attr('rel') || '').split(/\s+/)).to.include('noopener');
    });
  });

  it('uses the dark theme and its CSS variables', () => {
    cy.get('body').should('have.css', 'background-color').and('not.eq', 'rgb(255, 255, 255)');
    cy.document().then(doc => {
      expect(getComputedStyle(doc.documentElement).getPropertyValue('--neon-blue').trim()).to.not.be.empty;
    });
  });

  it('does not overflow horizontally on mobile', () => {
    cy.viewport(375, 812);
    cy.document().its('documentElement.scrollWidth').then(scrollWidth => {
      cy.window().its('innerWidth').should('be.gte', scrollWidth - 1);
    });
  });
});
