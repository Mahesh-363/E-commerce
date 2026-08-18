import { test, expect } from '../fixtures/pageFixtures.js';
import productsData from '../data/products.json' assert { type: 'json' };

/**
 * 02_product_search.spec.js
 * Data-Driven Product Search & Filtering Test Suite.
 * 
 * Reads test data dynamically from `data/products.json` to execute
 * parameterized tests across multiple search terms and categories.
 */
test.describe('Data-Driven Product Search Specs', () => {

  // Parameterized Test Loop over JSON Test Data
  for (const productCriteria of productsData) {
    test(`Data-Driven Search - '${productCriteria.searchTerm}'`, async ({ productPage, page }) => {
      // Step 1: Navigate to Products catalog page
      await productPage.goto();
      await expect(page).toHaveURL(/\/products/);
      await expect(productPage.allProductsHeading).toBeVisible();

      // Step 2: Perform search with data-driven term
      await productPage.searchProduct(productCriteria.searchTerm);

      // Step 3: Validate searched products section heading
      await expect(productPage.searchedProductsHeading).toBeVisible();

      // Step 4: Validate product search results count
      const resultCount = await productPage.getProductCount();
      expect(resultCount).toBeGreaterThanOrEqual(productCriteria.minExpectedCount);

      // Step 5: Validate product title content contains keyword
      const titles = await productPage.getProductTitles();
      const hasMatchingKeyword = titles.some(title => 
        title.toLowerCase().includes(productCriteria.expectedProductKeyword.toLowerCase())
      );
      expect(hasMatchingKeyword).toBe(true);
    });
  }

  test('Category Navigation - Filter Products by Category', async ({ homePage, page }) => {
    // Step 1: Navigate to Home Page
    await homePage.goto();
    await expect(homePage.categorySection).toBeVisible();

    // Step 2: Expand Women Category and click Dress
    await homePage.selectCategory('Women', 'Dress');

    // Step 3: Assert URL and category results page title
    await expect(page).toHaveURL(/\/category_products\/1/);
    const heading = page.getByRole('heading', { name: 'Women - Dress Products' });
    await expect(heading).toBeVisible();
  });
});
