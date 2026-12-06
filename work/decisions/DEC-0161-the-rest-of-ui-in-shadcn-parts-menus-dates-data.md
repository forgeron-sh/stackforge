+++
id = "DEC-0161"
title = "The rest of `ui` in shadcn parts: menus, dates, data grid, shell, inputs, data views, atoms, and the blocks that still carried a picker, a tree or a grid"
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

Former id: D-161

- **Date**: 21/11/2026 · **Status**: Active · Builds on D-156, D-157, D-160 · Plan: `docs/handoff/2026-11-20-ui-shadcn-waves.md`
- **Decision**: every primitive with an inner structure is a set of shadcn parts, with the props form it had kept under the same name (the root recognises it by one prop), and the blocks that re-implemented a picker, a tree, a reorder or a grid are rebuilt on the primitives. No consumer had to change.
- **Wave 1 (primitives)**: `Menu` and `ActionMenu` are presets over the `DropdownMenu` parts (the list is portalled, `align` added), `Modal` over `Dialog` (`ModalContent`, `ModalHeader`, `ModalTitle`, `ModalClose`), `CommandPalette` over `Command` in a `Dialog`. `Calendar` (header, title, previous, next, grid, cell, day), `DatePicker`, `DateRangePicker` and `TimePicker` in parts, `Toaster` with `Toast*` parts and `renderToast`. `DataGrid` over the `Table` parts (`DataGridHeader`, `DataGridRow`, `DataGridCell`…), `Pager` over `Pagination`. `AppShell`, `Sidebar` (as shadcn: `SidebarProvider`, `SidebarHeader`, `SidebarGroup`, `SidebarMenuButton`, `useSidebar`…), `Nav`, `SplitPane`, `Settings` in parts (`shell-part.tsx`: `renderPart` and `hasPart` for the plain-element parts). `InputOTP` as shadcn, and parts for the number, rating, stepper, file and color inputs. `Diff`, `ToolCard`, `DetailList` and `Board` in parts. Barrels `parts-{grid,views,dates,shell,inputs}`.
- **Wave 2 (atoms)**: every atom forwards `className` and `...rest` with a `data-slot`, and takes `asChild` where it is one element (`Chip`, `Tag`, `Eyebrow`, `Title`, `SoonTag`). `Page`, `Notice` and `EmptyState` gain parts (`parts-atoms`). The Popover, Tooltip and Tabs parts moved into the overlays and disclosure barrels. `TreeRoot` is removed: nothing used it.
- **Wave 3 (blocks)**: the recipients field, relation, step, filter and product pickers on the `Combobox` parts (`ComboboxItem` gains `trailing`, `ComboboxItemIndicator` is exported); the outline on `Tree` (it now has the tree keyboard); the line items on `useSortable` (moves announced); the permission matrix on the `Table` parts and `useCollection`; the Data hub grid on the records model, which gains the kinds `boolean`, `relation`, `file` and `json` and a `cell` view; the recurrence editor's weekdays on `ToggleGroup`, the slots computed once.
- **Choices**: the dashboard widget grid keeps its own layout: it is 2D (x, y, w, h, resize, pushing), which `Sortable` cannot express. The week grid of `time-grid` and the day strip of `time-slots` keep their layout on the shared date maths. `FileInput` is not built on `DropZone` (it would loop on `matchesAccept`). The pinned-markup tests strip `data-slot` before comparing.
- **Behaviour changes**: the recipients suggestions are a portalled popup in the combobox row look; the step picker no longer jumps 6 rows on PageUp/PageDown; the last weekday of a recurrence cannot be pressed off (it was disabled); the outline's links are no longer each a tab stop.
- **Verified**: `bun run check` (but the site's illustration library, missing `.bp` files, and an older knip note on the gallery's shader snippets); every gallery page whose examples changed, without a console error; the filter, step and recipients popups opened; the app shell at 375 px in light, without horizontal scroll.
- **Not verified**: the `/r/` items installed into a blank shadcn project (the registry test resolves every item and its files); every composed example in light and at phone width one by one.
- **Open**: which blocks stay in `ui` (wave 4 of the plan), a decision with the owner.
