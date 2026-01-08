import { test, expect } from '@playwright/test';
import { LoginAccount } from '../pages/LoginAccount';
import { MenuSelection } from '../pages/MenuSelection';
import { beforeEach } from 'node:test';

test.beforeEach('Login to sauce demo website', async ({ page }) => {
  const loginAccount = new LoginAccount(page);
  loginAccount.goTo();
  loginAccount.fillForm();
  await expect(page.locator('[data-test="title"]')).toContainText('Products');
 
});

test('Go to All items page from menu', async ({ page }) => {
  const menuSelection = new MenuSelection(page);

  // Open the menu
  await menuSelection.selectMenu();

  // Click the About link
  await menuSelection.selectAllItems();
  
  // Verify navigation to the About page
  await expect(page).toHaveTitle('Swag Labs');
});

test('Go to about page from menu', async ({ page }) => {
  const menuSelection = new MenuSelection(page);

  // Open the menu
  await menuSelection.selectMenu();

  // Click the About link
  await menuSelection.selectAbout();
  
  // Verify navigation to the About page
  await expect(page).toHaveURL('https://saucelabs.com/');
});

test('Go to Logout page from menu', async ({ page }) => {
  
  const menuSelection = new MenuSelection(page);
 
  // Open the menu
  await menuSelection.selectMenu();

  // Click the About link
  await menuSelection.selectLogout();
  
  // Verify navigation to the About page
  await expect(page).toHaveURL('https://www.saucedemo.com/');
});



test('get started link', async ({ page }) => {
  await page.goto('https://playwright.dev/');

  // Click the get started link.
  await page.getByRole('link', { name: 'Get started' }).click();

  // Expects page to have a heading with the name of Installation.
  await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
});

test('add product to cart and confirm it is added', async ({ page }) => {

  // Add the "Sauce Labs Backpack" to the cart
  const product = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
  await product.locator('button').click();

  // Verify cart badge shows 1
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Open cart and confirm the product is listed
  await page.locator('.shopping_cart_link').click();
  await expect(page.locator('.inventory_item_name')).toContainText('Sauce Labs Backpack');
});

test('add item then remove it from cart', async ({ page }) => {

  const product = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
  const actionButton = product.locator('button');

  // Add to cart
  await actionButton.click();
  await expect(actionButton).toHaveText('Remove');
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Remove from cart
  await actionButton.click();
  await expect(page.locator('.shopping_cart_badge')).toHaveCount(0);

  // Open cart and verify it's empty
  await page.locator('.shopping_cart_link').click();
  await expect(page.locator('.cart_item')).toHaveCount(0);
});

test('screenshot when adding product to cart', async ({ page }, testInfo) => {
  // Add the "Sauce Labs Backpack" to the cart
  const product = page.locator('.inventory_item').filter({ hasText: 'Sauce Labs Backpack' });
  await product.locator('button').click();

  // Verify cart badge shows 1
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Take a screenshot after adding to cart and attach it to the test report
  const screenshotBuffer = await page.screenshot({ path: 'test-results/add-to-cart.png', fullPage: true });
  await testInfo.attach('add-to-cart', { body: screenshotBuffer, contentType: 'image/png' });
});

