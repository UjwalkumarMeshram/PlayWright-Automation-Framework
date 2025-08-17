import { Browser, BrowserContext, Page, chromium } from '@playwright/test';

export class BasePage {
    browser: Browser;
    context: BrowserContext;
    page: Page;

    // Launch browser and open a new page
    async init() {
        this.browser = await chromium.launch();
        this.context = await this.browser.newContext();
        this.page = await this.context.newPage();
    }

    // Navigate to a given URL
    async navigateTo(url: string) {
        await this.page.goto(url);
    }

    // Close browser after tests
    async quit() {
        await this.browser.close();
    }
}