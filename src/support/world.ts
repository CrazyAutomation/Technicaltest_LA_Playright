import { setWorldConstructor, World, IWorldOptions } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from '@playwright/test';

export interface CustomWorld extends World {
  browser: Browser;
  context: BrowserContext;
  page: Page;
  loginPage: any;
  productsPage: any;
  cartPage: any;
  checkoutPage: any;
  checkoutOverviewPage: any;
  checkoutCompletePage: any;
}

export class CustomWorldClass extends World implements CustomWorld {
  browser!: Browser;
  context!: BrowserContext;
  page!: Page;
  loginPage: any;
  productsPage: any;
  cartPage: any;
  checkoutPage: any;
  checkoutOverviewPage: any;
  checkoutCompletePage: any;

  constructor(options: IWorldOptions) {
    super(options);
  }
}

setWorldConstructor(CustomWorldClass);
