import { Page, Locator } from '@playwright/test'

export class loginPage {
    readonly page: Page;
    readonly userName: Locator;
    readonly passWord: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.userName = page.locator('#user-name');
        this.passWord = page.locator('#password');
        this.loginButton = page.locator('input.submit-button');
    }

    async gotoLoginPage(){
        await this.page.goto('https://www.saucedemo.com/');
    }    
    async populateUserName(userName: string, password:string) {
        await this.userName.fill(userName);
        await this.passWord.fill(password);
        await this.loginButton.click();
    }

    async verifyLogin(){
        await this.page.waitForURL('https://www.saucedemo.com/inventory.html')
    }


}