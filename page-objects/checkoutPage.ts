import { Locator, Page, expect } from "@playwright/test";

export class CheckoutPage {
  readonly page: Page;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly postalCodeInput: Locator;
  readonly continue: Locator;
  readonly cancel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.firstNameInput = page.locator('[data-test="firstName"]');
    this.lastNameInput= page.locator('[data-test="lastName"]');
    this.postalCodeInput= page.locator('[data-test="postalCode"]');
    this.continue = page.locator('[data-test="continue"]');
    this.cancel = page.locator('[data-test="cancel"]');
  }

 async gotoCheckoutOverview(firstName: string, lastName: string, postalCode: string): Promise<void> {
  await expect(async () => {
    await this.firstNameInput.fill(firstName);
    await this.lastNameInput.fill(lastName);
    await this.postalCodeInput.fill(postalCode);

    await expect(this.firstNameInput).toHaveValue(firstName, { timeout: 1000 });
    await expect(this.lastNameInput).toHaveValue(lastName, { timeout: 1000 });
    await expect(this.postalCodeInput).toHaveValue(postalCode, { timeout: 1000 });
  }).toPass({ timeout: 10000 });

  await this.continue.click();
}
}
