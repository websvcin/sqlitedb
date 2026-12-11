---
title: Security
slug: /operations/security
---

# Security

A SQLite file has no users or permissions of its own. SqLiteDb supplies them, in layers.

## Credentials

- **Separate secrets.** Admin tokens (several, named, each revocable and replaceable on its own), a database's main token and a database's keys are different. A credential for one database opens nothing else. The admin token cannot run queries; a key cannot call the admin API.
- **Only hashes are stored.** Tokens and keys are 256-bit random values, stored as SHA-256 hashes, so the stored data cannot be used as a credential. They are compared in constant time.
- **No probing.** A wrong token, another database's token, a revoked or expired key and a database that does not exist all answer the same `401`.
- **Least privilege.** A read key opens the file read-only at the engine level. Keys can expire and show when they were last used.

## The SQL

- One statement per call. `ATTACH`, `DETACH`, `PRAGMA`, `VACUUM` and loading extensions are refused, so a call cannot reach another file or change how the engine behaves.
- Arguments are values, never pasted into the SQL.
- Time, rows, SQL length, batch size, database size and concurrent queries are all capped.

## The files

- Database names and folder names are checked and cannot contain paths. A name that could leave the data folder is refused.
- Every call opens the file and closes it again.
- Write-ahead logging is on, with a busy timeout.

## The portal and the table browser

They can read and change **every** database, the way phpMyAdmin can on a MySQL server, so they are protected in layers:

1. **By address.** Only this machine until you allow more (`ConsoleAllowedIps`). Anyone else gets a plain 403 and never sees the sign-in page. Setup is behind the same rule.
2. **By sign-in.** One operator login chosen at first-time setup; a password hash, and a lockout after five wrong tries.
3. **By header and cookie.** Calls from the portal that change something must carry a header another website cannot set, and the session cookie is `SameSite=Strict`.
4. **By choice.** `ConsoleReadOnly`, `ConsoleAllowSql`, or `ConsoleEnabled: false`.

## Logging and responses

Every answer is `Cache-Control: no-store`. Events record who did what; tokens and passwords are never written to them or to the log (except the one-time setup code, once, so you can find it).

## What is up to you

- **HTTPS.** Tokens travel in a header. Put the service behind HTTPS.
- **A trusted network** for the portal. Do not expose it to the internet.
- **Local disk** for the data folder, outside the deployed app, writable only by the app's account.
- **Backups.** There is no backup feature.

## Known limits

- One shared operator login for the console; no two-factor sign-in yet.
- Failed token attempts on the APIs are not rate-limited. The tokens are 256-bit, so guessing is not practical, but the service does not stop a flood.
- The table browser can register database files from other paths on the server. It is an operator tool; trust the people who can sign in to it.

Report a security problem privately to the maintainers rather than in a public issue.

