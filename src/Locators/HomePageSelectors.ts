import { Page, Locator } from '@playwright/test';

export class HomePageSelectors {
  readonly homeLogo: Locator;
  readonly carsButton: Locator;
  readonly userLoginButton: Locator;
  readonly hostLoginButton: Locator;
  readonly homePageImg: Locator;

  constructor(page: Page) {
    this.homeLogo = page.locator("//a[@href='/']");
    this.carsButton = page.getByRole('link', { name: 'Cars' });
    this.userLoginButton = page.locator("//button[text()='User Login']");
    this.hostLoginButton = page.locator("//button[text()='Host Login']");
    this.homePageImg = page.getByAltText('Car');;
  }
}
