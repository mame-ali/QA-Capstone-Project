class VacanciesPage {

  // ======================
  // Locators (renamed slightly)
  // ======================
  addVacancyBtn = () => cy.get('.orangehrm-header-container > .oxd-button');

  vacancyNameField = () =>
    cy.get('.oxd-form > :nth-child(1) > :nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-input')

  jobTitleSelect = () => cy.get('.oxd-select-text');
  jobTitleList = () => cy.get('.oxd-select-dropdown');

  descriptionField = () => cy.get('.oxd-textarea');

  hiringManagerField = () => cy.get('.oxd-autocomplete-text-input > input');
  hiringManagerList = () => cy.get('.oxd-autocomplete-dropdown');
  hiringManagerDropdown=()=>cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text-input')

  positionsField = () =>
    cy.get('.oxd-grid-2 > .oxd-grid-item > .oxd-input-group > :nth-child(2) > .oxd-input');

  saveBtn = () => cy.get('.oxd-button--secondary');

  searchByHiringManager= () => cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text')


  resultsTable = () => cy.get('.oxd-table');
  getConfirmationMessage() { return cy.get('.orangehrm-card-container > .oxd-text--h6'); }

  // ======================
  // Navigation
  // ======================
  openVacanciesPage() {
    cy.contains('span', 'Recruitment').click();
    cy.contains('a', 'Vacancies').click();
    this.addVacancyBtn().should('be.visible');
  }

  clickAddVacancy() {
    this.addVacancyBtn().click();
    this.vacancyNameField().should('be.visible');
  }

  // ======================
  // Actions
  // ======================
  fillVacancyForm({ name, jobTitle, hiringManager, positions, description }) {

    if (name) {
      this.vacancyNameField()
        .should('be.visible')
        .clear()
        .type(name);
    }
  
    if (jobTitle) {
      this.jobTitleSelect()
        .should('be.visible')
        .click();
  
      this.jobTitleList()
        .should('be.visible')
        .contains(jobTitle)
        .click();
    }
  
    if (hiringManager) {
      this.hiringManagerField()
        .should('be.visible')
        .clear()
        .type(hiringManager);
        cy.wait(2000); // wait for autocomplete options to load
  
      this.hiringManagerList()
        .should('be.visible')
        .find('.oxd-autocomplete-option')
        .first()
        .click();
    }
  
    if (positions) {
      this.positionsField().clear().type(positions);
    }
  
    if (description) {
      this.descriptionField().clear().type(description);
    }
  }
  
  
  

  saveVacancy() {
    this.saveBtn().click();
    cy.wait(2000);
  }

  
  // ======================
  // Validations
  // ======================
  verifyVacancyAdded() {
    // Confirm the "Application Stage" or other confirmation text exists - your hint used Application Stage
    this.getConfirmationMessage().should('contain', 'Edit Vacancy').or(this.getConfirmationMessage().should('exist'));
  }


  
  // Search helpers
  verifyMandatoryFieldValidation() {
    cy.get('.oxd-input-field-error-message')
      .should('exist')
      .and('be.visible')
      .each(($el) => {
        cy.wrap($el).should('contain.text', 'Required');
      });
  }
  
  searchByHiringManager() {
    // Open Hiring Manager dropdown
    this.hiringManagerDropdown()
      .should('be.visible')
      .click();
  
    // Select a real manager (skip "-- Select --")
    cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text > .oxd-select-text--after > .oxd-icon')
      .should('be.visible')
      .find('.oxd-select-option')
      .not(':contains("-- Select --")')
      .first()
      .click();
  
    // Click Search
    this.saveBtn()
      .contains('Search')
      .should('be.visible')
      .click();
  }
  
  // verifySearchResultsExist() {
  //   cy.get('.oxd-table-body', { timeout: 10000 })
  //     .should('be.visible')
  //     .find('.oxd-table-row')
  //     .should('have.length.greaterThan', 0);
  // }
  verifySearchResultsExist() {
    cy.get('.oxd-table-body', { timeout: 10000 })
      .should('be.visible')
      .find('.oxd-table-row')
      .its('length')
      .should('be.gt', 0);
  }
  
  
  
  
  
}

export default VacanciesPage;
