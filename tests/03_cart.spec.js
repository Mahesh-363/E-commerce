import { test, expect } from '../fixtures/pageFixtures.js';

/**
 * 03_cart.spec.js
 * Shopping Cart Management Test Suite.
 * 
 * Specs cover adding products to cart, updating product quantity on detail view,
 * and validating cart item details in the shopping cart table.
 */
test.describe('Shopping Cart Operations Specs', () => {

  test('Add Product to Cart from Product Catalog', async ({ productPage, productDetailsPage, cartPage, page }) => {
    // Step 1: Navigate to product details for product #1
    await productDetailsPage.goto(1);

    // Step 2: Capture initial product details
    const productInfo = await productDetailsPage.getProductDetails();
    expect(productInfo.name).toBeTruthy();

    // Step 3: Click Add to Cart button
    await productDetailsPage.addToCart();

    // Step 4: Verify modal confirmation appears
    await expect(productDetailsPage.cartModal).toBeVisible();
    await expect(productDetailsPage.modalTitle).toHaveText(/Added!/i);

    // Step 5: Click View Cart in modal
    await productDetailsPage.viewCartFromModal();

    // Step 6: Verify Cart URL and Item in Table
    await expect(page).toHaveURL(/\/view_cart/);
    const cartCount = await cartPage.getCartItemCount();
    expect(cartCount).toBeGreaterThanOrEqual(1);

    const itemTitle = await cartPage.getItemTitle(0);
    expect(itemTitle.trim()).toContain(productInfo.name.trim());
  });

  test('Update Product Quantity & Verify in Cart', async ({ productDetailsPage, cartPage, page }) => {
    const targetQuantity = 4;

    // Step 1: Open Product #2 detail page
    await productDetailsPage.goto(2);

    // Step 2: Update quantity to 4
    await productDetailsPage.setQuantity(targetQuantity);

    // Step 3: Add to cart
    await productDetailsPage.addToCart();

    // Step 4: Navigate to Cart
    await productDetailsPage.viewCartFromModal();
    await expect(page).toHaveURL(/\/view_cart/);

    // Step 5: Assert quantity in cart table matches updated value
    const quantityInCart = await cartPage.getItemQuantity(0);
    expect(quantityInCart.trim()).toBe(String(targetQuantity));
  });

  test('Remove Item from Cart', async ({ productDetailsPage, cartPage, page }) => {
    // Step 1: Add product to cart
    await productDetailsPage.goto(3);
    await productDetailsPage.addToCart();
    await productDetailsPage.viewCartFromModal();
    await expect(page).toHaveURL(/\/view_cart/);

    // Step 2: Confirm item exists in cart
    const initialCount = await cartPage.getCartItemCount();
    expect(initialCount).toBeGreaterThanOrEqual(1);

    // Step 3: Click delete button for item
    await cartPage.deleteItem(0);

    // Step 4: Assert cart is empty
    await expect(cartPage.emptyCartMessage).toBeVisible();
  });
});
