+++
id = "DEC-0020"
title = "Views are a statically served React app that calls actions, not server-rendered pages"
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

Former id: D-020

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: a view is built into static files (`views/`, one ES module per view, `sdk.md` §14) and served by the gateway; it reads and writes through the hooks of `@forgeron/sdk/react`, which call `POST <base>/_f/call/<action>`. No server-side rendering.
- **Why**: this is what the code already does (FOR-52, FOR-56, FOR-59, D-016); the hook model (`useAction`, `useMutation`) is a client model, and a view then holds no more rights than the person's token (`sdk.md` §7, Isolation).
- **Rejected**: server-side rendering (a second rendering path, and developer code running on the workspace origin, against Isolation point 1).
- **Decided by**: the user delegated open decisions to the assistant on 03/11/2026 ("prend les décisions"); revisable.
- **Applied in**: FOR-35 closed; `sdk.md` §11, §14.
