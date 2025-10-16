import { Page, expect } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly signupLoginBtn = 'a[href="/login"]';
  readonly productsBtn = 'a[href="/products"]';

  constructor(page: Page) {
    this.page = page;
  }

  async openHomePage() {
    await this.page.goto("https://automationexercise.com/");
    await expect(this.page).toHaveTitle(/Automation Exercise/);
  }

  async clickSignupLogin() {
    await this.page.click(this.signupLoginBtn);
  }

  async goToProducts() {
    await this.page.click(this.productsBtn);
  }
}
