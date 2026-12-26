# QA automation course exercises (Module 3 Chapter 2)

Setup, once (Node.js 22 or newer; Google Chrome installed):

    npm install

Type-check and compile, then run an exercise:

    npx tsc
    node dist/src/01-status-result.js

| File | What it practises |
|---|---|
| src/01-status-result.ts | pass or fail from a status code and a boolean |
| src/02-login-response.ts | a login response interface, reading one field |
| src/03-filter-automate.ts | filtering the cases marked automate |
| src/04-async-result.ts | an async function returning a JSON-like object |
| src/05-test-case-class.ts | a class with a constructor and a method returning a test title |

lessons/ holds the video's examples. lessons/stack.ts is meant to crash, to show a stack trace.

lessons/env.ts needs a .env file: copy .env.example to .env, set API_TOKEN to any made-up value, and run

    node --env-file=.env dist/lessons/env.js

Never commit .env or real passwords and tokens.

The one Playwright test (public practice shop, guest only):

    npx playwright test

## Continuous integration

`.github/workflows/playwright.yml` runs the Playwright tests on every pull request to `main`.
Each run keeps the HTML report, and the traces when a test fails, for 14 days.

Run the same tests on your computer:

```bash
npm ci
npx playwright install chromium
npx playwright test
```

| Manual case | Automated in |
|---|---|
| TC-LOGIN-001 | tests/login.spec.ts |
| TC-SORT-001 | tests/shop.spec.ts |
| TC-CONT-002 | tests/shop.spec.ts |
| TC-PROD-003 | tests/product.spec.ts |
