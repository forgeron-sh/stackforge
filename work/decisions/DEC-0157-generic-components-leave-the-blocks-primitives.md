+++
id = "DEC-0157"
title = "Generic components leave the blocks: primitives below, blocks above, and a Charts category"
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

Former id: D-157

- **Date**: 20/11/2026 · **Status**: Active · Builds on D-147, D-156
- **Decision**: a component of `@forgeron/ui` used by several block groups, or with nothing of a domain in it, is a primitive (`packages/ui/src/<name>.tsx`) in shadcn's composite shape: parts on Base UI, `className` on each, `asChild` on triggers, controlled or not; its props-driven form is kept and built from the parts, so there is one implementation. Blocks keep the domain (issues, invoices, automations…) and use the primitives, never the other way: the rule `ui-primitives-do-not-import-blocks` (`.dependency-cruiser.cjs`, with its self-test case) rejects an import of `src/blocks/` from anywhere else in the package but `index.ts`.
- **Moved, same public names and props**: `ActionMenu` (`action-menu.tsx`, on the DropdownMenu parts) and `ContextMenu` (`context-menu.tsx`, on its parts), both through one `MenuEntries` renderer; `Modal` (`modal.tsx`, on the Dialog parts; new `DialogPopup`, `DialogViewport`); `CommandPalette` and `filterCommands` (`command-palette.tsx`, on `CommandDialog` and the Command parts, one copy of the palette CSS); `DurationInput`, `TimezonePicker`, `AddressField`, `SecretField`, `ExpressionInput`, `ConditionBuilder`, `JsonView`, `EmojiPicker`, `DropZone` (+ `useDropZone`), `SignaturePad`, `RichComposer`/`Composer`, `MentionPicker`, each with its parts (listed in their gallery pages). Their generic model went down with them: `time-zones.ts`, `condition-model.ts`, `template-model.ts`, `composer-model.ts`, `filter-model.ts`, date helpers in `dates.ts`; the block models re-export them, so the blocks did not change. New `DropdownMenuSub*` parts.
- **Charts**: every chart is in `packages/ui/src/charts/` (`BarChart`, `LineChart`, `Sparkline`, `KpiRow`, `Donut`, `Gauge`, `Funnel`, `Heatmap`, `StackedBar`, `DeltaBadge`), on one scale module (`charts/scale.ts`) and one model (`charts/model.ts`). shadcn's Chart shape without recharts: `ChartContainer` (a `ChartConfig` gives `--color-<key>`, defaulting to ember then ink and state tones), `ChartTooltip` + `ChartTooltipContent`, `ChartLegend` + `ChartLegendContent`; a chart in a container reads its colours there (`dataKey`) and reports what the pointer or the keyboard reads to the tooltip; outside a container nothing changes. The gallery has a Charts category (`/charts`, between Atoms and Blocks; the nav renumbered).
- **Barrels**: the new names are exported once, from `src/parts-<group>.ts` (`menus`, `fields`, `charts`, after D-156's five), styled in `src/parts-<group>.css`, all in the registry's base stylesheet.
- **Choices**:
  - `StatusBadge`, `AmountBadge` (finance) and `SealBadge` (approval) stay in their blocks: they map a domain value (an invoice status, an amount in minor units, a signature seal) onto `Badge` or a frame, which is the job of a block; `DeltaBadge` is a figure's change and went to Charts.
  - `FileInput` and `DropZone` stay two primitives: FileInput is a form field (its list of chosen files, refusals by type, size and count, its labels), DropZone a surface; they share one accept test (`matchesAccept`).
  - `ReactionBar` and `UploadQueue` stay in conversation and drive (they carry users, reactions, upload states); `DateRangeCompare`, `WidgetFrame` and `WidgetGrid` stay in the dashboard block.
  - `ZoomControls` and `Minimap`: the ones of `blocks/editor` draw and ask (the canvas owns the zoom), those of `@forgeron/canvas` are bound to its store; not a duplicate of logic. The canvas ones should be built from the ui ones; left for later because `packages/canvas` has unrelated work in progress.
  - The console keeps its own local `ActionMenu` and `StatusBadge` (`apps/console/src/features/tools/components.tsx`); moving it to the primitives is a separate change.
- **Verified**: 934 tests (packages/ui, the gallery, scripts), types of ui, the gallery, the console, the site and the editors, the dependency rules and their self-test, knip on the package; the shadcn registry rebuilt (245 items) and `chart`, `line-chart`, `bar-chart`, `donut`, `action-menu`, `command-palette`, `duration-input`, `drop-zone`, `json-view`, `condition-builder`, `signature-pad`, `emoji-picker`, `rich-composer` installed into a scratch Vite app with a page using them: `tsc` and `vite build` pass, the chart takes the host's `--primary`.
- **Not verified**: the composed examples of every moved primitive in a browser (the gallery pages render; each composed example was not opened), Funnel and Heatmap do not report to the chart tooltip.
- **Applied in**: `packages/ui/src/{action-menu,context-menu,modal,command-palette,duration-input,timezone-picker,address-field,secret-field,expression-input,condition-builder,json-view,emoji-picker,drop-zone,signature-pad,composer,mention-picker}.tsx`, `packages/ui/src/{time-zones,condition-model,template-model,composer-model,filter-model}.ts`, `packages/ui/src/charts/`, `packages/ui/src/parts-{menus,fields,charts}.*`, the blocks that used them, `.dependency-cruiser.cjs`, `scripts/deps-selftest.ts`, `apps/ui-gallery/src/{entries,examples,pages,components}`.
