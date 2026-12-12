# Deployment Readiness

## Current
Vercel project meeshomie exists (prj_pNuw81csCHhIxQw6OakjCmHRD4oH), but Git integration/deployment not verified. Repository has no app source/package manifest. No separate MeesHomie Supabase organization/project yet. No env vars, domain, auth callbacks or storage policies verified.

## Sequence
1. Build on isolated branch; leave main unchanged.
2. Add app source and real CI.
3. Create separate Supabase org/project only after free-tier and quoted-cost review.
4. Apply reviewed migrations and RLS tests.
5. Link Vercel to GitHub for preview only.
6. Configure separate preview/production env values in Vercel settings.
7. Verify build, migrations, auth redirects, smoke tests, security headers and logs.
8. Configure production domain after user confirmation.
9. Production deploy only with explicit user approval.

## Environment variable names (values must be entered privately)
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY
- SUPABASE_SERVICE_ROLE_KEY (server-only, never expose to browser)

Free-tier limits and terms must be checked at provisioning time. Do not create paid resources without explicit cost approval.
