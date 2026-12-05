+++
id = "DEC-0135"
title = "Realtime: channels, messages, presence, over a WebSocket"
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

Former id: D-135

- **Date**: 12/11/2026 · **Status**: Active · Builds on D-134 (a page and its token), D-131 and D-132 (the person, their teams)
- **Decision**:
  1. **A tool declares its channels** (`realtime.channels` in `forgeron.config.ts`, kept in the manifest): a name (`note`, or an instance `note:<id>`), the `access` level to listen, an optional `send` level for **pages** to send, `presence`, and an optional `authorize` action for an instance. Not a platform resource (nothing to approve: it concerns the tool's own people), so it sits beside `resources`.
  2. **Access is enforced where the tool and the platform agree**: the channel is declared, the person holds the level (matrix included, subject `channel:<name>`), and for an instance the tool's `authorize` action, run **as the person**, says yes. The same rule that reads a note decides who follows it. A refusal says why.
  3. **Actions publish, pages follow.** `ctx.realtime.publish(channel, event, payload?)` and `changed(channel)`; a message leaves only if the action succeeds, is 8 KB at most, 20 per call, and travels in the response as `x-forgeron-realtime` (base64 JSON, about 24 KB at most), which the gateway (or the local host) reads, removes and sends to the room: a tool Worker needs no way to reach the room. The recommended use is a **signal**: listeners read again through the action with their own access (`useAction({ live })`), so realtime shows nothing the action would not.
  4. **Presence and client messages** (`track`, `send`) are the hub's, with limits (50 channels per connection, 30 sends a second, 8 KB); sending needs the channel's `send` level.
  5. **One hub, three hosts.** The hub (`RealtimeHub` in `@forgeron/runtime`, neutral) holds connections, subscriptions and presence; `forgeron dev` runs it on Node's `ws` (people tried at once with `?as=`), the gateway in a Durable Object per workspace, tool and channel (`REALTIME`, `RealtimeRoom`). A page connects to `…/_f/realtime?token=<view token>` (a browser cannot set a header on a WebSocket) and the client reconnects and joins again by itself.
  6. **Hardening found on the way**: the gateway now strips `x-forgeron-directory` and `x-forgeron-realtime` from what a caller sends, as it does the identity headers.
- **Why**: a notes page that shows a colleague's change only after a reload is not a team tool; and the platform is the one that knows who may follow what.
- **Rejected**: Postgres-style change feeds (the tool's data is not the platform's, and a row-level feed would skip the action's access rule); a broadcast without access checks; tool Workers calling the room (a Worker cannot always reach its gateway, and each call would need a token); SSE with polling (not realtime, and a read per tick).
- **Not done**: **the Durable Object has not run on Cloudflare**: its logic is tested through a factory with fakes, the class binding is a thin layer not exercised, and `forgeron platform install` does not create it (a Durable Object class needs a migration, which the Versions upload the install uses cannot carry, so enabling it needs a one-time script upload that does not exist yet); a room keeps its WebSockets open (no hibernation), which costs duration on a busy tool; no message history or replay after a reconnect (a client reads again); presence is per room, not per channel across tools; the 15-minute view token is not renewed, so a long-lived socket outlives it (the connection was authorized once).
- **Applied in**: `packages/manifest/src/schema.ts`; `packages/runtime/src/{realtime,realtime-context,engine}.ts`; `packages/sdk/src/{config,context,react/realtime,react/hooks,react/http,testing/tool}.ts`; `packages/compiler/src/{build,check,manifest}.ts`; `packages/hosting/src/{local,local-realtime}.ts`; `apps/gateway/src/{compose,env,worker}.ts`, `dispatch/dispatch.ts`, `realtime/room.ts`; `apps/cli/src/{dev,commands/dev}.ts`.
