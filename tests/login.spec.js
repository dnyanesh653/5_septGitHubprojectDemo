
/**
 * Project: SauceDemo Playwright Framework
 * File: login.spec.js
 * Purpose: Validate SauceDemo login functionality.
 */

const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const testData = require('../utils/testData');

test.describe('SauceDemo Login Tests', () => {

    test('Verify successful login with valid credentials', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.open();

        await loginPage.login(
            testData.users.standardUser,
            testData.users.password
        );

        await expect(page).toHaveURL(/inventory.html/);

        await expect(page.locator('.title')).toHaveText('Products');

    });

    test('Verify login with locked out user', async ({ page }) => {

        const loginPage = new LoginPage(page);

        await loginPage.open();

        await loginPage.login(
            testData.users.lockedOutUser,
            testData.users.password
        );

        await expect(page.locator('[data-test="error"]'))
            .toContainText('Sorry, this user has been locked out.');

    });

});
