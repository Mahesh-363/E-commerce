import { test, expect } from '../fixtures/pageFixtures.js';
import { ProductDetailsPage } from '../pages/ProductDetailsPage.js';
import { CartPage } from '../pages/CartPage.js';
import { CheckoutPage } from '../pages/CheckoutPage.js';
import { PaymentPage } from '../pages/PaymentPage.js';
import usersData from '../data/users.json' assert { type: 'json' };

/**
 * 05_order_history.spec.js
 * Authenticated User Session & Order Placement Test Suite.
 * 
 * Reuses the custom `authenticatedPage` fixture to bypass manual login/signup steps,
 * demonstrating authenticated session reuse across specs.
 */
test.describe('Authenticated Session Specs', () => {

  test('Authenticated User - Fast Direct Checkout Flow', async ({ authenticatedPage }) => {
    // Note: `authenticatedPage` fixture has automatically created and authenticated a test user
    const page = authenticatedPage;

    // Initialize Page Objects using authenticated page context
    const productDetailsPage = new ProductDetailsPage(page);
    const cartPage = new CartPage(page);
    const checkoutPage = new CheckoutPage(page);
    const paymentPage = new PaymentPage(page);

    // Step 1: Add product to cart directly as authenticated user
    await productDetailsPage.goto(2);
    await productDetailsPage.addToCart();
    await productDetailsPage.viewCartFromModal();

    // Step 2: Proceed directly to Checkout without hitting login prompts
    await cartPage.proceedToCheckout();
    await expect(checkoutPage.addressDetailsHeading).toBeVisible();

    // Step 3: Place Order and fill Payment
    await checkoutPage.enterOrderComment('Authenticated fixture order placement.');
    await checkoutPage.placeOrder();

    await paymentPage.submitPayment(usersData.paymentInfo);

    // Step 4: Assert Order Success Confirmation
    const successText = await paymentPage.getOrderSuccessText();
    expect(successText.toUpperCase()).toContain('ORDER PLACED!');
  });

  test('Authenticated User - Account Navigation & Status Verification', async ({ authenticatedPage }) => {
    const page = authenticatedPage;

    // Verify logged in header is visible without any login calls in this spec
    const loggedInHeader = page.locator('header').getByText(/Logged in as/i);
    await expect(loggedInHeader).toBeVisible();
  });
});
