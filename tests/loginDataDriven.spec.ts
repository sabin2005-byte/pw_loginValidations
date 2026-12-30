import { test, expect} from '@playwright/test';
import { loginPage } from '../pages/loginPage';
import loginData from '../test-data/loginData.json';

loginData.forEach((data) => {

    if(!data.run) return;


    test(`Login Test - ${data.username}`, async ({ page }) => {

      const LoginPage = new loginPage(page);

      await LoginPage.gotoLoginPage();
      await LoginPage.populateUserNamePW(data.username, data.password);

      if(data.expected === 'success') {
       await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
      } else {
      await expect(LoginPage.errorMessage).toContainText(data.expected);
      } 
  });

})
