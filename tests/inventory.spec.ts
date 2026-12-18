import { test, expect } from '../fixtures/baseTest';
import testData from '../test-data/usersAndProducts.json';

test.describe('Product Catalog & Sorting', () => {
  test('sorts products by price Low to High @smoke', async ({ authenticatedInventoryPage }) => {
    await authenticatedInventoryPage.sortBy('lohi');
    const prices = await authenticatedInventoryPage.getProductPrices();
    const expected = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(expected);
  });

  test('sorts products by price High to Low @regression', async ({ authenticatedInventoryPage }) => {
    await authenticatedInventoryPage.sortBy('hilo');
    const prices = await authenticatedInventoryPage.getProductPrices();
    const expected = [...prices].sort((a, b) => b - a);
    expect(prices).toEqual(expected);
  });

  test('sorts products alphabetically Z to A @regression', async ({ authenticatedInventoryPage }) => {
    await authenticatedInventoryPage.sortBy('za');
    const names = await authenticatedInventoryPage.getProductNames();
    const expected = [...names].sort((a, b) => b.localeCompare(a));
    expect(names).toEqual(expected);
  });

  test('discovers target product and updates cart badge on add/remove @smoke', async ({ authenticatedInventoryPage }) => {
    const names = await authenticatedInventoryPage.getProductNames();
    expect(names).toContain(testData.products.backpack);

    await authenticatedInventoryPage.addProductToCart(testData.products.backpack);
    await expect(authenticatedInventoryPage.cartBadge).toHaveText('1');

    await authenticatedInventoryPage.removeProductFromCart(testData.products.backpack);
    await expect(authenticatedInventoryPage.cartBadge).toBeHidden();
  });
});
