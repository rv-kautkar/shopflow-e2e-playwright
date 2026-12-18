import { test, expect } from '../fixtures/baseTest';
import testData from '../test-data/usersAndProducts.json';

test.describe('Cart & End-to-End Checkout', () => {
  test('completes multi-item E2E checkout with accurate price math @smoke', async ({
    authenticatedInventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    const item1 = testData.products.backpack;
    const item2 = testData.products.bikeLight;

    const price1 = await authenticatedInventoryPage.getProductPriceByName(item1);
    const price2 = await authenticatedInventoryPage.getProductPriceByName(item2);

    await authenticatedInventoryPage.addProductToCart(item1);
    await authenticatedInventoryPage.addProductToCart(item2);
    await expect(authenticatedInventoryPage.cartBadge).toHaveText('2');

    await authenticatedInventoryPage.openCart();
    await cartPage.expectLoaded();
    expect(await cartPage.getCartItemNames()).toEqual([item1, item2]);

    await cartPage.proceedToCheckout();
    await checkoutPage.fillCustomerInfo(testData.checkoutCustomer);

    const summary = await checkoutPage.getPricingSummary();
    const expectedSubtotal = Number((price1 + price2).toFixed(2));
    expect(summary.subtotal).toBe(expectedSubtotal);
    expect(Number((summary.subtotal + summary.tax).toFixed(2))).toBe(summary.total);

    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderComplete();
  });

  test('removes item from cart and updates count @regression', async ({
    authenticatedInventoryPage,
    cartPage,
  }) => {
    await authenticatedInventoryPage.addProductToCart(testData.products.backpack);
    await authenticatedInventoryPage.addProductToCart(testData.products.boltTShirt);
    await authenticatedInventoryPage.openCart();
    await cartPage.expectLoaded();

    await cartPage.removeItem(testData.products.backpack);
    expect(await cartPage.getCartItemNames()).toEqual([testData.products.boltTShirt]);
    await expect(cartPage.cartBadge).toHaveText('1');
  });

  test('blocks checkout when postal code is missing @regression', async ({
    authenticatedInventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await authenticatedInventoryPage.addProductToCart(testData.products.fleeceJacket);
    await authenticatedInventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCustomerInfo({
      firstName: testData.checkoutCustomer.firstName,
      lastName: testData.checkoutCustomer.lastName,
      postalCode: '',
    });

    await checkoutPage.expectValidationError(testData.errorMessages.postalCodeRequired);
  });

  test('blocks checkout when first name is missing @regression', async ({
    authenticatedInventoryPage,
    cartPage,
    checkoutPage,
  }) => {
    await authenticatedInventoryPage.addProductToCart(testData.products.bikeLight);
    await authenticatedInventoryPage.openCart();
    await cartPage.proceedToCheckout();

    await checkoutPage.fillCustomerInfo({
      firstName: '',
      lastName: testData.checkoutCustomer.lastName,
      postalCode: testData.checkoutCustomer.postalCode,
    });

    await checkoutPage.expectValidationError(testData.errorMessages.firstNameRequired);
  });
});
