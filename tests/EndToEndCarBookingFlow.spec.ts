import { test, expect } from '@playwright/test';
import { HomePage } from '../src/Pages/HomePage';
import { UserLoginPage } from '../src/Pages/UserLoginPage';
import { SearchedPage } from '../src/Pages/SearchedPage';
import { CarDetailsPage } from '../src/Pages/CarDetailsPage';
import { BookingOrderPage } from '../src/Pages/BookingOrderPage';
import { takeScreenshot } from '../src/Utils/screenshot';


test.afterEach(async ({ page }, testInfo) => {
  if (testInfo.status !== testInfo.expectedStatus) {
    await page.screenshot({
      path: `Screenshots/FAILED-${testInfo.title}.png`,
      fullPage: true,
    });
  }
});


test('End to End Booking Flow', async ({ page }, testInfo) => {
  await page.goto('/');

  const home = new HomePage(page);

  await home.verifyHomeLogo();

  await takeScreenshot(page, testInfo, '01-home-page');

  await home.clickOnUserLoginButton();

  const login = new UserLoginPage(page);
  await login.login(process.env.EMAIL!, process.env.PASSWORD!);

  const searched = new SearchedPage(page);
  await searched.selectCar(
    process.env.CAR_NAME!,
    process.env.CAR_YEAR!,
    process.env.CAR_PRICE!
  );

  const carPage = new CarDetailsPage(page);
  await carPage.fillBookingDetails([
    process.env.PICKUP_DATE!,
    process.env.RETURN_DATE!,
    process.env.CHILD_SEAT!,
    process.env.BABY_CHAIR!,
    process.env.GPS!,
    process.env.TRAILER!,
    process.env.ROOF_RACK!,
  ]);

  const booking = new BookingOrderPage(page);
  await booking.fillBookingOrderDetails([
    process.env.FIRST_NAME!,
    process.env.LAST_NAME!,
    process.env.EMAIL!,
    process.env.PHONE!,
    process.env.ADDRESS!,
    process.env.CITY!,
    process.env.STATE!,
    process.env.ZIP!,
    process.env.ADDITIONAL_INFO!,
  ]);

  await booking.placeOrder(process.env.COUPON!);

  await takeScreenshot(page, testInfo, '05-after-booking-details');
});
