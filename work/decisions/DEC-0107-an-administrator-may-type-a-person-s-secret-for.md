+++
id = "DEC-0107"
title = "An administrator may type a person's secret for a tool: audited, visible to the person, never read back (FOR-172, ticket 4 of the registry)"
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

Former id: D-107

- **Date**: 09/11/2026 · **Status**: Active · fourth step of D-104; follows the owner's "yes, with an audit" of D-103
- **Decision**:
  1. **Route**: `PUT /api/tools/{tool}/user-secrets/{person}/{name}` with `{ "value": "..." }` (16 KB max), **admin only** like the other revocation routes. 204 on success; 404 for an unknown tool, a person who is not a member, or a field the tool does not declare in `resources.userSecrets`; 400 for a bad body. The value goes in and never comes out: no route returns it, the holders list still gives names only.
  2. **Effect**: the same as the person typing it at the tool's setup page: a new version of the secret behind the tool-wide binding, or a new secret (label and kind taken from the tool's declaration) with its binding. The binding follows the latest version, so the person's next call carries it. The version records **who typed it** (`created_by` = the admin) and `via: "admin"`.
  3. **Audit**: in the same batch, a line `secret:set-by-admin` on the tool (kind `access`): the admin, the tool, the field, the secret's id, the version, the person; **never the value**.
  4. **What the person sees**: "My secrets" (D-106) already says **by an administrator** for the last change and in the history; nothing else is needed on their side.
  5. **No MCP tool and no CLI command**: a secret typed into a chat would pass through a model's context and a terminal history. The route is for the console, which is where a person's keys are entered by hand.
  6. **The admin's own check**: none. The tool's setup `check` (D-101) is not run for an administrator's value; the person's next call tells whether it works. Running it would need the person's other values, which the administrator must not see.
- **Why**: a person blocked by a missing key (leave, wrong key) is unblocked by an administrator without sending the key through the person, and the person can see that it happened.
- **Rejected**: letting an administrator read a value for debugging (a stored secret is then retrievable by more people; unchanged from D-103); an e-mail to the person (decision d of the spike, left to the owner: no mail sender is configured for the gateway yet, so the line in "My secrets" is the notice for now).
- **Not done**: a console screen for the route; the mail; branch scopes (ticket 5).
- **Not verified**: no console, no browser.
- **Applied in**: `packages/platform-contract/src/revocations.ts` (`setUserSecretRoute`), `apps/gateway/src/platform/approvals.ts`, `packages/registry/src/modules/secrets/store.ts` (`setUserSecret`); tests `gateway-tokens-secrets.test.ts`, `approvals.test.ts`.
