import { test, expect } from '../fixtures/pages';
import { products } from '../fixtures/test-data';

test.describe('Inventory', () => {
  test('shows 6 products, each with a name and a price', async ({ loggedInInventory }) => {
    await expect(loggedInInventory.items).toHaveCount(6);
    const names = await loggedInInventory.productNames();
    const prices = await loggedInInventory.productPrices();
    expect(names.every((n) => n.length > 0)).toBe(true);
    expect(prices.every((p) => p > 0)).toBe(true);
  });

  test('sorts by name A to Z', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('az');
    const names = await loggedInInventory.productNames();
    expect(names).toEqual([...names].sort((a, b) => a.localeCompare(b)));
  });

  test('sorts by name Z to A', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('za');
    const names = await loggedInInventory.productNames();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });

  test('sorts by price low to high', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('lohi');
    const prices = await loggedInInventory.productPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorts by price high to low', async ({ loggedInInventory }) => {
    await loggedInInventory.sortBy('hilo');
    const prices = await loggedInInventory.productPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('adding one product shows cart badge 1', async ({ loggedInInventory }) => {
    await loggedInInventory.expectCartBadge(0);
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.expectCartBadge(1);
  });

  test('badge counts every added product', async ({ loggedInInventory }) => {
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.addToCart(products.bikeLight);
    await loggedInInventory.addToCart(products.boltTShirt);
    await loggedInInventory.expectCartBadge(3);
  });

  test('removing a product from inventory clears the badge', async ({ loggedInInventory }) => {
    await loggedInInventory.addToCart(products.backpack);
    await loggedInInventory.expectCartBadge(1);
    await loggedInInventory.removeFromCart(products.backpack);
    await loggedInInventory.expectCartBadge(0);
  });
});
