import { Locator, Page } from "@playwright/test";

export class ProductPage {
  readonly page: Page;
  readonly products: Locator;
  readonly cart: Locator;
  readonly addSauceLabsBackpack: Locator;
  readonly removeSauceLabsBackpack: Locator;
  readonly cartItems: Locator;
  readonly emptyCart: Locator;
  readonly sortDropdown: Locator;
  readonly itemNames: Locator;
  readonly itemPrices: Locator;

  constructor(page: Page) {
    this.page = page;
    this.products = page.locator('[data-test="title"]');
    this.cart = page.locator('[data-test="shopping-cart-link"]');
    this.addSauceLabsBackpack = page.locator(
      '[data-test="add-to-cart-sauce-labs-backpack"]',
    );
    this.cartItems = page.getByLabel("Cart, 1 items");
    this.removeSauceLabsBackpack = page.locator(
      '[data-test="remove-sauce-labs-backpack"]',
    );
    this.emptyCart = page.getByLabel("Cart, empty");
    this.itemNames = page.locator('[data-test="inventory-item-name"]');
    this.itemPrices = page.locator('[data-test="inventory-item-price"]');
    this.sortDropdown = page.locator('[data-test="product-sort-container"]');
  }

  async gotoCart() {
    await this.cart.click();
  }

  async addProduct() {
    await this.addSauceLabsBackpack.click();
  }

  async removeProduct() {
    await this.removeSauceLabsBackpack.click();
  }

  async sortProducts(option: string) {
    await this.sortDropdown.selectOption(option);
  }
  async getNames(): Promise<string[]> {
    return this.itemNames.allTextContents();
  }

  async getPrices(): Promise<number[]> {
    const texts = await this.itemPrices.allTextContents();
    return texts.map((t) => parseFloat(t.replace("$", "")));
  }
  
  async addProductByName(name: string) {
  await this.page
    .locator(".inventory_item")
    .filter({ has: this.page.getByText(name, { exact: true }) })
    .getByRole("button", { name: "Add to cart" })
    .click();
}
}


