// pages/LoginPage.js
class LoginPage {
    visit() {
      // visit the login route relative to baseUrl
      cy.visit('https://opensource-demo.orangehrmlive.com/');
    }
  
    usernameInput() {
      return cy.get('input[name="username"]');
    }
    passwordInput() {
      return cy.get('input[name="password"]');
    }
    submitButton() {
      return cy.get('button[type="submit"]');
    }
  
    login(username, password) {
        // username
        if (username && username.trim() !== '') {
          this.usernameInput().clear().type(username);
        }
      
        // password
        if (password && password.trim() !== '') {
          this.passwordInput().clear().type(password);
        }
      
        this.submitButton().click();
      }
      
  
    getErrorMessage() {
      // OrangeHRM shows an alert message with class .oxd-alert-content-text
      return cy.get('.oxd-alert-content-text');

    }
    verifyMandatoryFieldValidation() {
        cy.contains('Required').should('be.visible');
      }
      
  }
  
  export default LoginPage;
  