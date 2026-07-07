import {expect, type Locator, type Page} from '@playwright/test';

export class LoginPage {
    readonly homepage: Page;
    readonly url: string = "/login";
    readonly emailFieldLogin: Locator;
    readonly passwordFieldLogin: Locator;
    readonly signupFieldName: Locator;
    readonly signupFieldEmail: Locator;
    readonly loginButton: Locator;
    readonly signupButton: Locator;


    constructor(page: Page){
        this.homepage = page;
        this.url= '/login';
        this.emailFieldLogin = page.locator('[data-qa="login-email"]');
        this.passwordFieldLogin= page.locator('[data-qa="login-password"]');
        this.signupFieldName= page.locator('[data-qa="signup-name"]');
        this.signupFieldEmail=page.locator('[data-qa="signup-email"]');
        this.loginButton=page.locator('[data-qa="login-button"]');
        this.signupButton=page.locator('[data-qa="signup-button"]');

    };
async goto(){
    await this.homepage.goto(this.url);
}
async login(email: string, password: string){
    await this.emailFieldLogin.fill(email);
    await this.passwordFieldLogin.fill(password);
    await this.loginButton.click();
}

async signup(name: string, email: string){
    await this.signupFieldEmail.fill(email);
    await this.signupFieldName.fill(name);
    await this.signupButton.click();

}
};