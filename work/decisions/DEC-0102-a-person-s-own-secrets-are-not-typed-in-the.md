+++
id = "DEC-0102"
title = "A person's own secrets are not typed in the terminal: the CLI prints the link to the setup page (FOR-171, ticket 7)"
status = "accepted"
kind = "architecture"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = []
+++

Former id: D-102

- **Date**: 09/11/2026 · **Status**: Active · amends the CLI bullet of D-036 · last step of `docs/spikes/tool-setup-oauth.md`
- **Decision**: the web is the one place a person gives what a tool asks of them (the owner's direction of 2026-11-07, and decision 1 of the spike, confirmed on 2026-11-09). `promptUserSecrets`, `missingSecretsOf` and the hidden prompt of `forgeron secrets set <NAME> --user` are removed. `--user` is kept as a flag **so that it answers with the link** instead of an unknown-option error: it prints `<endpoint>/t/<tool>/setup`, exits `2`, reads nothing from the keyboard and sends nothing. A tool secret of the admin (`forgeron secrets set <NAME> --env`) is unchanged: it is not a person's own.
- **Why**: one place means one set of checks (D-097, D-101), one page to harden, and no secret going through a shell, a pipe or the CLI process. The page also covers what a terminal prompt could not: plain fields, the tool's check, the OAuth step.
- **Cost, stated**: a headless CI or a script cannot set a person's own secret any more. The JSON route of `/t/<tool>/setup` still takes `{ "NAME": "value" }` with a bearer token of the person (it is the page's own handler), but nothing in the CLI uses it; a person who needs it from a script writes the call. If this proves to be needed, a command that opens the browser to the page is the answer, not a prompt.
- **Not done**: the command `forgeron <tool> <group> <verb>` that would have used the prompt on a `428` never existed, so a failing call from the CLI shows the platform's error and its link as before.
- **Applied in**: `apps/cli/src/commands/secrets.ts`, `apps/cli/src/user-secrets.test.ts` (rewritten); `docs/sdk.md` §5 and §10, `docs/examples/02-odoo-gateway.md`.
