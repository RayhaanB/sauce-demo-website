import { test, expect } from '@playwright/test';
import { LoginAccount } from '../pages/LoginAccount';

test('Login to sauce demo website', async ({ page }) => {
  const loginAccount = new LoginAccount(page);
  loginAccount.goTo();
  loginAccount.fillForm();
  await expect(page.locator('[data-test="title"]')).toContainText('Products');
 
});

test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});
