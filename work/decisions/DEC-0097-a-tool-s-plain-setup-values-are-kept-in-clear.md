+++
id = "DEC-0097"
title = "A tool's plain setup values are kept in clear per tool and person, handed in `ctx.user.setup`, asked at `/t/<tool>/setup` (FOR-171, tickets 3 and 4)"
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

Former id: D-097

- **Date**: 09/11/2026 · **Status**: Active · second step of `docs/spikes/tool-setup-oauth.md`, after D-096
- **Decision**:
  1. **Storage**: `user_setup` (migration `0026`, secrets module): one row per tool, person and name, the value **in clear**. Not per environment (FOR-174). Removing a member deletes their `user_setup` **and `user_secrets`** rows for every tool of the workspace in the same batch as the member (`removeMember`): until now a removed person's sealed secrets stayed in the table.
  2. **Audit**: setting values writes one `access` line, subject `setup:set`, detail the **names** only, never a value, in the same batch.
  3. **Header**: the gateway adds `x-forgeron-user-setup` (JSON of the caller's own values, `{}` when none) to every call to a tool it knows; the dispatcher drops it from what a caller sends (a test forges one). The built Worker reads it into `platform.userSetup` only when the tool declares a setup **and** the header is there; without it (a tool run on its own, in a test) the plain fields are not asked.
  4. **In the action**: `ctx.user.setup` (`ContextUser` in the SDK). A scheduled task is the tool and has `{}`. `createTestTool({ as: { setup } })` gives a person's values.
  5. **First use**: a required plain field with no value fails the call with `428 SECRET_REQUIRED`, **together with any missing secret**, one `inputUrl`: `/setup` when the tool has plain fields, `/secrets` otherwise (so a tool without a setup is unchanged). `missing` lists the plain fields (name, label, help) then the secrets.
  6. **The page**: `/t/<tool>/setup` and `/t/<tool>/secrets` are one handler (`handleSecretsInput`), also at a preview address. It shows the plain fields (text, or a select for a choice, prefilled with the person's value) then the secrets (as before: password fields, "Set", never the value). A form post checks **every** value first (a required field with none stored, a choice outside its options, a length) and keeps nothing if one is wrong (400, the form again with the message at the field); a JSON post (the CLI) checks only what it sends. An empty field means "no change".
  7. **Admin routes**: `GET /api/tools/{tool}/user-setup` (people with their name, email and values), `DELETE …/user-setup/{person}` and `…/{person}/{name}`, admin only, on the guard of the revocation routes.
- **Why**: the values are not secrets, and an admin who supports a person needs their first name or team; sealing them would hide them for nothing and make the page unable to prefill. Putting the plain fields and the secrets behind one `428` and one link means a person goes to one place once.
- **Rejected**: sealing the plain values (spike decision 2); a header only when the person has values (a tool could not tell "no values yet" from "no gateway"); a separate page for the plain fields; refusing the whole form when a secret is empty (an empty secret means keep).
- **Personal data**: first and last names are personal data of the workspace's people. They are deleted with the member and clearable by an admin, never in the audit log or any other log. How long a customer keeps a person's data and what it tells its people is the customer's and the owner's to confirm.
- **Not done**: the page at the OAuth connection and the connectors as steps (tickets 5), the `check` call (6), the CLI prompt removal (7), a console screen; `check` is declared and compiled, nothing calls it. Proven in tests against the in-memory D1 and the real runtime behind the gateway; no browser, no real Worker.
- **Applied in**: `packages/registry/src/modules/secrets/` (`0026_user_setup`, `readUserSetup`, `writeUserSetup`, `listUserSetup`, `clearUserSetup`), `modules/members/store.ts`; `packages/runtime/src/{engine,secrets,types}.ts`; `packages/sdk/src/{context,testing/tool}.ts`; `packages/compiler/src/build.ts`; `packages/platform-contract/src/revocations.ts`; `apps/gateway/src/dispatch/{dispatch,user-secrets}.ts`, `gateway.ts`, `platform/approvals.ts`; `docs/sdk.md` §10.
