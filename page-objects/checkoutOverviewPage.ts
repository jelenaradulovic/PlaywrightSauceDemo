import { Locator, Page } from "@playwright/test";

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly finish: Locator;
  readonly cancel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.finish = page.locator('[data-test="finish"]');
    this.cancel = page.locator('[data-test="cancel"]');
  }

  async gotoCheckoutComplete() {
    await this.finish.click();
  }

   async cancelCompleteCheckout() {
    await this.cancel.click();
  }
}
