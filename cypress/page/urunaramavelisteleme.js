class urunaramavelisteleme {

  navigateUrl() {
    cy.visit("https://www.kitapsepeti.com/");
     cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
   
  }

  girislinkeposta() {
    cy.get('.member-login-btn').click();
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
 
  clickcarpi(){

    cy.get('#header-header-panel-close > .ti-close').click();
  }
  yonlendirmearama(urun){
    cy.get('[name="q"]', { timeout: 10000 }).should("be.visible").click().type(urun);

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
  aramakutusundansilme() {
   cy.get('[name="q"]', { timeout: 10000 })
    .clear()
    .should('have.value', '');
}

  aramabox(urun1) {
    cy.get('[name="q"]')
    .clear()                      // Önce input’u tamamen sil
    .type(urun1)                   // Parametredeki değeri yaz
    .should('have.value', urun1);   // Aynı değeri doğrula
}

     arabuton(){

        cy.get('#live-search-btn').click();
     }

    
    
    sayfadaurun(){

        cy.get('.container secure-block py-3').should('have.length', 0);

    }
    

    aramabox(urun2) {
     cy.get('[name="q"]')
    .clear()                      
    .type(urun2)                   
    .should('have.value', urun2);   
    }

     arabuton(){

     


        cy.get('#live-search-btn').click();
     }

    sayfadaurungorunmesi(){


        

        cy.get('.container secure-block py-3').should('have.length', 0);

    }
    
    urungorseli(){
    cy.get('img').should("be.visible");
     
    }

    urunadi(){
    cy.get('.product-title.text-center').should("be.visible");

    }

    yayineviadi(){
    cy.get('.fw-regular.brand-title').should("be.visible");

    }
   urunfiyati(){
   cy.get('.fw-regular.current-price').should("be.visible");
 }



   buttonsepeteekle(){
    
    
   cy.get('.fw-regular.current-price').should("be.visible").click();

   }


   menusiralama(){
    cy.g

   }
    
   yenideneskiye(){
    cy.contains('yeniden eskiye')
      .should("be.visible");
   }
  

   eskidenyeniye(){
   cy.contains('eskiden yeniye')
      .should("be.visible");

   }
  
   fiyatartan(){

    cy.contains('fiyat artan')
      .should("be.visible");
   }
  
   fiyatazalan(){

   cy.contains('fiyat azalan')
      .should("be.visible");

   }


   filtregorunurlugu(){

    cy.get('.col-12').should("be.visible");

   }

     filtreler(){

  

     }
   
      katagorikarti(){

        cy.get('#menu-18322').click();
  
      }
}

export default new urunaramavelisteleme();
