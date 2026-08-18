import { test as baseTest, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage.js';
import { LoginPage } from '../pages/LoginPage.js';
import { ProductPage } from '../pages/ProductPage.js';
import { ProductDetailsPage } from '../pages/ProductDetailsPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { PaymentPage } from '../pages/PaymentPage.js';
import { AccountPage } from '../pages/AccountPage.js';
import { generateRandomEmail } from '../utils/testHelpers.js';
import usersData from '../data/users.json' assert { type: 'json' };

/**
 * pageFixtures.js
 * Custom Playwright Test Fixtures.
 * 
 * Extends standard @playwright/test fixture to provide:
 * 1. Automatic dependency injection of Page Objects into test specs.
 * 2. `authenticatedPage` fixture that handles registration/login once per test block,
 *    eliminating boilerplate login steps across authenticated flows.
 */
export const test = baseTest.extend({
  // Page Object Fixtures
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await use(homePage);
  },

  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  productPage: async ({ page }, use) => {
    const productPage = new ProductPage(page);
    await use(productPage);
  },

  productDetailsPage: async ({ page }, use) => {
    const productDetailsPage = new ProductDetailsPage(page);
    await use(productDetailsPage);
  },

  cartPage: async ({ page }, use) => {
    const cartPage = new CartPage(page);
    await use(cartPage);
  },

  checkoutPage: async ({ page }, use) => {
    const checkoutPage = new CheckoutPage(page);
    await use(checkoutPage);
  },

  paymentPage: async ({ page }, use) => {
    const paymentPage = new PaymentPage(page);
    await use(paymentPage);
  },

  accountPage: async ({ page }, use) => {
    const accountPage = new AccountPage(page);
    await use(accountPage);
  },

  /**
   * Authenticated Page Fixture
   * Automatically registers a fresh temporary test user and logs them in,
   * yielding a fully authenticated `page` object.
   */
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    const accountPage = new AccountPage(page);
    const uniqueEmail = generateRandomEmail('auth_fixture');
    const newUser = {
      ...usersData.validUser,
      email: uniqueEmail,
    };

    // Perform Signup
    await loginPage.goto();
    await loginPage.initiateSignup(newUser.name, newUser.email);
    await loginPage.completeRegistration(newUser);
    
    // Verify Account Created & Continue to homepage in logged-in state
    await accountPage.clickContinue();

    // Pass the authenticated page context to the test spec
    await use(page);

    // Teardown: Clean up account by deleting it after test completes (optional safe cleanup)
    try {
      const deleteLink = page.getByRole('link', { name: 'Delete Account', exact: false });
      if (await deleteLink.isVisible({ timeout: 2000 })) {
        await deleteLink.click();
      }
    } catch (e) {
      // Ignore cleanup error if test already navigated away or completed
    }
  },
});

export { expect };
