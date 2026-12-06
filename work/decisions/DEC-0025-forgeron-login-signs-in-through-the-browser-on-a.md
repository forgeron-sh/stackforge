+++
id = "DEC-0025"
title = "`forgeron login` signs in through the browser on a loopback address with PKCE"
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

Former id: D-025

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: `forgeron login` starts a one-shot server on `127.0.0.1` (a random port, only `/callback`), opens `<endpoint>/auth/cli?redirect_uri&state&code_challenge&code_challenge_method=S256` in the browser (the URL is printed too), and waits for the workspace to send the person back with a one-time `code` and the same `state`. It then trades the code with the PKCE verifier at `POST <endpoint>/auth/cli/token` for the person's token, stores it, and never puts a token in a URL. A `state` that is not its own, or a refusal, stores nothing. `whoami` asks `GET <endpoint>/whoami`; `logout` forgets the token from the keychain and the file.
- **Storage**: the system keychain through a `Keychain` interface (`io.keychain`), else `~/.config/forgeron/credentials` created `600` in a `700` folder (an older, wider file is narrowed). A keychain that refuses falls back to the file; a token in the keychain removes the file.
- **Why**: `sdk.md` §4: a person's credentials are never in the project. The loopback redirect with PKCE is the usual way a CLI signs in through a browser, and keeps the token out of the browser's history and the command line.
- **Not done**: the gateway side of `/auth/cli`, `/auth/cli/token` and `/whoami` does not exist (these paths are what the CLI asks for, simulated in the tests); the OS keychain adapters were written afterwards (D-044); no real sign-in was tried.
- **Applied in**: `apps/cli/src/commands/login.ts`, `apps/cli/src/credentials.ts`, `apps/cli/src/io.ts`.
