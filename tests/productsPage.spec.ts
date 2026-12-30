import {test, expect} from '@playwright/test';
import { productsPage } from '../pages/productsPage';



test ('Verify item sauce labs backpack is listed', async({page}) =>{

    const testProductPage = new productsPage(page);

    await testProductPage.gotoProductsPage();
    await testProductPage.confirmProductsPage();
    await testProductPage.confirmSauceLabsBackpack();

})

test ('Verify item sauce labs bike light is listed', async({page}) =>{

    const testProductPage = new productsPage(page);

    await testProductPage.gotoProductsPage();
    await testProductPage.confirmProductsPage();
    await testProductPage.confirmSauceLabsBikeLight();

})

test ('Verify item sauce labs bolt t-shirt is listed', async({page}) =>{

    const testProductPage = new productsPage(page);

    await testProductPage.gotoProductsPage();
    await testProductPage.confirmProductsPage();
    await testProductPage.confirmSauceLabsBoltTshirt();

})

test ('Verify item sauce labs fleece jacket is listed', async({page}) =>{

    const testProductPage = new productsPage(page);

    await testProductPage.gotoProductsPage();
    await testProductPage.confirmProductsPage();
    await testProductPage.confirmSauceLabsFleeceJacket();

})

test ('Verify item sauce labs onesie is listed', async({page}) =>{

    const testProductPage = new productsPage(page);

    await testProductPage.gotoProductsPage();
    await testProductPage.confirmProductsPage();
    await testProductPage.confirmSauceLabsOnesie();

})

test ('Verify item red t-shirt is listed', async({page}) =>{

    const testProductPage = new productsPage(page);

    await testProductPage.gotoProductsPage();
    await testProductPage.confirmProductsPage();
    await testProductPage.confirmSauceLabsRedTshirt();

})