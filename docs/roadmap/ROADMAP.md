# MeesHomie Roadmap

All items start unchecked; no planned capability is represented as delivered.

## Phase 0 — Delivery foundation
- [ ] Create and work on quality/meeshomie-foundation-audit; protect main.
- [ ] Add documentation, conventions, PR templates, CODEOWNERS and security policy.
- [ ] Replace echo CI with lint/typecheck/unit/integration/E2E/build/migration checks.
- [ ] Connect Vercel for preview-only deployment.
- [ ] Provision separate MeesHomie Supabase organization/project after free-tier and cost review.
- [ ] Keep secrets out of Git; document environment setup.

## Phase 1 — Application foundation
- [ ] Next.js App Router, React, strict TypeScript, Tailwind.
- [ ] Dark design system, responsive shell, Hind Siliguri + Inter.
- [ ] Vitest, Playwright, error boundaries, logging and health endpoint.

## Phase 2 — Identity and database
- [ ] Single-mess schema, profiles, memberships, roles, invites, status history.
- [ ] Supabase Auth; hashed, expiring, single-use invitation tokens.
- [ ] RLS policies and role matrix tests before UI access.

## Phase 3 — Financial engine (critical)
- [ ] BIGINT integer paisa; JS BigInt at boundaries.
- [ ] Append-only double-entry ledger; corrections via reversals.
- [ ] Meal units in integer milli-units (0.5=500, 1=1000).
- [ ] Meal rate = approved bazar cost / weighted meal units.
- [ ] Largest Remainder allocation; exact-paisa settlement.
- [ ] Subset-DP for small-mess settlement with documented fallback.
- [ ] Reconciliation invariants, property tests, monthly snapshots/checksum/freeze.

## Phase 4 — Meals
- [ ] Configurable breakfast/lunch/dinner and guest meals.
- [ ] Meal patterns, leave plans, overrides, change requests.
- [ ] Server-enforced Asia/Dhaka cutoffs and atomic mutations.

## Phase 5 — Bazar and management
- [ ] Bazar scheduling, shopping lists, receipt drafts/OCR assistance.
- [ ] Expense approval and ledger posting.
- [ ] Member nomination/voting; Owner final approval/direct appointment.
- [ ] Manager dashboard, handover and month close.

## Phase 6 — Communication and shared living
- [ ] Feed, notices, polls, messages, events, authorized realtime.
- [ ] Server-protected Wi-Fi secrets, maintenance, utilities, reminders.

## Phase 7 — Analytics
- [ ] Member statements, balances, deposits, settlements.
- [ ] Trends, budget planner, forecasts, price history and alerts.

## Phase 8 — Advanced modules
- [ ] Disputes, document vault, emergency contacts, QR member card.
- [ ] Offline drafts only; never offline approvals or ledger posting.

## Phase 9 — Quality and production
- [ ] WCAG 2.2 AA; mobile/tablet/desktop E2E.
- [ ] Security review and RLS coverage for every sensitive table.
- [ ] Performance/reliability budgets; backup/restore drill; rollback runbook.
- [ ] Preview smoke tests and production acceptance.

## Release gates
No production deploy until critical tests pass, no known critical/high security issue remains, ledger reconciliation is exact, RLS tests pass, migrations/rollback are reviewed, preview smoke tests pass, secrets and auth redirects are configured, and user explicitly approves production.
