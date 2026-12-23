
/**
 * Project: SauceDemo Playwright Framework
 * File: InventoryPage.js
 * Purpose: Handle SauceDemo inventory page functionality.
 */

const BasePage = require('./BasePage');

class InventoryPage extends BasePage {

    constructor(page) {
        super(page);

        this.pageTitle = '.title';
        this.inventoryItems = '.inventory_item';
        this.productNames = '.inventory_item_name';
        //this.addToCartButton = '[data-test^="add-to-cart"]';
        this.addToCartButton = '#add-to-cart-sauce-labs-backpack';
        this.cartBadge = '.shopping_cart_badge';
    }
    async addFirstProductToCart() {
    await this.click(this.addToCartButton);
    }

    async getPageTitle() {
        return await this.getText(this.pageTitle);
    }

    async getProductCount() {
        return await this.page.locator(this.inventoryItems).count();
    }

    async getProductNames() {
        return await this.page.locator(this.productNames).allTextContents();
    }

    async addFirstProductToCart() {
        await this.click(this.addToCartButton);
    }

    async getCartCount() {
        return await this.getText(this.cartBadge);
    }
}

module.exports = InventoryPage;
