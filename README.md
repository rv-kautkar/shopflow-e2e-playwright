# shopflow-e2e-playwright

> Automated End-to-End UI testing framework that validates critical e-commerce login, catalog sorting, cart, and checkout workflows across Chromium, Firefox, and WebKit for QA teams and developers.

![CI](https://github.com/rv-kautkar/shopflow-e2e-playwright/actions/workflows/ci.yml/badge.svg)
![Playwright](https://img.shields.io/badge/Playwright-TypeScript-2EAD33?logo=playwright)
![License](https://img.shields.io/badge/License-MIT-blue.svg)

![Demo](docs/demo.gif)

**Live demo (HTML Test Report):** [View Live Test Report](https://rv-kautkar.github.io/shopflow-e2e-playwright/)

## Features

- **Authentication & Route Security (`tests/auth.spec.ts`):** Verifies valid login/logout, locked-out user blocking, invalid credential handling, empty field validation, and unauthorized route protection.
- **Catalog Sorting & Cart State (`tests/inventory.spec.ts`):** Validates numeric price sorting (Low-to-High and High-to-Low), alphabetical sorting (Z-to-A), product discovery, and live cart badge updates.
- **End-to-End Checkout & Price Math (`tests/checkout.spec.ts`):** Automates multi-item checkout flows, validates subtotal + tax = total accuracy, verifies item removal, and checks negative form validations.
- **Page Object Model & Custom Fixtures:** Clean separation of locators (`pages/`) and dependency-injected fixtures (`fixtures/baseTest.ts`) including a reusable `authenticatedInventoryPage`.
- **CI/CD & Automated Reporting:** Runs automatically on push, pull requests, and daily schedules via GitHub Actions, publishing downloadable Allure artifacts and a live Playwright HTML report to GitHub Pages.

## Tech Stack

- **Automation Framework:** Playwright (`@playwright/test`)
- **Language:** TypeScript (strict mode)
- **Design Pattern:** Page Object Model (POM) + Custom Fixtures
- **Configuration & Data:** `dotenv` + Externalized JSON Test Data
- **Reporting:** Playwright HTML Report, Allure Report, Failure Traces & Videos
- **CI/CD:** GitHub Actions + GitHub Pages

## Architecture

![Architecture](docs/architecture.png)

## Getting Started

### Prerequisites

- Node.js 18 or newer
- npm

### Installation

```bash
git clone [https://github.com/rv-kautkar/shopflow-e2e-playwright.git](https://github.com/rv-kautkar/shopflow-e2e-playwright.git)
cd shopflow-e2e-playwright
npm install
npx playwright install
cp .env.example .env
npm test
```

> **Windows Command Prompt tip:** Use `copy .env.example .env` instead of `cp .env.example .env`.

## Environment Variables

Put these in `.env`. Never commit `.env` to GitHub. Only `.env.example` with placeholder/demo values is committed:

```env
BASE_URL=[https://www.saucedemo.com](https://www.saucedemo.com)
STANDARD_USER=standard_user
LOCKED_OUT_USER=locked_out_user
DEMO_PASSWORD=secret_sauce
HEADLESS=true
```

## Usage

1. Run the full cross-browser suite:
   ```bash
   npm test
   ```
2. Run fast smoke tests or watch execution in headed/UI mode:
   ```bash
   npm run test:smoke
   npm run test:headed
   npm run test:ui
   ```
3. Open interactive reports after test execution:
   ```bash
   npm run report:html
   npm run report:allure
   ```

## Screenshots

| Playwright HTML Report | Allure Dashboard |
|---|---|
| ![HTML Report](docs/html-report.png) | ![Allure Report](docs/allure-report.png) |

## Folder Structure

```text
shopflow-e2e-playwright/
├── .github/
│   └── workflows/
│       └── ci.yml                  # GitHub Actions CI + GitHub Pages report deploy
├── docs/
│   ├── architecture.png            # Framework architecture diagram
│   ├── demo.gif                    # Test execution demo GIF
│   ├── html-report.png             # Playwright HTML report preview
│   └── allure-report.png           # Allure report preview
├── fixtures/
│   └── baseTest.ts                 # Custom Playwright fixtures (POM injection & auth)
├── pages/
│   ├── LoginPage.ts                # Login locators, actions & assertions
│   ├── InventoryPage.ts            # Catalog sorting, product selection & logout
│   ├── CartPage.ts                 # Cart validation & item removal
│   └── CheckoutPage.ts             # Checkout forms, tax math & confirmation
├── test-data/
│   └── usersAndProducts.json       # Externalized test payloads & expected messages
├── tests/
│   ├── auth.spec.ts                # Authentication & route security specs
│   ├── inventory.spec.ts           # Sorting & cart state specs
│   └── checkout.spec.ts            # Multi-item E2E checkout & negative specs
├── utils/
│   └── env.ts                      # Typed environment variable loader
├── .env.example                    # Safe environment variable template
├── .gitattributes                  # Consistent LF line endings
├── .gitignore                      # Ignores node_modules, .env, reports & logs
├── LICENSE                         # MIT License
├── package.json                    # Scripts & dependencies
├── playwright.config.ts            # Multi-browser, retries, trace & reporter config
├── tsconfig.json                   # Strict TypeScript compiler config
└── README.md                       # Project documentation
```

## Contributing

Pull requests are welcome. For big changes, please open an issue first to discuss what you would like to change.

## License

MIT

## Author

**Ritesh Kautkar**
- LinkedIn: https://www.linkedin.com/in/rv-kautkar
- GitHub: https://github.com/rv-kautkar
- Portfolio: https://rv-kautkar.github.io
- Email: kautkar.r.v@gmail.com
