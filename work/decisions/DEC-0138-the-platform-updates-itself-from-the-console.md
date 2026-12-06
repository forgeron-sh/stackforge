+++
id = "DEC-0138"
title = "The platform updates itself from the console, with a restore point"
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

Former id: D-138

- **Date**: 13/11/2026 · **Status**: Active · Builds on D-032 (the gateway uploads new versions of itself), D-122 and D-123 (releases), D-137 (permissions) · Detailed shape: [`spikes/self-update.md`](../../docs/spikes/self-update.md)
- **Decision**:
  1. **A release carries the built platform**: `forgeron-platform.json` (the gateway's code, the console, the platform's migrations, the version and commit) and its sha256, attached to the release `v<version>` by the release workflow.
  2. **The console shows the version and what is newer** (Settings › Operations › Install information): the latest release of `UPDATE_REPOSITORY` (default `forgeron-sh/monorepo`), its notes, the migrations it will apply.
  3. **One click updates**, for a holder of the new permission `platform:update`: the gateway downloads the artifact and checks its hash, takes a **Time Travel restore point** of its D1 (no restore point, no update), applies the new migrations, keeps the new code and console, uploads a new version of itself with every binding inherited and deploys it. Each step is recorded and audited; a failure says how to restore.
  4. **Never a downgrade, one update at a time, off on the cloud** (its operator updates it) and when `SELF_UPDATE=off`. The install records `PLATFORM_D1_ID`, so the first update of an install made before this decision is still `forgeron platform install`.
- **Why**: updating meant a checkout and every install flag repeated; the person who administers a workspace could not even tell which version ran against which release.
- **Rejected**: automatic updates (a one-way migration is a human decision); the new gateway migrating on its first request (a failed migration would leave a running gateway on a half-migrated database); building the platform inside the Worker (it cannot run the build); a signature beyond the release's checksum (the release is as trusted as the npm packages the same workflow publishes).
- **Not done**: rolling back the code from the console (Cloudflare's deployments and the restore command cover it); updating tools.
