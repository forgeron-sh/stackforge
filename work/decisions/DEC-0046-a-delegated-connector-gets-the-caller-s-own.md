+++
id = "DEC-0046"
title = "A delegated connector gets the caller's own access token from the gateway, or the consent link as a 428"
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

Former id: D-046

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: on each call to a tool that declares a `delegated` connector, the gateway looks up the caller's consent for the tool, the environment the call is served from (preview, pilot or production) and the connector type. If there is one it hands the tool Worker the access token in the header `x-forgeron-connector-tokens` (a JSON map by connector name), after refreshing it with the sealed refresh token when it expires within a minute (the pattern of per-person secrets, D-036: headers only the gateway can set, dropped from the incoming request). The refresh token is never in a header, a listing or a log. If there is none (never given, revoked by an admin or the person, or the provider refuses the refresh token), the header `x-forgeron-connector-consent` carries the consent link by connector name (`/console-api/api/tools/<tool>/environments/<env>/consent/<name>`). A provider that cannot be reached is a `502 UPSTREAM` before the tool runs: asking the person to consent again would not help.
- **Runtime**: `Platform.connectorSessions` (`tokens(user)`, `consentUrl(name)`) gives a first-use check for the delegated connectors an action's tool declares: a missing consent is a `SECRET_REQUIRED` failure (HTTP 428, MCP URL elicitation `-32042` for protocol 2025-11-25, which already carries `inputUrl`) whose `details` has `consent: true`, `inputUrl` and the `missing` connectors. The compiled Worker builds the sessions from the two headers. No new error code: the person's next step is the same (open a link, then call again).
- **Audit**: one `access` audit line per token handed over (`connector-token:<type>`, actor the person, detail the environment and connector name), one per admin revocation (`connector-consent:<name>:revoke`), and one per change of the sign-in provider or of a connector's OAuth client (`identity-provider:set|delete`, `connector-client:<type>:set|delete`, with `secretChanged`, never a secret). Audit failures never block the call or the change.
- **Why**: the same shape as per-person secrets keeps one mechanism for what a person gives the platform, and keeps the refresh token (the durable credential) out of the tool Worker; the access token is short-lived and is what the connector needs to call the upstream.
- **Know**: the access token is in the tool Worker's memory during the call, so the tool's own code can read it; the connector package's host list (`createConnectorClient`) is what stops it from reaching other hosts, and a tool that reads `ctx` through a connector client does not see it. Every call to a tool with a delegated connector costs one registry read and, when the token is stale, one refresh call to the provider.
- **Not done / not verified**: nothing ran against a real provider. (The compiler import of connector packages, the 5xx handling of the token endpoint and the audit of grants and withdrawals, listed here at first, are D-048.)
- **Applied in**: FOR-79; `apps/gateway/src/dispatch/connector-tokens.ts`, `dispatch/user-secrets.ts`, `console-api/identity.ts`, `console-api/connections.ts`; `packages/runtime/src/engine.ts`; `packages/compiler/src/build.ts`.
