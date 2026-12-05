+++
id = "DEC-0160"
title = "Shared mechanics leave the blocks: state sets, trees, feeds, sortable lists, collections, people, and one records model"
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

Former id: D-160

- **Date**: 20/11/2026 · **Status**: Active · Builds on D-156, D-157
- **Decision**: what several block groups re-implemented becomes a primitive in shadcn's composite shape (parts on Base UI where it has the component, `className` and `...rest` on each part, `asChild`/`render`, controlled or not, the props-driven form kept and built from the parts), and the list views of records share one field model. Public names and props of every block are kept; the blocks keep their domain.
- **State**: `defineStatuses({ key: { label, tone, glyph?, order? } })` (`status-model.ts`, pure) is the one description of a set of states: `items` are options for any picker, `label`/`tone` feed badges and marks. `Status` + `StatusIndicator` (the `Led` of the tone, or any glyph) + `StatusLabel`, or `<Status tone label />`; `StatusOf` reads a set. The local state → tone maps of admin endpoints, project health, run detail, finance and automation now come from sets. A state is always written in a word; the indicator is decorative.
- **Pickers**: `ToolbarButton` and its siblings forward their props and take `children`, `render`, `asChild` (`label`/`icon`/`pressed` stay as shortcuts). `Combobox` has shadcn's parts (`ComboboxInput`, `ComboboxContent`, `ComboboxList`, `ComboboxItem`, `ComboboxChips`…) and the two-API shape of `Select`; `SelectItem` takes a `glyph` and a `checkbox`, `SelectTrigger` a `chip` variant; `SelectMenu` is built from the Select parts. The record pickers are presets: `statusOptions`, `priorityOptions`, `sizeOptions`, `quarterOptions`, `personOptions` are exported, so a status picker is a `Select` and a set, not a component. One generic picker with every prop was rejected: `SelectMenu` already had fifteen.
- **New primitives**: `Tree` (APG tree, one name for both forms: with `items` the props-driven tree with rename, context menu and drag; without, the parts root; `TreeRoot` kept as a deprecated alias), `Feed` (a log of events: indicator, title, time, description, groups by day; named so because `Timeline` is the Gantt view), `useSortable` + `Sortable*` (drag and Alt + arrows, focus follows, every move announced in words), `useCollection` (roving focus, single, multiple and range selection, typeahead, grid) + `SelectionBar*`, `AccessList*` + `PeopleCombobox` (people and a role each), `Diff`, `IconPicker`, `format.ts` (`formatBytes`, `formatWhen`, `formatDuration`, one implementation each). Barrels `parts-{status,pickers,timeline,tree,access,collection,sortable,diff,icon-picker}`.
- **Records**: `defineFields<R>()` (`blocks/records-model.ts`) describes the fields of a record once (status, enum, person, people, labels, date, text, number, quarter); groups, sorting, filters, display properties, property editors and the marks of rows and cards come from it. `RecordList` and `RecordBoard` are the views; `IssueList` and `IssueBoard` are presets of them over `issueFields` (about 1,130 lines down to 320), and `projectFields` gives a list and a board of projects without a new block. `CalendarView` and `Timeline` take `fields` with `dateField`, `startField`, `endField`, `groupField`, `labelField`, `markField` (their accessor props still win); `fieldsFromSchema` turns a Data hub table into fields for any of these views. The Data hub grid keeps its own cells and editors: its chips differ, and boolean, date-time, relation, file and JSON have no kind.
- **Groups**: `data` is gone (the audit log is in admin), `icon` is a primitive, comments are with conversation, structure keeps outline, org chart, cover picker and template gallery.
- **Choices**: `ProjectsTable`, the org chart, `time-slots`, the invite dialog and the recipients field keep their own code (their shape differs: bespoke cells, a 2D chart, no selection set, no role); the layers panel and the structure tree keep their indent and outdent keys, the forms builder its drag between pages. `ChartContainer` stays as our provider of series config and the shared tooltip and key: our charts are not recharts, so shadcn's chart snippets do not paste as they are, contrary to what D-157 suggested.
- **Not verified**: none of the new primitives or migrated blocks was opened in a browser; drag and drop is covered only by tests in jsdom.
