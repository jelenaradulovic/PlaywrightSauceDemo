import { test, expect } from '@playwright/test';
import { LoginPage } from '../page-objects/loginPage';
import { ProductPage } from '../page-objects/productPage';
import { BurgerMenuPage } from '../page-objects/burgerMenuPage';
import userData from './test-data/users.json';

const catalogViews = [
  { name: "Lazy Load", link: "lazyLoad" },
  { name: "Spinner", link: "spinner" },
  { name: "Slider", link: "slider" },
] as const;

test.describe("Dynamic catalog", () => {
  let loginPage: LoginPage;
  let productPage: ProductPage;
  let burgerMenuPage: BurgerMenuPage;
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    burgerMenuPage = new BurgerMenuPage(page);
    await page.goto(userData.url);
    await loginPage.login(
      process.env.SAUCE_USERNAME!,
      process.env.SAUCE_PASSWORD!,
    )
    await expect(productPage.products).toBeVisible();
    await loginPage.burgerMenu.click();
    await burgerMenuPage.dynamicCatalog.click();
  });

  for (const { name, link } of catalogViews) {
    test(`should open ${name} view`, async ({ page }) => {
      await burgerMenuPage[link].click();
      await expect(page.getByText(`Dynamic Catalog - ${name}`)).toBeVisible();
    });
  }

 /* test("Chose Lazy Load", async ({ page }) => {
    await burgerMenuPage.lazyLoad.click();
    await expect(page.getByText("Dynamic Catalog - Lazy Load")).toBeVisible();
  });

  test("Chose spinner", async ({ page }) => {
    await burgerMenuPage.spinner.click();
    await expect(page.getByText("Dynamic Catalog - Spinner")).toBeVisible();
  });

  test("Chose Slider", async ({ page }) => {
    await burgerMenuPage.slider.click();
    await expect(page.getByText("Dynamic Catalog - Slider")).toBeVisible();
  });*/
});
