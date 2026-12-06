+++
id = "DEC-0044"
title = "The keychain is the macOS `security` tool or Linux `secret-tool`, fed on standard input; Windows uses the 600 file"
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

Former id: D-044

- **Date**: 03/11/2026 · **Status**: Active
- **Decision**: `apps/cli/src/keychain.ts` implements the `Keychain` interface of D-025 on macOS (`security -i`, which reads its commands from standard input: `add-generic-password -U -s forgeron -a forgeron -w "<token>"`; reading is `find-generic-password -w`, forgetting `delete-generic-password`) and on Linux (`secret-tool store|lookup|clear service forgeron account forgeron`, the secret on standard input). The token is never an argument, so it is not in `ps`; a token with a character outside printable ASCII is refused rather than quoted. Programs are started through an injectable `Runner` (no shell, standard error discarded), so tests use a fake runner and never touch a keychain. On Windows (and any other system) there is no adapter and the `~/.config/forgeron/credentials` file (the folder is not locked down by Windows file modes; `600` is best-effort there) is used; the Windows Credential Manager has no command that takes a secret without an argument, and a native module is not worth it for now.
- **Fallbacks**: a keychain that fails (no `secret-tool`, no session bus on a headless Linux, locked keychain) falls back to the file, as D-025 says. A token found only in the file when a keychain exists is moved to the keychain on the next read, and the file is removed only once the keychain holds it.
- **Rejected**: `security add-generic-password -w <token>` (argument); `security ... -w` with no value (prompts on the terminal, not on a pipe); keytar-like native modules (build and distribution cost); a Windows adapter through PowerShell `PasswordVault` (not tried, no machine to test on).
- **Not verified**: no real macOS Keychain or libsecret was driven (the runner is faked): the exact `security -i` quoting and exit codes (44 for not found) come from the manual page and common use, and `secret-tool` exit codes for a missing entry are assumed non-zero.
- **Applied in**: FOR-85.
