import { BasePage } from './BasePage.js';

/**
 * AccountPage.js
 * Page Object for Account Creation, Deletion, and Profile/Order History confirmation screens.
 * 
 * Handles validating 'ACCOUNT CREATED!', 'ACCOUNT DELETED!' headings,
 * and navigating account lifecycle actions.
 */
export class AccountPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page 
   */
  constructor(page) {
    super(page);

    // Account Status Locators
    this.accountCreatedHeading = page.locator('[data-qa="account-created"]');
    this.accountDeletedHeading = page.locator('[data-qa="account-deleted"]');
    this.continueButton = page.locator('[data-qa="continue-button"]');
  }

  /**
   * Clicks 'Continue' button after account creation or deletion.
   */
  async clickContinue() {
    await this.continueButton.click();
  }

  /**
   * Gets account created confirmation heading text.
   * @returns {Promise<string>}
   */
  async getAccountCreatedMessage() {
    return await this.accountCreatedHeading.textContent();
  }

  /**
   * Gets account deleted confirmation heading text.
   * @returns {Promise<string>}
   */
  async getAccountDeletedMessage() {
    return await this.accountDeletedHeading.textContent();
  }
}
