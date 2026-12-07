# Bug Reports

## BUG-001: Checkout allowed submission with whitespace-only postal code (Resolved)
- **Severity**: Medium
- **Environment**: Chromium Desktop, ShopDemo v1.0
- **Steps to Reproduce**:
  1. Log in as `standard_user`.
  2. Add `Mechanical Keyboard` to cart and proceed to checkout.
  3. Enter `"   "` in Postal Code and click **Place Order**.
- **Expected**: Validation error requiring a non-empty postal code.
- **Actual (Before Fix)**: Whitespace passed truthy check on server.
- **Resolution**: Trimmed input fields on client and validated non-empty strings in `/api/checkout`.

## BUG-002: Cart count badge not reset after order confirmation (Resolved)
- **Severity**: Low
- **Steps to Reproduce**: Complete checkout and inspect header Cart button.
- **Resolution**: Cleared `state.cart` and invoked `updateCartUI()` upon `200 OK` from `/api/checkout`.
