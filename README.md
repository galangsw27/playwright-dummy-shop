# P02 — Playwright UI Automation: Dummy Shop

[![Playwright Tests](https://github.com/galangsw27/playwright-dummy-shop/actions/workflows/playwright.yml/badge.svg)](https://github.com/galangsw27/playwright-dummy-shop/actions/workflows/playwright.yml)

End-to-end UI test suite built with **Playwright Test + TypeScript**, using the
**Page Object Model**. The target is [SauceDemo](https://www.saucedemo.com), a
public demo e-commerce site created specifically for test-automation practice —
all accounts and data are public demo fixtures, no real user data is involved.

Part of a QA portfolio series by **Galang Satria** (QA Analyst —
[galangsw.ai.id](https://galangsw.ai.id)).

![Test report](docs/test-report.png)

## Tech stack

- Playwright Test (`@playwright/test`)
- TypeScript
- Chromium (Desktop Chrome device profile)
- HTML + list reporters, trace/screenshot/video retained on failure

## Project structure

```
p02-playwright-dummy-shop/
├── pages/                  # Page Object Model
│   ├── LoginPage.ts
│   ├── InventoryPage.ts
│   ├── CartPage.ts
│   └── CheckoutPage.ts
├── fixtures/
│   ├── pages.ts            # Custom fixtures wiring page objects + logged-in state
│   └── test-data.ts        # Public demo users, products, checkout data
├── tests/
│   ├── login.spec.ts           # Auth: valid/invalid/locked/empty, guard, logout
│   ├── inventory.spec.ts       # Product list, sorting, add/remove, cart badge
│   └── cart-checkout.spec.ts   # Cart contents, checkout happy path + validation
├── docs/
│   └── test-report.png     # Screenshot of a green run
├── playwright.config.ts
├── package.json
└── tsconfig.json
```

## Getting started

Requirements: Node.js 18+.

```bash
npm install
npx playwright install chromium
```

## Running the tests

```bash
npm test            # headless run, list + HTML report
npm run test:headed # watch the browser while tests run
npm run test:ui     # Playwright UI mode
npm run report      # open the last HTML report
```

## Scenarios covered (23 tests)

**Login (7)**
- Valid credentials land on the Products page
- Wrong password shows a credentials error
- Empty username / empty password are rejected
- `locked_out_user` cannot log in
- Opening `/inventory.html` without login redirects back with an error
- Logout returns to login and re-locks protected pages

**Inventory (8)**
- 6 products, each with a name and a price
- Sorting by name A→Z and Z→A (verified against sorted copy)
- Sorting by price low→high and high→low (verified numerically)
- Add to cart shows badge `1`; badge counts every added product
- Removing a product clears the badge

**Cart & checkout (8)**
- Cart lists exactly the products that were added
- Removing an item inside the cart updates the contents
- Empty cart shows no items
- Checkout happy path: info → overview (items + total) → order complete
- Checkout validation: first name, last name, and postal code are each required
- Cart badge resets to empty after a completed order

## Design notes

- **No hard-coded waits.** Every step relies on Playwright auto-waiting and
  web-first assertions (`expect(locator).toBeVisible()`, `toHaveURL`, …).
- **Page objects own locators and actions**; tests read as user scenarios.
- **Fixtures** inject page objects and a ready-made logged-in inventory page,
  so each test starts from a known state.
- **Failure evidence**: screenshot, video, and trace are retained on failure
  (`test-results/`), and the HTML report is generated on every run.

## Continuous integration (P06)

GitHub Actions runs the suite on every push and pull request to `main`
(`.github/workflows/playwright.yml`):

- Node 22 with npm cache, `npm ci` from the lockfile, `tsc --noEmit` type-check
- Playwright Chromium cached between runs keyed on `package-lock.json`
- CI retries (2) and `forbidOnly` come from `playwright.config.ts`
- The HTML report is uploaded as a build artefact on every run; traces,
  screenshots and videos are uploaded when a test fails (14-day retention)

## Disclaimer

SauceDemo is a demo site by Sauce Labs, provided for automation practice.
The demo credentials used here (`standard_user` / `secret_sauce`) are the
public ones published on the site itself.
