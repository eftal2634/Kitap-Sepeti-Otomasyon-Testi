import Login from '../../page/Login';

Cypress.on('uncaught:exception', (err, runnable) => {
  return false
})

describe('Login Olunabilirlik', () => {
  it('tc01_Kullanicinin kitap sepeti uygulamasindaki giriş popupuna erişebilirliği', () => {
    cy.fixture('login').then((expected) => {
      Login.navigateUrl();
      Login.girislinkeposta();     
    });
  });
  
  it('tc02_Giriş sayfasinda bilgi butonlarinin bulunabilirliği', () => {
    cy.fixture('login').then((expected) => {
      Login.navigateUrl();
      Login.girislinkeposta();
      Login.fieldeposta(expected.eposta)
      Login.fieldsifre(expected.sifre)
      Login.fieldsifremiunuttum();
      Login.fieldcheckbox();
      Login.fieldkayitol();
      Login.fieldgirisyap();
    });
  });
  
  it('tc03_Kullanicinin başarili sekilde giriş yapip, anasayfaya yönlendirilebilirliği', () => {
    cy.fixture('login').then((expected) => {
      Login.navigateUrl();
      Login.girislinkeposta();
      Login.fieldeposta(expected.eposta);
      Login.fieldsifre(expected.sifre);
      Login.fieldgirissyap();
      Login.clickcarpi();
    });
  });

it('tc04_Başarili giriş yapan kullanicinin adres sayfasinda bulunabilirliği', () => {
    cy.fixture('login').then((expected) => {
      Login.navigateUrl();
      Login.girislinkeposta();
      Login.fieldeposta(expected.eposta);
      Login.fieldsifre(expected.sifre);
      Login.fieldgirissyap();
    });
  });

it('tc05_Yanliş e-posta bilgisi ile anasayfaya ulaşilabilirlik', () => {
    cy.fixture('login').then((expected) => {
      Login.navigateUrl();
      Login.girislinkeposta();
      Login.fieldeposta(expected.eposta1);
      Login.fieldsifre(expected.sifre);
      Login.fieldgirissyap();
      
      
    });
  });

it('tc06_Yanlis şifre bilgisi ile anasayfaya ulaşilabilirlik', () => {
    cy.fixture('login').then((expected) => {
      Login.navigateUrl();
      Login.girislinkeposta();
      Login.fieldeposta(expected.eposta);
      Login.fieldsifre(expected.sifre1);
      Login.fieldgirissyap();

      
    });
  });

it('tc07_E-posta ve şifre alaninin bos birakilarak anasayfaya ulaşilabilirliği', () => {
    cy.fixture('login').then((expected) => {
      Login.navigateUrl();
      Login.girislinkeposta();
      Login.fieldeposta(expected.eposta2);
      Login.fieldsifre(expected.sifre2);
      Login.fieldgirissyap();
       
    });
  });
  it('tc08_Şifre sifirlama talimatlarinin alinabilirligi', () => {
    cy.fixture('login').then((expected) => {
      Login.navigateUrl();
      Login.girislinkeposta();
      Login.unuttumsifremi();

    });
  });
  });




































