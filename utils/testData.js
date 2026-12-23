
/**
 * Project: SauceDemo Playwright Framework
 * File: testData.js
 * Purpose: Store application URL and test credentials.
 */

const testData = {
    baseURL: 'https://www.saucedemo.com/',

    users: {
        standardUser: 'standard_user',
        lockedOutUser: 'locked_out_user',
        password: 'secret_sauce'
    }
};

module.exports = testData;
