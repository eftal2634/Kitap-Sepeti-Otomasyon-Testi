const { defineConfig } = require("cypress");

module.exports = defineConfig({
  e2e: {
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on);
      return config;
    },
    reporter: 'cypress-mochawesome-reporter',
    reporterOptions: {
      reportDir: 'cypress/reports',   // raporların kaydedileceği klasör
      overwrite: false,               // eskileri silme
      html: false,                    // tek raporda html oluşturmak için false
      json: true                      // her test için json oluştur
    }
  }
});
