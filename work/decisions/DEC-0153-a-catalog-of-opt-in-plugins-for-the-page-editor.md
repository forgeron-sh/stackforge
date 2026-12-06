+++
id = "DEC-0153"
title = "A catalog of opt-in plugins for the page editor, and a site that shows them"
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

Former id: D-153

- **Date**: 20/11/2026 · **Status**: Active · Builds on D-152
- **Decision**: the plugins beyond `full` are opt-in, in four families, each a pair of subpaths (core half, editor half) and a ready list: **references** (`pages` with `[[`, `tags` with `#`, `dates` with `!` and a calendar panel), **attachments** (`upload` shared flow, `attachment`, `audio`, `video`, `embed`), **layout** (`callout`, `toggle`, `columns`, `toc`, `emoji`) and **advanced** (`codeHighlight`, `math`, `footnote`). The app provides what needs data or a server (searches, `upload`, `resolveEmbed`, `renderMath`); the package holds no network code. Each plugin documents itself as data (`PluginDoc`, `packages/richtext/src/plugins/docs/`), and the site `apps/richtext` (`richtext.forgeron.sh`, Workers static assets like `blueprint` and `font`) builds a page and a live demo per plugin from those files, with a playground and a guide to writing a plugin. A new plugin shows up on the site with its docs file and its editor half, no site change.
- **Contract additions**: `CorePlugin.decorate` (a kind plugin changes how the generic `reference` node is written and drawn), `CorePlugin.document` (hooks over the whole document: footnotes, heading ids, highlighting in the static view), `ViewElement.html` (trusted raw inner HTML, only from a plugin's own hook, never from document data), `registerBlockIcons` (a plugin names its catalog icons), and the editor remounts when its list of plugins changes (the interface plugins hold the editor they were given).
- **Decisions inside**: a pending upload is a decoration, never part of the document or the Y.Doc, so collaborators never see a placeholder; a toggle's open state is stored in the node and so shared in collaboration; the table of contents does not require the heading plugin (without it, links go nowhere); math and highlighting load their library on first use and the core halves import none of them (a bundle test checks it); `$` is escaped in Markdown text so a typed `$a$` stays text.
- **Dependencies**: `lowlight` 3.3.0 (MIT), `highlight.js` 11.11.1 (BSD-3-Clause), `katex` 0.19.1 (MIT), pinned; the licence guard passes.
- **Not verified**: IME and composition, touch, a screen reader (the new menus, a toggle's `aria-expanded`, a footnote opening), real drag and drop of blocks and files from the system, the native file dialog, collaboration over a real network, upload progress and failure screens and the layout and advanced demos on the site by hand, a real deployment of the site.
- **Not done**: the site is not deployed (the Cloudflare zone, DNS and the step that deploys `blueprint` and `font` today must include it); `deploy.yml` lists no site; plugins `columns` do not nest through the menu; skin tones and flags in `emoji`.
- **Applied in**: `packages/richtext/src/plugins/**`, `apps/richtext/`, `knip.json`, `docs/ARCHITECTURE.md`.
