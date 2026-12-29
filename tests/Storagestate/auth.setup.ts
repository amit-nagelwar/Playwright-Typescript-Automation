import {test as setup, expect} from "@playwright/test"
import loginData from "../../testData/loginData.json";
setup('authenticated login session',async({ page })=>{

     await page.goto('https://www.saucedemo.com/');
     await page.getByPlaceholder('Username').fill(loginData.validUser.username);
     await page.getByPlaceholder('Password').fill(loginData.validUser.password);
     await page.getByRole('button', { name: 'Login' }).click();  
     await expect(page.getByText('Products')).toBeVisible();
     await expect(page).toHaveURL(/inventory/);

     await page.context().storageState( { path:'auth/user.json' } );

})