

import urundetayisayfasi from '../../page/urundetayisayfasi';

Cypress.on('uncaught:exception', (err, runnable) => {
  // Bu kod, Cypress'in testi başarısız kılmasını engeller.
  return false
})

describe('urun detayi sayfasi', () => {


it('tc01_urun ismine tiklayinca detay sayfasina yonlendirilebilirlik', () => {
  

       cy.fixture('urundetayisayfasi').then((expected) => {
       urundetayisayfasi.navigateUrl();
       urundetayisayfasi.girislinkeposta();
       urundetayisayfasi.popupgorunmesi();
       urundetayisayfasi.fieldeposta(expected.eposta);
       urundetayisayfasi.fieldsifre(expected.sifre);
       urundetayisayfasi.fieldgirissyap();
       urundetayisayfasi.urunetikla();
       
      

    });
  });

it('tc02_tiklanan urunde urunun bilgilerinin gorunebilirligi', () => {
  

       cy.fixture('urundetayisayfasi').then((expected) => {
       urundetayisayfasi.navigateUrl();
       urundetayisayfasi.girislinkeposta();
       urundetayisayfasi.popupgorunmesi();
       urundetayisayfasi.fieldeposta(expected.eposta);
       urundetayisayfasi.fieldsifre(expected.sifre);
       urundetayisayfasi.fieldgirissyap();
       urundetayisayfasi.urunetikla();
       urundetayisayfasi.urununadi();
       urundetayisayfasi. urunyazari();
       urundetayisayfasi.urunyayinevi();
       urundetayisayfasi.urunyayinevi();
    });
  });

  it('tc03_urun hakkinda bilgiler bolumunde detay bilgilerin yer alabilirligi', () => {
  

       cy.fixture('urundetayisayfasi').then((expected) => {
       urundetayisayfasi.navigateUrl();
       urundetayisayfasi.girislinkeposta();
       urundetayisayfasi.popupgorunmesi();
       urundetayisayfasi.fieldeposta(expected.eposta);
       urundetayisayfasi.fieldsifre(expected.sifre);
       urundetayisayfasi.fieldgirissyap();
       urundetayisayfasi.urunetikla();
       urundetayisayfasi.urunisbn();
       urundetayisayfasi.urunsayfasayisi();
       urundetayisayfasi.urunkagittipi();
       urundetayisayfasi.urunbasimyili();
    });
  });

it('tc04_sepete ekle butonunun bulunabilirligi', () => {
  

       cy.fixture('urundetayisayfasi').then((expected) => {
       urundetayisayfasi.navigateUrl();
       urundetayisayfasi.girislinkeposta();
       urundetayisayfasi.popupgorunmesi();
       urundetayisayfasi.fieldeposta(expected.eposta);
       urundetayisayfasi.fieldsifre(expected.sifre);
       urundetayisayfasi.fieldgirissyap();
       urundetayisayfasi.urunetikla();
       urundetayisayfasi.sepeteekle();
    });
  });


it('tc05_urun sepete eklenince onay mesajinin ekranda goruntulenebilirligi', () => {
  

       cy.fixture('urundetayisayfasi').then((expected) => {
       urundetayisayfasi.navigateUrl();
       urundetayisayfasi.girislinkeposta();
       urundetayisayfasi.popupgorunmesi();
       urundetayisayfasi.fieldeposta(expected.eposta);
       urundetayisayfasi.fieldsifre(expected.sifre);
       urundetayisayfasi.fieldgirissyap();
     

    });
  });




































  
  });
