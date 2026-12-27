# User stories, acceptance criteria and traceability

The stories are practice requirements written from what the site shows and its published documentation.

| Story | Requirement | Acceptance criteria | Cases | Automated | Defect |
|---|---|---|---|---|---|
| US-01 search: as a guest I want to search by name, so that I can find a tool | REQ-SRCH-01, 02 | matching products only; a clear message when nothing matches; 3 and 40 characters accepted | TC-SRCH-001 to 009 | TC-SRCH-001, 002 (API) | DEF-005, DEF-008 |
| US-CART-01: as a shopper I want the cart to be right, so that I pay only for what I need | REQ-CART-01 | chosen quantity is added; line total and total = price x quantity; an item can be removed | TC-CART-001 to 003 | TC-CART-001, 002 (UI) | DEF-001, DEF-002, DEF-013 |
| US-LOGIN-01: as a visitor I want to be told what is missing, so that I can correct it | REQ-LOGIN-01 | both fields empty shows "Email is required" and "Password is required" | TC-LOGIN-001 to 003 | TC-LOGIN-001 (UI) | DEF-007 |
| US-SORT-01: as a shopper I want to sort by price, so that I can compare | REQ-SORT-01 | Low - High never goes down | TC-SORT-001 | TC-SORT-001 (API) | DEF-006 |

Search boundary values: 3 and 40 characters accepted (TC-SRCH-003, 004); 2 and 41 are blocked until the expected result is agreed.
