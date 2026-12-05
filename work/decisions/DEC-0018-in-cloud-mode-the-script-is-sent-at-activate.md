+++
id = "DEC-0018"
title = "In cloud mode the script is sent at `activate`, after the migration, not at `upload`"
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

Former id: D-018

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: `createCloudHosting` provisions the tool's D1, KV and R2 (same names as self-host: `<worker>--db|cache|files`), keeps the build at `upload` without sending anything, runs `migrate`, and sends the script at `activate`: `PUT /workers/dispatch/namespaces/<namespace>/scripts/<worker>`, multipart, a `metadata` part (`main_module`, `compatibility_date`, the `bindings` of the resources) and the module. `teardown` deletes the script, then the resources by name.
- **Why**: the Cloudflare documentation describes the upload to a namespace as an upload that serves at once (first uploads are deployed synchronously, changelog of 2025-02-20) and does not describe a version that waits for a deployment, as classic Workers have (used by self-host). Sending the script last keeps `sdk.md` §8, point 4: a failed migration leaves the previous script serving.
- **Not verified**: everything here is tested against a simulated API built from the documentation. Whether a user Worker with its own D1 can be uploaded and called in a real namespace is FOR-36, which has not been run; the delete endpoint of a script is assumed to mirror the upload one. If Workers for Platforms has a version and deployment split after all, `upload` should send a version, as self-host does.
- **Not done**: a queue resource (refused with a 501, as in self-host); the gateway side, which reaches the script through the namespace binding (D-017); custom limits and an outbound Worker.
- **Applied in**: `packages/hosting/src/cloud/`, `packages/hosting/src/resources.ts` (shared with self-host), `multipart` upload in `self-host/cloudflare.ts`.
