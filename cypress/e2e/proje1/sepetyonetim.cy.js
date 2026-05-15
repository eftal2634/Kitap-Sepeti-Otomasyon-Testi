// <reference types="cypress" />

// Google Ads kaynaklı beklenmedik hataları yok say
Cypress.on('uncaught:exception', (err) => {
  if (err.message.includes('google_trackConversion')) {
    return false;
  }
});

describe('US04 – Sepet Yönetimi ve Kontrolü', () => {

  beforeEach(() => {

    cy.visit('https://www.kitapsepeti.com/');
    cy.get('body').then(($body) => {
    if ($body.find('.ccp---nb-interstitial-overlay').length > 0) {
      cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    }
  });
    cy.get('.d-flex.text-color.member-login-btn').should("be.visible").click();
    cy.get("#header-email").click().type("kudeniz.111@gmail.com");
    cy.get("#header-password").click().type("Kudeniz.11111");
    cy.get('#header-account > .custom-user').click({ force: true });
  });

  it('tc01 urunu sepete at ve Sepete erişim sagla', () => {
    cy.get('body').then(($body) => {
    if ($body.find('.ccp---nb-interstitial-overlay').length > 0) {
      cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    }
  });
   
    cy.get("#product-title-5055583231").should("be.visible").click({ force: true });
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('#addToCartBtn').click();
    cy.get('#cart-popup-go-cart').click();

    
cy.get('.ccp---nb-interstitial-overlay').invoke('remove');

   cy.get('.block-title > span').should("be.visible");

  it('tc1.1 Ürün toplamı ile genel toplam eşit değil', () => {
  cy.get('.col-4 > .d-none').invoke('uruntoplam').then((uruntoplam) => {
  cy.get('.fw-bold > .pr-0').invoke('geneltoplam').then((geneltoplam) => {
      expect(uruntoplam.trim()).not.to.equal(geneltoplam.trim());
    });
  });
});


cy.contains('Beyaz Leke 2 - Özgürlük')
    cy.contains('Aslı Arslan')
    cy.contains('İndigo Kitap')
    cy.contains('317,40 TL')
    cy.contains('529,00 TL')
    cy.contains('1')
    cy.contains('317,40 TL')  
  });

  
it('tc03  Sepet + Kargo = Genel Toplam olmalı', () => {
    const sepet = 317.40
    const kargo = 59.99
    const genel = 377.39

    expect(sepet + kargo).to.eq(genel)
  })
  

  it('tc04 Adet artırıldığında adet ve fiyatlar güncellenmeli', () => {
    // 1. Başlangıç adetini kontrol et (örnekte 2 olarak görünüyor)
   
   cy.get('#qtyHeaderCart5055580').should('have.text', '2');


  
    // 2. Ürün fiyatını kontrol et (tek ürün için)
    cy.get('.price-sell > strong')// "343,85 TL"
      .invoke('text')
      .then((text) => {
        const fiyat = parseFloat(text.replace(',', '.').replace(' TL', ''));
        
        // 3. '+' butonuna tıkla
        cy.get('.ti-plus').click();

        // 4. Yeni adet değeri 3 olmalı
        

        // 5. Ürün fiyatı 343,85 TL × 3 = 1031,55 TL olmalı
        const yeniFiyat = (fiyat * 3).toFixed(2).replace('.', ',');

       cy.get('.fw-black > .text-right').should('contain', `${yeniFiyat} TL`);

        // 6. Genel toplam güncellenmeli
        cy.get('.fw-bold > .text-right').should('contain', `${yeniFiyat} TL`);
      });
  });

  
it('tc05  Sil ikonuna tiklanabilirlik', () => {
  cy.get('a.cart-item-delete[data-pid="1"]').click({ force: true });//hata veriyor bu satır



  cy.contains('Silmek istediğinize emin misiniz?').should("be.visible");

 cy.get('.t-popconfirm-buttons > .btn-light').click({ force: true });
    
  })


it('tc06 sepeti temizle butonuna tiklanabilirlik', () => {
  
    cy.get('.btn btn-sm btn-light border-light text-body d-flex align-items-center').should("be.visible").click();
  })


it('tc07 Sepet boş olduğunda doğru mesaj ve buton görüntülenmeli', () => {
    it('Sepet boş olduğunda doğru mesaj ve buton görünmeli', () => {
    // 1. Sepet sayfasına git
    cy.visit('/sepet'); // URL'yi projenize göre güncelleyin

    // 2. Sayfanın yüklenmesini bekle (isteğe bağlı ama faydalı)
    cy.wait(1000); // geçici bir bekleme süresi

    // 3. Mesajın sayfada görünüp görünmediğini kontrol et
    cy.contains('Sepetinizde Ürün Bulunmamaktadır', { timeout: 10000 })
      .should("be.visible");

    // 4. "Alışverişe Devam Et" butonunun görünür olduğunu kontrol et
    cy.contains('Alışverişe Devam Et')
      .should("be.visible");
  });
  });

it('tc08  Satın alma butonuna tiklanabilirlik', () => {
  
    
cy.get('[aria-label="4 / 19"] > .bg-white > .product-detail-card > .p-1 > .product-price-wrapper > .fw-regular > .product-price').click({ force: true });

    cy.get('#cart-popup-continue-shopping').should("be.visible").click();
    
  })

it('tc09 urun detay ', () => {
   
   cy.get("a[href='/martin-eden-92506']").first().click({ force: true });
   cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
   cy.get('#addToCartBtn').click();
   cy.get('#cart-popup-go-cart').click();
  })

it('tc10', () => {
   
   cy.get('[aria-label="4 / 19"] > .bg-white > .product-detail-card > .p-1 > .product-price-wrapper > .fw-regular').click({ force: true });
   cy.get('a.w-100.btn').click().should("be.visible").click({ force: true });
   cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
  })
});
