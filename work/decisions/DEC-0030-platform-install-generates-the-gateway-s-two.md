+++
id = "DEC-0030"
title = "`platform install` generates the gateway's two keys once and keeps them; the identity settings come from flags and the environment"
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

Former id: D-030

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: the install sets `AUTH_SECRET` and `SECRETS_KEY` (32 bytes from `crypto.getRandomValues`, base64, `secret_text`; never printed, never an argument) and the identity settings read from flags `--oidc-issuer`, `--oidc-client-id`, `--admin-email`, `--member-email-domains` and the environment variable `OIDC_CLIENT_SECRET` (`apps/cli/src/commands/gateway-identity.ts`). The settings are checked before any call: an `https` issuer without query or fragment, a client id without spaces, an email and domains of the usual shape, issuer and client id together, and at least one of the admin email and the domains (the gateway admits nobody else, D-027). Without any identity flag nothing is stated and the previous version's settings are kept.
- **Keeping a key**: the value of a secret cannot be read back, so the new gateway version lists `{ type: "inherit", name }` for each key and each setting that is not stated, as D-029 does for `TOOL_<WORKER>`. When the Worker did not exist, the keys are generated. When it existed and Cloudflare answers 400 naming a binding (error 10057, "no binding with the inherited name"), that key is generated and that optional setting is left out, and the upload is made once more; any other 400 is raised.
- **Why**: replacing `AUTH_SECRET` signs everyone out and voids every token; replacing `SECRETS_KEY` makes stored tool secrets unreadable. A re-run must therefore never replace them, and reading nothing back means asking Cloudflare to copy.
- **Rejected**: reading the previous version's bindings first (the endpoint and the shape of a secret binding in its answer were not checked in the documentation); deriving the keys from the API token or a passphrase (a stolen deploy token would then give the keys); an `--auth-secret` flag (a secret in the shell history).
- **Not verified**: against a real account. (1) That the 10057 error of the beta versions endpoint names the failing binding in its message: the code looks for the binding name in the error message, and raises the error when none is found. (2) That an `inherit` of a name that the previous version lacks fails rather than being dropped on this endpoint (the documentation says so for the beta endpoints and the opposite, without `bindings_inherit=strict`, for the script upload endpoints). (3) A re-run replaces stated OIDC settings but cannot remove one (leaving `OIDC_CLIENT_SECRET` unset with a provider stated drops it, which is how a public client is set).
- **Known, not changed**: the install's own version lists only the bindings the install knows, so a re-run drops the `TOOL_<WORKER>` bindings of tools already bound (D-029); and with `--auth wrangler` and no `GATEWAY_CLOUDFLARE_API_TOKEN`, a re-run drops a `CLOUDFLARE_API_TOKEN` secret set by hand. Both need the same `inherit` treatment, which needs the names.
- **Applied in**: FOR-120.
