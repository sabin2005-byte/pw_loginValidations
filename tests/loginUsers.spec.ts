import { test, expect } from '@playwright/test'
import { loginPage } from '../pages/loginPage'
import { productsPage } from '../pages/productsPage.js'

// Reset storageState so tests start logged out
test.use({ storageState: { cookies: [], origins: [] } });

// test('login test', async ({ page }) => {

//     const testLogin = new loginPage(page);

//     await testLogin.gotoLoginPage();
//     await testLogin.populateUserName('standard_user', 'secret_sauce');
//     await testLogin.verifyLogin();

// })


// test('login test2', async ({ page }) => {

//     const testLogin = new loginPage(page);

//     await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

// })

test('confirm products page', async ({ page }) => {

    const productPage = new productsPage(page);
    await productPage.gotoProductsPage();
    await productPage.confirmProductsPage();

})





