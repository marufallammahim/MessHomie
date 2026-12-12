# MeesHomie

Shared-living / single-mess management operating system. This repository is currently a blank application foundation; planned features are not implemented yet.

## Audited baseline
- Repository: marufallammahim/MessHomie
- Baseline: main @ 17585a649b107792771ee921579d33e69028c53e
- Complete recursive tree: only .github/workflows/blank.yml.
- No application source, package manifest, database migrations, tests, or deployment config.
- Existing CI is an echo-only placeholder.

## Documentation
- docs/audit/REPOSITORY_AUDIT.md
- docs/audit/FEATURE_AUDIT.md
- docs/roadmap/ROADMAP.md
- docs/architecture/ARCHITECTURE.md
- docs/deployment/DEPLOYMENT_READINESS.md
- docs/HANDOFF.md

## Product decisions
Single-mess first. Members may nominate/vote for manager candidates, but Owner gives final approval and may appoint directly. Self-promotion to Owner is forbidden. Meal participation is configurable per breakfast/lunch/dinner; cutoffs are enforced server-side. Money uses integer paisa and an append-only double-entry ledger.

Never mark planned features as implemented. Keep main unchanged until review, tests and explicit merge approval.
