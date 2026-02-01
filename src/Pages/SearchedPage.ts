import { Page, expect } from '@playwright/test';
import { SearchedPageSelectors } from '../Locators/SearchedPageSelectors';

export class SearchedPage {
  private page: Page;
  private po: SearchedPageSelectors;

  constructor(page: Page) {
    this.page = page;
    this.po = new SearchedPageSelectors(page);
  }

  async selectCar(carName: string, carYear: string, carPrice: string) {
    console.log(`Searching car ${carName} ${carYear} ${carPrice}`);

    // wait until cards are loaded
    await expect(this.po.cards.first()).toBeVisible({ timeout: 90_000 });

    const count = await this.po.cards.count();
    console.log(`Car List: ${count}`);

    for (let i = 0; i < count; i++) {
      const card = this.po.cards.nth(i);

      const title = await card.locator('.card-title').textContent();
      const price = await card.locator('h4').textContent();
      const yearText = await card.locator('.card-text').textContent();

      if (!title || !price || !yearText) continue;

      if (
        title.trim() === carName &&
        yearText.includes(carYear) &&
        price.includes(carPrice.replace('?', '₹'))
      ) {
        console.log(`Car found: ${title} ${carYear} ${price}`);

        const rentNowBtn = card.locator('.card-footer');

        await rentNowBtn.scrollIntoViewIfNeeded();

        await Promise.all([
          this.page.waitForNavigation({ timeout: 90_000 }),
          rentNowBtn.click(),
        ]);

        return;
      }
    }

    throw new Error(`Car not found: ${carName} ${carYear} ${carPrice}`);
  }
}
