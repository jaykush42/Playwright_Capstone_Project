import { Page, expect } from '@playwright/test';
import { CarDetailsPageSelectors } from '../Locators/CarDetailsPageSelectors';

export class CarDetailsPage {
  private po: CarDetailsPageSelectors;

  constructor(page: Page) {
    this.po = new CarDetailsPageSelectors(page);
  }

  async fillBookingDetails(details: string[]) {
    // wait until car name is loaded (not "()")
    await expect(this.po.selectedCarName).not.toHaveText('()');

    await this.po.pickUpDate.fill(details[0]);
    await this.po.returnDate.fill(details[1]);

    if (details[2] === 'true') await this.selectAddon(this.po.childSeat);
    if (details[3] === 'true') await this.selectAddon(this.po.babyChair);
    if (details[4] === 'true') await this.selectAddon(this.po.gps);
    if (details[5] === 'true') await this.selectAddon(this.po.trailer);
    if (details[6] === 'true') await this.selectAddon(this.po.roofRack);

    // wait until price is valid (not ₹NaN)
    await expect(this.po.totalPrice).not.toContainText('₹NaN');

    await this.po.rentNow.click(); // auto-wait
  }

  private async selectAddon(addon: any) {
    await addon.click();
  }
}
