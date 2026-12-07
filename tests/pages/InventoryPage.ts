import { Locator, Page } from "@playwright/test";

export class InventoryPage {
  readonly page: Page;
  readonly heading: Locator;
  readonly cartNavButton: Locator;
  readonly cartCount: Locator;

  constructor(page: Page) {
    this.page = page;
    this.heading = page.locator("#inventory-view h2");
    this.cartNavButton = page.locator("#nav-cart");
    this.cartCount = page.locator("#cart-count");
  }

  async addProductToCart(productId: string) {
    await this.page.getByTestId(`add-${productId}`).click();
  }

  async openCart() {
    await this.cartNavButton.click();
  }
}
