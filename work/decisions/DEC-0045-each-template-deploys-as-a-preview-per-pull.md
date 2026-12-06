+++
id = "DEC-0045"
title = "Each template deploys as a preview per pull request, announced by a comment, closed through `DELETE /deploy`"
status = "accepted"
kind = "architecture"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = ["DEC-0112"]
+++

Former id: D-045

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: `.github/workflows/templates-preview.yml` runs on `opened, synchronize, reopened, closed`. For the first three, each template is tested, checked and deployed as a preview of the pull request's branch (the deploy action, one `FORGERON_TOKEN_<NAME>` secret per template) and, when an address came back and the pull request is not from a fork, a comment per template (found by a hidden marker, edited on each push) gives the address. On `closed` (merged or not) a `close` job runs `forgeron preview close` per template, through `DELETE /deploy {branch}` (the route is D-038's) with the same deployment token: the gateway tears the preview down and forgets it (`closePreview`, already in the registry); a branch with no preview answers `closed: false`, not an error. The deploy action gained a `close` input and a `urls` output (one `<tool> <address>` line per deployed tool, read from the CLI's `Deployed … : <address>` line).
- **Skips**: without the repository variable `FORGERON_WORKSPACE` or the template's secret (forks, no workspace yet) the templates are only tested and checked, no comment is posted and the close job does not run; nothing fails for that.
- **Why**: the gateway had `closePreview` but no way to call it, and a preview uses a Worker out of 500 per account (D-009), so closing had to be reachable from CI with the credential CI already has. The tool is the token's, as for deploy, so a token cannot close another tool's preview.
- **Rejected**: a separate close workflow (the matrix would be written three times); a comment through a third-party action (a dependency for ten lines of `gh api`); closing with an administrator's token (CI would hold a person's reach).
- **Not verified**: no real workspace, so no real preview was deployed, commented or closed; the workflow was not run by GitHub (`actionlint` is not installed here: the YAML parses and the script is covered by tests); previews are empty until the gateway seed provider exists (FOR-46); the address shown is what the gateway returns (D-009: preview URLs do not carry `@<branch>` yet).
- **Applied in**: FOR-65; `apps/cli/src/commands/preview.ts`, `.github/actions/deploy`.
