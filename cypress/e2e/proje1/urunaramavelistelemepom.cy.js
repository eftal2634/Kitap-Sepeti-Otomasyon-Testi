import urunaramavelisteleme from '../../page/urunaramavelisteleme';
Cypress.on('uncaught:exception', (err, runnable) => {
  // Bu kod, Cypress'in testi başarısız kılmasını engeller.
  return false
})

describe('urun arama ve listeleme', () => {

it('tc01_Geçerli ve sistemde bulunan ürün adi ile arama yapilabilirlik', () => {
    cy.fixture('urunaramavelisteleme').then((expected) => {
       urunaramavelisteleme.navigateUrl();
       urunaramavelisteleme.girislinkeposta();
       
       urunaramavelisteleme.fieldeposta(expected.eposta);
       urunaramavelisteleme.fieldsifre(expected.sifre);
       urunaramavelisteleme.fieldgirissyap();
       urunaramavelisteleme.clickcarpi();
      urunaramavelisteleme.aramabox(expected.urun);
      urunaramavelisteleme.arabuton();
    });
  });

  it('tc02_Arama yapilinca,arama sayfasinin,ürünlerin yüklenebilirliği ve arama kutusunda silinebilirliği', () => {
    cy.fixture('urunaramavelisteleme').then((expected) => {
      urunaramavelisteleme.navigateUrl();
      urunaramavelisteleme.girislinkeposta();
      urunaramavelisteleme.fieldeposta(expected.eposta);
      urunaramavelisteleme.fieldsifre(expected.sifre);
      urunaramavelisteleme.fieldgirissyap();
      urunaramavelisteleme.clickcarpi();
      urunaramavelisteleme.yonlendirmearama(expected.urun);
      urunaramavelisteleme.aramakutusutikla();
      urunaramavelisteleme.aramabox(expected.urun);
      urunaramavelisteleme.arabuton();
      urunaramavelisteleme.aramakutusundansilme();
    });
  });

  it('tc03_Geçersiz arama yapilabilirlik (Sistemde Olmayan Ürün Adi ile Arama', () => {
    cy.fixture('urunaramavelisteleme').then((expected) => {
       urunaramavelisteleme.navigateUrl();
       urunaramavelisteleme.girislinkeposta();
       urunaramavelisteleme.fieldeposta(expected.eposta);
       urunaramavelisteleme.fieldsifre(expected.sifre);
       urunaramavelisteleme.fieldgirissyap();
       urunaramavelisteleme.clickcarpi();
       urunaramavelisteleme.aramabox(expected.urun1);
       urunaramavelisteleme.arabuton();
       urunaramavelisteleme.sayfadaurun();

    });
  });

 it('tc04_Ürün kartindaki bilgilerin doğrulanabilirliği', () => {
    cy.fixture('urunaramavelisteleme').then((expected) => {
       urunaramavelisteleme.navigateUrl();
       urunaramavelisteleme.girislinkeposta(); 
       urunaramavelisteleme.fieldeposta(expected.eposta);
       urunaramavelisteleme.fieldsifre(expected.sifre);
       urunaramavelisteleme.fieldgirissyap();
       urunaramavelisteleme.clickcarpi();
       urunaramavelisteleme.aramabox(expected.urun2);
       urunaramavelisteleme.arabuton();
       urunaramavelisteleme.sayfadaurungorunmesi();
       urunaramavelisteleme.urungorseli();
       urunaramavelisteleme.urunadi();
       urunaramavelisteleme.yayineviadi();
       urunaramavelisteleme.urunfiyati();
    });
  });

  it('tc05_Sepete Ekle butonunun hover ile görünebilirliği', () => {
    cy.fixture('urunaramavelisteleme').then((expected) => {
       urunaramavelisteleme.navigateUrl();
       urunaramavelisteleme.girislinkeposta();
       urunaramavelisteleme.fieldeposta(expected.eposta);
       urunaramavelisteleme.fieldsifre(expected.sifre);
       urunaramavelisteleme.fieldgirissyap();
       urunaramavelisteleme.clickcarpi();
       urunaramavelisteleme.aramabox(expected.urun3);
       urunaramavelisteleme.arabuton();
       urunaramavelisteleme.sayfadaurungorunmesi();
       urunaramavelisteleme.buttonsepeteekle();
    });
  });

  it('tc06_Siralama seçeneklerinin doğrulanabilirliği', () => {
    cy.fixture('urunaramavelisteleme').then((expected) => {
      urunaramavelisteleme.navigateUrl();
      urunaramavelisteleme.girislinkeposta();
      urunaramavelisteleme.fieldeposta(expected.eposta);
      urunaramavelisteleme.fieldsifre(expected.sifre);
      urunaramavelisteleme.fieldgirissyap();
      urunaramavelisteleme.clickcarpi();
      urunaramavelisteleme.aramabox(expected.urun2);
      urunaramavelisteleme.arabuton();
      urunaramavelisteleme.sayfadaurungorunmesi();
      urunaramavelisteleme.menusiralama();
      urunaramavelisteleme.yenideneskiye();
      urunaramavelisteleme.eskidenyeniye();
      urunaramavelisteleme. fiyatartan();
      urunaramavelisteleme.fiyatazalan();

    });
  });

    it('tc07_Filtreleme menüsünün kullanilabilirliği', () => {
    cy.fixture('urunaramavelisteleme').then((expected) => {
       urunaramavelisteleme.navigateUrl();
       urunaramavelisteleme.girislinkeposta(); 
       urunaramavelisteleme.fieldeposta(expected.eposta);
       urunaramavelisteleme.fieldsifre(expected.sifre);
       urunaramavelisteleme.fieldgirissyap();
       urunaramavelisteleme.clickcarpi();
       urunaramavelisteleme.aramabox(expected.urun2);
       urunaramavelisteleme.arabuton();
       urunaramavelisteleme.sayfadaurungorunmesi();
       urunaramavelisteleme.filtregorunurlugu();
       urunaramavelisteleme.filtreler();
    });
  });

    it('tc08_Kategori kartina tiklanabilirliği ile ürün seçebilirliği', () => {
    cy.fixture('urunaramavelisteleme').then((expected) => {
      urunaramavelisteleme.navigateUrl();
      urunaramavelisteleme.girislinkeposta();
      urunaramavelisteleme.fieldeposta(expected.eposta);
      urunaramavelisteleme.fieldsifre(expected.sifre);
      urunaramavelisteleme.fieldgirissyap();
      urunaramavelisteleme.clickcarpi();
      urunaramavelisteleme.katagorikarti();
    });
  });
});
