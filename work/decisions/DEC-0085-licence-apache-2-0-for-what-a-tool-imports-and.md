+++
id = "DEC-0085"
title = "Licence: Apache-2.0 for what a tool imports and runs, AGPL-3.0 for the gateway and the console"
status = "accepted"
kind = "product"
gain = ""
risk = ""
size = ""
size_means = ""
review_if = ""
from = ""
superseded_by = ""
amended_by = []
+++

Former id: D-085

- **Date**: 09/11/2026 · **Status**: Active, to be confirmed by the copyright holder before the first public release
- **Decision** (FOR-32): the root `LICENSE` is Apache-2.0 and covers the SDK, the runtime, the compiler, the manifest, the hosting, the registry, the platform contract, the playground, the UI, the connectors, the CLI, the site and the templates. `apps/gateway` and `apps/console` carry their own `LICENSE`, AGPL-3.0-only. Each `package.json` has a `license` field.
- **Why**: the white paper (Business model) earns revenue on hosting and governance and names the two risks: a licence too strict stops adoption, a licence too permissive lets a third party resell the cloud. Tool code and templates import the SDK, the UI and the connectors, so those cannot be copyleft: nobody would write a company tool under a licence that reaches it. The gateway and the console are the platform itself, the part that is sold as Forgeron Cloud: AGPL obliges anyone who modifies it and offers it as a service to publish their changes, and does not touch a company that installs it unmodified on its own account (self-host).
- **Rejected**: MIT or Apache-2.0 for everything (leaves the cloud open to resale); AGPL for everything (reaches tool code through the SDK); a source-available licence (not open source, against the white paper's promise).
- **Not done**: no copyright holder is named in the files (the standard texts are unchanged); a contributor licence agreement is not decided, so contributions are accepted under the licence of the folder they touch. A legal review was not made.
- **Applied in**: `LICENSE`, `apps/gateway/LICENSE`, `apps/console/LICENSE`, every `package.json`, `README.md`.
