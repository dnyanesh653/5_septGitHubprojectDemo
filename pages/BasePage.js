
/**
 * Project: SauceDemo Playwright Framework
 * File: BasePage.js
 * Purpose: Store common reusable browser actions.
 */

class BasePage {

    constructor(page) {
        this.page = page;
    }

    async navigateTo(url) {
        await this.page.goto(url);
    }

    async fill(locator, value) {
        await this.page.locator(locator).fill(value);
    }

    async click(locator) {
        await this.page.locator(locator).click();
    }

    async getText(locator) {
        return await this.page.locator(locator).textContent();
    }

    async getPageTitle() {
        return await this.page.title();
    }

}

module.exports = BasePage;
