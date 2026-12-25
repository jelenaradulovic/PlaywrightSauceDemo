import { test, expect } from "@playwright/test";
import { LoginPage } from "../page-objects/loginPage";
import { ProductPage } from "../page-objects/productPage";
import { BurgerMenuPage } from "../page-objects/burgerMenuPage";
import userData from "./test-data/users.json";

test.describe("About", () => {
  let loginPage: LoginPage;
  let productPage: ProductPage;
  let burgerMenuPage: BurgerMenuPage;
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    burgerMenuPage = new BurgerMenuPage(page);
    await page.goto("/");
  });

  test("An About page loads correctly", async ({ page }) => {
    await loginPage.login(
      process.env.SAUCE_USERNAME!,
      process.env.SAUCE_PASSWORD!,
    );
    await expect(productPage.products).toBeVisible();
    await loginPage.burgerMenu.click();
    await burgerMenuPage.about.click();
    await expect(page).toHaveURL("https://saucelabs.com/");
  });

  test("An error on an About page", async ({ page }) => {
    await loginPage.login(
      userData.problemUser.username,
      userData.problemUser.password,
    );
    await expect(productPage.products).toBeVisible();
    await loginPage.burgerMenu.click();
    await burgerMenuPage.about.click();
    await expect(page).toHaveURL("https://saucelabs.com/error/404");
  });
});
