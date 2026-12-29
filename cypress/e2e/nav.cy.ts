describe('Navigation and language selector', () => {
  beforeEach(() => cy.visit('/'));

  it('renders navigation links for every portfolio section', () => {
    const sections = ['about', 'journey', 'projects', 'expertise', 'exploring', 'achievements', 'contact'];
    sections.forEach(section => {
      cy.get(`header nav a[href="#${section}"]`).should('have.length', 1);
      cy.get(`#${section}`).should('exist');
    });
  });

  it('navigates to the selected section', () => {
    cy.get('header nav a[href="#projects"]').click();
    cy.location('hash').should('eq', '#projects');
  });

  it('switches between Portuguese and English', () => {
    cy.get('html').should('have.attr', 'lang', 'pt-BR');
    cy.get('.language button[aria-label="English"]').click();
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.get('header nav').should('contain.text', 'about').and('contain.text', 'projects');
    cy.get('.language button[aria-label="Português"]').click();
    cy.get('html').should('have.attr', 'lang', 'pt-BR');
    cy.get('header nav').should('contain.text', 'sobre').and('contain.text', 'projetos');
  });

  it('persists the selected language after reload', () => {
    cy.get('.language button[aria-label="English"]').click();
    cy.reload();
    cy.get('html').should('have.attr', 'lang', 'en');
    cy.get('#about').should('contain.text', 'My journey in technology');
  });

  it('keeps navigation available on mobile', () => {
    cy.viewport(375, 812);
    cy.get('header nav').should('be.visible');
    cy.get('.language').should('be.visible');
  });
});
