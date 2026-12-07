# SauceDemo E2E Test Automation Framework

End-to-end automated test suite for the [SauceDemo](https://www.saucedemo.com/) web application built with **Playwright** and **TypeScript**, following the **Page Object Model (POM)** design pattern.

This repository demonstrates a structured QA workflow—combining manual test design documentation, defect reporting, and maintainable automated UI/functional tests.

---

## 🛠 Tech Stack & Architecture

* **Test Framework:** [Playwright](https://playwright.dev/)
* **Language:** TypeScript
* **Design Pattern:** Page Object Model (POM) — strict separation between page locators/actions (`pages/`) and test assertions (`tests/`)
* **Reporting:** Built-in Playwright HTML Reporter with screenshots and traces captured on failure

### Project Structure

```text
├── .github/workflows/              # CI pipeline configuration
├── docs/                           # Manual QA documentation & defect evidence
│   ├── screenshots/                # Evidence screenshots for bug reports
│   ├── testcases.md                # Manual test cases & execution statuses
│   └── bug-reports.md              # Detailed defect reports (BUG-01, BUG-02)
├── pages/                          # Page Object classes
│   ├── LoginPage.ts                # Authentication page locators & actions
│   ├── InventoryPage.ts            # Product catalog, sorting & cart badge helpers
│   ├── CartPage.ts                 # Shopping cart page actions
│   ├── CheckoutStepOnePage.ts      # Checkout customer information form
│   ├── CheckoutStepTwoPage.ts      # Order overview & monetary calculation parsing
│   └── CheckoutCompletePage.ts     # Order confirmation page
├── tests/                          # Automated test suites
│   ├── auth.spec.ts                # TC-01 – TC-05: Authentication & access control
│   ├── inventory.spec.ts           # TC-06 – TC-08: Product catalog & sorting
│   └── checkout.spec.ts            # TC-09 – TC-10: Cart management & E2E checkout
├── playwright.config.ts            # Playwright configuration
└── package.json
```

---

## 📋 Test Coverage

The suite covers **10 core functional scenarios** across three modules:

| ID | Module | Test Scenario | User Role | Status |
| :--- | :--- | :--- | :--- | :--- |
| **TC-01** | Authentication | Successful login with valid credentials | `standard_user` | ✅ Pass |
| **TC-02** | Authentication | Failed login with invalid credentials | `standard_user` | ✅ Pass |
| **TC-03** | Authentication | Login attempt by locked out user | `locked_out_user` | ✅ Pass |
| **TC-04** | Authentication | Login attempt with empty password field | `standard_user` | ✅ Pass |
| **TC-05** | Access Control | Direct access to `/inventory.html` without authentication | Unauthenticated | ✅ Pass |
| **TC-06** | Catalog & Sorting | Verify unique product images | `problem_user` | ❌ Fail ([BUG-01](./docs/bug-reports.md)) |
| **TC-07** | Catalog & Sorting | Sort products by price (low to high) | `standard_user` | ✅ Pass |
| **TC-08** | Catalog & Sorting | Sort products by price (high to low) | `problem_user` | ❌ Fail ([BUG-02](./docs/bug-reports.md)) |
| **TC-09** | Cart & Checkout | Complete E2E checkout flow & price calculation | `standard_user` | ✅ Pass |
| **TC-10** | Cart & Checkout | Add and remove multiple items in cart | `standard_user` | ✅ Pass |

> **Note on Intentional Failures (`TC-06`, `TC-08`):**  
> Tests executed against `problem_user` intentionally fail to demonstrate automated detection of known application defects documented in [`docs/bug-reports.md`](./docs/bug-reports.md):
> * **BUG-01:** Identical dog images are displayed across all product cards on `/inventory.html`.
> * **BUG-02:** Price sorting (`high to low`) fails to reorder items for `problem_user`.

---

## 🚀 Getting Started

### Prerequisites
* [Node.js](https://nodejs.org/) (v18 or higher)
* npm

### Installation

1. Clone the repository:
   ```bash
   git clone [https://github.com/bavayra/saucedemo-playwright-ts.git](https://github.com/bavayra/saucedemo-playwright-ts.git)
   cd saucedemo-playwright-ts
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Install Playwright browsers:
   ```bash
   npx playwright install chromium
   ```

---

## ▶️ Running Tests

Run all tests in Chromium:
```bash
npx playwright test --project=chromium
```

Run a specific test file:
```bash
npx playwright test tests/checkout.spec.ts --project=chromium
```

Run tests in interactive UI mode:
```bash
npx playwright test --ui
```

Open the HTML test report after execution:
```bash
npx playwright show-report
```