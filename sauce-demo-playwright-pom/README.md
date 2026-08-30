# Sauce Demo - Playwright TypeScript POM Framework

A simple, maintainable and production-oriented UI automation framework using **Playwright + TypeScript + Page Object Model (POM)** for:

**Application:** https://sauce-demo.myshopify.com/

The framework covers more than five application pages:

1. Home
2. Catalog / Products
3. Product Details
4. Customer Login
5. Shopping Cart
6. About Us

## Why this structure?

The goal is to keep the framework easy to understand without sacrificing the basics expected in a real automation project:

- Page Object Model for separation of UI locators and test intent
- TypeScript strict mode
- Central Playwright configuration
- Environment-based `BASE_URL`
- Smoke and regression tags
- HTML reporting
- Screenshot, video and trace on failure
- CI-friendly retries and worker settings
- No hard-coded `waitForTimeout`
- Reusable base page
- Test data separated from page objects
- GitHub Actions example

## Project structure

```text
sauce-demo-playwright-pom/
├── .github/
│   └── workflows/
│       └── playwright.yml
├── data/
│   └── testData.ts
├── pages/
│   ├── BasePage.ts
│   ├── HomePage.ts
│   ├── CatalogPage.ts
│   ├── ProductPage.ts
│   ├── LoginPage.ts
│   ├── CartPage.ts
│   └── AboutUsPage.ts
├── tests/
│   ├── navigation.spec.ts
│   ├── product.spec.ts
│   ├── login.spec.ts
│   └── cart.spec.ts
├── .gitignore
├── package.json
├── playwright.config.ts
├── tsconfig.json
└── README.md
```

## Prerequisites

- Node.js 20+
- npm 10+
- Internet access to the Sauce Demo application

Check your versions:

```bash
node --version
npm --version
```

## Installation

From the project root:

```bash
npm install
npx playwright install
```

For Linux CI machines you can use:

```bash
npm run install:browsers
```

## Run tests

Run the complete suite:

```bash
npm test
```

Run tests in headed mode:

```bash
npm run test:headed
```

Run smoke tests:

```bash
npm run test:smoke
```

Run regression tests:

```bash
npm run test:regression
```

Run TypeScript validation:

```bash
npm run typecheck
```

## Change the environment

The default application URL is defined in `playwright.config.ts`.

For another environment, use:

### Windows PowerShell

```powershell
$env:BASE_URL="https://example.com"; npm test
```

### macOS/Linux

```bash
BASE_URL=https://example.com npm test
```

This avoids changing test code when the environment changes.

## Reports

After execution, open the HTML report with:

```bash
npm run report
```

On failure, Playwright keeps useful diagnostics according to the configuration:

- Screenshot
- Video
- Trace

The trace can be inspected with:

```bash
npx playwright show-trace test-results/<trace-file>.zip
```

## POM design

### BasePage

Contains common navigation and utility methods shared by page objects.

### Page classes

Each page owns its locators and page-level actions. Tests should describe business behavior rather than CSS/XPath details.

For example:

```ts
const catalog = new CatalogPage(page);
await catalog.open();
await catalog.openProduct('Grey jacket');
```

This keeps tests readable and makes locator maintenance easier.

## Locator strategy

The framework prefers Playwright's user-facing locators:

- `getByRole`
- `getByLabel`
- `getByText`

CSS selectors are used only where a stable semantic locator is not available.

Avoid XPath unless there is a strong reason to use it.

## Test tagging

Tests can be grouped using Playwright annotations in the title:

```text
@smoke
@regression
```

Examples:

```bash
npm run test:smoke
npm run test:regression
```

## CI/CD

Create `.github/workflows/playwright.yml` with the following example:

```yaml
name: Playwright Tests

on:
  push:
    branches: [main, master]
  pull_request:
    branches: [main, master]
  workflow_dispatch:

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Install Playwright browsers
        run: npx playwright install --with-deps chromium

      - name: TypeScript check
        run: npm run typecheck

      - name: Run Playwright tests
        run: npm test

      - name: Upload Playwright report
        if: always()
        uses: actions/upload-artifact@v4
        with:
          name: playwright-report
          path: playwright-report/
          retention-days: 14
```

> If you use this workflow with `npm ci`, commit the generated `package-lock.json` after the first `npm install`.

## Production-grade practices included

### 1. No fixed sleeps

Do not use:

```ts
await page.waitForTimeout(5000);
```

Playwright's auto-waiting and web-first assertions are preferred.

### 2. Strict TypeScript

`strict: true` helps catch incorrect types before tests run.

### 3. Centralized configuration

Timeouts, retries, reporting, tracing and the base URL are managed centrally.

### 4. Failure diagnostics

The framework captures trace, screenshot and video when useful, making CI failures easier to investigate.

### 5. Independent tests

Tests should not depend on the order in which another test runs.

### 6. Maintainable test data

Test-specific values are kept in `data/testData.ts` instead of being scattered across test files.

## Important note about the demo application

The framework is intentionally written against the currently observable public Sauce Demo pages and their user-facing content. Demo applications can change their theme, markup or functionality without notice. If a locator changes, update the corresponding page object rather than changing every test.

The current public site exposes Home, Catalog, product details, Login, Cart and About Us navigation/content, which is why those pages are represented in this framework.

## Recommended next improvements for a larger project

If this framework grows into a large enterprise suite, the next sensible additions would be:

- API/service layer for test-data setup
- Environment-specific configuration files
- Global authentication/storage state where supported
- Fixture-based dependency injection for page objects
- Allure or centralized CI reporting
- Accessibility checks
- API + UI combined tests
- Parallel-safe test data
- ESLint + Prettier
- Secret management through CI variables

The current implementation deliberately avoids unnecessary abstraction so a new QA engineer can understand it quickly.
