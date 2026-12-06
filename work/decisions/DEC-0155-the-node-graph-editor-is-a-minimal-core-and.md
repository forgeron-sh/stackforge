+++
id = "DEC-0155"
title = "The node-graph editor is a minimal core and plugins: every feature is a plugin of two halves"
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

Former id: D-155

- **Date**: 20/11/2026 · **Status**: Active · Builds on D-148, D-152
- **Decision**: `@forgeron/flow` keeps in its core only the graph document (nodes, edges, groups, ports as data; JSON version 1, unchanged), the controller over a canvas store (each edit one gesture, so one undo step) and the plugin host. Everything else is a plugin: the node kinds and how they are drawn, the port types, the connection rules (`self-loop`, `port-types`, `no-duplicates`, `fan-out`, `single-input`, `no-cycles`, each refusing with a reason and its sentence), the edge styles (`bezier`, `orthogonal`) and what an edge is made of (arrowhead, insert button, reconnect handle), the layered auto-layout, groups, run state and `planRun`, the clipboard (flow JSON), the keys (Delete, ⌘D, ⌘C/X/V, ⇧L), the toolbar, the zoom controls, the minimap and the far level. `useFlow` and `<FlowCanvas>` take a list of plugins (`plugins`, or `preset="minimal|typed|full"` as sugar); `full` is everything that ships and the default, so behaviour, JSON, layout output and the clipboard format are unchanged; `minimal` is nodes, edges and delete, `typed` adds arrowheads and the rules.
- **Two halves**: a **core half** (`FlowCorePlugin`, no React, canvas React layer, ui or Node module): `id`, `name`, `description`, `requires`, `nodeKinds`, `portTypes`, `connectionRules`, `edgeStyles`, `layouts`, `runPlanners`, `groups`, `clipboard` and `migrate`; and an **editor half** (`FlowEditorPlugin`, `{ core, ... }`). Two entry points keep read-only places free of React: `@forgeron/flow/plugins` (core halves, presets, `/plugins/docs`) and `@forgeron/flow/plugins/editor`, plus one subpath per family on each side. A run plan on a server, a Worker validating a graph and a layout computed outside the browser import `@forgeron/flow` and `@forgeron/flow/plugins` only. A duplicate id, a missing dependency, a cycle, and two owners of a kind, port type, edge style, layout, planner, group or clipboard throw a `PluginError`; so do two plugins drawing one kind and a shortcut naming a tool nobody brings.
- **Slots** of the editor half: `nodeRenderers` (by kind, `"*"` for the rest), `tools` and `shortcuts`, `toolbar`, `layers` (`below`, `above`, `overlay`), `inspector`, `edgeParts`, `far`, `handlers` and `ui`. The `toolbar` plugin draws what the others contribute; without it there is no toolbar.
- **Graceful degradation**: the document never depends on the plugins. A node whose kind no plugin draws is kept as it is, drawn as a labelled dashed box with its ports wired as data, and written back untouched; an edge or port of an undeclared type is kept; groups and layout data the plugins do not know stay in the JSON. Without a layout, clipboard or groups plugin the controller's `autoLayout`, `copySelection`/`paste` and `groupSelection` do nothing; without the rules any output connects to any input.
- **Why**: the owner wants the editor as basic as possible, with features that can be added, removed and written by third parties; one plugin list says what an editor is, per instance.
- **Consequences**: `core/layout.ts`, `core/far.ts` and `react/layers.tsx` are gone (now `plugins/layout.ts`, `plugins/editor/far-view.ts`, `plugins/editor/edges.tsx` and `groups.tsx`); `planRun`, `layoutGraph`, `edgePath`, `groupNodes`, `ungroup` and `groupBounds` are implemented in the plugin files and still exported from the entry; `ConnectOptions` gains `plugins`; `parseFlow` takes the plugins for migrations; `FlowEdges`, `FlowGroups` and `FlowConnectionWire` take `{ ctx, view }`; a refused connection shows its reason at the pointer; `flow-core-is-framework-free` and `flow-core-stays-neutral` cover `src/plugins/*.ts` and forbid `react/` and `plugins/editor/`; `scripts/flow-boundary.test.ts` and `scripts/flow-compat.test.ts` hold the half the cruiser cannot see and the JSON and export compatibility. Reference values were recorded before the refactor: layout position hashes (40 nodes, 500 nodes and 700 edges, grouped), `planRun` frames, the order-to-cash board written, all asserted. 500 nodes and 700 edges: layout 2.28–2.54 ms before, 2.24–2.42 ms after; a pan step unchanged.
- **Choice left as is**: canvas handles ⌘D itself, so without the `clipboard` plugin (`minimal`, `typed`) ⌘D still duplicates nodes without their edges.
- **Not verified**: touch, a screen reader (the refusal label is not a live region), a real GPU for the far level, a plugin loaded on demand.
- **Not done**: a catalog site for the flow plugins (the docs are data, ready for one), a plugin's dependency on a version, loading a plugin on demand, plugins from outside the monorepo.
- **Applied in**: `packages/flow/`, `scripts/flow-boundary.test.ts`, `scripts/flow-compat.test.ts`, `scripts/deps-selftest.ts`, `scripts/check-neutral.ts`, `.dependency-cruiser.cjs`, `docs/ARCHITECTURE.md`, `apps/ui-gallery/src/pages/editors/flow.astro` and `components/editors/{FlowPlugins.tsx,flow-docs.ts,flow-demo.css}`.
