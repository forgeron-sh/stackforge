# Product

The current state of what the product is. It changes through a decision's delta or a question's answer, in the same pull request.

## Identity

Forgeron is an open source platform for a company's internal tools: to write, version, host and govern them (`README.md`). A tool is described once with the SDK (its data, its actions, its permissions) and reached through four interfaces: MCP for Claude, API, Web and CLI (`README.md`).

The unit is the tool. A customer keeps all its tools in one workspace repository, where catalog tools arrive as starting points and are adjusted in place; a tool reaches a platform only through a contract and another tool only through a bridge. The same tool runs on Cloudflare and, through Anvil, on a customer's machine (DEC-0165).

It will not be an ERP: the word is not used, and accounting is a non-goal (DEC-0165).

Repository layout and components: `docs/ARCHITECTURE.md`; public API: `docs/sdk.md`. `README.md` still says "Everything runs on Cloudflare Workers"; its rewrite is R-04 (QST-0008).

## Glossary

| Id  | Term | Meaning |
| --- | ---- | ------- |

## Features

| Id  | Feature | Status | Since |
| --- | ------- | ------ | ----- |

Status: `proposed`, `building`, `live`, `deprecated`, `removed`.
