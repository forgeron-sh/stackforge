+++
id = "DEC-0087"
title = "Staging lives on its own registrable domain, not on a second-level subdomain of production"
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

Former id: D-087

- **Date**: 09/11/2026 · **Status**: Active
- **Decision** (FOR-21): staging uses a separate domain, for example `forgeron-staging.app`, with a wildcard `*.forgeron-staging.app`. The gateway's route is `*.<domain>/*`, as in production.
- **Why**: Cloudflare's universal certificate covers one level of subdomain, so `acme.staging.forgeron.app` is not covered. A separate registrable domain keeps the same one-label workspace rule in staging as in production and needs no paid advanced certificate.
- **Rejected**: `*.staging.forgeron.app` with Advanced Certificate Manager (a recurring cost and a staging that differs from production).
- **Not done**: the domain is not bought and not on the Cloudflare account; `FOR-76` (deploy to staging and production) cannot start until it is. The name `forgeron-staging.app` is a placeholder the owner may change.
- **Applied in**: `docs/ARCHITECTURE.md` ("Platform environments", open decisions).
