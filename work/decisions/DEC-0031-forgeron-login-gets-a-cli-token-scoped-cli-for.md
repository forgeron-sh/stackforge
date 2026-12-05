+++
id = "DEC-0031"
title = "`forgeron login` gets a CLI token scoped `cli` for the platform, one-time PKCE code, 30 days"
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

Former id: D-031

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: the gateway side of D-025. `GET /auth/cli` checks `redirect_uri` is exactly `http://127.0.0.1:<port>/callback`, `state` and a `S256` `code_challenge`; without a session it sends the browser through `/auth/login?next=…` (the sign-in only returns to a `/auth/cli?…` path), with one it redirects to the loopback with `code` and `state`. The code is sealed (`fgc`): person, workspace, challenge, redirect URI, 60 seconds, a random id. `POST /auth/cli/token {code, code_verifier, redirect_uri}` checks the signature, expiry, workspace, that `SHA-256(verifier)` is the challenge and the redirect URI is the same, **spends the id** (`cli_codes` table, so a code works once), and that the person is still a member; then issues a token of 30 days. D-015 binds a token to `<workspace>/<tool>` and a CLI token has no tool: its audience is `<workspace>/platform` and it carries scope `cli`, so every tool refuses it (a scoped token is refused where no scope is asked) and only the platform's own routes accept it (`/whoami`, console API, `/deploy-tokens`); it cannot mint tokens (`/auth/token` is for a session) and is not counted as a seat at the dispatcher.
- **Why**: a token that works on tools would break `sdk.md` §7, Isolation point 5; a scope reuses the mechanism deployment tokens already have. The CLI's flow (apps/cli) matches D-025 and was not changed.
- **Rejected**: stateless codes (replayable inside their 60 seconds); a token without audience (D-015); letting a CLI token call tools (the CLI would then hold the person's reach over every tool).
- **Not done**: revocation (30 days to its expiry); a real browser and a real provider were not tried; the CLI cannot yet use the token to call tools or deploy beyond what the platform routes accept.
- **Applied in**: `apps/gateway/src/identity/cli.ts`, `caller.ts`, `auth.ts` (`next`); `packages/registry` (`0009_cli_codes`, `spendCode`).
