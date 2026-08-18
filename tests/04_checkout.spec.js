import { test, expect } from '../fixtures/pageFixtures.js';
import { generateRandomEmail } from '../utils/testHelpers.js';
import usersData from '../data/users.json' assert { type: 'json' };

/**
 * 04_checkout.spec.js
 * End-to-End Order Checkout & Payment Test Suite.
 * 
 * Tests complete shopping flow from product selection -> cart -> address validation ->
 * payment processing -> order confirmation.
 */
test.describe('E2E Checkout & Payment Specs', () => {

  test('Complete E2E Checkout Flow - Register during Checkout & Place Order', async ({
    loginPage,
    productDetailsPage,
    cartPage,
    checkoutPage,
    paymentPage,
    accountPage,
    page
  }) => {
    const newUser = {
      ...usersData.validUser,
      email: generateRandomEmail('checkout_user'),
    };

    // Step 1: Add product to cart as guest
    await productDetailsPage.goto(1);
    await productDetailsPage.addToCart();
    await productDetailsPage.viewCartFromModal();

    // Step 2: Click Proceed to Checkout
    await cartPage.proceedToCheckout();

    // Step 3: From checkout modal, click Register / Login link
    await cartPage.clickLoginFromCheckoutModal();
    await expect(page).toHaveURL(/\/login/);

    // Step 4: Register new user account
    await loginPage.initiateSignup(newUser.name, newUser.email);
    await loginPage.completeRegistration(newUser);
    await expect(accountPage.accountCreatedHeading).toBeVisible();
    await accountPage.clickContinue();

    // Step 5: Return to Cart and Proceed to Checkout as authenticated user
    await cartPage.goto();
    await cartPage.proceedToCheckout();

    // Step 6: Verify Address Details on Checkout Page
    await expect(checkoutPage.addressDetailsHeading).toBeVisible();
    const deliveryAddress = await checkoutPage.getDeliveryAddress();
    expect(deliveryAddress).toContain(newUser.address1);
    expect(deliveryAddress).toContain(newUser.city);

    // Step 7: Enter order comment & Place Order
    await checkoutPage.enterOrderComment('Please handle with care. E2E Test Order.');
    await checkoutPage.placeOrder();

    // Step 8: Complete Payment Form
    await expect(page).toHaveURL(/\/payment/);
    await paymentPage.submitPayment(usersData.paymentInfo);

    // Step 9: Validate Order Confirmation
    const successText = await paymentPage.getOrderSuccessText();
    expect(successText.toUpperCase()).toContain('ORDER PLACED!');
  });
});
