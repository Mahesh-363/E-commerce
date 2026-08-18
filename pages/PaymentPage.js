import { BasePage } from './BasePage.js';

/**
 * PaymentPage.js
 * Page Object for Payment details entry & order confirmation (/payment).
 * 
 * Handles filling credit card details, submitting order payment,
 * and asserting order success messages.
 */
export class PaymentPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page 
   */
  constructor(page) {
    super(page);

    // Payment Form Locators
    this.nameOnCardInput = page.locator('input[name="name_on_card"]');
    this.cardNumberInput = page.locator('input[name="card_number"]');
    this.cvcInput = page.locator('input[name="cvc"]');
    this.expiryMonthInput = page.locator('input[name="expiry_month"]');
    this.expiryYearInput = page.locator('input[name="expiry_year"]');
    this.payButton = page.getByRole('button', { name: /Pay and Confirm Order/i });

    // Success Messages
    this.orderPlacedHeading = page.locator('[data-qa="order-placed"]');
    this.successAlert = page.locator('#success_message');
    this.downloadInvoiceButton = page.getByRole('link', { name: 'Download Invoice' });
    this.continueButton = page.getByRole('link', { name: 'Continue' });
  }

  /**
   * Fills credit card payment details and submits form.
   * @param {Object} paymentDetails 
   */
  async submitPayment(paymentDetails) {
    await this.nameOnCardInput.fill(paymentDetails.nameOnCard);
    await this.cardNumberInput.fill(paymentDetails.cardNumber);
    await this.cvcInput.fill(paymentDetails.cvc);
    await this.expiryMonthInput.fill(paymentDetails.expiryMonth);
    await this.expiryYearInput.fill(paymentDetails.expiryYear);
    await this.payButton.click();
  }

  /**
   * Returns order placed confirmation heading text.
   * @returns {Promise<string>}
   */
  async getOrderSuccessText() {
    return await this.orderPlacedHeading.textContent();
  }

  /**
   * Clicks 'Continue' button after order confirmation.
   */
  async clickContinue() {
    await this.continueButton.click();
  }
}
