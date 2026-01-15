/// <reference types="cypress" />

import VacanciesPage from '../../Pages/VacancyPage/VacancyPage';
import LoginPage from '../../Pages/LoginPage/LoginPage';

describe('Recruitment - Vacancies (SRS scenarios only)', () => {

  const vacancies = new VacanciesPage();
  const loginPage = new LoginPage();
  let vacancyData;

  // ======================
  // Load test data (Excel)
  // ======================
  before(() => {
    return cy.task('parseXlsx', { filePath: 'cypress/fixtures/vacancies.xlsx' })
      .then((rows) => {
        // Expected columns:
        // name | jobTitle | hiringManager | positions | description
        vacancyData = rows[0];
      });
  });

  // ======================
  // Login before each test
  // ======================
  beforeEach(() => {
    cy.login('Admin', 'admin123');
  });

  // ======================
  // VAC_01 – Add New Vacancy
  // ======================
  it.only('VAC_01 - Add New Vacancy (Happy Path)', () => {

    vacancies.openVacanciesPage();
    vacancies.clickAddVacancy();

    vacancies.fillVacancyForm({
      name: vacancyData.name,
      jobTitle: vacancyData.jobTitle,
      hiringManager: vacancyData.hiringManager,
      positions: vacancyData.positions,
      description: vacancyData.description 
    });

    vacancies.saveVacancy();

    // Verify vacancy appears in list
    // vacancies.findVacancy(vacancyData.name).should('exist');
    vacancies.getConfirmationMessage().should('be.visible')
    .and('contain.text', 'Edit Vacancy');
   
  });

  // ======================
  // VAC_02 – Mandatory Field Validation
  // ======================
  it('VAC_02 - Mandatory Field Validation (Vacancy)', () => {

    vacancies.openVacanciesPage();
    vacancies.clickAddVacancy();

    // Do NOT fill mandatory fields
    vacancies.saveVacancy();

    // Assert required field validation appears
    vacancies.verifyMandatoryFieldValidation();
  });

  // ======================
  // VAC_03 – Search Vacancies (Filters)
  // ======================
  it('VAC_03 - Search Vacancies by Job Title', () => {

    vacancies.openVacanciesPage();

    vacancies.searchByJobTitle(vacancyData.jobTitle);

    // Verify search result
    vacancies.findVacancy(vacancyData.name).should('exist');
  });

});
