describe('misafir olarak işleme devam edilebilirlik', () => {
    Cypress.on('uncaught:exception', (err, runnable) => {
  // Belirli hatayı yoksay
  if (err.message.includes('window.google_trackConversion is not a function')) {
    return false; // testi kırma
  }
  return true; // diğer hataları normal şekilde ele al
});


  it('tc01-kullanicinin giris sayfasina yonlendirilebilirligi', () => {
      
    cy.visit('https://www.kitapsepeti.com/');
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('#product-title-5055583231').click();
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('#addToCartBtn').click();
    cy.get('#cart-popup-continue-shopping').click();
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('.active > .fw-bold').should("be.visible");  //kullanici uye girisi sayfasina yonlendirildi.
  })

it('tc02-uye olmadan devam et butonunun bulunabilirligi', () => {

    cy.visit('https://www.kitapsepeti.com/');
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('#product-title-5055583231').click();
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('#addToCartBtn').click();
    cy.get('#cart-popup-continue-shopping').click();
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('.active > .fw-bold').should("be.visible");  //kullanici uye girisi sayfasina yonlendirildi.
    cy.get('#membership-form-131 > .w-100').should("be.visible"); //uye olmadan devam et butonu bulunması
  })
  
  
   it('tc03-uye olmadan devam et butonuna tıklanabilirlik', () => {

    cy.visit('https://www.kitapsepeti.com/');
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('#product-title-5055583231').click();
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('#addToCartBtn').click();
    cy.get('#cart-popup-continue-shopping').click();
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('.active > .fw-bold').should("be.visible");  //kullanici uye girisi sayfasina yonlendirildi.
    cy.get('#membership-form-131 > .w-100').should("be.visible").click(); //uye olmadan devam et butonuna tiklanabilirlik
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');

  })

it('tc04-adres bilgilerinde gerekli alanlarin bulunabilirligi', () => {

    cy.visit('https://www.kitapsepeti.com/');
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('#product-title-5055583231').click();
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('#addToCartBtn').click();
    cy.get('#cart-popup-continue-shopping').click();
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('.active > .fw-bold').should("be.visible");  //kullanici uye girisi sayfasina yonlendirildi.
    cy.get('#membership-form-131 > .w-100').should("be.visible").click(); //uye olmadan devam et butonuna tiklanabilirlik
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('[name="email"]').should("be.visible");
    cy.get('[name="fullname"]').should("be.visible");
    cy.get('[name="city_code"]').should("be.visible");
    cy.get('[name="town"]').should("be.visible");
    cy.get('[name="district"]').should("be.visible");
    cy.get('[name="address"]').should("be.visible");
    cy.get('[name="mobile_phone"]').should("be.visible");

  })
   
  it('tc05-ad soyad yazmadan devam et butonuna basilabilirlik', () => {

    cy.visit('https://www.kitapsepeti.com/');
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('#product-title-5055583231').click();
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('#addToCartBtn').click();
    cy.get('#cart-popup-continue-shopping').click();
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('.active > .fw-bold').should("be.visible");  //kullanici uye girisi sayfasina yonlendirildi.
    cy.get('#membership-form-131 > .w-100').should("be.visible").click(); //uye olmadan devam et butonuna tiklanabilirlik
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('.col-12 > .btn > span').click(); //kırmızı renk olmasına kontrol et unutma

  })


it('tc06-zorunlu alanlarin gecerli bilgilerle doldurulabilirligi', () => {

    cy.visit('https://www.kitapsepeti.com/');
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('#product-title-5055583231').click();
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('#addToCartBtn').click();
    cy.get('#cart-popup-continue-shopping').click();
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('.active > .fw-bold').should("be.visible");  //kullanici uye girisi sayfasina yonlendirildi.
    cy.get('#membership-form-131 > .w-100').should("be.visible").click(); //uye olmadan devam et butonuna tiklanabilirlik
    cy.get('.ccp---nb-interstitial-overlay').invoke('remove');
    cy.get('[name="email"]').click().type('keezz12@gmail.com');
    cy.get('[name="fullname"]').click().type('Deniz Kumsal');
    cy.get('[name="city_code"]').select('Eskişehir');
    cy.get('[name="town_code"]').select('Odunpazarı');
    cy.get('[name="district_code"]').select('BÜYÜKDERE MAH');
   // cy.get('[name="town"]').click().type('Odunpazarı');
   // cy.get('[name="district"]').click().type('Büyükdere')
    cy.get('[name="address"]').click().type('Büyükdere mah.cesmekaya sok.Dorukay Konutları');
    cy.get('[name="mobile_phone"]').click().type('05061141624');
    cy.get('.col-12 > .btn').click();

  })

   











})