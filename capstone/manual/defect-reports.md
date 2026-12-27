# CodeSpot Foundation: Defect Reports (Toolshop, 26 December 2026)

Found while executing the Chapter 2 test cases. Cycle 1 ran on Toolshop's deliberately faulty training copy, so these faults were planted by its authors for practice.
Status shows the state after cycle 2, which used the clean build as a stand-in for a fixed one. Evidence paths are inside `CodeSpot_QA_Module2_Chapter3_Evidence/buggy/`.

## DEF-001: Cart: delete button does not remove the item

| Field | Value |
|---|---|
| Environment | Chrome 159, 1280 x 800, macOS; guest |
| Build | Cycle 1 (with-bugs training copy) |
| Preconditions | One product in the cart, signed out |
| Severity | Critical |
| Priority | High |
| Reproducibility | 2 of 2 |
| Test case | TC-CART-003 |
| Status | Closed |

**Steps to reproduce**

1. Open the cart
2. Press the red X beside the item

**Expected:** The item is removed and the empty cart message is shown

**Actual:** Nothing happens; the item and the total stay

**Evidence:** `TC-CART-003.png`, `HAND-TC-CART-003.jpg`

## DEF-002: Cart: line total shows $00.00 instead of price x quantity

| Field | Value |
|---|---|
| Environment | Chrome 159, 1280 x 800, macOS; guest |
| Build | Cycle 1 (with-bugs training copy) |
| Preconditions | Signed out |
| Severity | Major |
| Priority | High |
| Reproducibility | 2 of 2 |
| Test case | TC-CART-001 |
| Status | Closed |

**Steps to reproduce**

1. Open Combination Pliers
2. Add it to the cart
3. Open the cart

**Expected:** Line Total = price x quantity

**Actual:** Line Total is $00.00, while the grand total is correct. The last column is also headed 'Total' twice

**Evidence:** `TC-CART-001.png`, `HAND-TC-CART-001.jpg`

## DEF-003: Product: adding to cart shows 'Oeps, something went wrong' although the item is added

| Field | Value |
|---|---|
| Environment | Chrome 159, 1280 x 800, macOS; guest |
| Build | Cycle 1 (with-bugs training copy) |
| Preconditions | Product page open, signed out |
| Severity | Major |
| Priority | High |
| Reproducibility | 3 of 3 by hand |
| Test case | TC-CART-001 |
| Status | Closed |

**Steps to reproduce**

1. Press Add to cart
2. Watch the message at the top right

**Expected:** A success message

**Actual:** An error message appears, but the cart count goes up

**Evidence:** `HAND-add-to-cart-error.jpg`, `HAND-add-to-cart-error-try2.jpg`

**Note:** A user may press again and buy more than wanted.

## DEF-004: Product: plus button does not increase the quantity

| Field | Value |
|---|---|
| Environment | Chrome 159, 1280 x 800, macOS; guest |
| Build | Cycle 1 (with-bugs training copy) |
| Preconditions | Product page open |
| Severity | Major |
| Priority | Medium |
| Reproducibility | 2 of 2 |
| Test case | TC-PROD-003 |
| Status | Closed |

**Steps to reproduce**

1. Open Combination Pliers
2. Press +

**Expected:** Quantity changes from 1 to 2

**Actual:** Quantity stays 1

**Evidence:** `TC-PROD-003.png`, `HAND-TC-PROD-003.jpg`

**Note:** Workaround: change the number in the cart.

## DEF-005: Search: symbols return all products instead of no result

| Field | Value |
|---|---|
| Environment | Chrome 159, 1280 x 800, macOS; guest |
| Build | Cycle 1 (with-bugs training copy) |
| Preconditions | Home page open |
| Severity | Major |
| Priority | Medium |
| Reproducibility | 2 of 2 |
| Test case | TC-SRCH-008 |
| Status | Closed |

**Steps to reproduce**

1. Type @#$% in Search
2. Press the search button

**Expected:** 'There are no products found.'

**Actual:** 25 products found; request GET /products/search?q=@%23$%25 returned 500

**Evidence:** `TC-SRCH-008.png`, `HAND-TC-SRCH-008.jpg`

## DEF-006: Sort: 'Price (Low - High)' lists the highest price first

| Field | Value |
|---|---|
| Environment | Chrome 159, 1280 x 800, macOS; guest |
| Build | Cycle 1 (with-bugs training copy) |
| Preconditions | Home page open |
| Severity | Major |
| Priority | High |
| Reproducibility | 2 of 2 |
| Test case | TC-SORT-001 |
| Status | Closed |

**Steps to reproduce**

1. Choose Price (Low - High) in Sort
2. Read the prices

**Expected:** Prices go from low to high

**Actual:** 125.23, 119.24, 100.79 ...; the request sent was sort=price,desc

**Evidence:** `TC-SORT-001.png`, `HAND-TC-SORT-001.jpg`

## DEF-007: Login: empty or badly formed input shows 'Invalid email or password'

| Field | Value |
|---|---|
| Environment | Chrome 159, 1280 x 800, macOS; guest |
| Build | Cycle 1 (with-bugs training copy) |
| Preconditions | Login page open |
| Severity | Minor |
| Priority | Medium |
| Reproducibility | 2 of 2 |
| Test case | TC-LOGIN-001, TC-LOGIN-002, TC-LOGIN-003 |
| Status | Closed |

**Steps to reproduce**

1. Leave both fields empty (or type abc as email)
2. Press Login

**Expected:** 'Email is required' / 'Email format is invalid' / 'Password is required', and nothing sent

**Actual:** 'Invalid email or password'; POST /users/login is sent and returns 401

**Evidence:** `TC-LOGIN-001.png`, `HAND-TC-LOGIN-001.jpg`, `HAND-TC-LOGIN-002.jpg`

## DEF-008: Search: no message when nothing matches

| Field | Value |
|---|---|
| Environment | Chrome 159, 1280 x 800, macOS; guest |
| Build | Cycle 1 (with-bugs training copy) |
| Preconditions | Home page open |
| Severity | Minor |
| Priority | Low |
| Reproducibility | 2 of 2 |
| Test case | TC-SRCH-002 |
| Status | Closed |

**Steps to reproduce**

1. Search for zzzz

**Expected:** 'There are no products found.'

**Actual:** Only '0 products found' and an empty area

**Evidence:** `TC-SRCH-002.png`, `HAND-TC-SRCH-002.jpg`

## DEF-009: Cart: no confirmation when the quantity is changed

| Field | Value |
|---|---|
| Environment | Chrome 159, 1280 x 800, macOS; guest |
| Build | Cycle 1 (with-bugs training copy) |
| Preconditions | One product in the cart |
| Severity | Minor |
| Priority | Low |
| Reproducibility | 2 of 2 |
| Test case | TC-CART-002 |
| Status | Closed |

**Steps to reproduce**

1. Change the quantity to 3
2. Leave the box

**Expected:** 'Product quantity updated.'

**Actual:** Total changes, no message

**Evidence:** `TC-CART-002.png`, `HAND-TC-CART-002.jpg`

## DEF-010: Spelling mistakes in menu, buttons and headings

| Field | Value |
|---|---|
| Environment | Chrome 159, 1280 x 800, macOS; guest |
| Build | Cycle 1 (with-bugs training copy) |
| Preconditions | Any page |
| Severity | Trivial |
| Priority | Medium |
| Reproducibility | Every time |
| Test case | exploratory |
| Status | Closed |

**Steps to reproduce**

1. Read the menu, search, sort, product page and contact form

**Expected:** Contact, Search, Sort, Related, Message, Oops

**Actual:** Contakt, Serch, Sorth, Reltded, Massage, Oeps

**Evidence:** `HOME.png`, `HAND-product-buttons-overlap.jpg`

**Note:** Found outside the test cases. Visible to every visitor.

## DEF-011: Product: 'Add to favourites' covers part of 'Add to cart'

| Field | Value |
|---|---|
| Environment | Chrome 159, 1280 x 800, macOS; guest |
| Build | Cycle 1 (with-bugs training copy) |
| Preconditions | Product page open |
| Severity | Minor |
| Priority | Medium |
| Reproducibility | Every time |
| Test case | exploratory |
| Status | Closed |

**Steps to reproduce**

1. Open Combination Pliers
2. Look at the two buttons

**Expected:** Both buttons fully visible

**Actual:** The label 'Add to cart' is cut off

**Evidence:** `HAND-product-buttons-overlap.jpg`

**Note:** Found outside the test cases.

## DEF-012: Header: logo image does not load

| Field | Value |
|---|---|
| Environment | Chrome 159, 1280 x 800, macOS; guest |
| Build | Cycle 1 (with-bugs training copy) |
| Preconditions | Any page |
| Severity | Trivial |
| Priority | High |
| Reproducibility | Every time |
| Test case | exploratory |
| Status | Closed |

**Steps to reproduce**

1. Open the home page
2. Look at the top left

**Expected:** The Toolshop logo

**Actual:** A broken image icon

**Evidence:** `HOME.png`

**Note:** Found outside the test cases. Little effect on use, large effect on trust.

## DEF-013: Cart: empty cart message differs from the published story

| Field | Value |
|---|---|
| Environment | Chrome 159, 1280 x 800, macOS; guest |
| Build | Cycle 2 (clean build) |
| Preconditions | One product in the cart |
| Severity | Minor |
| Priority | Low |
| Reproducibility | 2 of 2 (Chapter 2 and this run) |
| Test case | TC-CART-003 |
| Status | New |

**Steps to reproduce**

1. Open the cart
2. Delete the item

**Expected:** 'Your shopping cart is empty'

**Actual:** 'The cart is empty. Nothing to display.'

**Evidence:** `../fixed/TC-CART-003.png`

**Note:** The application or the story may be wrong: ask the product owner.
