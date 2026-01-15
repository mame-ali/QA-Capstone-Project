/// <reference types="cypress" />
import CandidatesPage from '../../Pages/CandidatePage/CandidatePage';
import LoginPage from '../../Pages/LoginPage/LoginPage';

describe('Recruitment - Candidates (SRS scenarios only)', () => {
  const candidates = new CandidatesPage();
  const loginPage = new LoginPage();
  let candidateData;

  before(() => {
    // load candidate test data from Excel
    return cy.task('parseXlsx', { filePath: 'cypress/fixtures/candidates.xlsx' })
      .then((rows) => {
        // expecting a single row for happy path - use header columns: firstName,lastName,email,jobTitle,hiringManager,applicationDate
        candidateData = rows[0];
      });
  });

  beforeEach(() => {
    // login as admin before each candidate test
    const loginCreds = { username: 'Admin', password: 'admin123' };
    cy.login(loginCreds.username, loginCreds.password);
  });



it('CAN_01 - Add New Candidate (Happy Path)', function () {
    candidates.openCandidatesMenu();
    candidates.clickAddCandidate();
  
    candidates.fillCandidateForm({
      firstName: candidateData.firstName,
      middleName: candidateData.middleName || '',
      lastName: candidateData.lastName,
      email: candidateData.email,
      contactNumber: candidateData.contactNumber || '',
      keywords: 'automation test'
    });
  
    candidates.saveCandidate();
  
    candidates.getConfirmationMessage()
      .should('be.visible')
      .and('contain.text', 'Application Stage');
  });
  

  it('CAN_02 - Mandatory Field Validation (Candidates)', function () {
    candidates.openCandidatesMenu();
    candidates.clickAddCandidate();
    // leave mandatory fields empty and save
    candidates.saveCandidate();
    candidates.verifyMandatoryFieldValidation();
  });

  it('CAN_03 - Search Candidates by Status filter', function () {
    candidates.openCandidatesMenu();
  
    const status = 'Application Initiated';
  
    candidates.searchCandidateByStatus(status);
  
    candidates.verifyResultsByStatus(status);
  });
  
});
