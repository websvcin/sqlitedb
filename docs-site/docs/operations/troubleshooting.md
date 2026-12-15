---
title: Troubleshooting
slug: /operations/troubleshooting
---

# Troubleshooting

## Installing

### `dotnet add package` says it cannot find WebSvc.SqLiteDb
The package is a pre-release, and `dotnet add package` looks for stable versions unless told otherwise. Add `--prerelease`, or give the version: `dotnet add package WebSvc.SqLiteDb --version 0.1.0-alpha.3`.

### The app does not start: `SqLiteDb:RootPath '…' is not valid`
`RootPath` must be one segment starting with a slash, such as `/sqlitedb` or `/data`. `/a/b` and `sqlitedb` are refused.

### The app does not start: `MapSqLiteDb needs the WebApplication`
Call `app.MapSqLiteDb()` on the app itself, not on a route group. Or set `SqLiteDb:ConsoleEnabled` to `false` if you want the APIs only.

### `/sqliteadmin` shows my own page, or my page broke
The table browser always answers at `/sqliteadmin`. Move your page, or set `ConsoleEnabled` to `false`.

## Setting up

### I lost the setup code
Look in `setup-code.txt` in the data folder and in the log. If setup is already done there is no code.

### "Too many wrong codes"
Five wrong setup codes lock setup for that address for 15 minutes. Wait, then copy the code exactly from `setup-code.txt`.

### I forgot the portal password, or want to run setup again
1. Stop the app.
2. Open `registry.db` in the data folder with any SQLite tool.
3. In the `settings` table, delete the rows `console_password_hash` and `console_user`.
4. Start the app. A new setup code is written to the log and to `setup-code.txt`.

Existing databases, keys and admin tokens are untouched. Finishing setup again also makes one more admin token, named *Setup*; revoke it under **Developers** if you do not need it.

If the password comes from configuration (`SqLiteDb:ConsolePassword`), change it there and restart instead.

## Calling the API

### I get 401 on the data API
- Is it the **database's** token or a key, not the admin token?
- Is the database name in the address right? A wrong name answers 401 on purpose.
- Was the token replaced, the key revoked or past its expiry?

### I get 401 on the admin API
- Is it an **admin** token (`sla_…`), not a database token or key?
- Was it regenerated or revoked under **Developers**, or has it expired?

### I get 403 from the portal
The portal and table browser are limited by address. Add your address or network to `ConsoleAllowedIps`. Behind a reverse proxy, configure forwarded headers so the real address is seen.

### I get 403 `key_read_only`
The key is a **read** key, so the file is opened read-only for it. Use a read-write key for code that changes data.

### I get 423
An administrator locked the database. Unlock it in the portal (**Danger zone**) or with `POST …/unlock`.

### I get 503 `database_busy`
Another write held the file for more than five seconds. Retry shortly. If it happens a lot, look for a long-running write, or batch changes together.

### A query is stopped with 408
It ran past `QueryTimeoutSeconds` (10 by default). Make it cheaper, or raise the limit.

### `database_full`
The database reached its size limit. A database's own limit is set when it is created (`maxMb`) and cannot be changed afterwards. Free space in it, or create a new database with a bigger limit and copy the data. `MaxDatabaseMb` is the default for databases created later.

### Delete answers 409 `database_in_use`
Something still has the file open. Try again with **Close connections and delete** in the portal, or `DELETE …?force=true`. If a program outside the service holds it (a backup tool, an antivirus scan, a SQLite viewer), close it there first. Nothing is deleted until the file is free.

## The table browser

### It does not show a new folder
New folders appear as soon as a database is created in them. If you added a file by hand, it appears after a restart.
