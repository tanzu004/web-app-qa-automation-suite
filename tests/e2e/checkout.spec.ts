import { expect, test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";
import { CheckoutPage } from "../pages/CheckoutPage";

test.describe("Checkout Flow", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await loginPage.goto();
    await loginPage.login("standard_user", "secret_pass");
    await inventoryPage.addProductToCart("p1");
    await inventoryPage.openCart();
    await cartPage.proceedToCheckout();
  });

  test("validates missing shipping information", async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.submitShipping("", "", "");
    await expect(checkoutPage.errorAlert).toBeVisible();
    await expect(checkoutPage.errorAlert).toContainText("Shipping details");
  });

  test("completes checkout and displays order confirmation", async ({ page }) => {
    const checkoutPage = new CheckoutPage(page);
    await checkoutPage.submitShipping("Tanzeel Hashmi", "MG Road, Bangalore", "560001");
    await expect(checkoutPage.confirmationMessage).toBeVisible();
    await expect(checkoutPage.confirmationMessage).toContainText("ORD-2026-8841");
  });
});
