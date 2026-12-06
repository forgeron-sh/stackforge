+++
id = "DEC-0151"
title = "The page editor is Tiptap on ProseMirror, with our own interface and Yjs built in"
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

Former id: D-151

- **Date**: 20/11/2026 · **Status**: Active · Builds on D-148
- **Decision**: `@forgeron/richtext` is the editor for pages, descriptions and comments in any app. The engine is ProseMirror through Tiptap 3 in headless mode (MIT); the interface (slash menu, bubble toolbar, block handle, mentions, table toolbar) is ours, built on `@forgeron/ui` and the pixel icons. The document is ProseMirror JSON, with a Markdown import and export, a plain-text extractor and a static renderer in a neutral core that loads no editor, so read-only places (lists, previews) stay light. Two variants of one component: `full` (blocks) and `minimal` (marks, lists, mentions). Collaboration is built in, not added later: a `collaboration` prop takes a `Y.Doc` (and a provider) and swaps history for Yjs; `createYDoc`, `toYDoc`, `fromYDoc` and an in-memory relay (`createLocalSync`) are exported from `/collab`. Sub-paths: `.` (core), `./react`, `./collab`, `./styles.css`.
- **Why**: a `contentEditable` engine (IME, selection, paste, undo, collaboration) costs months and adds nothing a user sees; what is ours is the block schema, the look and the menus. Yjs from the start means a second cursor or a server is a provider away, with no change of document model.
- **Licences**: every Tiptap, Yjs and y-protocols package is MIT, compatible with Apache-2.0. `scripts/licenses.ts` (in `bun run check`) scans the installed tree against an allowlist (MIT, Apache-2.0, BSD-2/3-Clause, ISC, 0BSD, BlueOak-1.0.0, Python-2.0, CC0-1.0, Unlicense) and keeps an explicit exceptions map, each with a reason: `@img/sharp-libvips-*` (LGPL-3.0-or-later, prebuilt libvips pulled in by astro and miniflare), `lightningcss*` (MPL-2.0, pulled in by vite, unmodified) and two MIT-0 packages from jsdom. All are build tools, none ships in an output.
- **Rejected**: **a home-made engine**; **BlockNote** (its UI does not follow our design, and its advanced modules are GPL-3.0 or commercial); **Tiptap Pro and Cloud extensions** (paid; the block menus are ours); **Lexical** (fewer ready parts, a looser schema); **Plate and Slate** (weaker on IME and paste).
- **Consequences**: Tiptap 3's collaboration extensions need `@tiptap/y-tiptap` (MIT), which also converts JSON and `Y.Doc`; `y-prosemirror` is not added, to avoid two plugin copies. depcruise leaves `node_modules` out of its graph, so the rule "the core imports no React, Tiptap or Yjs" cannot fire; `scripts/richtext-boundary.test.ts` checks the import specifiers instead (the flow and draw rules keep that blind spot).
- **Not verified**: IME and composition, touch, a screen reader (the slash and mention menus have no `aria-activedescendant`), real drag-and-drop of blocks, collaboration over a real network (only the in-memory relay), image upload, the table toolbar by hand.
- **Applied in**: `packages/richtext/`, `scripts/licenses.ts`, `scripts/richtext-boundary.test.ts`, `.dependency-cruiser.cjs`, `apps/ui-gallery/src/pages/editors/richtext.astro`.
