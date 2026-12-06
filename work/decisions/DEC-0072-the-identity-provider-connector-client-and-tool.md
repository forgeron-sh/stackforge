+++
id = "DEC-0072"
title = "The identity provider, connector client and tool secret routes are served by Hono; the personal secrets page stays where it is"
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

Former id: D-072

- **Date**: 04/11/2026 · **Status**: Active
- **Decision**:
  1. **Second write-route PR** (FOR-153): `GET`, `PUT` and `DELETE /api/identity-provider`, `GET /api/connector-clients`, `PUT` and `DELETE /api/connector-clients/<type>` (D-041, D-050) and `GET /api/tools/<tool>/environments/<env>/secrets` and `PUT …/secrets/<NAME>` (admins) are route objects in `packages/platform-contract` (`identity.ts`, `secrets.ts`) served from `apps/gateway/src/platform` (`identity.ts`, `secrets.ts`); `console-api/identity.ts` and `secrets.ts` are deleted. The shell's `env` now carries the identity `config` and `canKeepSecrets`.
  2. **Same behaviour**: a secret value or a client secret goes in and never comes out; the `501 NOT_CONFIGURED` without a secret key; the 400 messages (the parsers' own, `` `value` is a non-empty string (16 KB max). ``, the connector client's); `201` for a new connector client and `200` for an update; `204` for a deletion; the audit lines of an identity or connector change (`identity-provider:set`, `…:delete`, `connector-client:<type>:set|delete`, written after the change, best effort and never with a secret in them, as before; the registry audits the rest in the change's own batch). `gateway-sso.test.ts`, `gateway-saml.test.ts` and `gateway-cli-login.test.ts` (sign-in through the console API) pass unchanged; `console-api/secrets.test.ts` keeps its cases and calls the app; `platform/settings.test.ts` adds the shared matrix for the nine routes.
  3. **The two provider bodies are checked by the existing parsers, not by a zod schema**: `parseIdentityProviderInput` and `parseSamlProviderInput` (and the connector client's rules) answer with a message that names the field, which the console shows as it is, and they decide between OIDC and SAML by `kind`. The contract takes those bodies as any JSON and describes them in words; they are not typed in the client. Typing them is a later step if the console moves to the typed client for these screens.
  4. **Not the same as before**: a `PUT` of a secret that is not `application/json` is now `415` (the old handler read the body whatever its content type; the CLI and the console always send JSON); a body that is not JSON at all on the two provider routes is `400 The body is not JSON.` (it was the parser's message for an empty body); an environment other than `preview` or `production`, a secret name that is not `[A-Z][A-Z0-9_]*` and a connector type that is not `[a-z][a-z0-9-]*` are `404` from the route (they fell through to the end of the chain); any other method is `405` before anyone is asked who they are.
  5. **The personal secrets page is not moved**: `/t/<tool>/secrets` (D-036) is not a console API route. It is a page and a form of the runtime (`handleSecretsInput` of `@forgeron/runtime`, rendered with the gateway's page shell) at the workspace origin, outside `/console-api`, reached by a session or by the token of `forgeron login` (audience `<workspace>/platform`) with the audience rules of D-015, and it is part of how a tool's call is dispatched. It belongs with the hand-written HTML pages that the spike keeps out of this migration. The ticket's "secrets (tool and personal)" is therefore half done here: the tool's secrets. Moving the personal ones, if wanted, is a separate decision about the pages.
- **Not verified**: no real identity provider or sealed secret on a real D1 (the gateway tests use a simulated provider and a throwaway key); the console and the CLI were not run against this build; the document was not checked with an OpenAPI validator.
- **Applied in**: FOR-153 (identity provider, secrets); `packages/platform-contract/src` (`identity.ts`, `secrets.ts`, `route.ts`), `apps/gateway/src/platform` (`identity.ts`, `secrets.ts`, `app.ts`, `settings.test.ts`), `apps/gateway/src/gateway.ts`.
