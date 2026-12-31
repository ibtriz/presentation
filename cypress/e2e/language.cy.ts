describe('Language', () => {
  beforeEach(() => cy.visit('/presentation/'));

  it('shows English on first access', () => {
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.title().should('eq', 'Beatriz Francelino · Software Engineer · Backend Java & Data');
    cy.get('.hero .statement').should('contain.text', 'Thinking in systems');
  });

  it('translates every section and metadata to Portuguese and back', () => {
    const headings = () => cy.get('main h2').then($h => [...$h].map(h => h.textContent));
    headings().then(english => {
      cy.get('.language button[aria-label="Português"]').click();
      cy.get('html').should('have.attr', 'lang', 'pt-BR');
      cy.title().should('contain', 'Engenheira de Software');
      cy.get('meta[name="description"]').should('have.attr', 'content').and('contain', 'Portfólio');
      cy.get('.hero .statement').should('contain.text', 'Pensando em sistemas');
      cy.get('#projects').should('contain.text', 'Planejado');
      cy.get('footer').should('contain.text', 'Backend Java & Dados');
      headings().should(portuguese => portuguese.forEach((text, i) => expect(text).not.to.eq(english[i])));
      cy.get('.language button[aria-label="English"]').click();
      headings().should('deep.equal', english);
    });
  });

  it('persists the choice after reload', () => {
    cy.get('.language button[aria-label="Português"]').click();
    cy.reload();
    cy.get('html').should('have.attr', 'lang', 'pt-BR');
  });
});
