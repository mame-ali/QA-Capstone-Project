// ***********************************************************
// This example support/e2e.js is processed and
// loaded automatically before your test files.
//
// This is a great place to put global configuration and
// behavior that modifies Cypress.
//
// You can change the location of this file or turn off
// automatically serving support files with the
// 'supportFile' configuration option.
//
// You can read more here:
// https://on.cypress.io/configuration
// ***********************************************************

// Import commands.js using ES2015 syntax:
import './commands'
// support/e2e.js
import 'cypress-mochawesome-reporter/register';

// prevent test failures from unexpected JS errors in app (optional)
Cypress.on('uncaught:exception', (err) => {
  // ignore errors coming from the AUT that are unrelated to our tests
  // returning false prevents Cypress from failing the test because of the exception
  return false;
});
