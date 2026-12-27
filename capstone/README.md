# QA capstone: Toolshop

Site: https://practicesoftwaretesting.com, a public practice shop. Guest only: no sign-in, no orders, no messages sent.
The faulty copy (with-bugs.practicesoftwaretesting.com) has planted faults and is used to show defects.

## Run it
    npm ci
    npx playwright install chromium
    npm run typecheck
    npx playwright test                      # headless, API and UI
    npm run headed                           # UI tests in a visible browser
    npx playwright show-report
    node --experimental-transform-types exercises/05-test-case-class.ts
Postman: import postman/toolshop-capstone.postman_collection.json and run the collection.
Faulty copy: BASE_URL="https://with-bugs.practicesoftwaretesting.com/#" npx playwright test --project=ui

## Completion checklist
| Item | Evidence |
|---|---|
| Debug note (method, status, response field, Console, Network) | evidence/debug-note.md |
| Manual testing pack: flows, scenarios, cases | docs/01, docs/02, manual/test-cases.xlsx |
| Executed test sheet and summary | manual/executed-test-sheet.xlsx, manual/test-summary.md |
| Reproducible bug report and status history | manual/defect-reports.md, manual/defect-status-history.md |
| Agile story and sprint workflow | docs/03-agile-sprint.md |
| Automation decision sheet | automation-strategy/decision-sheet.xlsx |
| Five TypeScript exercises | exercises/, evidence/exercises.txt |
| Three Postman checks and matching API tests | postman/, tests/api/, evidence/newman.txt |
| Three UI tests and page objects | tests/ui/, pages/ |
| Trace debugging note | evidence/failure-analysis.md, evidence/html-report-faulty-copy |
| GitHub repository, pull request, successful workflow | https://github.com/Chandrikha-Shanmugam/qa-automation-course/pull/7 (green run, 6 of 6) |

## Not tested
Sign-in, registration, account and admin features; checkout, address and payment; sending a contact message; other browsers and phones; performance, security and accessibility.
