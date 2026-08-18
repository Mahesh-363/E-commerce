import { BasePage } from './BasePage.js';

/**
 * ProductDetailsPage.js
 * Page Object for individual product detail pages (/product_details/:id).
 * 
 * Handles reading product details, modifying purchase quantity, adding product
 * to cart, and modal navigation.
 */
export class ProductDetailsPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page 
   */
  constructor(page) {
    super(page);

    // Product Info Locators
    this.productNameHeading = page.locator('.product-information h2');
    this.productCategoryText = page.locator('.product-information p').first();
    this.productPriceText = page.locator('.product-information span span');
    this.quantityInput = page.locator('#quantity');
    this.addToCartButton = page.getByRole('button', { name: 'Add to cart' });

    // Added to Cart Modal Locators
    this.cartModal = page.locator('#cartModal');
    this.modalTitle = page.locator('#cartModal .modal-title');
    this.viewCartModalLink = page.locator('#cartModal a[href="/view_cart"]');
    this.continueShoppingButton = page.getByRole('button', { name: 'Continue Shopping' });
  }

  /**
   * Navigates directly to a product detail page by ID.
   * @param {number|string} id 
   */
  async goto(id = 1) {
    await this.navigateTo(`/product_details/${id}`);
    await this.dismissConsentBanner();
  }

  /**
   * Sets quantity input field value.
   * @param {number} quantity 
   */
  async setQuantity(quantity) {
    await this.quantityInput.fill(String(quantity));
  }

  /**
   * Clicks 'Add to cart' button.
   */
  async addToCart() {
    await this.addToCartButton.click();
  }

  /**
   * Clicks 'View Cart' inside confirmation modal.
   */
  async viewCartFromModal() {
    await this.viewCartModalLink.click();
  }

  /**
   * Dismisses modal by clicking 'Continue Shopping'.
   */
  async continueShoppingFromModal() {
    await this.cartModal.waitFor({ state: 'visible' });
    await this.continueShoppingButton.waitFor({ state: 'visible' });
    await this.continueShoppingButton.click();
  }

  /**
   * Retrieves product details object.
   * @returns {Promise<{name: string, price: string, category: string}>}
   */
  async getProductDetails() {
    return {
      name: await this.productNameHeading.textContent(),
      price: await this.productPriceText.textContent(),
      category: await this.productCategoryText.textContent(),
    };
  }
}
