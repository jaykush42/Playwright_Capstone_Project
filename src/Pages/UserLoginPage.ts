import { Page, expect } from '@playwright/test';
import { UserLoginPageSelectors } from '../Locators/UserLoginPageSelectors';

export class UserLoginPage {
  private po: UserLoginPageSelectors;

  constructor(page: Page) {
    this.po = new UserLoginPageSelectors(page);
  }

  async login(email: string, password: string) {
    await expect(this.po.loginHeading).toBeVisible();

    await this.po.emailInput.fill(email);
    await this.po.passwordInput.fill(password);

    await this.po.submitButton.click(); // auto-wait
  }
}
