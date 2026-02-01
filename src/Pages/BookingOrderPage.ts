// pages/BookingOrderPage.ts
import { Page } from '@playwright/test';
import { BookingOrderPageObjects } from '../Locators/BookingOrderPageSelectors';

export class BookingOrderPage {
  readonly page: Page;
  readonly po: BookingOrderPageObjects;

  constructor(page: Page) {
    this.page = page;
    this.po = new BookingOrderPageObjects(page);
  }

  async fillBookingOrderDetails(details: string[]) {
    if (details[0])
      await this.po.firstName.fill(details[0]);

    await this.po.lastName.fill(details[1]);

    if (details[2])
      await this.po.email.fill(details[2]);

    if (details[3])
      await this.po.phone.fill(details[3]);

    await this.po.address.fill(details[4]);

    if (details[5])
      await this.po.city.fill(details[5]);

    await this.po.state.fill(details[6]);
    await this.po.zip.fill(details[7]);

    if (details.length > 8)
      await this.addAdditionalInformation(details[8]);
  }

  async addAdditionalInformation(info: string) {
    await this.po.additionalInformation.scrollIntoViewIfNeeded();
    await this.po.additionalInformation.fill(info);
  }

  async applyCoupon(coupon: string) {
    await this.po.couponCode.fill(coupon);
    await this.po.applyCoupon.click(); // auto-waits for navigation and network idle
  }

  async placeOrder(coupon: string) {
    await this.applyCoupon(coupon);
    await this.po.placeOrder.click(); 
  }
}
