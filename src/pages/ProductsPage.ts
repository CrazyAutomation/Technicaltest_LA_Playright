import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class ProductsPage extends BasePage {
  readonly pageTitle: Locator;
  readonly inventoryItems: Locator;
  readonly cartBadge: Locator;
  readonly cartIcon: Locator;
  readonly hamburgerMenu: Locator;

  constructor(page: Page) {
    super(page);
    this.pageTitle = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.hamburgerMenu = page.locator('#react-burger-menu-btn');
  }

  async getPageTitle(): Promise<string> {
    return await this.getText(this.pageTitle);
  }

  async isProductsPageDisplayed(): Promise<boolean> {
    return await this.isVisible(this.pageTitle);
  }

  async addProductToCart(productName: string): Promise<void> {
    const productItem = this.page.locator('.inventory_item').filter({ hasText: productName });
    const addToCartButton = productItem.locator('button').filter({ hasText: 'Add to cart' });
    await this.clickElement(addToCartButton);
  }

  async getCartBadgeCount(): Promise<string> {
    return await this.getText(this.cartBadge);
  }

  async navigateToCart(): Promise<void> {
    await this.clickElement(this.cartIcon);
  }

  async getProductCount(): Promise<number> {
    return await this.getElementCount(this.inventoryItems);
  }
}
