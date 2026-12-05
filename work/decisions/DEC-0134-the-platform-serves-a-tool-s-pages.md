+++
id = "DEC-0134"
title = "The platform serves a tool's pages"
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

Former id: D-134

- **Date**: 12/11/2026 · **Status**: Active · Completes D-016 (what it left: wiring `serveView`, reading the files from the registry), D-082 (CORS) and D-130 (the same page in `forgeron dev`)
- **Decision**:
  1. **A build carries its views.** `Build.views` is the files of `views/` (the generated mount entry of each view and the chunks they share), path to code. `forgeron deploy` and `forgeron bundle` send them, a marketplace sync takes them, the registry keeps them in `builds.views` (migration `0041_build_views`), and a build with none serves no page. They are checked as the docs are: `views/…js` names, 50 files, 2 MB each, 8 MB in all.
  2. **The gateway serves the pages** of the channel's build, before the request reaches the Worker: `GET /t/<tool>[@branch|~channel]/<view path>` answers the page (sandbox CSP, the access level checked first with the person's roles **and teams** and the matrix, the bootstrap with a 15-minute token bound to the tool), and `GET …/_f/views/<file>` the built file (public, with CORS: a sandboxed page sends no cookie). The tool's root opens its first view when none is at `/`. This makes the library's "Open" button (`/t/<tool>/`) lead somewhere.
  3. **Calls from the page** go to `POST …/_f/call/<action>` with `Authorization: Bearer <view token>`; the existing identity path accepts that token (audience `<workspace>/<tool>`, D-015), and the gateway answers the preflight and adds CORS to the answer. A token for another tool is refused as any other.
  4. **Pages are served from the registry**, not from the Worker: the Worker holds no static asset, and a tool Worker is replaced at each deploy while the build row stays.
- **Why**: a view could be built (D-016) and tried locally (D-130) but never opened on a platform: the library said "Open CRM" and the address answered 404.
- **Rejected**: serving the files from the tool's Worker (it would carry hundreds of KB it does not need and answer with the platform's CSP rules left to the tool); a views origin of its own (D-082); a cookie to authenticate the page's calls (a sandboxed page sends none).
- **Not done**: not exercised on Cloudflare itself (the tests run the whole gateway on a memory D1, not a deployed one); a tool's existing builds carry no views until deployed again; the 15-minute token is still not renewed; each view bundles React, so a tool with several views sends it once per view; no cache layer in front of the registry read (the files are immutable by fingerprint, so one is easy to add).
- **Applied in**: `packages/hosting/src/core.ts`; `packages/registry/src/modules/catalog/`, `deploy.ts`; `apps/cli/src/built.ts`; `apps/gateway/src/{compose.ts,deploy/deploy.ts,dispatch/dispatch.ts,marketplace/sync.ts,views/check.ts}`.
- **Amended 13/11/2026 (previews)**: a page's scripts were read **without asking who**, but the dispatcher checked `canPreview` first on a channel other than production, and a sandboxed page sends no cookie: every script of a preview or a draft channel answered `403`, shown by the browser as a CORS error. A page served to a person who may open it, on such a channel, now names a token in the **path** of its scripts (`/_f/a/<token>/views/…`; a query would be lost by the imports between files). The token (scope `view-asset`, the page's lifetime, tool-bound) is good for those files only, and the gateway reads it in place of `canPreview`. Production keeps its plain, cacheable addresses. A refused script now carries `access-control-allow-origin: *`, so that the page and the console report the `403` and not a CORS error. Rejected: letting the scripts of a draft be read by anyone who knows the address (the code of a tool not yet published).
- **Amended 13/11/2026 (preflight)**: the preflight (`OPTIONS`) of a page's call (`/_f/call/<action>`) carries no token, so on a channel other than production `canPreview` refused it before the answer meant for it, and the page's calls were blocked. It is now answered before that check (it says nothing, and is the same for everyone); the call that follows is still checked, and its refusal carries `access-control-allow-origin: *` so that the page reads the `403`. **Not changed**: the page's WebSocket (`/_f/realtime`) is still refused on such a channel, its token being in the address; letting it through on that token would let someone who may not open a draft join its room (the token is bound to the tool, not the channel), and needs a token bound to the channel first.
