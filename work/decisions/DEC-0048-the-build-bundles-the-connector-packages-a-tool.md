+++
id = "DEC-0048"
title = "The build bundles the connector packages a tool declares; only an explicit OAuth refusal revokes a consent; grants are audited"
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

Former id: D-048

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: (1) `forgeron build` resolves `@forgeron/connector-<type>` from the tool's folder for each connector in `resources.connectors` and bundles its **default export** (the `defineConnector(...)` definition; every connector package has one) into the Worker. The Worker gives the runtime `platform.connectorClient`, which is the SDK's `createConnectorClient(definition, declaration, session)`: `ctx.connectors.<name>` is built per call from the session the gateway headers make (D-046). A declared connector whose package is not installed is a build error naming the package. (2) `createConsent` revokes a consent only when the token endpoint answers 4xx with `invalid_grant`, `invalid_client` or `unauthorized_client` (RFC 6749 section 5.2). A 5xx, a dropped connection, an answer that is not OAuth JSON, a 429, or another error (`invalid_request`, `invalid_scope`) throws `PROVIDER_UNAVAILABLE` (a network error is thrown as it is) and keeps the consent. The gateway answers `502 UPSTREAM` with `retryable: true` and `Retry-After: 30` before the tool runs, and `PROVIDER_UNAVAILABLE` on the consent callback is a `502` too. (3) A grant (`connector-consent:<type>:grant`, after the provider's code is swapped and the tokens kept) and a withdrawal by the person (`connector-consent:<type>:withdraw`) write an `access` audit line each (actor the person, detail the environment, and for a withdrawal the connector name); never a token. Audit failures never block the person.
- **Why**: a provider outage that answers instead of dropping the connection must not cost people their consent, which they would have to give again one by one; and the audit log must say who gave or withdrew access, as it does for who used it. A default export gives the compiler one name to import whatever the package's own export is called.
- **Know**: only `delegated` connectors get a client in the Worker today: the runtime builds `ctx.connectors.<name>` from the caller's token, and nothing gives a tool the `application` token yet. The declaration is checked against the definition (type, mode, scopes) when the client is built, so a bad scope is a `FORBIDDEN` on first use, not yet a build error. A tool's package manager must install the connector packages (they are `@forgeron/*` workspace packages today).
- **Not done / not verified**: `application` mode; checking the declaration at build; an audit line when the platform itself revokes a consent (the provider refuses the refresh token); nothing ran against a real provider.
- **Applied in**: FOR-125; `packages/compiler/src/build.ts`, `packages/registry/src/consent.ts`, `apps/gateway/src/consent/consent.ts`, `apps/gateway/src/dispatch/connector-tokens.ts`.
