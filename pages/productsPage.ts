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
    }

}