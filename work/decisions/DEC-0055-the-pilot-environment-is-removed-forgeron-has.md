+++
id = "DEC-0055"
title = "The pilot environment is removed: Forgeron has `local`, `preview` and `production`; a version goes from a preview to production"
status = "accepted"
kind = "product"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = ["DEC-0121", "DEC-0125"]
+++

Former id: D-055

- **Date**: 04/11/2026 · **Status**: Replaced in part by D-125 (a version no longer goes from a preview to production: a permanent channel takes the releases of the branch it follows; `promote` is removed)
- **Decision**: there is no `pilot` environment, no pilot group and no groups API. The environments are `local`, `preview` (one per branch) and `production`. A version is promoted from a preview to production with `promote --to production` (no rebuild, D-033) and put back with `rollback`. Replaces D-021 (and its compatibility check between pilot and production migrations, which was never implemented), D-034 (the pilot group: `group_members`, `pilot_group`, `GET /api/groups`, `PUT /api/groups/<name>`, the dispatcher's `inPilot`) and the pilot parts of D-033 (`deploy --group`, `promote --group`, `--to pilot`, `--env pilot`, the `group` of `POST /deploy` and `POST /promote`). Kept: `GET /api/members` and the members API (D-049), the SSO group claims and `groupRoles` (D-019, D-050), approvals, the changelog and impact rule (FOR-64) and the migration rules, now for production: a changelog entry whose impact is at least the detected one is needed to deploy or promote to production, a destructive migration needs `--allow-destructive`, migrations apply before traffic is switched and a failing one keeps the old version (`sdk.md` §8). A version is `1.5.0+sha` on production, `1.5.0-preview.<branch>+sha` on a preview. A new registry migration, `0019_remove_pilot`, upgrades an installed platform: it deletes the pilot environments with their deployments, secrets and connections, drops `group_members` and `environments.pilot_group`, and rebuilds `environments`, `secrets` and `connections` so that their `CHECK` allows `preview` and `production` only (`deployments` is copied aside during the rebuild, because dropping `environments` cascades into it). It is not flagged destructive: that flag guards a tool's data, `platform install` applies platform migrations without it, and the rows deleted belong to a retired feature. It has no `down`: the pilot data is gone.
- **Why**: the owner found it over-engineered after reviewing the environments: a third environment on the address and database of production, a group of people to maintain, and a compatibility check to write, when a preview already tests a version and promotion plus rollback put it live.
- **Rejected**: keeping the pilot hidden behind a flag (the code and its tests stay); a separate pilot database (D-021 already rejected it); a canary by percentage of callers (a different feature, nobody asked).
- **Know**: the pilot Worker of an install (`<workspace>--<tool>--pilot`) is not deleted by anything: `platform install` reads the environments from the registry after migrating, so it no longer carries the `TOOL_<WORKSPACE>__<TOOL>__PILOT` service binding over, and the Worker stays on the Cloudflare account, unreachable, until someone deletes it. A tool's own `TOOL_*_PILOT` binding on an old gateway version is dropped by the install for the same reason. A version that was only on the pilot is still in `versions` and can be promoted from there. A pilot secret is deleted: set it again on production if it was only there.
- **Not verified**: the migration ran against an in-memory D1 (`remove-pilot.test.ts`) with data in every table it touches, not against a real D1; D1's foreign-key enforcement during the table rebuild is the part to watch.
- **Applied in**: FOR-132; `packages/registry` (`0019_remove_pilot`, `deploy.ts`, `registry.ts`), `packages/hosting`, `packages/runtime`, `packages/sdk`, `apps/gateway` (`dispatch`, `deploy`, `console-api`), `apps/cli`, `apps/console`, `packages/ui` and `assets/design-system` (`EnvTag`), `sdk.md` §7, §8, §15, §16, §20, `ARCHITECTURE.md`, `white-paper.md`, `self-host.md`, `design-system.md`.
