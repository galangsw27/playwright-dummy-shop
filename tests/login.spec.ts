import { test, expect } from '../fixtures/pages';
import { users } from '../fixtures/test-data';

test.describe('Login', () => {
  test('valid credentials land on the Products page', async ({ loginPage, inventoryPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('wrong password shows a credentials error and stays on login', async ({ page, loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.wrongPassword.username, users.wrongPassword.password);
    await loginPage.expectError('Username and password do not match');
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
  });

  test('empty username is rejected with a required-field error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('', users.standard.password);
    await loginPage.expectError('Username is required');
  });

  test('empty password is rejected with a required-field error', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard.username, '');
    await loginPage.expectError('Password is required');
  });

  test('locked out user cannot log in', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await loginPage.expectError('Sorry, this user has been locked out.');
  });

  test('opening inventory without login redirects back with an error', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    // SauceDemo bounces unauthenticated visits to the login page.
    await expect(page).toHaveURL(/saucedemo\.com\/?$/);
    await loginPage.expectError("You can only access '/inventory.html' when you are logged in.");
  });

  test('logout returns to the login page', async ({ page, loggedInInventory, loginPage }) => {
    await loggedInInventory.logout();
    await expect(loginPage.loginButton).toBeVisible();
    // After logout, protected pages are locked again.
    await page.goto('/inventory.html');
    await loginPage.expectError("You can only access '/inventory.html' when you are logged in.");
  });
});
