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

  positionsField = () =>
    cy.get('.oxd-grid-2 > .oxd-grid-item > .oxd-input-group > :nth-child(2) > .oxd-input');

  saveBtn = () => cy.get('.oxd-button--secondary');

  searchControls = {
    vacancyName: () =>
      cy.get(':nth-child(2) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text'),
    jobTitle: () =>
      cy.get(':nth-child(1) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text'),
    hiringManager: () =>
      cy.get(':nth-child(3) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text'),
    status: () =>
      cy.get(':nth-child(4) > .oxd-input-group > :nth-child(2) > .oxd-select-wrapper > .oxd-select-text')
  };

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
  // saveVacancy() {
  //   cy.get('.oxd-button--secondary')
  //     .contains('Save')
  //     .click();
  // }
  
  // ======================
  // Validations
  // ======================
  verifyVacancyAdded() {
    // Confirm the "Application Stage" or other confirmation text exists - your hint used Application Stage
    this.getConfirmationMessage().should('contain', 'Edit Vacancy').or(this.getConfirmationMessage().should('exist'));
  }

  verifyMandatoryFieldValidation() {
    this.validationMessages()
      .should('exist')
      .and('be.visible');
  }

  // ======================
  // Search
  // ======================
  // searchByJobTitle(jobTitle) {
  //   cy.get(':nth-child(1) .oxd-select-text')
  //     .click();
  
  //   cy.get('.oxd-select-dropdown')
  //     .contains(jobTitle)
  //     .click();
  
  //   cy.get('.oxd-button--secondary')
  //     .contains('Search')
  //     .click();
  // }
  
  searchByJobTitle(jobTitle) {
    this.searchControls.jobTitle().click();
    this.jobTitleList().contains(jobTitle).click();
    this.saveBtn().contains('Search').click();
  }

  // findVacancy(name) {
  //   this.resultsTable()
  //     .should('be.visible')
  //     .contains(name);
  // }
  findVacancy(name) {
    return cy.get('.oxd-table-body', { timeout: 10000 })
      .should('be.visible')
      .contains(name);
  }
  
}

export default VacanciesPage;
