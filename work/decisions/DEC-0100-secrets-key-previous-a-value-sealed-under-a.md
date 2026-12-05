+++
id = "DEC-0100"
title = "`SECRETS_KEY_PREVIOUS`: a value sealed under a replaced key still opens (FOR-172, ticket 1)"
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

Former id: D-100

- **Date**: 09/11/2026 · **Status**: Active · useful on its own, and the first ticket of `docs/spikes/secrets-in-token.md`
- **Decision**: `createSecretBox(key, previous?)` opens a value with the current key, then with each previous one, and seals with the current key only. The gateway reads the previous keys from `SECRETS_KEY_PREVIOUS` (comma-separated, as `AUTH_SECRET_PREVIOUS`, D-035) and passes them to the registry's box, which also serves the identity configuration. A previous key that is not 32 bytes fails at startup. A value that no listed key opens fails as before; the slot is still the additional data, so a value moved to another slot does not open.
- **Why**: until now replacing `SECRETS_KEY` made every stored secret unreadable (`docs/self-host.md`), so the key could not be rotated, which is the first thing a security review asks. The tokens' own key has had its overlap since D-035.
- **Not done**: **re-sealing**. A value is sealed under the new key only when it is saved again, so the previous key cannot be dropped until every value has been typed or saved again (the sealed values are in `secrets`, `user_secrets`, the identity provider's client secret, the connectors' client secrets and the sealed refresh tokens of connections: five places in three modules). A re-sealing command is a later ticket. The install does not set `*_PREVIOUS` for you: set it with the dashboard or the API, as for `AUTH_SECRET_PREVIOUS`, which `self-host.md` now lists too.
- **Applied in**: `packages/registry/src/secret-box.ts`, `apps/gateway/src/compose.ts`, `env.ts`; `docs/self-host.md`; tests in `secret-box.test.ts` and `integration/gateway-tokens-secrets.test.ts`.
