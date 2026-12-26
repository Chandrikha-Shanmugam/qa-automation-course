# Test architecture, hooks, fixtures and page objects (Module 4 Chapter 3)

    npm install
    npx playwright install chromium
    cp .env.example .env      # then choose your own training passwords
    npx playwright test

- `app/server.js` - a small training app on 127.0.0.1:4318, started by the tests
- `pages/` page objects, `fixtures/` custom fixtures, `data/` test data
- `tests/auth.setup.ts` signs in once and saves the state to `playwright/.auth/` (ignored by Git)
- `tests/app/` sign-in, role and task tests; `tests/toolshop/` three manual cases refactored to page objects

No passwords are stored in this repository. The public practice shop is used as a guest only.
