# Handoff

## Baseline
Repository marufallammahim/MessHomie; main @ 17585a649b107792771ee921579d33e69028c53e. Recursive tree is complete and has only .github/workflows/blank.yml. Existing CI is echo-only. No app code, migrations, tests or build config.

## Access / blockers
- User authorized work with Primary GitHub account; second account withheldmaheem was previously read-only.
- Separate Supabase organization must be created and access granted. Never touch CampusConnect.
- Vercel project meeshomie exists but requires repository integration after scaffold exists.

## Next actions
1. Confirm branch head and push documentation.
2. Implement Next.js foundation and real CI on this branch.
3. Create Supabase project only in separate MeesHomie organization, after cost/free-tier review.
4. Configure Vercel preview deployment; validate.
5. Keep audit matrix updated with code, test evidence, commit SHA and workflow run.
6. Never merge or production deploy without passing tests and explicit user approval.
