import { Locator, Page, expect } from "@playwright/test";
import {faker} from "@faker-js/faker";

export class MenuSelection {
    readonly page: Page;
    readonly allItems: Locator;
    readonly about: Locator;
    readonly logout: Locator;
    readonly resetAppState: Locator;


    constructor(page: Page){
        this.page = page;
        this.allItems = page.locator('[data-test="inventory-sidebar-link"]');
        this.about = page.locator('[data-test="about-sidebar-link"]');
        this.logout = page.locator('[data-test="logout-sidebar-link"]');
        this.resetAppState = page.locator('[data-test="reset-sidebar-link"]');
    }

    async selectMenu(){
        await this.page.locator('#react-burger-menu-btn').click();
    }

    async deselectMenu(){
        await this.page.locator('#react-burger-cross-btn').click();
    }   

    async selectMenuOption(option: string){
        await this.page.locator(`[data-test="${option}"]`).click();
    }

    async selectAllItems(){
        await this.allItems.click();
    }

    async selectAbout(){
        await this.about.click();
    }

    async selectLogout(){
        await this.logout.click();
    }

    async selectResetAppState(){
        await this.resetAppState.click();
    }

}