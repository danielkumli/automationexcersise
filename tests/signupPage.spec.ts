import {test, expect} from '@playwright/test';
import { LoginPage } from '../pom_pages/loginPage';

test("Verify Login/Signup page elements visibility", async ({page})=>{
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await expect(page.getByRole('heading', {name:'This site asks for consent to use your data'})).toBeVisible();
    await page.getByRole('button', {name:'Consent'}).click();
    await expect(loginPage.passwordFieldLogin).toBeVisible();
    await expect(loginPage.signupFieldEmail).toBeVisible();
    await expect(loginPage.signupFieldName).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
    await expect(loginPage.signupButton).toBeVisible();
});
test("Verify signup flow", async ({page})=>{
    const loginPage= new LoginPage(page);
    await loginPage.goto();
    await expect(page.getByRole('heading', {name:'This site asks for consent to use your data'})).toBeVisible();
    await page.getByRole('button', {name:'Consent'}).click();
    const uniqueEmail = `test.${Date.now()}@example.com`;
    await loginPage.signup('Test User', uniqueEmail);
    await expect(page).toHaveURL('/signup');
    await page.locator('[id="id_gender1"]').click();


});