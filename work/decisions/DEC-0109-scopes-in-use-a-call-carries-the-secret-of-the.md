+++
id = "DEC-0109"
title = "Scopes in use: a call carries the secret of the most specific scope for where it is served (FOR-172, ticket 5 of the registry)"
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

Former id: D-109

- **Date**: 10/11/2026 · **Status**: Active · fifth step of D-104; decision c of the spike (one binding per tool by default, an override per environment or branch optional)
- **Decision**:
  1. **Resolution at the call**: the dispatcher now gives the preview's **branch** with the environment, and `forwardIdentity` asks `readUserSecrets` for that place. On a preview address `/t/<tool>@<branch>`: `preview:<branch>`, then `preview`, then the tool-wide `*`. On production: `production`, then `*`. A person who set nothing else gets the same secret everywhere, as before.
  2. **Setting an override**: on "Your secrets" (D-106), a tool use bound tool-wide offers "use another secret for a test environment or a branch": **production**, **every preview** or **the preview of one branch** (lower case letters, digits, dots, dashes, underscores, as in a tool's address), and one of the person's own secrets. The binding follows that secret's latest version.
  3. **Only for a tool field the person already gave a secret to**; the secret must be theirs; a scope the registry does not accept is refused with a message. An override can be changed or removed with the same "Change" and "Stop using it here" as any binding.
  4. **The tool's own check** (D-101) runs on the value the tool would get there before the override is kept; a refusal changes nothing.
  5. **Unchanged**: the tool's setup page and the OAuth step read the production resolution; a value typed at the setup page is still the tool-wide secret; the audit lines are D-106's (`secret:bound` with the scope).
- **Why**: a developer tests a branch against a test instance of Odoo without replacing the key everyone else's production calls use.
- **Rejected**: choosing a scope by field name or guessing it from the address (a scope is chosen by the person); creating a binding for a tool the person has no secret for from this page (the tool's setup page is where a tool is first bound).
- **Not done**: a scope per branch on the tool's setup page; removing the branch's overrides when the preview is closed (they stay until the person removes them: a binding for a closed branch is harmless).
- **Not verified**: no browser; previews were exercised through the gateway with test values, not a real deployed preview.
- **Applied in**: `apps/gateway/src/dispatch/dispatch.ts` (`Caller.branch`), `dispatch/user-secrets.ts`, `compose.ts`, `my-secrets/my-secrets.ts` (`override`), `pages/my-secrets.ts`; test `gateway-user-setup.test.ts`.
