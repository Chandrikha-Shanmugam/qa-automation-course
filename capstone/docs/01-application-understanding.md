# Toolshop: application overview (QA Module 2, Chapter 1)

Site: https://practicesoftwaretesting.com (a public demo built for testing practice). Explored as a **guest** on 26 December 2026.
Features that need sign-in are taken from the published documentation and are **not verified**.

## 1. Application overview
An online tool shop: browse and search tools, rent equipment, keep a cart, check out, manage an account and contact the shop.
Its privacy policy says all user data is removed every hour.

## 2. User roles
| Role | Meaning | Evidence |
|---|---|---|
| guest | not signed in | seen on the site |
| registered user | has an account | from documentation |
| admin | manages the shop | from documentation |

## 3. Modules and features
| Module | Features |
|---|---|
| Catalogue | product grid, pages, product page |
| Find products | search, sort, price range, filters |
| Rentals | hourly equipment |
| Cart and checkout | cart, sign in, address, payment |
| Accounts | register, login, forgot password |
| My account | profile, invoices, favourites, messages |
| Contact | message form with attachment |
| Administration | products, orders, users |

## 4. Main user flow
Home → Search or browse → Product → Add to cart → Cart → Sign in or continue as guest → Billing address → Payment

Alternative flows: search finds nothing; product out of stock; sign in at checkout; register first; continue as guest.

## 5. Public and protected pages
| Address | Page | Access |
|---|---|---|
| / | home, product grid | public |
| /product/… | product detail | public |
| /rentals | rental list | public |
| /contact | contact form | public |
| /checkout | cart and steps | public |
| /auth/login, /auth/register | accounts | public |
| /account | my account | sign-in required |
| /admin/dashboard | administration | sign-in required |

## 6. Requirement notes (questions to ask)
| No. | Question |
|---|---|
| Q1 | Search: what should a 2-character search show? Today nothing changes and there is no message. |
| Q2 | Contact: the 50-character minimum is in the story. Should the screen say so before sending? |
| Q3 | Contact: the story says 'Status of order', the screen says 'Status of my order'. Which is right? |
| Q4 | Checkout shows 'Continue as Guest'. Which story describes guest checkout? |
| Q5 | Registration asks for a house number. It is not in the story's field list. Required? |
| Q6 | Postal code is 'numeric' in the story. What about countries with letters in postcodes? |

## 7. Requirements
| ID | Requirement |
|---|---|
| REQ-SRCH-01 | A search of 3 to 40 characters shows matching products |
| REQ-SRCH-02 | A search with no match says that nothing was found |
| REQ-LOGIN-01 | Email and password are required to log in |
| REQ-LOGIN-02 | Wrong credentials show 'Invalid email or password' |
| REQ-CART-01 | Add to cart puts the chosen quantity in the cart |
| REQ-CONT-01 | Contact requires name, email, subject and message |
| REQ-ACC-01 | Account pages need sign-in |

## 8. User story and acceptance criteria
**US-01** As a guest, I want to search for a tool by name, so that I can find it quickly.

| No. | Kind | Condition |
|---|---|---|
| AC1 | positive | Given the home page, when I search 'hammer', then only matching products show, with a count |
| AC2 | negative | Given the home page, when I search 'zzzz', then 'There are no products found.' shows |
| AC3 | boundary | A search of 3 and of 40 characters is accepted |
| AC4 | negative | A search of 2 characters: expected behaviour to be agreed (question Q1) |

## Traceability (draft)
| Requirement | Scenario | Test cases (to be written) |
|---|---|---|
| REQ-SRCH-01 | TS-01 search finds matches | TC-001, TC-002 |
| REQ-SRCH-02 | TS-02 search finds nothing | TC-003 |
| REQ-LOGIN-01 | TS-03 empty login | TC-004, TC-005 |
| REQ-CART-01 | TS-04 add to cart | TC-006 |
| REQ-CONT-01 | TS-05 empty contact form | TC-007 |
| REQ-ACC-01 | TS-06 open account as guest | TC-008 |
