describe('odeme ve siparis onayi', () => {

  // Belirli hatayı yoksay (google_trackConversion)
  Cypress.on('uncaught:exception', (err, runnable) => {
    if (err.message.includes('window.google_trackConversion is not a function')) {
      return false;
    }
    return true;
  });

  beforeEach(() => {
    // Ortak ön adımlar: siteye git, login ol, ürünü sepete ekle
    cy.visit('https://www.kitapsepeti.com/');
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('.d-flex.text-color.member-login-btn').should("be.visible").click();
    cy.get("#header-email").type("kudeniz.111@gmail.com");
    cy.get("#header-password").type("Kudeniz.11111");
    cy.get('#login-btn-322').click();
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get("#product-title-5055583231").should("be.visible").click({ force: true });
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('#addToCartBtn').should("be.visible").click();
    cy.get('#cart-popup-continue-shopping').click();
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
  });

  it('tc01 - Adres bilgileri sayfasina yönlendirilebilirlik', () => {
    cy.get('.col-7 > .btn > span').click();
    cy.url().should('include', '/odeme');
  });

  it('tc02 - Kargo secenekleri görüntülenebilir olmalı', () => {
    cy.get('.col-7 > .btn > span').click();
    cy.contains('PTT Kargo').should("be.visible");
    cy.contains('DHL').should("be.visible");
  });

  it('tc03 - PTT Kargo default seçili olmalı', () => {
    cy.get('.col-7 > .btn > span').click();
    cy.get('input[type="radio"][value="Ptt Kargo"]').should('be.checked');
  });

  it('tc04 - Promosyon alanı görünür olmalı', () => {
    cy.get('.col-7 > .btn > span').click();
    cy.get('.css-gxyldq-MarkUpWrapper-MarkUpWrapper > img').should("be.visible");
    cy.get('.css-e5xcfk-MarkUpWrapper > span').should("be.visible");
  });

  it('tc05 - Ödeme alanı form elemanları görünür olmalı', () => {
    cy.get('.col-7 > .btn > span').click();
    cy.get('.css-e5xcfk-MarkUpWrapper > span').click();
    cy.get('[name="cardHolderName"]').should("be.visible");
    cy.get('#ccnumber').should("be.visible");
    cy.get('#ccexp').should("be.visible");
    cy.get('#cccvc').should("be.visible");
  });

  it('tc06 - Kredi kartı bilgileri girilebilir olmalı', () => {
    cy.get('.col-7 > .btn > span').click();
    cy.get('.css-e5xcfk-MarkUpWrapper > span').click();
    cy.get('[name="cardHolderName"]').type("Ezel Kutlu");
    cy.get('#ccnumber').type('4039980049849979');
    cy.get('#ccexp').type("06/2027");
    cy.get('#cccvc').type(281);
  });

  it('tc07 - (AC07 içeriği belirtilmemiş)', () => {
    // AC07 test içeriği yok — buraya eklersen tamamlarım
  });

  it('tc08 - Sipariş özeti görünür olmalı', () => {
    cy.get('.col-7 > .btn > span').click();
    cy.get('.order-rightbar-sticky').should("be.visible");
  });

});
