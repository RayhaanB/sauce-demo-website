import { Locator, Page, expect } from "@playwright/test";
import {faker} from "@faker-js/faker";

export class LoginAccount {
    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;


    constructor(page: Page){
        this.page = page;
        this.username = page.locator('[data-test="username"]');
        this.password = page.locator('[data-test="password"]');
        this.loginButton =  page.locator('[data-test="login-button"]');
    }

    async goTo(){
        await this.page.goto('https://www.saucedemo.com/');
    }

    async fillForm(){
        await this.username.fill('standard_user');
        await this.password.fill('secret_sauce');
        await this.loginButton.click();

    }


}