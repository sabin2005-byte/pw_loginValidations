import { test, expect } from '@playwright/test'
import { loginPage } from '../pages/loginPage'
import { productsPage } from '../pages/productsPage'

// Reset storageState so tests start logged out
// test.use({ storageState: { cookies: [], origins: [] } });

// test('login test', async ({ page }) => {

//     const testLogin = new loginPage(page);

//     await testLogin.gotoLoginPage();
//     await testLogin.populateUserName('standard_user', 'secret_sauce');
//     await testLogin.verifyLogin();

// })


test ('Verify Login Page', async ({ page }) => {

    const testLoginPage = new loginPage(page);

    await testLoginPage.gotoLoginPage();
    await expect(testLoginPage.loginLogo).toHaveText('Swag Labs');
    await expect(testLoginPage.page).toHaveScreenshot();
})

test ('Verify standard user can login successfully with valid credentials', async ({ page }) => {

    const testLoginPage = new loginPage(page);
    const testProductPage = new productsPage(page);

    await testLoginPage.gotoLoginPage();
    await testLoginPage.fillUsername('standard_user');
    await testLoginPage.fillPassword('secret_sauce');
    await testLoginPage.clickLoginButton();
    await testProductPage.confirmProductsPage();
})





