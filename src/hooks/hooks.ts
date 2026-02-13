import { Before, After, BeforeAll, AfterAll, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, firefox, webkit, Browser, BrowserContext, Page } from '@playwright/test';
import * as dotenv from 'dotenv';

dotenv.config();

// Set default timeout
setDefaultTimeout(60 * 1000);

let browser: Browser;
let context: BrowserContext;
let page: Page;

BeforeAll(async function () {
  console.log('Setting up test environment...');
});

Before(async function () {
  const browserType = process.env.BROWSER || 'chromium';
  const headless = process.env.HEADLESS === 'true';

  // Launch browser
  switch (browserType) {
    case 'firefox':
      browser = await firefox.launch({ headless });
      break;
    case 'webkit':
      browser = await webkit.launch({ headless });
      break;
    default:
      browser = await chromium.launch({ headless });
  }

  // Create context and page
  context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    recordVideo: process.env.RECORD_VIDEO === 'true' ? { dir: 'test-results/videos' } : undefined,
  });

  page = await context.newPage();

  // Attach to world
  this.browser = browser;
  this.context = context;
  this.page = page;
});

After(async function ({ pickle, result }) {
  const scenarioName = pickle.name;
  
  // Take screenshot on failure
  if (result?.status === Status.FAILED) {
    const screenshot = await this.page.screenshot({ 
      path: `test-results/screenshots/${scenarioName.replace(/\s+/g, '_')}_${Date.now()}.png`,
      fullPage: true 
    });
    await this.attach(screenshot, 'image/png');
  }

  // Close browser
  if (this.page) {
    await this.page.close();
  }
  if (this.context) {
    await this.context.close();
  }
  if (this.browser) {
    await this.browser.close();
  }
});

AfterAll(async function () {
  console.log('Cleaning up test environment...');
});
