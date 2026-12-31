describe('Content', () => {
  beforeEach(() => cy.visit('/presentation/'));

  it('shows two planned projects with their repositories', () => {
    cy.get('#projects .project').should('have.length', 2).each($card => expect($card.text()).to.contain('Planned'));
    cy.get('#projects a[href="https://github.com/ibtriz/stintlab"]').should('exist');
    cy.get('#projects a[href="https://github.com/ibtriz/LedgerLens"]').should('exist');
  });

  it('expands the technical overview', () => {
    cy.get('#projects details').first().as('details').find('summary').click();
    cy.get('@details').should('have.attr', 'open');
    cy.get('@details').should('contain.text', 'Design decisions');
  });

  it('separates the four toolkit levels', () => {
    cy.get('#toolkit .grid .panel').should('have.length', 4);
    cy.get('#toolkit [data-status]').should('have.length', 4);
  });

  it('links only to the verified profiles, safely', () => {
    cy.get('#contact a').should('have.length', 5).each($a => {
      expect($a.attr('href')).to.match(/^https:\/\//);
      expect($a.attr('rel')).to.contain('noopener');
    });
  });

  [375, 768, 1280].forEach(width => {
    it(`has no horizontal overflow at ${width}px`, () => {
      cy.viewport(width, 812);
      cy.document().then(doc => {
        const tooWide = [...doc.querySelectorAll('body *:not(.sr-only):not(.grid-bg)')]
          .filter(el => el.getBoundingClientRect().right > doc.documentElement.clientWidth + 1);
        expect(tooWide).to.have.length(0);
      });
    });
  });
});
