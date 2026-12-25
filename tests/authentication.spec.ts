import { test, expect } from "@playwright/test";
import { LoginPage } from "../page-objects/loginPage";
import { ProductPage } from "../page-objects/productPage";
import userData from "./test-data/users.json";

test.describe("Authentication", () => {
  let loginPage: LoginPage;
  let productPage: ProductPage;
  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    productPage = new ProductPage(page);
    await page.goto("/");
  });
  test.describe("Login", () => {
    test("Login with valid username and password", async ({ page }) => {
      await loginPage.login(
        process.env.SAUCE_USERNAME!,
        process.env.SAUCE_PASSWORD!,
      );
      await expect(page).toHaveURL("https://www.saucedemo.com/inventory.html");
      await expect(productPage.products).toBeVisible();
    });

    test("Login with invalid password", async () => {
      await loginPage.login(
        userData.invalidPassUser.username,
        userData.invalidPassUser.password,
      );
      await expect(loginPage.errorMessage).toContainText(
        "Epic sadface: Username and password do not match any user in this service",
      );
    });

    test("Login with non-existing username", async () => {
      await loginPage.login("unknown_user", userData.standardUser.password);
      await expect(loginPage.errorMessage).toHaveText(
        "Epic sadface: Username and password do not match any user in this service",
      );
    });

    test("Login with locked out user", async () => {
      await loginPage.login(
        userData.lockedOutUser.username,
        userData.lockedOutUser.password,
      );
      await expect(loginPage.errorMessage).toHaveText(
        "Epic sadface: Sorry, this user has been locked out.",
      );
    });

    test("Login with empty user", async () => {
      await loginPage.login("", userData.standardUser.password);
      await expect(loginPage.errorMessage).toHaveText(
        "Epic sadface: Username is required",
      );
    });

    test("Login with empty password", async () => {
      await loginPage.login(userData.standardUser.username, "");
      await expect(loginPage.errorMessage).toHaveText(
        "Epic sadface: Password is required",
      );
    });
    test("Login with empty fields", async () => {
      await loginPage.login("", "");
      await expect(loginPage.errorMessage).toHaveText(
        "Epic sadface: Username is required",
      );
    });

    test("Error message can be closed", async () => {
      await loginPage.login("", "");
      await expect(loginPage.errorMessage).toBeVisible();
      await loginPage.errorCloseButton.click();
      await expect(loginPage.errorMessage).toBeHidden();
    });
  });

  test.describe("Logout user", () => {
    test("Logout user succesfully", async ({ page }) => {
      await loginPage.login(
        process.env.SAUCE_USERNAME!,
        process.env.SAUCE_PASSWORD!,
      );
      await loginPage.logout();
      await expect(page).toHaveURL(userData.url);
      await expect(loginPage.loginButton).toBeVisible();
    });

    test("Inventory page is not accessible without login", async ({ page }) => {
      await page.goto(userData.url + "inventory.html");
      await expect(loginPage.errorMessage).toHaveText(
        "Epic sadface: You can only access '/inventory.html' when you are logged in.",
      );
    });
    test("Back button after logout does not return to inventory", async ({
      page,
    }) => {
      await loginPage.login(
        // userData.standardUser.username,
        //  userData.standardUser.password,
        process.env.SAUCE_USERNAME!,
        process.env.SAUCE_PASSWORD!,
      );
      await loginPage.logout();
      await page.goBack();
      await expect(loginPage.errorMessage).toHaveText(
        "Epic sadface: You can only access '/inventory.html' when you are logged in.",
      );
    });
  });
});
