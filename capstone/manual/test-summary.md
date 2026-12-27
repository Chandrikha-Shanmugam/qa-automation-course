# CodeSpot Foundation: Test Execution Summary (Toolshop)

## 1. Application and scope
Toolshop, guest features: search, sort and filter, product, cart, login field checks, contact field checks and protected pages. 34 test cases from Module 2 Chapter 2.

## 2. Build and environment
| Item | Value |
|---|---|
| Application | Toolshop (public practice shop for testers) |
| Cycle 1 build | with-bugs.practicesoftwaretesting.com, the deliberately faulty training copy. It shows no build number; page title 'Toolshop - v5.0 with bugs' |
| Cycle 2 build | practicesoftwaretesting.com, v2.5, built 2026-12-22, Angular 20.0.5. It stands in for the fixed build (nobody fixed cycle 1's build) |
| Test environment | Public demo servers; data is shared with other users of the site |
| Browser | Chrome 159 headless, 1280 x 800, on macOS; failures re-checked in a second browser (Claude app's built-in browser) |
| Test account / role | None: guest. No password was typed |
| Test data | Test Data sheet of the Chapter 2 workbook |
| Execution order | Smoke cases first, then search, sort, product, cart, login, contact, access |
| Run date | 2026-12-26 |

## 3. Execution totals
| Measure | Cycle 1 | Cycle 2 (retest and regression) |
|---|---|---|
| Total | 34 | 34 |
| Executed | 28 | 28 |
| Pass | 18 | 27 |
| Fail | 10 | 1 |
| Blocked | 2 | 2 |
| Not run | 4 | 4 |
| Pass % | 64.3 | 96.4 |

Pass % = Passed / Executed x 100. Blocked and Not run cases are not executed.

## 4. Defects
Found 13, closed 12, open 1.

| Severity | Blocker | Critical | Major | Minor | Trivial |
|---|---|---|---|---|---|
| Count | 0 | 1 | 5 | 5 | 2 |

| ID | Title | Severity | Priority | Status |
|---|---|---|---|---|
| DEF-001 | Cart: delete button does not remove the item | Critical | High | Closed |
| DEF-002 | Cart: line total shows $00.00 instead of price x quantity | Major | High | Closed |
| DEF-003 | Product: adding to cart shows 'Oeps, something went wrong' although the item is added | Major | High | Closed |
| DEF-004 | Product: plus button does not increase the quantity | Major | Medium | Closed |
| DEF-005 | Search: symbols return all products instead of no result | Major | Medium | Closed |
| DEF-006 | Sort: 'Price (Low - High)' lists the highest price first | Major | High | Closed |
| DEF-007 | Login: empty or badly formed input shows 'Invalid email or password' | Minor | Medium | Closed |
| DEF-008 | Search: no message when nothing matches | Minor | Low | Closed |
| DEF-009 | Cart: no confirmation when the quantity is changed | Minor | Low | Closed |
| DEF-010 | Spelling mistakes in menu, buttons and headings | Trivial | Medium | Closed |
| DEF-011 | Product: 'Add to favourites' covers part of 'Add to cart' | Minor | Medium | Closed |
| DEF-012 | Header: logo image does not load | Trivial | High | Closed |
| DEF-013 | Cart: empty cart message differs from the published story | Minor | Low | New |

## 5. Open risks and untested areas

- Sign in, registration, account and admin features: not executed (no password was used)
- Sending a contact message and attaching files: not executed
- Checkout after the cart: address, payment and order: not covered by any test case
- Only Chrome at one screen size; no mobile, other browsers, performance, security or accessibility testing
- Search with 2 or 41 characters: expected behaviour not agreed (2 cases blocked)
- The demo data is shared and reset, so results can change

## 6. Entry and exit criteria (agreed for this exercise)

| Criterion | Cycle 1 | Cycle 2 |
|---|---|---|
| Entry: build opens, cases and data ready | Met | Met |
| Entry: all executed smoke cases pass | Not met (2 of 5 failed) | Met (5 of 5) |
| Exit: all High priority cases executed | Not met (4 not run) | Not met (4 not run) |
| Exit: no open Critical or Major defect | Not met | Met |
| Exit: pass % of executed at least 95 | Not met | Met |

Cycle 1 failed the smoke entry rule. A real team would normally reject the build at that point; we ran everything to practise recording results.

## 7. Release observation
- Cycle 1: Do not release this build: 1 Critical and 5 Major defects are open in cart, product, search and sort, and 2 of the 5 smoke cases that ran failed.
- Cycle 2: In the areas tested, the second build has no open Blocker, Critical or Major defect; 1 Minor defect is open. The exit criteria are still not fully met, because 4 High priority cases were not run, so this is not a full release approval.
