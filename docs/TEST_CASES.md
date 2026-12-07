# Test Cases

| ID | Module | Scenario | Preconditions | Expected Result | Priority |
|---|---|---|---|---|---|
| TC-01 | Login | Valid user login | User on `/` | Redirects to Products view; cart nav visible | P0 |
| TC-02 | Login | Invalid password | User on `/` | Displays `"Invalid username or password"` alert | P0 |
| TC-03 | Cart | Add multiple products | Authenticated | Cart badge updates to `2`; total equals sum of prices | P0 |
| TC-04 | Cart | Remove product from cart | 2 items in cart | Item removed; total recalculated accurately | P1 |
| TC-05 | Checkout | Submit empty shipping form | 1 item in cart | Displays validation alert; order not placed | P0 |
| TC-06 | Checkout | Complete valid order | 1 item in cart | Displays order confirmation `ORD-2026-8841` | P0 |
