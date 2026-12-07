import { Locator, Page } from "@playwright/test";

export class CheckoutPage {
  readonly page: Page;
  readonly nameInput: Locator;
  readonly addressInput: Locator;
  readonly zipInput: Locator;
  readonly placeOrderButton: Locator;
  readonly errorAlert: Locator;
  readonly confirmationMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameInput = page.locator("#checkout-name");
    this.addressInput = page.locator("#checkout-address");
    this.zipInput = page.locator("#checkout-zip");
    this.placeOrderButton = page.locator("#place-order");
    this.errorAlert = page.locator("#checkout-error");
    this.confirmationMessage = page.locator("#order-confirmation");
  }

  async submitShipping(name: string, address: string, zip: string) {
    await this.nameInput.fill(name);
    await this.addressInput.fill(address);
    await this.zipInput.fill(zip);
    await this.placeOrderButton.click();
  }
}
