import { Page, Locator } from '@playwright/test'

export class loginPage {
    readonly page: Page;
    readonly loginLogo: Locator;
    readonly usernameInputBox: Locator;
    readonly passwordInputBox: Locator;
    readonly loginButton: Locator;
    readonly errorMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.loginLogo = page.locator('.login_logo');
        this.usernameInputBox = page.locator('#user-name');
        this.passwordInputBox = page.locator('#password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.errorMessage = page.locator('[data-test="error"]');
    }

    async gotoLoginPage() {
        await this.page.goto('/');
    }

    async fillUsername(username: string) {
        await this.usernameInputBox.fill(username);
    }

    async fillPassword(password: string) {
        await this.passwordInputBox.fill(password);
    }

    async clickLoginButton() {
        await this.loginButton.click();
    }

    async populateUserNamePW(userName: string, password: string) {
        await this.usernameInputBox.fill(userName);
        await this.passwordInputBox.fill(password);
        await this.loginButton.click();
    }


    async verifyLogin() {
        await this.page.waitForURL('https://www.saucedemo.com/inventory.html')
    }


}