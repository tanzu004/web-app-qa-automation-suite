# Test Plan — ShopDemo E-Commerce Application

## 1. Scope
End-to-end functional and API verification of the ShopDemo e-commerce web application covering:
- **Authentication** (valid login, invalid credentials error handling)
- **Shopping Cart** (adding items, removing items, cart badge & subtotal calculation)
- **Checkout** (shipping form validation, order confirmation)
- **REST APIs** (`/api/login`, `/api/products`, `/api/checkout`)

## 2. Test Strategy
- **UI / E2E Automation**: Playwright with TypeScript using the Page Object Model (`tests/pages/`).
- **API Verification**: Postman collection (`postman/ecommerce-api.postman_collection.json`) asserting HTTP status codes (`200`, `400`, `401`) and JSON schemas.
- **CI Execution**: Automated via GitHub Actions on every pull request and push to `main`.

## 3. Entry & Exit Criteria
- **Entry**: Demo server boots cleanly on `127.0.0.1:4173`.
- **Exit**: 100% of P0/P1 Playwright tests pass and HTML report artifact is published.
