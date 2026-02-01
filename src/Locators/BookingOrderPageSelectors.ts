// pages/BookingOrderPageObjects.ts
import { Page, Locator } from '@playwright/test';

export class BookingOrderPageObjects {
  readonly page: Page;

  readonly firstName: Locator;
  readonly lastName: Locator;
  readonly email: Locator;
  readonly phone: Locator;
  readonly address: Locator;
  readonly city: Locator;
  readonly state: Locator;
  readonly zip: Locator;
  readonly additionalInformation: Locator;
  readonly couponCode: Locator;
  readonly applyCoupon: Locator;
  readonly placeOrder: Locator;

  constructor(page: Page) {
    this.page = page;

    this.firstName = page.locator('[name="firstName"]');
    this.lastName = page.locator('[name="lastName"]');
    this.email = page.locator('[name="email"]');
    this.phone = page.locator('[name="phone"]');
    this.address = page.locator('[name="address"]');
    this.city = page.locator('[name="city"]');
    this.state = page.locator('[name="state"]');
    this.zip = page.locator('[name="zip"]');

    this.additionalInformation = page.locator('.additional-information textarea');
    this.couponCode = page.locator('.coupon-code input[type="text"]');
    this.applyCoupon = page.locator('.coupon-code button');
    this.placeOrder = page.locator('.order-summary .place-order');
  }
}
