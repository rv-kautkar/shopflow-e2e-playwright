import { test, expect } from '../fixtures/baseTest';
import { ENV } from '../utils/env';
import testData from '../test-data/usersAndProducts.json';

test.describe('Authentication & Route Security', () => {
  test('allows standard user to login and logout cleanly @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(ENV.STANDARD_USER, ENV.DEMO_PASSWORD);
    await inventoryPage.expectLoaded();

    await inventoryPage.logout();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('blocks locked-out user with clear error message @regression', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(ENV.LOCKED_OUT_USER, ENV.DEMO_PASSWORD);
    await loginPage.expectErrorMessage(testData.errorMessages.lockedOut);
  });

  test('rejects invalid credentials @regression', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(
      testData.invalidCredentials.username,
      testData.invalidCredentials.password
    );
    await loginPage.expectErrorMessage(testData.errorMessages.invalidCreds);
  });

  test('validates empty username and password fields @regression', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('', '');
    await loginPage.expectErrorMessage(testData.errorMessages.usernameRequired);

    await loginPage.login(ENV.STANDARD_USER, '');
    await loginPage.expectErrorMessage(testData.errorMessages.passwordRequired);
  });

  test('redirects unauthenticated direct access to inventory route @smoke', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await loginPage.expectErrorMessage(testData.errorMessages.unauthorizedInventory);
  });
});
