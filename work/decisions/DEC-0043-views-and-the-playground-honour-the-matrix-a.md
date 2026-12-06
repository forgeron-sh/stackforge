+++
id = "DEC-0043"
title = "Views and the playground honour the matrix: a view is a column `view:<name>`, one shared rule, `useCanCall` for controls"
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

Former id: D-043

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: the one access rule is `mayAccess` in `@forgeron/manifest` (a role may use a subject if the matrix says so, else if one of its levels is the subject's; the person may if one of their roles may); the runtime's `mayCall`, `serveView` and the playground's action list all call it. A view is a column of the matrix keyed `view:<name>` (an action name has no colon, so the keys cannot collide), checked against the view's `access` level; `accessMatrix` returns `views` and `subjects` (the columns, actions first) and `setRoleAccess` accepts a `view:<name>` the manifest declares. `serveView` and `servePlayground` take the overrides (`access`, from `registry.accessFor`). The bootstrap of a view page carries `callable`, the actions the person may call with the matrix applied; `useCanCall(action)` reads it, because `useCan(level)` cannot say what an override of one action does. `useCan(level)` stays what it was: levels only.
- **Why**: FOR-43 asks for the same check on every interface; a view was the one place that read levels alone. An action-level override cannot be expressed through a level, so the page needs the answer per action, computed where the overrides are.
- **Rejected**: one `can()` that takes a level or an action name (ambiguous); client-side evaluation of overrides (the page would need the manifest and the matrix); a separate table for views (a second place to edit and audit).
- **Not done**: `serveView` is not yet called by the gateway (views are served by the tool's Worker, FOR-56): when it is, it must pass `registry.accessFor(tool, person.roles)`; an override left behind by a view a later version removes is ignored, as for actions.
- **Applied in**: FOR-43; `packages/manifest/src/access.ts`, `apps/gateway/src/views/serve.ts`, `playground/serve.ts`, `packages/registry`, `packages/sdk/src/react`.
