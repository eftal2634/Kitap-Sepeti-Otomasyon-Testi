
class Login {

  navigateUrl() {
    cy.visit("https://www.kitapsepeti.com/");
     cy.get('.ccp---nb-interstitial-overlay').invoke('remove');

  }

  girislinkeposta() {
  
    
    cy.get('.d-flex.text-color.member-login-btn').should("be.visible").click();
  }



    fieldeposta(eposta){
     
   cy.get('#header-email').should("be.visible").click().type(eposta);
   

    }
    fieldsifre(sifre){
       
    cy.get('#header-password').should("be.visible").click().type(sifre);
 }

    fieldsifremiunuttum(){

      
    cy.get('.flex-wrap > .text-gray').should("be.visible");

    }

    fieldcheckbox(){

   cy.get('.input-checkbox').should("be.visible");


    }

    

      fieldkayitol(){

      cy.get('#register-btn-322').should("be.visible");


      }


    fieldgirisyap(){

   cy.get('#login-btn-322').should("be.visible");


    }





       fieldgirissyap(){

   cy.get('#login-btn-322').should("be.visible").click();


    }

    clickcarpi(){

      cy.get('#header-header-panel-close > .ti-close').click();
    }



   unuttumsifremi(){

    cy.get('.flex-wrap > .text-gray').click();
   }























    
}

export default new Login();
