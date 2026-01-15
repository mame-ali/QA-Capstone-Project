/// <reference types="cypress" />
import LoginPage from '../../Pages/LoginPage/LoginPage';

describe('Login Module - TC_001..TC_007 (SRS scenarios only)', () => {
  const loginPage = new LoginPage();
  let loginData; // will be loaded from Excel

  before(() => {
    // parse Excel file with login data via the node task we defined
    return cy.task('parseXlsx', { filePath: 'cypress/fixtures/loginData.xlsx' })
      .then((rows) => {
        // rows is an array of objects: header columns become keys
        // Expected Excel columns: testId, username, password
        loginData = rows.reduce((acc, row) => {
          acc[row.testId] = { username: row.username || '', password: row.password || '' };
          return acc;
        }, {});
      });
  });

  beforeEach(() => {
    // navigate to login page for each test
    loginPage.visit();
  });

  it('TC_001: Login with valid username and password', function () {
    const t = loginData['TC_001'];
    cy.login(t.username, t.password);
    // successful login -> dashboard URL contains /dashboard
    cy.url().should('include', '/dashboard');
  });

  it('TC_002: Login with invalid username and valid password', function () {
    const t = loginData['TC_002'];
    cy.login(t.username, t.password);
    loginPage.getErrorMessage().should('contain.text', 'Invalid');
    cy.url().should('include', '/auth/login');
  });

  it('TC_003: Login with valid username and invalid password', function () {
    const t = loginData['TC_003'];
    cy.login(t.username, t.password);
    loginPage.getErrorMessage().should('contain.text', 'Invalid');
    cy.url().should('include', '/auth/login');
  });

  it('TC_004: Login with invalid username and invalid password', function () {
    const t = loginData['TC_004'];
    cy.login(t.username, t.password);
    loginPage.getErrorMessage().should('exist');
    cy.url().should('include', '/auth/login');
  });

//   it('TC_005: Login with empty username and password', function () {
//     const t = loginData['TC_005'];
//     cy.login(t.username, t.password);
//     // some apps show inline message, some show alert; we assert any error exists
//     loginPage.getErrorMessage().should('exist');
//     cy.url().should('include', '/auth/login');
//   });

//   it('TC_006: Login with only username filled, password empty', function () {
//     const t = loginData['TC_006'];
//     cy.login(t.username, t.password);
//     loginPage.getErrorMessage().should('exist');
//     cy.url().should('include', '/auth/login');
//   });

//   it('TC_007: Login with only password filled, username empty', function () {
//     const t = loginData['TC_007'];
//     cy.login(t.username, t.password);
//     loginPage.getErrorMessage().should('exist');
//     cy.url().should('include', '/auth/login');
//   });
it('TC_005: Login with empty username and password', function () {
    const t = loginData['TC_005'];
    cy.login(t.username, t.password);
    loginPage.verifyMandatoryFieldValidation();
    cy.url().should('include', '/auth/login');
  });
  
  it('TC_006: Login with only username filled, password empty', function () {
    const t = loginData['TC_006'];
    cy.login(t.username, t.password);
    loginPage.verifyMandatoryFieldValidation();
    cy.url().should('include', '/auth/login');
  });
  
  it('TC_007: Login with only password filled, username empty', function () {
    const t = loginData['TC_007'];
    cy.login(t.username, t.password);
    loginPage.verifyMandatoryFieldValidation();
    cy.url().should('include', '/auth/login');
  });
  

  afterEach(function () {
    // capture screenshot on failure automatically (Cypress does this in headless)
    // optional: we can explicitely capture a screenshot on failure
    if (this.currentTest.state === 'failed') {
      const name = `failed-${this.currentTest.title}`;
      cy.screenshot(name);
    }
  });

  after(() => {
    // any cleanup - not required for the demo site, but place for deleting test data
    // leave empty to respect SRS (no extra steps)
  });
});
