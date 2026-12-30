import { Locator, Page } from "@playwright/test";

export class CheckoutOverviewPage {
  readonly page: Page;
  readonly finish: Locator;
  readonly cancel: Locator;
  readonly summaryTotal: Locator;
  readonly tax: Locator;
  readonly itemTotal: Locator;

  constructor(page: Page) {
    this.page = page;
    this.finish = page.locator('[data-test="finish"]');
    this.cancel = page.locator('[data-test="cancel"]');
    this.summaryTotal = page.locator('[data-test="total-label"]');
    this.tax = page.locator('[data-test="tax-label"]');
    this.itemTotal= page.locator('[data-test="subtotal-label"]');
  }

  async gotoCheckoutComplete() {
    await this.finish.click();
  }

   async cancelCompleteCheckout() {
    await this.cancel.click();
  }
}
