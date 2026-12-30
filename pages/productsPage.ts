import {Page, Locator, expect} from '@playwright/test';

export class productsPage {
    readonly page: Page;
    readonly productPageTitle: Locator;
    readonly inventoryItem: Locator;
    readonly inventoryItemPrice: Locator;
    readonly addToCartButtonBackpack: Locator;
    readonly addToCartButtonBikeLight: Locator;
    readonly addToCartButtonBoltTshirt: Locator;
    readonly addToCartButtonFleeceJacket: Locator;
    readonly addToCartButtonOnesie: Locator;
    readonly addToCartButtonRedTshirt: Locator;

    constructor (page:Page) {
        this.page = page;
        this.productPageTitle = page.locator('[data-test="title"]');
        this.inventoryItem = page.locator('[data-test="inventory-item-name"]');
        this.inventoryItemPrice = page.locator('[data-test="inventory-item-price"]');
        this.addToCartButtonBackpack = page.locator('[data-test="add-to-cart-sauce-labs-backpack"]');
        this.addToCartButtonBikeLight = page.locator('[data-test="add-to-cart-sauce-labs-bike-light"]');
        this.addToCartButtonBoltTshirt = page.locator('[data-test="add-to-cart-sauce-labs-bolt-t-shirt"]');
        this.addToCartButtonFleeceJacket = page.locator('[data-test="add-to-cart-sauce-labs-fleece-jacket"]');
        this.addToCartButtonOnesie = page.locator('[data-test="add-to-cart-sauce-labs-onesie"]');
        this.addToCartButtonRedTshirt = page.locator('[data-test="add-to-cart-test.allthethings()-t-shirt-(red)"]');

    }
    async gotoProductsPage(){
        await this.page.goto('https://www.saucedemo.com/inventory.html');
    }    

    async confirmProductsPage(){
        await this.page.waitForURL('https://www.saucedemo.com/inventory.html');
        await expect(this.productPageTitle).toHaveText('Products');
    }
    
    async confirmSauceLabsBackpack(){
        await expect(this.inventoryItem.filter({ hasText: 'Sauce Labs Backpack'})).toHaveText('Sauce Labs Backpack');
        await expect(this.inventoryItemPrice.filter({ hasText: '$29.99'})).toHaveText('$29.99');
        await expect(this.addToCartButtonBackpack).toBeVisible();
    }

    async confirmSauceLabsBikeLight(){
        await expect(this.inventoryItem.filter({ hasText: 'Sauce Labs Bike Light'})).toHaveText('Sauce Labs Bike Light');
        await expect(this.inventoryItemPrice.filter({ hasText: '$9.99'})).toHaveText('$9.99');
        await expect(this.addToCartButtonBikeLight).toBeVisible();
    }

    async confirmSauceLabsBoltTshirt(){
        await expect(this.inventoryItem.filter({ hasText: 'Sauce Labs Bolt T-Shirt'})).toHaveText('Sauce Labs Bolt T-Shirt');
        await expect(this.inventoryItemPrice.nth(2)).toHaveText('$15.99');
        await expect(this.addToCartButtonBoltTshirt).toBeVisible();
    }

    async confirmSauceLabsFleeceJacket(){
        await expect(this.inventoryItem.filter({ hasText: 'Sauce Labs Fleece Jacket'})).toHaveText('Sauce Labs Fleece Jacket');
        await expect(this.inventoryItemPrice.filter({ hasText: '$49.99'})).toHaveText('$49.99');
        await expect(this.addToCartButtonFleeceJacket).toBeVisible();
    }

    async confirmSauceLabsOnesie(){
        await expect(this.inventoryItem.filter({ hasText: 'Sauce Labs Onesie'})).toHaveText('Sauce Labs Onesie');
        await expect(this.inventoryItemPrice.filter({ hasText: '$7.99'})).toHaveText('$7.99');
        await expect(this.addToCartButtonOnesie).toBeVisible();
    }

    async confirmSauceLabsRedTshirt(){
        await expect(this.inventoryItem.filter({ hasText: 'Test.allTheThings() T-Shirt (Red)'})).toHaveText('Test.allTheThings() T-Shirt (Red)');
        await expect(this.inventoryItemPrice.nth(5)).toHaveText('$15.99');
        await expect(this.addToCartButtonRedTshirt).toBeVisible();
    }
}