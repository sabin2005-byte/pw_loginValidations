import {Page, Locator} from '@playwright/test';

export class addEachProduct {
    readonly page:Page;
    readonly product:Locator;

    constructor (page:Page) {
        this.page = page;
        this.product = page.locator('')

    }
    async gotoProductsPage(){
        await this.page.goto('https://www.saucedemo.com/inventory.html');
    }    

    async confirmProductsPage(){
        await this.page.waitForURL('https://www.saucedemo.com/inventory.html') //change
    }

}