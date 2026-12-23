
/**
 * Project: SauceDemo Playwright Framework
 * File: inventory.spec.js
 * Purpose: Validate SauceDemo inventory functionality.
 */

const { test, expect } = require('@playwright/test');

const LoginPage = require('../pages/LoginPage');
const InventoryPage = require('../pages/InventoryPage');
const testData = require('../utils/testData');

test.describe('SauceDemo Inventory Tests', () => {

    test('Verify inventory page and product count', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);

        await loginPage.open();

        await loginPage.login(
            testData.users.standardUser,
            testData.users.password
        );

        await expect(page).toHaveURL(/inventory.html/);

        await expect(inventoryPage.page.locator('.title'))
            .toHaveText('Products');

        expect(await inventoryPage.getProductCount()).toBe(6);

    });

    test('Verify add to cart functionality', async ({ page }) => {

        const loginPage = new LoginPage(page);
        const inventoryPage = new InventoryPage(page);

        await loginPage.open();

        await loginPage.login(
            testData.users.standardUser,
            testData.users.password
        );

        await inventoryPage.addFirstProductToCart();

        await expect(page.locator('.shopping_cart_badge'))
            .toHaveText('1');

    });

});
