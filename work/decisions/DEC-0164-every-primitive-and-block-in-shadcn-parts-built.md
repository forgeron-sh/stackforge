+++
id = "DEC-0164"
title = "Every primitive and block in shadcn parts, built on primitives; one part helper"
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

Former id: D-164

- **Date**: 21/11/2026 · **Status**: Active · Builds on D-156, D-161 · Waves 6 to 9 of `docs/handoff/2026-11-20-ui-shadcn-waves.md`
- **Decision**: every component with a structure, primitive or block, is a root and named parts (both APIs under one name: the props shorthand keeps working, built from the parts), every part carries `data-slot`, `className`, `...rest` and `asChild` where it is one element, and a block is composed from primitives; a missing primitive is created, generic.
- **Primitives**: `data-slot` on every part (`data-slot.test.ts`). New: `ResizablePanelGroup`/`ResizablePanel`/`ResizableHandle` as shadcn (N panels in percent, collapsible, the window-splitter keyboard), with `SplitPane` its px preset; `InputGroup` as shadcn, with `SearchBox` its preset; `PeriodNav` (today, previous, next, title), `EventGrid` (events on hours: drag, resize, keyboard), `DayGrid` (a month or week of days), `SlotList` (a grid of time slots). `Segmented` is a preset of `ToggleGroup`, `IconButton` of `Button`. Parts for `TagInput`, `TimezonePicker`, `IconPicker`, `Scale`, `AvatarGroup` (+ `AvatarGroupCount`), `CommandLine`, `MentionPicker`; `PopoverContent` takes an `anchor` and a `PopoverArrow`.
- **Blocks**: all groups (time, views, lists, records, record, automation, dashboard, conversation, approval, drive, admin, navigation, filtering, forms, structure, editor, marketing) have their parts and a `use<Block>` hook where parts share state. Notable: `TimeGrid` and `CalendarView` on `EventGrid`/`DayGrid` and `PeriodNav`; `SlotPicker` on `SlotList`; `ProjectsTable` a real table on the `Table` parts and `useCollection`; `IssueBoard`/`IssueList` the record views' parts under issue names; `Activity` and `AuditLog` on `Feed`; `AppSidebar` on the `Sidebar` parts; the dialogs' parts on `Dialog`; lists that hand-rolled their arrows on `useCollection`. `RunDetail` is removed (little use).
- **One helper**: `src/part.tsx` (`Part`, `PartProps`, `part`, `renderPart`, `asChildProps`, `primitivePart`, `hasPart`, `partContext`, `PartElement`) replaces the seven helpers the waves had grown (`shell-part`, `as-child`, and one per block group).
- **Gallery**: the composed parts form is the first example of every component (the one shown on the index), the props shorthand after; duplicate entries merged (`tree`, `selection-bar`, the option presets into `select`).
- **Kept as layouts, in parts**: the dashboard widget grid, the org chart, the timeline's axis, the field placer; `MentionPicker` and `ExpressionInput` keep their own list (the caller owns the text box), with parts.
