// cypress/Pages/CandidatePage/CandidatePage.js

class CandidatesPage {
    // Locators
    getAddCandidateButton() { return cy.get('.orangehrm-header-container > .oxd-button'); }
    getFirstNameField() { return cy.get('.--name-grouped-field > :nth-child(1) > :nth-child(2) > .oxd-input'); }
    getMiddleNameField() { return cy.get(':nth-child(2) > :nth-child(2) > .oxd-input'); }
    getLastNameField() { return cy.get(':nth-child(3) > :nth-child(2) > .oxd-input'); }
    getEmailField() { return cy.get(':nth-child(3) > .oxd-grid-3 > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input'); }
    getContactField() { return cy.get('.oxd-grid-3 > :nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-input'); }
    getKeyWordsField() { return cy.get('.orangehrm-save-candidate-page-full-width > .oxd-input-group > :nth-child(2) > .oxd-input'); }
    getCheckBox() { return cy.get('input[type="checkbox"]'); }
    getSaveButton() { return cy.get('.oxd-button--secondary'); }
  
    getErrorMessage() { return cy.get('.error-message'); }
    getSearchFieldByName() { return cy.get('.oxd-autocomplete-text-input > input'); }
    getSearchButton() { return cy.get('.oxd-form-actions > .oxd-button--secondary'); }
    getCandidateStatusDropdownBtn() { return cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text'); }
    getStatusDropDown() { return cy.get('.oxd-select-dropdown'); }
    getConfirmationMessage() { return cy.get('.oxd-form > .oxd-text--h6'); }
  
    // Navigation
    openCandidatesMenu() {
      // click Recruitment → Candidates and wait for candidate list to load
      cy.contains('span', 'Recruitment').click();
      cy.contains('a', 'Candidates').click();
      // wait for "Add" button to appear as a sign the page loaded
      this.getAddCandidateButton().should('be.visible');
    }
  
    // Actions
    clickAddCandidate() {
      this.getAddCandidateButton().click();
      // Wait for first name field to appear on Add Candidate page
      this.getFirstNameField().should('be.visible');
    }
  
    // candidate: { firstName, middleName, lastName, email, contactNumber }
    fillCandidateForm(candidate) {
      // Use the robust locators you provided
      if (candidate.firstName) {
        this.getFirstNameField().clear().type(candidate.firstName);
      }
      if (candidate.middleName) {
        this.getMiddleNameField().clear().type(candidate.middleName);
      }
      if (candidate.lastName) {
        this.getLastNameField().clear().type(candidate.lastName);
      }
      // Email field sometimes loads slightly later - wait for it
      this.getEmailField().should('exist').and('be.visible').clear().type(candidate.email);
  
      if (candidate.contactNumber) {
        this.getContactField().clear().type(candidate.contactNumber);
      }
  
      // fill keywords (optional)
      if (candidate.keywords) {
        this.getKeyWordsField().clear().type(candidate.keywords);
      }
  
      // check resume checkbox or similar if required
      // If the checkbox exists, use force to ensure it's checked (some UIs hide it)
      this.getCheckBox().then(($cb) => {
        if ($cb.length) {
          cy.wrap($cb).check({ force: true });
        }
      });
    }
  
    saveCandidate() {
      this.getSaveButton().click();
      // wait for a confirmation message or redirect back to candidates list
      // the confirmation may take a second - wait for either confirmation or list
      cy.wait(500); // small wait to let UI process
    }
  
    verifyCandidateAdded() {
      // Confirm the "Application Stage" or other confirmation text exists - your hint used Application Stage
      this.getConfirmationMessage().should('contain', 'Application Stage').or(this.getConfirmationMessage().should('exist'));
    }
  
    verifyMandatoryFieldValidation() {
      // use your verify pattern
      cy.get('.--name-grouped-field > :nth-child(1) > .oxd-text, .--name-grouped-field > :nth-child(2) > .oxd-text, .--name-grouped-field > :nth-child(3) > .oxd-text')
        .each(($el) => cy.wrap($el).should('contain', 'Required'));
      cy.contains('Required', { timeout: 60000 }).should('be.visible');
    }
  
    // Search helpers
    // searchCandidateByName(name) {
    //   this.getSearchFieldByName().should('be.visible').clear().type(name).type('{enter}');
    //   // optional: click Search if button is available
    //   this.getSearchButton().click();
    // }
  
    // searchCandidateByStatus(status) {
    //   this.getCandidateStatusDropdownBtn().click();
    //   this.getStatusDropDown().contains(status).click();
    //   this.getSearchButton().click();
    // }
    searchCandidateByStatus(status) {
        this.getCandidateStatusDropdownBtn()
          .should('be.visible')
          .click();
      
        this.getStatusDropDown()
          .contains(status)
          .click();
      
        this.getSearchButton()
          .should('be.visible')
          .click();
      }
      verifyResultsByStatus(status) {
        cy.get('.oxd-table-body', { timeout: 10000 })
          .should('be.visible')
          .find('.oxd-table-row')
          .each(($row) => {
            cy.wrap($row).should('contain', status);
          });
      }
      
      
  }
  
  export default CandidatesPage;
  