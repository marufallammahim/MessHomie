# Feature Audit Matrix

Legend: NOT IMPLEMENTED / NOT TESTABLE means no source or test evidence exists. No feature is currently verified.

| Domain | Required behavior | Status |
|---|---|---|
| Identity | Auth, profiles, invites, member lifecycle | NOT IMPLEMENTED / NOT TESTABLE |
| RBAC | Central policy, server checks, RLS, escalation tests | NOT IMPLEMENTED / NOT TESTABLE |
| Manager | Nominations/votes, Owner approval/direct appointment, no self-promotion | NOT IMPLEMENTED / NOT TESTABLE |
| Meals | Breakfast/lunch/dinner toggles, guests, patterns, leave, cutoffs | NOT IMPLEMENTED / NOT TESTABLE |
| Meal accounting | Integer milli-units, unique member/date/type, atomic writes | NOT IMPLEMENTED / NOT TESTABLE |
| Finance | Integer-paisa amounts, double-entry ledger, deposits, expenses, reversals | NOT IMPLEMENTED / NOT TESTABLE |
| Settlement | Largest Remainder allocation, exact totals, reconciliation | NOT IMPLEMENTED / NOT TESTABLE |
| Month close | Immutable snapshots, checksum, freeze, handover | NOT IMPLEMENTED / NOT TESTABLE |
| Bazar | Shopping lists, receipts, approvals, expense posting | NOT IMPLEMENTED / NOT TESTABLE |
| Communication | Feed, notices, polls, messages, events | NOT IMPLEMENTED / NOT TESTABLE |
| Shared resources | Wi-Fi secret vault, maintenance, utilities, documents | NOT IMPLEMENTED / NOT TESTABLE |
| Analytics | Statements, budgets, forecasts, alerts | NOT IMPLEMENTED / NOT TESTABLE |
| PWA | Installability, offline drafts, safe cache rules | NOT IMPLEMENTED / NOT TESTABLE |
| Accessibility | Keyboard, screen reader, contrast, WCAG 2.2 AA | NOT IMPLEMENTED / NOT TESTABLE |
| Responsive UI | Mobile/tablet/desktop route smoke coverage | NOT IMPLEMENTED / NOT TESTABLE |
| Security | RLS, rate limits, audit trail, private storage, secrets | NOT IMPLEMENTED / NOT TESTABLE |
| CI/CD | Lint, typecheck, tests, build, migration checks, preview | PLACEHOLDER ONLY |

## Rule to mark complete
Require code evidence, server authorization tests, DB constraints/RLS tests where relevant, passing automation, manual smoke evidence, and commit SHA/test run recorded in the audit log.
