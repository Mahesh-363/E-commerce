import { BasePage } from './BasePage.js';

/**
 * CartPage.js
 * Page Object for the Shopping Cart (/view_cart).
 * 
 * Handles reading cart table rows, item titles, prices, quantity verification,
 * item deletion, and initiating checkout.
 */
export class CartPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page 
   */
  constructor(page) {
    super(page);

    // Cart Table Locators
    this.cartTable = page.locator('#cart_info_table');
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.emptyCartMessage = page.locator('#empty_cart');
    this.proceedToCheckoutButton = page.getByText('Proceed To Checkout');

    // Cart Row Element Locators
    this.itemTitles = page.locator('.cart_description h4 a');
    this.itemPrices = page.locator('.cart_price p');
    this.itemQuantities = page.locator('.cart_quantity button');
    this.itemTotals = page.locator('.cart_total p');
    this.deleteItemButtons = page.locator('.cart_quantity_delete');

    // Modal when user clicks Proceed To Checkout while not logged in
    this.checkoutModalLoginLink = page.locator('#checkoutModal a[href="/login"]');
    this.checkoutModalContinueButton = page.locator('#checkoutModal button.close-checkout-modal');
  }

  /**
   * Navigates directly to /view_cart.
   */
  async goto() {
    await this.navigateTo('/view_cart');
    await this.dismissConsentBanner();
  }

  /**
   * Clicks 'Proceed To Checkout' button.
   */
  async proceedToCheckout() {
    await this.proceedToCheckoutButton.click();
  }

  /**
   * Returns total number of item rows in cart table.
   * @returns {Promise<number>}
   */
  async getCartItemCount() {
    return await this.cartRows.count();
  }

  /**
   * Gets item title at index.
   * @param {number} index 
   * @returns {Promise<string>}
   */
  async getItemTitle(index = 0) {
    return await this.itemTitles.nth(index).textContent();
  }

  /**
   * Gets item quantity text at index.
   * @param {number} index 
   * @returns {Promise<string>}
   */
  async getItemQuantity(index = 0) {
    return await this.itemQuantities.nth(index).textContent();
  }

  /**
   * Deletes item from cart at index.
   * @param {number} index 
   */
  async deleteItem(index = 0) {
    await this.deleteItemButtons.nth(index).click();
  }

  /**
   * Clicks 'Register / Login' from checkout modal if user is guest.
   */
  async clickLoginFromCheckoutModal() {
    await this.checkoutModalLoginLink.click();
  }
}
