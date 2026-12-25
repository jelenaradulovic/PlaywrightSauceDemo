import { Locator, Page } from "@playwright/test";

export class CheckoutCompletedPage {
  readonly page: Page;
  readonly generatePdfOrder: Locator;
  readonly backToHome: Locator;

  constructor(page: Page) {
    this.page = page;
    this.generatePdfOrder = page.locator('[data-test="generate-pdf-order"]');
    this.backToHome = page.locator('[data-test="back-to-products"]');
  }

  async gotogeneratePdfOrder() {
    await this.generatePdfOrder.click();
  }

  async backToProductsPage() {
    await this.backToHome.click();
  }
}
