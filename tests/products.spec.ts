import { test, expect, Dialog } from "@playwright/test";
import { LoginPage } from "../page-objects/loginPage";
import { ProductPage } from "../page-objects/productPage";
import userData from "./test-data/users.json";

test.describe("Products – standard_user", () => {
  let loginPage: LoginPage;
  let productPage: ProductPage;
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    await page.goto(userData.url);
    await loginPage.login(
      process.env.SAUCE_USERNAME!,
      process.env.SAUCE_PASSWORD!,
    );
    await expect(productPage.products).toBeVisible();
  });

  test("Add product to cart", async ({ page }) => {
    await productPage.addProduct();
    await expect(productPage.cartItems).toBeVisible();
  });

  test("Remove product from cart", async ({ page }) => {
    await productPage.addProduct();
    await productPage.removeProduct();
    await expect(productPage.emptyCart).toBeVisible();
  });

  test("Sort products by name A to Z", async ({ page }) => {
    await productPage.sortProducts("az");
    const names = await productPage.getNames();
    expect(names).toEqual([...names].sort());
  });

  test("Sort products by name Z to A", async ({ page }) => {
    await productPage.sortProducts("za");
    const names = await productPage.getNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test("Sort products by Price (low to high)", async ({ page }) => {
    await productPage.sortProducts("lohi");
    const prices = await productPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test("Sort products by Price (high to low)", async ({ page }) => {
    await productPage.sortProducts("hilo");
    const prices = await productPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });
});

test.describe("Products – error_user", () => {
  let loginPage: LoginPage;
  let productPage: ProductPage;
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    await page.goto(userData.url);
    await loginPage.login(
      userData.errorUser.username,
      userData.errorUser.password,
    );
    await expect(productPage.products).toBeVisible();
  });
  test("Sorting is blocked", async ({ page }) => {
    const namesBefore = await productPage.getNames();
    let dialogType = "";
    let dialogMessage = "";
    page.once("dialog", async (dialog) => {
      dialogType = dialog.type();
      dialogMessage = dialog.message();
      await dialog.accept();
    });

    await productPage.sortProducts("hilo");
    await expect
      .poll(() => dialogMessage)
      .toBe("Sorting is broken! This error has been reported to Backtrace.");
    expect(dialogType).toBe("alert");
    expect(await productPage.getNames()).toEqual(namesBefore);
  });
});
