# Automated Test Suite for a Web Application (QA)

End-to-end and API test automation framework for a demo e-commerce web application built with **Playwright**, **TypeScript**, **Postman**, and **GitHub Actions**.

## Structure
- `demo-app/server.mjs` — Self-contained e-commerce app & REST API (`127.0.0.1:4173`)
- `tests/pages/` — Page Object Model (`LoginPage`, `InventoryPage`, `CartPage`, `CheckoutPage`)
- `tests/e2e/` — E2E specs for login, cart, and checkout flows
- `postman/ecommerce-api.postman_collection.json` — Postman API tests for status codes & error handling
- `docs/` — `TEST_PLAN.md`, `TEST_CASES.md`, and `BUG_REPORTS.md`
- `.github/workflows/qa-suite.yml` — CI pipeline running on every PR and publishing the Playwright HTML report

## Running Locally
```bash
npm install
npx playwright install chromium
npm run test:e2e
```
