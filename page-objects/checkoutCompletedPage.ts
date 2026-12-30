import { Locator, Page } from "@playwright/test";

export class CheckoutCompletedPage {
  readonly page: Page;
  readonly generatePdfOrder: Locator;
  readonly backToHome: Locator;
  readonly titleComplete: Locator;
  readonly headerComplete: Locator;

  constructor(page: Page) {
    this.page = page;
    this.generatePdfOrder = page.locator('[data-test="generate-pdf-order"]');
    this.backToHome = page.locator('[data-test="back-to-products"]');
    this.titleComplete = page.locator('[data-test="title"]');
    this.headerComplete = page.locator('[data-test="complete-header"]');
  }

  async gotogeneratePdfOrder() {
    await this.generatePdfOrder.click();
  }

  async backToProductsPage() {
    await this.backToHome.click();
  }
}
