import { BasePage } from './BasePage.js';

/**
 * CheckoutPage.js
 * Page Object for Checkout Verification (/checkout).
 * 
 * Handles verifying delivery/billing addresses, adding order comments,
 * and placing order to proceed to payment.
 */
export class CheckoutPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page 
   */
  constructor(page) {
    super(page);

    // Section Headings & Address Cards
    this.addressDetailsHeading = page.locator('h2').filter({ hasText: 'Address Details' });
    this.reviewOrderHeading = page.locator('h2').filter({ hasText: 'Review Your Order' });
    this.deliveryAddressCard = page.locator('#address_delivery');
    this.billingAddressCard = page.locator('#address_invoice');

    // Order Summary & Comments
    this.commentTextArea = page.locator('textarea[name="message"]');
    this.placeOrderButton = page.getByRole('link', { name: 'Place Order' });
  }

  /**
   * Navigates directly to /checkout.
   */
  async goto() {
    await this.navigateTo('/checkout');
  }

  /**
   * Enters order notes or comments in text area.
   * @param {string} comment 
   */
  async enterOrderComment(comment) {
    await this.commentTextArea.fill(comment);
  }

  /**
   * Clicks 'Place Order' button to navigate to payment page.
   */
  async placeOrder() {
    await this.placeOrderButton.click();
  }

  /**
   * Gets delivery address text.
   * @returns {Promise<string>}
   */
  async getDeliveryAddress() {
    return await this.deliveryAddressCard.textContent();
  }
}
