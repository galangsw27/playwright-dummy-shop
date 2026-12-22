import { test, expect } from '../fixtures/pages';
import { products, checkoutInfo } from '../fixtures/test-data';

test.describe('Cart & checkout', () => {
  test('cart lists exactly the products that were added', async ({ loggedInInventory, cartPage }) => {
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.addToCart(products.bikeLight);
    await loggedInInventory.openCart();
    await cartPage.expectLoaded();
    await cartPage.expectItems([products.backpack, products.bikeLight]);
  });

  test('removing an item inside the cart updates the contents', async ({ loggedInInventory, cartPage }) => {
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.addToCart(products.bikeLight);
    await loggedInInventory.openCart();
    await cartPage.removeItem(products.backpack);
    await cartPage.expectItems([products.bikeLight]);
  });

  test('empty cart shows no items', async ({ loggedInInventory, cartPage }) => {
    await loggedInInventory.openCart();
    await cartPage.expectLoaded();
    await cartPage.expectItems([]);
  });

  test('checkout happy path completes the order', async ({ loggedInInventory, cartPage, checkoutPage }) => {
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInfo(checkoutInfo.firstName, checkoutInfo.lastName, checkoutInfo.postalCode);
    await checkoutPage.continue();
    await checkoutPage.expectOverview([products.backpack]);
    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
  });

  test('checkout with all fields empty asks for first name', async ({ loggedInInventory, cartPage, checkoutPage }) => {
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.openCart();
    await cartPage.checkout();
    await checkoutPage.continue();
    await checkoutPage.expectError('First Name is required');
  });

  test('checkout without last name asks for last name', async ({ loggedInInventory, cartPage, checkoutPage }) => {
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInfo(checkoutInfo.firstName, '', checkoutInfo.postalCode);
    await checkoutPage.continue();
    await checkoutPage.expectError('Last Name is required');
  });

  test('checkout without postal code asks for postal code', async ({ loggedInInventory, cartPage, checkoutPage }) => {
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInfo(checkoutInfo.firstName, checkoutInfo.lastName, '');
    await checkoutPage.continue();
    await checkoutPage.expectError('Postal Code is required');
  });

  test('cart badge resets after a completed order', async ({ loggedInInventory, cartPage, checkoutPage }) => {
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.addToCart(products.bikeLight);
    await loggedInInventory.expectCartBadge(2);
    await loggedInInventory.openCart();
    await cartPage.checkout();
    await checkoutPage.fillInfo(checkoutInfo.firstName, checkoutInfo.lastName, checkoutInfo.postalCode);
    await checkoutPage.continue();
    await checkoutPage.expectOverview([products.backpack, products.bikeLight]);
    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
    await checkoutPage.backHomeButton.click();
    await loggedInInventory.expectLoaded();
    await loggedInInventory.expectCartBadge(0);
  });
});
