import { Page, Locator } from '@playwright/test';

export class SearchedPageSelectors {
  readonly cards: Locator;

  constructor(page: Page) {
    // each card container
    this.cards = page.locator('.col-md-4 .card');
  }
}
