# Architecture Decisions (proposed, not implemented)

## Product boundaries
Single-mess first, with explicit mess domain model. Owner has final authority over manager appointment; member votes are recommendations. Owner can appoint directly. No self-promotion to Owner. Modular domains: identity, operations, meals, finance, bazar, communications, shared resources, analytics.

## Proposed stack
Next.js App Router 15+, React 19, strict TypeScript, Tailwind; Supabase PostgreSQL/Auth/Realtime/Storage; server actions/route handlers; React Hook Form + Zod; Vitest + Playwright; Recharts; jsPDF/print CSS; PWA. Verify supported versions at implementation time.

## Financial invariants
- Money stored as BIGINT integer paisa; never floating-point.
- JS uses BigInt and safe API serialization.
- Meal units are integer milli-units.
- Append-only ledger; correction through reversal.
- Every journal balances: debits equal credits.
- Largest Remainder allocation preserves exact totals.
- Monthly close snapshots/checksums are immutable; freeze posting after close.

## Security
RLS is final data boundary; server-side role checks complement it. Service-role key server-only. SECURITY DEFINER pins search_path and validates caller. Invite tokens are random, hashed, expiring, single-use and rate-limited. Private storage uses signed URLs. Wi-Fi secrets never enter logs, analytics or caches. Sensitive actions are audited.

## Time and PWA
Store timestamps UTC; apply business rules in Asia/Dhaka. Enforce cutoffs atomically on server. Cache static shell only; offline drafts allowed. Never cache financial details, credentials or Wi-Fi passwords. No offline approvals, ledger posting, month close or role changes.

## Dark design tokens (planned)
Background #0D0B16; surface #171324; elevated #241B3C; primary #9B7BFF; secondary #C3AEFF; success #21C78A; warning #FFB84D; danger #FF647C. Tabular numerals for finance. Hind Siliguri + Inter.
