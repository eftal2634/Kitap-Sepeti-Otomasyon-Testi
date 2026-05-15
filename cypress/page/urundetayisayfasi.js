
class urundetayisayfasi{

 navigateUrl() {
    cy.visit('https://www.kitapsepeti.com/', {
  onBeforeLoad(win) {
    win.google_trackConversion = cy.stub();  // Fonksiyonu stub olarak tanımladık
  }
});
  }

girislinkeposta() {

  
    cy.get('.member-login-btn').should("be.visible").click({ force: true });
}


popupgorunmesi(){
  // Overlay varsa kaldır
  cy.get('body').then($body => {
    if ($body.find('.ccp---nb-interstitial-overlay').length) {
      cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    }
  });
  
  // Şimdi panel görünür olsun diye kontrol et
  cy.get('#header-member-panel-322').should('be.visible');
}


fieldeposta(eposta){
   cy.get('#header-email').should("be.visible").click({ force: true }).type(eposta);
   

    }
fieldsifre(sifre){
    cy.get('#header-password').should("be.visible",{ force: true }).click().type(sifre);
 }


 fieldgirissyap(){


   cy.get('#login-btn-322').should("be.visible",{ force: true }).click();


    }

  urunetikla(){
   cy.get('.ccp---nb-interstitial-overlay').invoke('remove');

   
   cy.get("a[href='/martin-eden-92506']").first().click();



  }
 
    urununadi(){
         cy.contains('Martin Eden')
        .should("be.visible");

    }
 
  urunyazari(){
         cy.contains('Jack London')
        .should("be.visible");

    }
    
  urunyayinevi(){
    cy.contains('İş Bankası Kültür Yayınları')
        .should("be.visible");

  }

   urunfiyat(){
   cy.contains('102,00 ₺')
        .should("be.visible");

   }

urunturu() {
  
  
  cy.contains('Amerikan Edebiyatı')
    .should("be.visible");
    
}

  urunisbn(){
    cy.contains('9786053322122')
        .should("be.visible");

  }

urunsayfasayisi(){
    cy.contains('520')
        .should("be.visible");

  }
urunkagittipi(){
    cy.contains('2. Hamur')
        .should("be.visible");

  }

urunbasimyili(){
    cy.contains('2025')
        .should("be.visible");

  }

 sepeteekle(){
  cy.get('.ccp---nb-interstitial-overlay').invoke('remove');

  cy.get('#addToCartBtn').should("be.visible").click();

 }

 basarilisepeteekleme(){

  cy.get('.t-modal-content').should("be.visible");
 }




































}





export default new urundetayisayfasi();
