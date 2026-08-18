import { BasePage } from './BasePage.js';

/**
 * HomePage.js
 * Page Object for the Home Page (/).
 * 
 * Handles hero carousel validation, category navigation, featured products interaction,
 * and footer subscription.
 */
export class HomePage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page 
   */
  constructor(page) {
    super(page);

    // Banner & Main Headings
    this.carousel = page.locator('#slider-carousel');
    this.featuresHeading = page.getByRole('heading', { name: 'Features Items' });

    // Category Sidebar Locators
    this.categorySection = page.locator('.left-sidebar');
    this.womenCategory = page.getByRole('link', { name: 'Women', exact: false });
    this.menCategory = page.getByRole('link', { name: 'Men', exact: false });
    this.dressCategoryLink = page.getByRole('link', { name: 'Dress', exact: false });
    this.tshirtsCategoryLink = page.getByRole('link', { name: 'Tshirts', exact: false });

    // Product Cards & Actions
    this.productCards = page.locator('.features_items .col-sm-4');
    this.firstProductCard = this.productCards.first();
    this.viewFirstProductButton = page.locator('a[href^="/product_details/"]').first();

    // Footer Subscription
    this.subscriptionEmailInput = page.locator('#susbscribe_email');
    this.subscribeButton = page.locator('#subscribe');
    this.subscriptionSuccessMessage = page.locator('#success-subscribe');
  }

  /**
   * Navigates directly to the home page.
   */
  async goto() {
    await this.navigateTo('/');
    await this.dismissConsentBanner();
  }

  /**
   * Clicks 'View Product' on the first available product card.
   */
  async viewFirstProductDetails() {
    await this.viewFirstProductButton.click();
  }

  /**
   * Navigates through category sidebar (e.g. Women -> Dress).
   * @param {'Women' | 'Men'} category 
   * @param {'Dress' | 'Tshirts'} subCategory 
   */
  async selectCategory(category, subCategory) {
    if (category === 'Women') {
      await this.womenCategory.click();
      if (subCategory === 'Dress') {
        await this.dressCategoryLink.waitFor({ state: 'visible' });
        await this.dressCategoryLink.click();
      }
    } else if (category === 'Men') {
      await this.menCategory.click();
      if (subCategory === 'Tshirts') {
        await this.tshirtsCategoryLink.waitFor({ state: 'visible' });
        await this.tshirtsCategoryLink.click();
      }
    }
  }

  /**
   * Subscribes to newsletter via footer input.
   * @param {string} email 
   */
  async subscribeNewsletter(email) {
    await this.scrollToBottom();
    await this.subscriptionEmailInput.fill(email);
    await this.subscribeButton.click();
  }
}
