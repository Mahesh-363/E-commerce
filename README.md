# 🎭 Playwright JavaScript Test Automation Framework

An end-to-end (E2E) test automation framework built with **Playwright** and **JavaScript**, targeting the demo e-commerce web application [AutomationExercise.com](https://automationexercise.com).

Designed following enterprise software quality engineering standards, this framework implements the **Page Object Model (POM)** pattern, custom test fixtures for authenticated session handling, data-driven testing using JSON schemas, auto-waiting locators, multi-browser matrix execution, interactive HTML reporting, and comprehensive diagnostic artifacts (traces, screenshots, videos).

---

## 📐 Architecture & Framework Design

```
f:/E-Commerce/
├── playwright.config.js       # Playwright configuration (browsers, timeouts, reporters, trace/screenshot rules)
├── package.json               # Project dependencies and script shortcuts
├── .gitignore                 # Exclusion rules for node_modules, reports, test artifacts
│
├── pages/                     # Page Object Model (POM) layer
│   ├── BasePage.js            # Parent Page Object with shared navigation, header, footer, & wait utilities
│   ├── LoginPage.js           # Login & Signup form locators and user registration workflow methods
│   ├── HomePage.js            # Home page carousel, category sidebar, featured products
│   ├── ProductPage.js         # Product catalog, search bar, result grid locators
│   ├── ProductDetailsPage.js  # Product info view, quantity inputs, add-to-cart modal interactions
│   ├── CartPage.js            # Cart table items, price calculations, quantity verify, remove item
│   ├── CheckoutPage.js        # Delivery/Billing address verification, order notes, place order
│   ├── PaymentPage.js         # Credit card payment submission, order confirmation verification
│   └── AccountPage.js         # Account creation/deletion confirmation & user profile management
│
├── fixtures/                  # Custom Playwright Fixtures
│   └── pageFixtures.js        # Extended test fixture injecting page objects & authenticated session context
│
├── data/                      # Test Data Storage (Data-Driven Testing)
│   ├── products.json          # Parameterized search criteria, categories, & expected match counts
│   └── users.json             # Test credentials, registration address models, & card payment details
│
├── utils/                     # Utility & Helper Functions
│   └── testHelpers.js         # Dynamic test data generators (unique emails, IDs) & file loaders
│
└── tests/                     # Test Specifications (E2E Test Suites)
    ├── 01_auth.spec.js        # Signup, login, invalid credential error handling, & logout
    ├── 02_product_search.spec.js # Parameterized data-driven search & category filter specs
    ├── 03_cart.spec.js        # Add to cart, quantity update, & item deletion specs
    ├── 04_checkout.spec.js    # Complete E2E guest-to-register checkout & payment flow
    └── 05_order_history.spec.js # Authenticated session reuse & direct order placement specs
```

---

## ✨ Key Features & Best Practices

1. **Page Object Model (POM)**: Complete encapsulation of page element locators and action workflows inside dedicated page classes (`pages/`), promoting high code maintainability and zero duplication.
2. **User-Centric Semantic Locators**: Prioritizes Playwright's recommended role-based and accessible locators (`getByRole`, `getByPlaceholder`, `getByText`, `getByLabel`) over brittle CSS selectors or XPaths.
3. **Custom Playwright Fixtures**: Extends `@playwright/test` to inject initialized Page Objects directly into test signatures (`({ loginPage, cartPage })`) and includes `authenticatedPage` fixture for instant authenticated session testing.
4. **Data-Driven Testing (DDT)**: Parameterized test execution reading JSON datasets (`data/products.json`), allowing test suites to scale without altering spec code.
5. **Zero Arbitrary Timeouts**: Built strictly on Playwright's built-in **auto-waiting** and web assertions (`expect(locator).toBeVisible()`), ensuring flake-free, fast test execution.
6. **Cross-Browser Matrix**: Out-of-the-box support for **Chromium** (Chrome/Edge), **Firefox**, and **WebKit** (Safari) configured in `playwright.config.js`.
7. **Comprehensive Diagnostics**: Automatic trace file collection on retry, failure screenshots (`only-on-failure`), and video recording (`retain-on-failure`).
8. **Interactive HTML Reporting**: Integrated standalone HTML report generation for test execution visibility.

---

## 🛠️ Prerequisites & Setup Instructions

### Prerequisites
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher

### Installation

1. **Clone or navigate to project directory**:
   ```bash
   cd f:/E-Commerce
   ```

2. **Install Node dependencies**:
   ```bash
   npm install
   ```

3. **Install Playwright Browser Binaries**:
   ```bash
   npx playwright install
   ```

---

## 🧪 Running Tests

### Execute All Test Suites (Headless)
```bash
npm test
```

### Execute Specs on Specific Browser
```bash
# Run against Chromium (Chrome)
npm run test:chromium

# Run against Firefox
npm run test:firefox

# Run against WebKit (Safari)
npm run test:webkit
```

### Execute Tests in Headed (Visual UI) Mode
```bash
npm run test:headed
```

### Execute a Specific Test File
```bash
npx playwright test tests/04_checkout.spec.js
```

### Execute Tests in Debug Mode (Playwright Inspector)
```bash
npm run test:debug
```

---

## 📊 Viewing HTML Reports & Traces

Playwright automatically generates an interactive HTML report upon completion.

### Open HTML Report
```bash
npm run report
```

### Viewing Traces for Failed Tests
When a test fails, Playwright saves a ZIP trace file in `test-results/`. Inspect network logs, DOM snapshots, and console outputs using:
```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```

---

## 💡 Technical Interview Talking Points

When presenting or discussing this framework during technical interviews, highlight the following architectural decisions:

- **Why Playwright over Selenium/Cypress?**: Playwright runs directly against browser protocols (CDP, WebDriver BiDi), offering native auto-waiting, multi-tab/multi-origin iframe support, fast parallel execution, and built-in trace diagnostics without third-party plugins.
- **Fixture-Based Session Management**: Instead of running repetitive UI login steps before every test, the framework uses custom Playwright fixtures (`authenticatedPage`) to manage user states, drastically reducing execution time.
- **Locators Strategy**: Avoided dynamic CSS classes and XPaths in favor of `getByRole` and `getByPlaceholder`. This mirrors how real users interact with the UI, making tests resilient to CSS refactoring.
- **Auto-Waiting vs Hardcoded Delays**: Replaced `waitForTimeout` with implicit assertion polling (`expect(locator).toBeVisible()`), preventing slow builds and eliminating flaky race conditions.
- **Data-Driven Architecture**: Decoupled test logic from test data by leveraging structured JSON files (`data/products.json`), enabling QA teams to add test cases via configuration changes.
