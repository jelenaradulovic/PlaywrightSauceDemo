import { Locator, Page } from "@playwright/test";

export class YourCartPage {
  readonly page: Page;
  readonly checkout: Locator;
  readonly continueShoping: Locator;

  constructor(page: Page) {
    this.page = page;
    this.checkout = page.locator('[data-test="checkout"]');
    this.continueShoping= page.locator('[data-test="continue-shopping"]');
  }

  async gotoCheckout() {
    await this.checkout.click();
  }
}
