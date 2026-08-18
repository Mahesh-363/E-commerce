/**
 * BasePage.js
 * Parent class for all Page Objects in the framework.
 * 
 * Contains common page elements (Header, Navigation links, Footer) and
 * shared action/wait methods inherited by child page objects.
 * 
 * Locators prioritize Playwright role-based and user-visible text selectors
 * (`getByRole`, `getByText`, `getByPlaceholder`) over brittle CSS selectors.
 */
export class BasePage {
  /**
   * @param {import('@playwright/test').Page} page 
   */
  constructor(page) {
    this.page = page;

    // Header Navigation Bar Locators
    this.homeLink = page.getByRole('link', { name: 'Home', exact: false });
    this.productsLink = page.getByRole('link', { name: 'Products', exact: false });
    this.cartLink = page.getByRole('link', { name: 'Cart', exact: false });
    this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login', exact: false });
    this.logoutLink = page.getByRole('link', { name: 'Logout', exact: false });
    this.deleteAccountLink = page.getByRole('link', { name: 'Delete Account', exact: false });
    this.loggedInUserText = page.locator('header').getByText(/Logged in as/i);
    this.contactUsLink = page.getByRole('link', { name: 'Contact us', exact: false });
  }

  /**
   * Navigates directly to the base URL or specified path.
   * @param {string} path - Relative path (defaults to '/')
   */
  async navigateTo(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  /**
   * Clicks 'Home' link in the top navigation bar.
   */
  async clickHome() {
    await this.homeLink.click();
  }

  /**
   * Clicks 'Products' link in the top navigation bar.
   */
  async clickProducts() {
    await this.productsLink.click();
  }

  /**
   * Clicks 'Cart' link in the top navigation bar.
   */
  async clickCart() {
    await this.cartLink.click();
  }

  /**
   * Clicks 'Signup / Login' link in top navigation bar.
   */
  async clickSignupLogin() {
    await this.signupLoginLink.click();
  }

  /**
   * Performs logout action by clicking 'Logout' link.
   */
  async clickLogout() {
    await this.logoutLink.click();
  }

  /**
   * Clicks 'Delete Account' link in navigation header.
   */
  async clickDeleteAccount() {
    await this.deleteAccountLink.click();
  }

  /**
   * Retrieves logged-in user header text.
   * @returns {Promise<string>}
   */
  async getLoggedInUser() {
    return await this.loggedInUserText.textContent();
  }

  /**
   * Helper to dismiss cookie consent or popups if encountered.
   */
  async dismissConsentBanner() {
    try {
      const consentBtn = this.page.getByRole('button', { name: /Consent|Accept|Agree/i });
      if (await consentBtn.isVisible({ timeout: 2000 })) {
        await consentBtn.click();
      }
    } catch (e) {
      // Ignore if no consent banner is displayed
    }
  }

  /**
   * Smoothly scrolls to footer section of page.
   */
  async scrollToBottom() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }
}
