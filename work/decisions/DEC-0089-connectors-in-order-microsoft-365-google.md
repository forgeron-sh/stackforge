+++
id = "DEC-0089"
title = "Connectors in order: Microsoft 365, Google Workspace, then Odoo"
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

Former id: D-089

- **Date**: 09/11/2026 · **Status**: Active
- **Decision** (FOR-31): Microsoft 365 first, Google Workspace second (both exist, against simulated providers), then Odoo. Slack and GitHub come after the pilot.
- **Why**: the first internal user of Forgeron (gate 1) signs in with Microsoft and needs the Odoo gateway, so Microsoft sign-in and the per-person Odoo key come first; the white paper names Microsoft 365 and Google first.
- **Not done**: no connector ran against a real tenant (FOR-173).
