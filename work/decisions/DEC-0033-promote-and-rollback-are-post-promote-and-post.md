+++
id = "DEC-0033"
title = "`promote` and `rollback` are `POST /promote` and `POST /rollback` on the gateway, for a workspace admin or a deployment token"
status = "accepted"
kind = "architecture"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = ["DEC-0055", "DEC-0125"]
+++

Former id: D-033

- **Date**: 03/11/2026 · **Status**: Active; the pilot parts (`--group`, `--to pilot`, the compatibility check) are replaced by D-055; `POST /promote` is removed by D-125 (`POST /rollback` stays)
- **Decision**: `forgeron promote <version> --to <env> [--group] [--branch] [--allow-destructive]` and `forgeron rollback [--env production] [--branch]` call `POST /promote {tool, version, to, branch?, group?, allowDestructive?}` and `POST /rollback {tool, environment, branch?}` at the workspace endpoint of `.forgeron/project.json`, next to `/deploy`. The gateway runs `promoteVersion` and `rollbackEnvironment` of the registry (no rebuild: the code is the one recorded with the version's build; a rollback applies and reverts no migration). The caller is **a workspace administrator** (a session, or the CLI token of `forgeron login`, D-031) **or a deployment token of that tool** (D-025, scope `deploy`; it cannot name another tool). A developer or a plain member is refused (`403`), an anonymous call too (`401`). The CLI sends `FORGERON_TOKEN` when set (CI), else the token `forgeron login` stored. The audit line is the `deployments` row (kind `promote` or `rollback`, actor, time): the actor is the administrator's email or the token's `deploy:<name>`. Refusals keep their meaning in the status: a changelog that does not cover the change (FOR-64) `422`; a refused migration (destructive without `--allow-destructive`, compatibility, D-021) `409 MIGRATION_REFUSED`; an approval pending `409`; no earlier version `409`; unknown version or tool `404`. `forgeron deploy --env pilot --group <name>` sends `group` to `POST /deploy`, which only the pilot accepts.
- **Why**: the pieces (`promoteVersion`, `rollbackEnvironment`) existed in the registry and the D-031 token already authenticates the CLI on platform routes; moving production is an administrator's act, and CI needs the same without a person, which is what a deployment token is for. Putting the routes beside `/deploy` keeps one place that holds the hosting credentials.
- **Rejected**: letting developers promote (production is guarded by approvals for the same reason); a CLI token that works on tools (D-031); a new token scope for promotion (the deployment token is already limited to one tool and one workspace); rebuilding on promotion (the point of FOR-51).
- **Not done**: the console button for promotion (out of scope of FOR-51); the preview's URL does not carry `@<branch>` (as for `/deploy`); not run against a real Cloudflare account (the hosting is simulated in tests).
- **Applied in**: `apps/gateway/src/deploy/promote.ts`, `deploy.ts` (`group`), `gateway.ts`; `apps/cli/src/commands/promote.ts`, `deploy.ts`. FOR-51, FOR-54, FOR-57.
