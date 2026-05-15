class sepetyonetimkontrolu{



  navigateUrl() {
    cy.visit("https://www.kitapsepeti.com/");
  }

  girislinkeposta() {
    
  cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    
    cy.get('.member-login-btn').click();
  }


   popupgorunmesi(){
  cy.get('#header-login-type-email').should("be.visible");

   }

    fieldeposta(eposta){
   cy.get('#header-email').should("be.visible").click().type(eposta);
   

    }
    fieldsifre(sifre){
    cy.get('#header-password').should("be.visible").click().type(sifre);
 }

    fieldgirissyap(){

   cy.get('#login-btn-322').should("be.visible").click();


    }

   aramakutusutikla(){
      cy.get('[name="q"]').click();
     }

     aramabox(urun) {
     cy.get('[name="q"]')
    .clear()                      // Önce input’u tamamen sil
    .type(urun)                   // Parametredeki değeri yaz
    .should('have.value', urun);   // Aynı değeri doğrula
    }

     arabuton(){

        cy.get('#live-search-btn').click();
     }

buttonsepeteekle(){
    
    
   cy.get('.fw-regular.current-price').should("be.visible").click({ multiple: true });

   }



























}





export default new sepetyonetimkontrolu();
