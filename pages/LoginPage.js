
/**
 * Project: SauceDemo Playwright Framework
 * File: LoginPage.js
 * Purpose: Handle SauceDemo login page functionality.
 */

const BasePage = require('./BasePage');
const testData = require('../utils/testData');

class LoginPage extends BasePage {

    constructor(page) {
        super(page);

        this.usernameInput = '#user-name';
        this.passwordInput = '#password';
        this.loginButton = '#login-button';
        this.errorMessage = '[data-test="error"]';
    }

    async open() {
        await this.navigateTo(testData.baseURL);
    }

    async login(username, password) {
        await this.fill(this.usernameInput, username);
        await this.fill(this.passwordInput, password);
        await this.click(this.loginButton);
    }

    async getErrorMessage() {
        return await this.getText(this.errorMessage);
    }

}

module.exports = LoginPage;
