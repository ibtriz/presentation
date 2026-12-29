describe('Portfolio smoke tests', () => {
  beforeEach(() => cy.visit('/'));

  it('renders all primary sections in the expected order', () => {
    const ids = ['home', 'about', 'journey', 'projects', 'expertise', 'exploring', 'achievements', 'contact'];
    ids.forEach(id => cy.get(`#${id}`).should('exist'));
    const positions: number[] = [];
    ids.forEach(id => {
      cy.get(`#${id}`).then($section => positions.push($section[0].getBoundingClientRect().top + window.scrollY));
    });
    cy.then(() => {
      for (let index = 1; index < positions.length; index++) expect(positions[index]).to.be.greaterThan(positions[index - 1]);
    });
  });

  it('shows project cards with an honest planning status', () => {
    cy.get('#projects .project').should('have.length', 2);
    cy.get('#projects').should('contain.text', 'StintLab').and('contain.text', 'LedgerLens').and('contain.text', 'PLANNING');
  });

  it('renders the footer', () => {
    cy.get('footer').should('contain.text', 'ibtriz.exe').and('contain.text', 'Experiência do cliente');
  });

  it('has no horizontal overflow at desktop and mobile widths', () => {
    [1280, 768, 375].forEach(width => {
      cy.viewport(width, 812);
      cy.document().its('documentElement.scrollWidth').then(scrollWidth => {
        cy.window().its('innerWidth').should('be.gte', scrollWidth - 1);
      });
    });
  });
});
