import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly pageTitle: Locator;
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;
  readonly removeButtons: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.cartItems = page.locator('.cart_item');
    this.checkoutButton = page.locator('[data-test="checkout"]');
    this.continueShoppingButton = page.locator('[data-test="continue-shopping"]');
    this.removeButtons = page.locator('button').filter({ hasText: 'Remove' });
  }

  async getPageTitle(): Promise<string> {
    return await this.getText(this.pageTitle);
  }

  async getCartItemsCount(): Promise<number> {
    return await this.getElementCount(this.cartItems);
  }

  async isProductInCart(productName: string): Promise<boolean> {
    const productItem = this.page.locator('.cart_item').filter({ hasText: productName });
    return await productItem.isVisible();
  }

  async proceedToCheckout(): Promise<void> {
    await this.clickElement(this.checkoutButton);
  }

  async continueShopping(): Promise<void> {
    await this.clickElement(this.continueShoppingButton);
  }

  async removeProductFromCart(productName: string): Promise<void> {
    const productItem = this.page.locator('.cart_item').filter({ hasText: productName });
    const removeButton = productItem.locator('button').filter({ hasText: 'Remove' });
    await this.clickElement(removeButton);
  }
}
