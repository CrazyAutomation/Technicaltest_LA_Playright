# Playwright + Cucumber + TypeScript Automation Framework

A comprehensive test automation framework using Playwright, Cucumber BDD, and TypeScript with Page Object Model (POM) design pattern.

## 🎯 Features

- ✅ **Playwright** - Modern browser automation
- ✅ **Cucumber BDD** - Behavior-driven development
- ✅ **TypeScript** - Type-safe code
- ✅ **Page Object Model** - Maintainable test architecture
- ✅ **Multiple Cucumber HTML Reporter** - Rich test reports
- ✅ **Cross-browser testing** - Chrome, Firefox, Safari
- ✅ **Screenshot on failure** - Automatic failure capture
- ✅ **Parallel execution** - Faster test runs
- ✅ **Environment configuration** - Flexible setup

## 📁 Project Structure

```
playwright-cucumber-framework/
├── src/
│   ├── features/              # Cucumber feature files
│   │   └── sauceDemo.feature
│   ├── pages/                 # Page Object Model classes
│   │   ├── BasePage.ts
│   │   ├── LoginPage.ts
│   │   ├── ProductsPage.ts
│   │   ├── CartPage.ts
│   │   ├── CheckoutPage.ts
│   │   ├── CheckoutOverviewPage.ts
│   │   └── CheckoutCompletePage.ts
│   ├── steps/                 # Step definitions
│   │   └── sauceDemoSteps.ts
│   ├── hooks/                 # Cucumber hooks
│   │   └── hooks.ts
│   ├── support/               # Helper utilities
│   │   ├── world.ts
│   │   └── helpers.ts
│   └── reports/               # Report generation
│       └── report.js
├── test-results/              # Test execution results (auto-generated)
├── reports/                   # HTML reports (auto-generated)
├── .env                       # Environment variables
├── cucumber.js                # Cucumber configuration
├── tsconfig.json              # TypeScript configuration
├── package.json               # Dependencies
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v18 or higher)
- **npm** (v9 or higher)

### Installation

1. **Clone the repository** (or navigate to the project directory):
   ```bash
   cd playwright-cucumber-framework
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install Playwright browsers**:
   ```bash
   npx playwright install
   ```

## ⚙️ Configuration

### Environment Variables

Edit the `.env` file to configure the test environment:

```env
BASE_URL=https://www.saucedemo.com
HEADLESS=false
BROWSER=chromium
TIMEOUT=30000
RECORD_VIDEO=false
```

| Variable | Description | Options |
|----------|-------------|---------|
| `BASE_URL` | Application URL | Any valid URL |
| `HEADLESS` | Run tests in headless mode | `true` or `false` |
| `BROWSER` | Browser to use | `chromium`, `firefox`, `webkit` |
| `TIMEOUT` | Default timeout in ms | Any number (default: 30000) |
| `RECORD_VIDEO` | Record test videos | `true` or `false` |

## 🧪 Running Tests

### Run All Tests
```bash
npm test
```

### Run Tests in Parallel
```bash
npm run test:parallel
```

### Run Tests by Tags
```bash
# Run smoke tests
npm run test:tags @smoke

# Run regression tests
npm run test:tags @regression

# Run login tests
npm run test:tags @login

# Run cart tests
npm run test:tags @cart
```

### Run Specific Feature File
```bash
npx cucumber-js src/features/sauceDemo.feature
```

### Run Specific Scenario
```bash
npx cucumber-js src/features/sauceDemo.feature:6
```
*(Replace `6` with the line number of the scenario)*

### Run in Different Browsers
```bash
# Chrome (Chromium)
BROWSER=chromium npm test

# Firefox
BROWSER=firefox npm test

# Safari (WebKit)
BROWSER=webkit npm test
```

### Run in Headless Mode
```bash
HEADLESS=true npm test
```

## � Quick Commands Reference

Here are the most commonly used commands:

```powershell
# Run all tests
npm test

# Run specific tags
npm run test:tags @smoke
npm run test:tags @cart
npm run test:tags @regression

# Run in different browsers
BROWSER=firefox npm test
BROWSER=webkit npm test
BROWSER=chromium npm test

# Run in headless mode
HEADLESS=true npm test

# Run tests in parallel
npm run test:parallel

# Generate HTML report
npm run report

# Clean test results and reports
npm run clean

# Open report in browser (Windows)
start reports\index.html
```

## �📊 Reports

### Generate HTML Report

After running tests, generate the HTML report:

```bash
npm run report
```

The report will be generated in the `reports/` directory. Open `reports/index.html` in a browser to view the detailed test results.

### Report Features

- ✅ **Test execution summary** with pass/fail statistics
- ✅ **Detailed scenario results** with steps
- ✅ **Screenshots** for failed tests
- ✅ **Execution time** for each test
- ✅ **Browser and platform** information
- ✅ **Trend analysis** across multiple runs

### Viewing Reports

1. **Generate the report**:
   ```bash
   npm run report
   ```

2. **Open in browser**:
   - Navigate to `reports/index.html`
   - Double-click to open in your default browser
   - Or use: `start reports/index.html` (Windows)

## 📝 Test Scenarios

### Feature: Sauce Demo E-commerce Application

The framework includes 3 test scenarios:

#### 1. **Successful Login** (`@smoke @login`)
- Tests user login functionality
- Validates successful navigation to products page

#### 2. **Add Multiple Products to Cart** (`@regression @cart`)
- Demonstrates **Data Table** usage in Cucumber
- Adds 3 products to the cart from a data table
- Verifies cart badge count
- Validates all products are in the cart

#### 3. **Complete Purchase Flow** (`@regression @checkout`)
- End-to-end checkout process
- Adds product → Cart → Checkout → Complete order
- Validates order confirmation

## 🎨 Page Object Model

The framework uses the Page Object Model design pattern with the following structure:

### Base Page
```typescript
BasePage.ts - Common methods for all pages
├── navigateTo()
├── clickElement()
├── fillInput()
├── getText()
└── isVisible()
```

### Page Objects
- **LoginPage** - Login functionality
- **ProductsPage** - Product listing and cart operations
- **CartPage** - Shopping cart management
- **CheckoutPage** - Checkout information
- **CheckoutOverviewPage** - Order review
- **CheckoutCompletePage** - Order confirmation

## 🔧 Writing New Tests

### 1. Create a Feature File

Create a new `.feature` file in `src/features/`:

```gherkin
Feature: My New Feature

  Scenario: My test scenario
    Given I navigate to the application
    When I perform an action
    Then I should see the result
```

### 2. Create Page Objects

Create page classes in `src/pages/`:

```typescript
import { Page, Locator } from '@playwright/test';
import { BasePage } from './BasePage';

export class MyPage extends BasePage {
  readonly myElement: Locator;

  constructor(page: Page) {
    super(page);
    this.myElement = page.locator('#my-element');
  }

  async myMethod(): Promise<void> {
    await this.clickElement(this.myElement);
  }
}
```

### 3. Implement Step Definitions

Create step definitions in `src/steps/`:

```typescript
import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

When('I perform an action', async function () {
  await this.myPage.myMethod();
});
```

## 🐛 Debugging

### Debug in VS Code

1. Add breakpoints in your code
2. Run tests with:
   ```bash
   HEADLESS=false npm test
   ```

### View Screenshots

Failed tests automatically capture screenshots in:
```
test-results/screenshots/
```

### Console Logs

View detailed logs in the terminal during test execution.

## 🧹 Maintenance

### Clean Test Results
```bash
npm run clean
```

This removes:
- `test-results/` directory
- `reports/` directory

### Update Dependencies
```bash
npm update
```

## 📚 Documentation

### Useful Resources

- [Playwright Documentation](https://playwright.dev/)
- [Cucumber.js Documentation](https://github.com/cucumber/cucumber-js)
- [TypeScript Documentation](https://www.typescriptlang.org/)
- [Sauce Demo Website](https://www.saucedemo.com/)

## 🤝 Best Practices

1. **Keep step definitions simple** - Complex logic should be in Page Objects
2. **Use descriptive names** - Feature files should be readable by non-technical users
3. **Follow POM principles** - One page = One class
4. **Use meaningful assertions** - Test what matters
5. **Keep tests independent** - Each test should run in isolation
6. **Use tags effectively** - Organize tests by functionality
7. **Regular maintenance** - Keep dependencies updated

## 🎯 Test Credentials

For Sauce Demo application:

| Username | Password | Description |
|----------|----------|-------------|
| `standard_user` | `secret_sauce` | Standard user account |
| `locked_out_user` | `secret_sauce` | Locked out user |
| `problem_user` | `secret_sauce` | User with issues |
| `performance_glitch_user` | `secret_sauce` | Slow user |

## ⚠️ Troubleshooting

### Issue: Tests fail with "Browser not found"
**Solution**: Run `npx playwright install`

### Issue: Module not found errors
**Solution**: Run `npm install` to install all dependencies

### Issue: Port already in use
**Solution**: Kill the process using the port or change the port in configuration

### Issue: Tests timeout
**Solution**: Increase the timeout in `.env` file or cucumber.js

## 📧 Support

For issues or questions:
1. Check the documentation
2. Review existing feature files and step definitions
3. Check Playwright and Cucumber documentation

## 📄 License

ISC

---

**Happy Testing! 🚀**
