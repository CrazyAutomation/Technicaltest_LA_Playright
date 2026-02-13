import { Given, When, Then, DataTable } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ProductsPage } from '../pages/ProductsPage';
import { CartPage } from '../pages/CartPage';
import { CheckoutPage } from '../pages/CheckoutPage';
import { CheckoutOverviewPage } from '../pages/CheckoutOverviewPage';
import { CheckoutCompletePage } from '../pages/CheckoutCompletePage';
import * as dotenv from 'dotenv';

dotenv.config();

const BASE_URL = process.env.BASE_URL || 'https://www.saucedemo.com';

// Background step
Given('I navigate to the Sauce Demo application', async function () {
  await this.page.goto(BASE_URL);
  this.loginPage = new LoginPage(this.page);
  this.productsPage = new ProductsPage(this.page);
  this.cartPage = new CartPage(this.page);
  this.checkoutPage = new CheckoutPage(this.page);
  this.checkoutOverviewPage = new CheckoutOverviewPage(this.page);
  this.checkoutCompletePage = new CheckoutCompletePage(this.page);
});

// Login steps
When('I login with username {string} and password {string}', async function (username: string, password: string) {
  await this.loginPage.login(username, password);
  await this.page.waitForLoadState('networkidle');
});

Then('I should see the products page', async function () {
  const isDisplayed = await this.productsPage.isProductsPageDisplayed();
  expect(isDisplayed).toBeTruthy();
});

Then('I should see {string} header', async function (headerText: string) {
  const actualHeader = await this.productsPage.getPageTitle();
  expect(actualHeader).toBe(headerText);
});

// Product and cart steps
When('I add {string} to the cart', async function (productName: string) {
  await this.productsPage.addProductToCart(productName);
});

When('I add the following products to the cart:', async function (dataTable: DataTable) {
  const products = dataTable.hashes();
  
  for (const product of products) {
    await this.productsPage.addProductToCart(product['Product Name']);
    // Small delay to ensure cart updates
    await this.page.waitForTimeout(500);
  }
});

Then('the cart badge should show {string} items', async function (expectedCount: string) {
  const actualCount = await this.productsPage.getCartBadgeCount();
  expect(actualCount).toBe(expectedCount);
});

When('I navigate to the cart', async function () {
  await this.productsPage.navigateToCart();
  await this.page.waitForLoadState('networkidle');
});

Then('I should see all added products in the cart', async function () {
  const cartItemsCount = await this.cartPage.getCartItemsCount();
  expect(cartItemsCount).toBeGreaterThan(0);
});

// Checkout steps
When('I proceed to checkout', async function () {
  await this.cartPage.proceedToCheckout();
  await this.page.waitForLoadState('networkidle');
});

When('I fill checkout information with firstName {string}, lastName {string}, and postalCode {string}', 
  async function (firstName: string, lastName: string, postalCode: string) {
    await this.checkoutPage.fillCheckoutInformation(firstName, lastName, postalCode);
  }
);

When('I continue to checkout overview', async function () {
  await this.checkoutPage.continueToOverview();
  await this.page.waitForLoadState('networkidle');
});

When('I finish the order', async function () {
  await this.checkoutOverviewPage.finishOrder();
  await this.page.waitForLoadState('networkidle');
});

// Order confirmation steps
Then('I should see the order confirmation message {string}', async function (expectedMessage: string) {
  const actualMessage = await this.checkoutCompletePage.getCompleteHeader();
  expect(actualMessage.toLowerCase()).toContain(expectedMessage.toLowerCase());
});

Then('I should see the {string} button', async function (buttonText: string) {
  const isVisible = await this.checkoutCompletePage.isBackHomeButtonVisible();
  expect(isVisible).toBeTruthy();
});
