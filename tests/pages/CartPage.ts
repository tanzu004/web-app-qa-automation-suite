import { Locator, Page } from "@playwright/test";

export class CartPage {
  readonly page: Page;
  readonly cartItems: Locator;
  readonly cartTotal: Locator;
  readonly proceedCheckoutButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartItems = page.locator("#cart-items li");
    this.cartTotal = page.locator("#cart-total");
    this.proceedCheckoutButton = page.locator("#proceed-checkout");
  }

  async removeProduct(productId: string) {
    await this.page.getByTestId(`remove-${productId}`).click();
  }

  async proceedToCheckout() {
    await this.proceedCheckoutButton.click();
  }
}
