+++
id = "DEC-0103"
title = "Per-person secrets stay stored at the platform, sealed by a key the platform holds; the token-borne and user-held-key variants are not adopted (FOR-172)"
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

Former id: D-103

- **Date**: 09/11/2026 · **Status**: Active · replaces D-099 · closes `docs/spikes/secrets-in-token.md`
- **Decision** (the owner, 2026-11-09): the model of D-036 stays. A per-person secret is **stored** in the platform's database, sealed with `SECRETS_KEY` (with `SECRETS_KEY_PREVIOUS` for rotation, D-100), and opened by the gateway for a call. Neither of these is adopted: (1) the secret **carried sealed in the OAuth token** (D-099); (2) the secret **stored encrypted under a key the person's client holds** and sent with each call. `keep: "token"` is not built and the seven tickets of the spike are dropped, except the first, which was done (D-100).
- **Why** (the owner's, and the spike's): a stored secret survives a reconnection and a change of client without the person typing it again; an administrator can set one, see that it exists and clear it; the same value can serve a person across the tools that ask for it. The token-borne variant loses all of this (the spike's "what is lost"). The user-held-key variant keeps the ciphertext at the platform but needs a key per connection that only the OAuth token can carry, which the gateway would create and then see on every call, and a lost token loses the secret: its gain (a leak of the database and of `SECRETS_KEY` reveals nothing; a compromised gateway exposes only the people who call during the intrusion) was judged not worth that cost.
- **What is kept from the spike**: the threat-model table and the observation that nothing improves against a stolen client token or a hostile tool. The protections that remain are those of D-036 and D-100: AES-GCM bound to the slot, only the gateway opens a value, a leak of the database alone reveals none, and the key can now be rotated.
- **Open, not decided** (asked by the owner on 2026-11-09, to be designed before any code):
  1. **An administrator sets a person's secret.** **Decided on 2026-11-09 (the owner): yes, with an audit line** (D-104). Setting one on someone's behalf means Odoo then attributes the actions to that person, who did not give the key, so the line is visible to the person.
  2. **An administrator reads a value, for debugging.** D-036 and the white paper promise that no route returns a value and that the developer never sees it. Reading would break the first for the administrator; it needs a deliberate exception: a recorded reason, an audit line the person can see, and probably the person's notice. The spike's recommendation is not to: a debug need is better served by "set / updated at / cleared" and by the tool's own check (D-101), which says whether a key works without showing it.
  3. **The same secret across a person's tools.** Today a secret belongs to one tool and one person. A secret shared by several tools needs a name above the tool (`ODOO_API_KEY` of the person), a table of its own, and a rule that a tool newly asking for it does not receive it silently: the person confirms it once for that tool on the setup page, and the administrator still approves the request (D-096).
- **Not done**: nothing is coded. The three points above are choices with security and legal weight (a person's key lets whoever holds it act as them in Odoo): they are for the owner to settle.
- **Applied in**: `docs/DECISIONS.md` (D-099 marked), `docs/spikes/secrets-in-token.md` (addendum).
