const sections = ['about', 'journey', 'focus', 'projects', 'toolkit', 'contact'];

describe('Navigation', () => {
  beforeEach(() => cy.visit('/presentation/'));

  it('renders the sections in order, with one link each', () => {
    cy.get('main section').then($s => expect([...$s].map(s => s.id)).to.deep.equal(['home', ...sections]));
    sections.forEach(id => cy.get(`nav a[href="#${id}"]`).should('have.length', 1));
  });

  it('scrolls to the section and marks it as active', () => {
    sections.forEach(id => {
      cy.get(`nav a[href="#${id}"]`).click();
      cy.location('hash').should('eq', `#${id}`);
      cy.get(`nav a[href="#${id}"]`).should('have.attr', 'aria-current', 'location');
    });
  });

  it('makes the calls to action work', () => {
    cy.get('.hero a[href="#projects"]').click();
    cy.location('hash').should('eq', '#projects');
    cy.get('.hero a[href="#contact"]').click();
    cy.location('hash').should('eq', '#contact');
  });

  it('opens, closes and navigates with the mobile menu', () => {
    cy.viewport(375, 812);
    cy.get('nav').should('not.be.visible');
    cy.get('.menu-toggle').click().should('have.attr', 'aria-expanded', 'true');
    cy.get('nav a[href="#projects"]').click();
    cy.location('hash').should('eq', '#projects');
    cy.get('nav').should('not.be.visible');
    cy.get('.menu-toggle').click();
    cy.get('body').type('{esc}');
    cy.get('.menu-toggle').should('have.attr', 'aria-expanded', 'false');
    cy.get('.language').should('be.visible');
  });
});
