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
