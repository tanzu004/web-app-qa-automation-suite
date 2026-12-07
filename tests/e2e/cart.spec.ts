import { expect, test } from "@playwright/test";
import { LoginPage } from "../pages/LoginPage";
import { InventoryPage } from "../pages/InventoryPage";
import { CartPage } from "../pages/CartPage";

test.describe("Shopping Cart Flow", () => {
  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login("standard_user", "secret_pass");
  });

  test("adds and removes items and updates cart total", async ({ page }) => {
    const inventoryPage = new InventoryPage(page);
    const cartPage = new CartPage(page);

    await inventoryPage.addProductToCart("p1");
    await inventoryPage.addProductToCart("p2");
    await expect(inventoryPage.cartCount).toHaveText("2");

    await inventoryPage.openCart();
    await expect(cartPage.cartItems).toHaveCount(2);
    await expect(cartPage.cartTotal).toHaveText("144.49");

    await cartPage.removeProduct("p2");
    await expect(cartPage.cartItems).toHaveCount(1);
    await expect(cartPage.cartTotal).toHaveText("89.99");
  });
});
