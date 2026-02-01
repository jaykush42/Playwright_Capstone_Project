import { Page, Locator } from '@playwright/test';

export class UserLoginPageSelectors {
  readonly loginHeading: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    this.loginHeading = page.locator("//h2[text()='User Login']");
    this.emailInput = page.locator('[name="email"]');
    this.passwordInput = page.locator('[name="password"]');
    this.submitButton = page.locator("//button[@type='submit']");
  }
}
