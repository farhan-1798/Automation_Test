import { Page, expect } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly emailInput = 'input[data-qa="login-email"]';
  readonly passwordInput = 'input[data-qa="login-password"]';
  readonly loginBtn = 'button[data-qa="login-button"]';
  readonly loggedInText = '//*[contains(text(),"Logged in as")]';

  constructor(page: Page) {
    this.page = page;
  }

  async login(email: string, password: string) {
    await this.page.fill(this.emailInput, email);
    await this.page.fill(this.passwordInput, password);
    await this.page.click(this.loginBtn);
    await expect(this.page.locator(this.loggedInText)).toBeVisible();
  }
}
