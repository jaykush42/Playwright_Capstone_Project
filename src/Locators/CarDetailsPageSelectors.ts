import { Page, Locator } from "@playwright/test";

export class CarDetailsPageSelectors {
  readonly selectedCarName: Locator;
  readonly pickUpDate: Locator;
  readonly returnDate: Locator;

  readonly childSeat: Locator;
  readonly babyChair: Locator;
  readonly gps: Locator;
  readonly trailer: Locator;
  readonly roofRack: Locator;

  readonly totalPrice: Locator;
  readonly rentNow: Locator;

  constructor(page: Page) {
    this.selectedCarName = page.locator('//h3[@class="fw-bold"]');

    this.pickUpDate = page.locator(
      "//label[contains(text(), 'Pick-Up')]/following-sibling::input",
    );
    this.returnDate = page.locator(
      "//label[contains(text(), 'Return')]/following-sibling::input",
    );

    this.childSeat = page.getByLabel("Child seat");
    this.babyChair = page.getByLabel("Baby chair");
    this.gps = page.getByLabel("GPS");
    this.trailer = page.getByLabel("Trailer");
    this.roofRack = page.getByLabel("Roof rack");

    this.totalPrice = page.locator("h6");
    this.rentNow = page.locator(
      "//button[@type='button' and text()='Rent Now']",
    );
  }
}
