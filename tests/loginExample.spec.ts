import { test, expect} from '@playwright/test'

test('login Example', async ({ page }) => {

    // await page.goto('https://www.saucedemo.com/');
    // await page.getByLabel('Username').fill('standard_user');
    // await page.getByLabel('Password').fill('secret_sauce');
    // await page.getByRole('button', { name: 'Login' }).click();
    await page.goto('https://www.saucedemo.com/inventory.html')
    await page.locator('[data-test="item-4-title-link"]').click();
    await expect(page.getByText('Sauce Labs Backpackcarry.'));
    //await expect(page.getByText('carry.allTheThings()')).toBeVisible;
}) 
