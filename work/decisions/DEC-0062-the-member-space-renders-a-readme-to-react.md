+++
id = "DEC-0062"
title = "The member space renders a README to React elements; links and images are allow-listed"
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

Former id: D-062

- **Date**: 04/11/2026 · **Status**: Active
- **Decision**:
  1. **One Home for everyone** (`/`): "My tools" (the tools the person may use) and "Catalog" (the ones they could ask for, with the roles to ask an admin for). An admin sees the same lists under a strip of the workspace's numbers and, until it is done, the first-run checklist. A tool the person may not use is in the catalog, never missing and never greyed out.
  2. **The tool card is the Overview tab** of the tool page (`registerOverviewTab()`, visible to everyone): header with the primary action (Open when the tool has a web interface, Connect otherwise), the tabs About (the README) and How to install (per interface, copy blocks), and a details column (version, last release with its changelog, interfaces, roles, what the person will be asked for, links). A person without access sees what to ask for and no primary button.
  3. **A README is rendered, never executed.** `react-markdown` 10.1.0 with `remark-gfm` 4.0.1 (pinned) builds React elements: no `dangerouslySetInnerHTML`, no `rehype-raw`, so raw HTML in a README is shown as text and never parsed. Every address goes through an allow-list in `packages/ui/src/markdown.tsx`. Links keep `http`, `https`, `mailto` and in-page anchors (rewritten to the `md-` ids of the headings, so a heading named "content" cannot clobber the console's own ids); a relative link, `javascript:`, `data:`, or a scheme hidden by control characters keeps its text and loses the link. External links get `target="_blank"` and `rel="noopener noreferrer"` and are marked. An image is drawn only when its relative path is one of the card's `assets[].path` (the address drawn is that asset's `url`, served by the console API; a path that climbs out, an absolute path, another origin or a `data:` address is refused), lazily, with `referrerpolicy="no-referrer"`, a maximum width and a required alt text: without one, or when refused, a labelled placeholder is shown.
  4. **Presentational pieces live in `packages/ui`**: `Markdown`, `ToolCard`, `ToolIcon`, `DetailList` (with `CopyBlock` and `EmptyState`), each tested. `apps/console/preview.html` is their preview: a fixed fake README with images, a table, code, a task list and a hostile sample that must stay inert.
  5. **The catalog API is D-061's**: the console reads `GET /console-api/api/catalog` and `/api/catalog/<tool>` through `features/portal/catalog.ts`, typed with `@forgeron/manifest`'s `CatalogTool` and `ToolCard` and read defensively (no zod in the browser), and the harness answers them from `features/portal/mock.ts`.
- **Why**: a person who is not an admin signs in to the same console and needs to find what they may use, what they could ask for, and how to use it. A README is written by the owner of a tool and shown to every member: safety has to come from what the renderer is built from, not from filtering its output.
- **Rejected**: `marked` or `markdown-it` with the output set through `innerHTML` and a sanitiser (a second library to get right, and an HTML string one mistake away from a script); `rehype-raw` with `rehype-sanitize` (it would allow some HTML, which no README needs); a per-tool icon from an icon set (there is none yet, `docs/design-system.md`): the card uses a monogram; images from any HTTPS origin (a tracking pixel in every member's browser).
- **Know**: a relative link in a README (to another file of the repository) has nothing to open and is shown as text. Raw HTML written in a README appears as visible text instead of disappearing. The Open button goes to `/t/<tool>/`, an address assumed from how tools are served. The contract has no links field, so the details column has no links yet; a changelog entry is free-form in the contract, so only entries that are a string or hold a line of text are shown.
- **Not verified**: no real workspace was used: everything was seen on the harness in the in-app browser (dark and light, 375 px and desktop, keyboard only), not in Safari or Firefox, not with a screen reader. The console was not run against the real catalog API, only against the harness mock typed with the contract.
- **Applied in**: FOR-138; `packages/ui/src` (`markdown`, `tool-card`), `apps/console/src/features/portal`, `apps/console/preview.html`.
