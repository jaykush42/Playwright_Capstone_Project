import { Page, expect } from '@playwright/test';
import { HomePageSelectors } from '../Locators/HomePageSelectors';

export class HomePage {
  private selectors: HomePageSelectors;

  constructor(page: Page) {
    this.selectors = new HomePageSelectors(page);
  }

  async verifyHomeLogo() {
    await expect(this.selectors.homeLogo).toBeVisible();
    await expect(this.selectors.homePageImg).toBeVisible();
  }

  async clickOnCarsButton() {
    await this.selectors.carsButton.click(); 
  }

  async clickOnUserLoginButton() {
    await this.verifyHomeLogo();
    await this.selectors.userLoginButton.click();
  }

  async clickOnHostLoginButton() {
    await this.verifyHomeLogo();
    await this.selectors.hostLoginButton.click();
  }
}
