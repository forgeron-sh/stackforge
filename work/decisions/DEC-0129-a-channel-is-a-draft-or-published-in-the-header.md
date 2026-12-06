+++
id = "DEC-0129"
title = "A channel is a draft or published, in the header of the tool page; the Availability tab goes"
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

Former id: D-129

- **Date**: 12/11/2026 · **Status**: Active · Completes D-117 (availability), D-119 and D-125 point 7 (who reaches a channel other than production), D-128 (everyone holds `member`)
- **Decision** ([`archive/console-ux.md`](../../docs/archive/console-ux.md), "Publication"; [`lifecycle.md`](../../docs/lifecycle.md), "Channels"):
  1. **Two states, on the existing rule.** A channel is a **draft** while its rule is `nobody` (or, for a channel other than production, while it has none), and **published** when the rule is `everyone`, `roles` or `people`. The rule, its table (`tool_availability`, `channel_access`), the contract (`GET`/`PUT /api/tools/{tool}/availability`, `…/previews/{ref}/availability`) and the audit lines are unchanged: only the console's words change. Production with no rule (a tool deployed before libraries) stays open and reads _Published · everyone, without adding it_.
  2. **A draft is for admins.** On production nothing changes (`nobody` already let only admins add a tool). On a **permanent channel** (`~<name>`), a developer no longer reaches it by being a developer: in draft only admins do; once published to them (by a role such as `developer`, by name, or to everyone) a developer adds it like anyone (`reachesChannelAlways`, `@forgeron/registry`, used by `pilotAccess` and the dispatcher's channel check). A **branch's temporary channel keeps D-125's rule**: admins and developers always reach it, draft or not, since it is where developers work and who can make one is who can push to the repository; publishing it opens it to others.
  3. **In the header.** Right of the channel picker, for admins: the state (_Draft · Admins only_, _Draft · Admins and developers_ on a branch, _Published · everyone_, _Published · developer, support_, or the people) and a split button. Draft: _Publish_, with a chevron menu holding _Who has access_. Published: _Manage sharing_, with _Who has access_ and _Unpublish_ (confirmed; it says how many people lose access, and their library keeps the tool). The dialog of _Publish_ and _Manage sharing_ offers everyone, some roles (any workspace role but `admin`, who always has access, and `member`, which is everyone since D-128) or some people found by a search field, and says before saving how many people will have access and why. A person who is not an admin sees no state and no button (the rule's routes are for admins).
  4. **The Availability tab goes.** `?tab=availability` opens the tool page (the parameter is dropped); installing from a marketplace opens the tool page, a draft. The channel picker loses its _Channel_ label and is as wide as its value, its chevron right after the text.
- **Why**: who may use a tool was a tab among nine, read only by those who opened it, while it is the first thing to know about a channel. Two words, draft and published, say it at a glance and match what an admin does: prepare, then share. Keeping the four modes underneath keeps every existing rule and capability (people by name included) with no migration. A permanent channel is a release channel an admin prepares for some people (`staging`, `recette`): it should not reach every developer before the admin shares it; a branch's channel is a developer's own work, so it keeps the developers.
- **Rejected**: a new `published` flag beside the rule (two sources for one answer); renaming the modes in the contract (every client and stored row would change for the same meaning); draft for admins only on temporary channels too (a developer could not open the preview of the branch they pushed); keeping the tab beside the header (two places for one rule, against D-128).
- **Not done**: the contract and the audit lines keep the word availability and the rule's four modes; neither the CLI nor the admin MCP sets the rule (unchanged); a person outside the rule who added a channel keeps it in their library, refused at the call, as before.
- **Breaking for**: a developer who used a permanent channel without being given it: an admin publishes it to `developer` to keep that.
- **Applied in**: `packages/registry/src/modules/library/{types,public}.ts`, `registry.ts`, `index.ts`; `apps/gateway/src/library/library.ts` (and `library.test.ts`), `compose.ts`; `apps/console/src/features/tools/{publish,register,tools.css}.ts(x)`, `pages/tool-page.tsx`, `tabs/update-panel.tsx`, `features/marketplace/pages/tool-sheet.tsx`, `mock/install.ts`; `docs/archive/console-ux.md`, `lifecycle.md`, `sdk.md`.
