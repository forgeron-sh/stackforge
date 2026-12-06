+++
id = "DEC-0082"
title = "The views keep the CSP sandbox; no dedicated views origin"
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

Former id: D-082

- **Date**: 06/11/2026 · **Status**: Active
- **Decision**: views stay under `Content-Security-Policy: sandbox allow-scripts allow-forms allow-popups allow-downloads` (D-016), on the workspace origin. The fallback of `sdk.md` §7 (`acme.forgeron-views.app`) is not taken. A view keeps no state in the browser (`localStorage`, `sessionStorage`, `indexedDB`, cookies and service workers throw under the sandbox): it asks an action. `/_f/call/<action>` answers CORS (`OPTIONS`, `Access-Control-Allow-Origin: *`, never `Allow-Credentials`) and stays authenticated by the audience Bearer only.
- **Why**: `docs/spikes/react-views-sandbox.md` (FOR-49): a real build of the dashboard template (React 19, `@forgeron/ui`, `@forgeron/sdk/react`) rendered under the real `VIEW_CSP`, called its actions with the view token, kept its URL parameters, downloaded a file, and still rendered under `script-src 'self'; style-src 'self'; font-src 'self'; connect-src 'self'`. No cookie reached any request of the page. `@forgeron/ui` and `@forgeron/sdk` use no storage.
- **Rejected**: a dedicated views origin (a second certificate and cookie scope, and it would still need CORS for the calls); `allow-same-origin` (it removes the isolation of §7).
- **Known, not changed**: the pipeline around the sandbox is not finished: CORS on `/_f/call`, a mount entry in the build, a caller of `serveView`, CSS bundling, content-hashed entry names, renewal of the 15-minute token (tickets proposed in the report).
- **Not verified**: Chrome 156 headless only (no Firefox or Safari); popups to other sites, the clipboard and the other `@forgeron/ui` components were not run; no real gateway or Worker.
- **Applied in**: `docs/spikes/react-views-sandbox.md`, `sdk.md` §20.
