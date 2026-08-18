import { BasePage } from './BasePage.js';

/**
 * ProductPage.js
 * Page Object for Products catalog and search (/products, /submit_search).
 * 
 * Handles product search input, filtering, product title verification,
 * and navigating to product details.
 */
export class ProductPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page 
   */
  constructor(page) {
    super(page);

    // Section Headings & Search Bar
    this.allProductsHeading = page.getByRole('heading', { name: 'All Products' });
    this.searchedProductsHeading = page.getByRole('heading', { name: 'Searched Products' });
    this.searchInput = page.getByPlaceholder('Search Product');
    this.searchButton = page.locator('#submit_search');

    // Product Grid Locators
    this.productCards = page.locator('.features_items .col-sm-4');
    this.productNames = page.locator('.productinfo p');
    this.viewProductButtons = page.locator('a[href^="/product_details/"]');
    this.addToCartButtons = page.locator('.productinfo .add-to-cart');
  }

  /**
   * Navigates directly to /products.
   */
  async goto() {
    await this.navigateTo('/products');
    await this.dismissConsentBanner();
  }

  /**
   * Searches for a product using search bar.
   * @param {string} term 
   */
  async searchProduct(term) {
    await this.searchInput.fill(term);
    await this.searchButton.click();
  }

  /**
   * Returns count of product cards visible in search/catalog grid.
   * @returns {Promise<number>}
   */
  async getProductCount() {
    return await this.productCards.count();
  }

  /**
   * Retrieves array of product titles currently displayed.
   * @returns {Promise<string[]>}
   */
  async getProductTitles() {
    return await this.productNames.allTextContents();
  }

  /**
   * Clicks 'View Product' for product card at specified 0-based index.
   * @param {number} index 
   */
  async viewProductDetailsByIndex(index = 0) {
    await this.viewProductButtons.nth(index).click();
  }

  /**
   * Clicks 'Add to cart' button for product at index.
   * @param {number} index 
   */
  async addProductToCartByIndex(index = 0) {
    await this.addToCartButtons.nth(index).click();
  }
}
