+++
id = "DEC-0130"
title = "`forgeron dev` serves a tool's views; the build generates one mount entry per view"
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

Former id: D-130

- **Date**: 12/11/2026 · **Status**: Active · Completes D-016 (what it listed as not done: the mount script) and D-082 (CORS on `/_f/call`) for the local mode
- **Decision**:
  1. **The build mounts the view.** Each view is built from a generated entry that imports the view, reads the page's `#forgeron-bootstrap` JSON and renders `ViewHost` with `createHttpRuntime`. The view, the hooks and React are in one bundle, so there is one copy of React (a view built apart from its host crashed on `useState`). The default export of `views/<name>.js` is still the `defineView` object.
  2. **The local host plays the gateway's part.** In `forgeron dev`, `GET <view path>` answers the page with the sandbox CSP (D-016), the access level checked first, the bootstrap with the developer's identity, and `/_f/views/<file>` serves the built files. `/_f/call` answers `OPTIONS` and carries CORS headers: a sandboxed page has an opaque origin, so its calls are cross-origin. The dev command prints a `Web` line per view.
  3. **No token locally**: the Worker trusts its host, which sets the identity (as before for the API).
- **Why**: a view could be built but never seen: `forgeron dev` listed MCP, API and CLI only, and the platform's gateway does not serve views yet. A developer could not try a page.
- **Rejected**: a separate views origin (D-082); serving the files from the Worker (it holds no static assets); dropping the sandbox in dev (the page would work here and fail on the platform).
- **Not done**: the platform's gateway still does not serve views (`serveView` is not wired into the dispatcher); the 15-minute token is not renewed; CSS is not bundled (a view carries its own `<style>`); the built-in browser of the desktop app refuses a document served with `CSP: sandbox`, so a test there goes through a proxy that drops that header.
- **Applied in**: `packages/compiler/src/build.ts`; `packages/hosting/src/{local,local-views}.ts`; `apps/cli/src/{dev.ts,commands/dev.ts}`.
