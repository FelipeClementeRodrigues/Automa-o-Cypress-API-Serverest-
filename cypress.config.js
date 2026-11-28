const { defineConfig } = require("cypress");

module.exports = defineConfig({
  reporter: 'cypress-multi-reporters',
  reporterOptions: {  
      reporterEnabled: 'mocha-junit-reporter, cypress-mochawesome-reporter',
      mochaJunitReporterReporterOptions: {
          mochaFile: 'cypress/reports/junit/results.xml'
      },
      cypressMochawesomeReporterReporterOptions: {
         charts: true,
         reportPageTitle: 'Relatório Serverest APII' ,
         embeddedScreenshots: true,  
         saveAllAttempts: false
        }
  }, 
  e2e: {
    baseUrl: 'https://serverest.dev',
    setupNodeEvents(on, config) {
      require('cypress-mochawesome-reporter/plugin')(on)
    },
  },
})
