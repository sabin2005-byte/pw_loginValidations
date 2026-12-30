import { test as setup, expect } from '@playwright/test';
import path from 'path';
import { loginPage } from '../pages/loginPage';
import { productsPage } from '../pages/productsPage';

const authFile = path.join(__dirname, '../playwright/.auth/user.json');

setup('authenticate', async ({ page }) => {
  // Perform authentication steps. Replace these actions with your own.
  
  const testLoginPage = new loginPage(page);
  const testProductPage = new productsPage(page);
  
  await page.goto('/');
  await testLoginPage.fillUsername('standard_user');
  await testLoginPage.fillPassword('secret_sauce');
  await testLoginPage.clickLoginButton();
  // Wait until the page receives the cookies.
  //
  // Sometimes login flow sets cookies in the process of several redirects.
  // Wait for the final URL to ensure that the cookies are actually set.
  await testProductPage.confirmProductsPage();
  // await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
  // await expect(page.locator('.title')).toHaveText('Products');
  // Alternatively, you can wait until the page reaches a state where all cookies are set.
  //await expect(page.getByRole('button', {name: 'Add to cart'})).toBeVisible();

  // End of authentication steps.

  await page.context().storageState({ path: authFile });
});