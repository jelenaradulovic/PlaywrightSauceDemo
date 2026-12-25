# Sauce Demo – Automated UI Tests

End-to-end UI tests for [Sauce Demo](https://www.saucedemo.com/), a demo online store. The tests cover the main user journey: login, browsing products, managing the cart and completing an order.

## Tech stack

- [Playwright](https://playwright.dev/) – browser automation and test runner
- TypeScript
- Page Object Model
- Playwright HTML Report

## Prerequisites

- [Node.js](https://nodejs.org/) (current LTS version)
- npm (installed with Node.js)

## Installation

```bash
git clone <repository-url>
cd <project-folder>
npm install
npx playwright install

## Running the tests

| Command | Description |
| --- | --- |
| `npx playwright test` | Run all tests (headless) |
| `npx playwright test --headed` | Run with a visible browser |
| `npx playwright test --ui` | Run in interactive UI mode |
| `npx playwright test tests/login.spec.ts` | Run a single test file |
| `npx playwright test --project=chromium` | Run in one browser |
| `npx playwright test --debug` | Run in debug mode |
| `npm run test:qa` | Run all tests on the QA environment |
| `npm run test:staging` | Run all tests on the staging environment |
| `npm run typecheck` | Check the TypeScript types |

By default the tests run in Chromium, Firefox and WebKit, with 4 parallel workers.

## Test coverage

| Feature | Scenarios |
| --- | --- |
| About | An About page loads correctly; problem user |
| Authentication | Successful login; wrong password; empty username; empty password; locked-out user; logout |
| Products | Add products; remove products; sort by name (A–Z, Z–A); sort by price (low–high, high–low); Error user |
| Dynamic catalog | Dynamic catalog works expected |
| Checkout | Complete an order; Cancel an order |

## Test data

Test data is stored as JSON in `test-data/` and imported into the tests.

- `users.json` – login credentials for each user type
The main accounts used are:

| Username | Purpose |
| --- | --- |
| `standardUser` | Regular user, verifying the main flows: login, products, cart and checkout |
| `lockedOutUser` | Blocked user, used for the negative login test |
| `problemUser` | Problem user, used for the negative about test |
| `performanceGlitchUser` | verifying that login works when the application responds slowly|
| `errorUser` | Error user, verifying that the tests detect errors when certain actions fail, such as cart, sorting or checkout actions |
| `visualUser` | Visual defects user, verifying that visual defects are detected, such as wrong images, misaligned elements or incorrect prices |
| `invalidPassUser` | User with valid username and invalid password, used for negative login test to verify error messages |

These are public demo accounts. Their usernames and shared password are displayed on the Sauce Demo login page, so no private credentials are stored in this repository.

## Test report

An HTML report is generated in `playwright-report/` after each run. To open it:

```bash
npx playwright show-report
```

The report shows the passed and failed tests, with error details, a screenshot and a trace for each failure.

## Design decisions

- **Page Object Model** – locators and actions are kept in one place, so a UI change requires an update in only one file.
- **Independent tests** – each test starts from a clean browser context and does not depend on other tests.
- **Stable locators** – `data-test` attributes and accessible roles are used instead of CSS classes or XPath.
- **No fixed waits** – tests rely on Playwright's auto-waiting and assertions.