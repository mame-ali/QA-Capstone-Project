const { defineConfig } = require('cypress');
const xlsx = require('xlsx');

module.exports = defineConfig({
  projectId: "rdksk6",
  reporter: 'mochawesome',
  rreporterOptions: {
    reportDir: 'Results',
    overwrite: true,
    html: true,
    json: false,
    charts: true,
    reportPageTitle: 'OrangeHRM Automation Test Report',
    embeddedScreenshots: true,
    inlineAssets: true
  },
  e2e: {
    baseUrl: 'https://opensource-demo.orangehrmlive.com',
    specPattern: 'cypress/e2e/**/*.js',
    supportFile: 'cypress/support/e2e.js',
    video: true,
    setupNodeEvents(on, config) {
      // register mochawesome plugin for screenshots + reporter
      require('cypress-mochawesome-reporter/plugin')(on);

      // Task to parse an Excel file. We run this on the Node side using cy.task().
      on('task', {
        parseXlsx({ filePath }) {
          const workbook = xlsx.readFile(filePath);
          const sheetNames = workbook.SheetNames;
          const data = xlsx.utils.sheet_to_json(workbook.Sheets[sheetNames[0]]);
          return data; // returns an array of row objects
        }
      });

      return config;
    },
    retries: {
      runMode: 2,
      openMode: 0
    },
    defaultCommandTimeout: 8000,
    pageLoadTimeout: 20000
  }
});
