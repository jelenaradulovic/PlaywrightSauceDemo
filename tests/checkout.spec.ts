import { test, expect } from "@playwright/test";
import { LoginPage } from "../page-objects/loginPage";
import { ProductPage } from "../page-objects/productPage";
import { YourCartPage } from "../page-objects/yourCartPage";
import { CheckoutPage } from "../page-objects/checkoutPage";
import { CheckoutOverviewPage } from "../page-objects/checkoutOverviewPage";
import { CheckoutCompletedPage } from "../page-objects/checkoutCompletedPage";
import userData from "./test-data/users.json";

test.describe("Checkout", () => {
  let loginPage: LoginPage;
  let productPage: ProductPage;
  let yourCartPage: YourCartPage;
  let checkoutPage: CheckoutPage;
  let checkoutOverviewPage: CheckoutOverviewPage;
  let checkoutCompletedPage: CheckoutCompletedPage;
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    yourCartPage = new YourCartPage(page);
    checkoutPage = new CheckoutPage(page);
    checkoutOverviewPage = new CheckoutOverviewPage(page);
    checkoutCompletedPage = new CheckoutCompletedPage(page);
    await page.goto("/");
    await loginPage.login(
      process.env.SAUCE_USERNAME!,
      process.env.SAUCE_PASSWORD!,
    );
    await expect(productPage.products).toBeVisible();
  });

  test("Make the order and back to home page", async ({ page }) => {
    await productPage.addProduct();
    await expect(productPage.cartItems).toBeVisible();
    await productPage.cart.click();
    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    await expect(page.getByText("$29.99")).toBeVisible();
    await yourCartPage.gotoCheckout();
    await checkoutPage.gotoCheckoutOverview("Test", "Testic", "12345");
    // Validate checkout overview page
    await expect(page.getByText("Checkout: Overview")).toBeVisible();
    // Validate added products on checkout overview page
    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    await expect(page.locator(".inventory_item_price")).toBeVisible();
    await checkoutOverviewPage.gotoCheckoutComplete();

    // Validate Checkout completed
    await expect(page.getByText("Checkout: Complete!")).toBeVisible();
    await expect(page.getByText("Thank you for your order!")).toBeVisible();
    await checkoutCompletedPage.backToProductsPage();
    await expect(productPage.products).toBeVisible();
  });
  test("Make the order and generate PDF for order", async ({ page }) => {
    await productPage.addProduct();
    await expect(productPage.cartItems).toBeVisible();
    await productPage.cart.click();
    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    await expect(page.getByText("$29.99")).toBeVisible();
    await yourCartPage.gotoCheckout();
    await checkoutPage.gotoCheckoutOverview("Test", "Testic", "12345");
    // Validate checkout overview page
    await expect(page.getByText("Checkout: Overview")).toBeVisible();
    // Validate added products on checkout overview page
    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    await expect(page.locator(".inventory_item_price")).toBeVisible();
    await checkoutOverviewPage.gotoCheckoutComplete();

    // Validate Checkout completed
    await expect(page.getByText("Checkout: Complete!")).toBeVisible();
    await expect(page.getByText("Thank you for your order!")).toBeVisible();
    const downloadPromise = page.waitForEvent("download");
    await checkoutCompletedPage.gotogeneratePdfOrder();
    const download = await downloadPromise;
    const filePath = `./downloads/${download.suggestedFilename()}`;
    await download.saveAs(filePath);
  });
});
