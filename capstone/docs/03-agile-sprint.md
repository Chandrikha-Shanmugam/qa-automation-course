# QA Module 2 Chapter 4: sprint practical

The sprint, board and story points are a practice scenario. The defects and their evidence come from the Chapter 3 test run on Toolshop's faulty training copy (planted faults) and its clean site.

## 1. User story (US-CART-01, epic: Shopping cart, 3 points)

As a shopper, I want to remove an item from my cart, so that I pay only for what I need.

Sprint goal: A shopper can trust what is in the cart.

## 2. Acceptance criteria

| No. | Criterion |
|---|---|
| AC1 | Given one item in the cart, when I press the red X, then the item is removed |
| AC2 | Given I removed the last item, then 'Your shopping cart is empty' is shown |
| AC3 | Given two items, when I remove one, then the total shows only the other item |

## 3. Linked defect (DEF-001)

- Title: Cart: delete button does not remove the item
- Linked story: US-CART-01 (breaks AC1)
- Environment: Chrome, 1280 x 800, guest. Cycle 1 (with-bugs training copy)
- Precondition: One product in the cart, signed out

1. Open the cart
2. Press the red X beside the item

- Expected: The item is removed and the empty cart message is shown
- Actual: Nothing happens; the item and the total stay
- Severity: Critical. Priority: High
- Evidence: TC-CART-003.png, HAND-TC-CART-003.jpg (in the Chapter 3 evidence folder)

## 4. Initial status: New

## 5. What changes through the sprint

This replays the defect's life from the start. In the Chapter 3 report it already shows Closed.

| When | Board column | Defect status | Who | What changes |
|---|---|---|---|---|
| Before planning | Product backlog | New | QA | Defect written and linked to US-CART-01; evidence attached |
| Sprint planning | To Do | Assigned | Team | Story and defect pulled into the sprint; developer named; retest planned |
| Developer starts | In Progress | Open | Developer | Cause found and being fixed |
| After the fix | Ready for Test | Fixed | Developer | Fix noted with the build number that contains it |
| Re-testing | Testing | Retest | QA | Same steps on the new build, then related cart cases |
| It works | Testing | Verified | QA | Result, build and new evidence recorded |
| Closure | Done | Closed | QA | Closed and left linked to the story as history |

If the fault is still there on re-testing: status Reopened, the card goes back to In Progress, and new evidence with the new build number is added.

## Unresolved at the end of the sprint

DEF-013: Cart: empty cart message differs from the published story. Status New, severity Minor, priority Low. Expected 'Your shopping cart is empty', actual 'The cart is empty. Nothing to display.'
It breaks AC2, so US-CART-01 is not Done until the message is changed or the Product Owner changes the criterion.

## Traceability

| Criterion | Test case | Defect | Result so far |
|---|---|---|---|
| AC1 | TC-CART-003 | DEF-001 | Cycle 1: fail. Cycle 2: item removed |
| AC2 | TC-CART-003 | DEF-013 | Cycle 2: fail, message wording differs |
| AC3 | not written yet | - | Not tested: write the case in this sprint |

## Definition of Ready (team agreement)

- The story says who, what and why
- Acceptance criteria are clear and testable
- Test data and environment are known
- Open questions are answered
- The team has estimated it and it fits in one sprint

## Definition of Done (team agreement)

- Code reviewed and in the test build
- All acceptance criteria tested and passed
- Related regression cases passed
- No open Blocker, Critical or Major defect on the story
- Any remaining defect is recorded and accepted by the Product Owner
