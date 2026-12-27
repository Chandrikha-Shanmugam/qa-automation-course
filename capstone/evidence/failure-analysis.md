# Failure analysis: TC-CART-001 on the faulty copy

1. What failed: the line total in the cart, expected $28.30, received $00.00.
2. Where: tests/ui/cart.spec.ts, first expect on the line total; screenshot, trace and video are in the report.
3. Cause: product defect DEF-002. The test found the element and read the wrong value.
4. Not a test defect: the same test passes on the clean site, and the screen shows $00.00 to a person too.
5. Lesson and action: the first version checked only the cart total and passed on this copy, so the line-total check was added.
