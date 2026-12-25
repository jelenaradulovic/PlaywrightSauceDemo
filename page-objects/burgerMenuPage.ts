import { Locator, Page } from "@playwright/test";

export class BurgerMenuPage {
  readonly page: Page;
  readonly allItems: Locator;
  readonly dynamicCatalog: Locator;
  readonly lazyLoad: Locator;
  readonly spinner: Locator;
  readonly slider: Locator;
  readonly about: Locator;
  readonly logout: Locator;
  readonly resetAppState: Locator;

  constructor(page: Page) {
    this.page = page;
    this.allItems = page.locator('[data-test="inventory-sidebar-link"]');
    this.dynamicCatalog = page.locator(
      '[data-test="dynamic-catalog-sidebar-link"]',
    );
    this.lazyLoad = page.locator(
      '[data-test="dynamic-catalog-lazy-load-link"]',
    );
    this.spinner = page.locator('[data-test="dynamic-catalog-spinner-link"]');
    this.slider = page.locator('[data-test="dynamic-catalog-slider-link"]');
    this.about = page.locator('[data-test="about-sidebar-link"]');
    this.logout = page.locator('[data-test="logout-sidebar-link"]');
    this.resetAppState = page.locator('[data-test="reset-sidebar-link"]');
  }
}
