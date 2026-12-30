import { test, expect, type Page } from "@playwright/test";
import { LoginPage } from "../page-objects/loginPage";
import { ProductPage } from "../page-objects/productPage";
import { YourCartPage } from "../page-objects/yourCartPage";
import { CheckoutPage } from "../page-objects/checkoutPage";
import { CheckoutOverviewPage } from "../page-objects/checkoutOverviewPage";
import { CheckoutCompletedPage } from "../page-objects/checkoutCompletedPage";
import userData from "./test-data/users.json";
import orderData from "./test-data/orders.json";
import { calculateOrder } from "../utils/orderCalculator";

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
  const prices: Record<string, number> = orderData.prices;

  async function completeOrder(page: Page, product: string) {
    const price = `$${prices[product].toFixed(2)}`;

    await productPage.addProductByName(product);
    await productPage.cart.click();
    await expect(page).toHaveURL(/cart/);
    await expect(productPage.itemNames).toHaveText([product]);
    await expect(productPage.itemPrices).toHaveText([price]);

    await yourCartPage.gotoCheckout();
    await checkoutPage.gotoCheckoutOverview(
      userData.dataCheckout.firstName,
      userData.dataCheckout.lastName,
      userData.dataCheckout.zipCode,
    );
    await expect(productPage.itemNames).toHaveText([product]);
    await expect(productPage.itemPrices).toHaveText([price]);

    await checkoutOverviewPage.gotoCheckoutComplete();
    await expect(checkoutCompletedPage.titleComplete).toHaveText(
      "Checkout: Complete!",
    );
    await expect(checkoutCompletedPage.headerComplete).toHaveText(
      "Thank you for your order!",
    );
  }

  test("Make the order and back to home page", async ({ page }) => {
    await completeOrder(page, orderData.orders[0].products[0]);
    await checkoutCompletedPage.backToProductsPage();
    await expect(productPage.products).toBeVisible();
  });

  test("Make the order and generate PDF for order", async ({ page }) => {
    await completeOrder(page, orderData.orders[0].products[0]);
    const downloadPromise = page.waitForEvent("download");
    await checkoutCompletedPage.gotogeneratePdfOrder();
    const download = await downloadPromise;
    expect(download.suggestedFilename()).toMatch(/\.pdf$/i);
    const filePath = `./downloads/${download.suggestedFilename()}`;
    await download.saveAs(filePath);
  });

  for (const { scenario, products } of orderData.orders) {
    test(`Order calculation: ${scenario}`, async ({ page }) => {
      const productPrices = products.map((name) => prices[name]);
      const expected = calculateOrder(productPrices, orderData.taxRate);

      for (const name of products) {
        await productPage.addProductByName(name);
      }
      await expect(productPage.cart).toHaveText(String(products.length));

      await productPage.cart.click();
      await expect(page).toHaveURL(/cart/);
      await yourCartPage.gotoCheckout();
      await checkoutPage.gotoCheckoutOverview(
        userData.dataCheckout.firstName,
        userData.dataCheckout.lastName,
        userData.dataCheckout.zipCode,
      );

      // Validate products and prices on checkout overview page
      await expect(productPage.itemNames).toHaveText(products);
      await expect(productPage.itemPrices).toHaveText(
        productPrices.map((p) => `$${p.toFixed(2)}`),
      );

      // Validate calculation
      await expect(checkoutOverviewPage.itemTotal).toHaveText(
        `Item total: ${expected.subtotal}`,
      );
      await expect(checkoutOverviewPage.tax).toHaveText(`Tax: ${expected.tax}`);
      await expect(checkoutOverviewPage.summaryTotal).toHaveText(
        `Total: ${expected.total}`,
      );

      await checkoutOverviewPage.gotoCheckoutComplete();
      await expect(checkoutCompletedPage.headerComplete).toHaveText(
        "Thank you for your order!",
      );
    });
  }
});
