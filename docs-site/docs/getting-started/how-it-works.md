---
title: How it works
slug: /getting-started/how-it-works
---

# How it works

```text
 Your application            SqLiteDb                         On disk
 ────────────────            ───────────────────────          ───────────────
 POST /v1/db/orders/query ─▶ checks the token or key
 (a database key)            checks the SQL and the limits
                             opens the file, runs it   ─────▶ databases/orders.db
 ◀─────────────────────────  returns rows (JSON)
```

1. **A database is a file.** Creating `orders` makes `databases/orders.db` (or `databases/reports/orders.db` in a folder) with write-ahead logging switched on. An empty file is already a valid, empty SQLite database.
2. **Each database has its own credentials.** A main token (`slt_…`) is made with it. You can add keys (`slk_…`) that are read-only or read-write.
3. **Every call opens the file, does its work and closes it.** Nothing stays open between calls, so a lock, a delete or a restore of the file is never fighting an open connection.
4. **The service protects the file.** One statement per call, a short list of statements that are refused, a time limit, a row limit and a size limit.
5. **People use the portal and the table browser.** They sign in once and can manage everything. They are limited to this machine by default.

## What lives where

| Thing | Where |
|---|---|
| The databases | `databases/` (and sub-folders) under the data folder |
| Which databases exist, their state, a hash of each token and key, and the event log | `registry.db` in the data folder |
| The portal's sign-in sessions and the table browser's own log | `console/` in the data folder |
| First-time setup code (until setup is done) | `setup-code.txt` in the data folder |

Tokens and keys are **never stored**, only a hash of them. That is why they are shown once, when they are made.

## Two planes

SqLiteDb is a *data plane*: it holds the data and answers queries. A management service such as DbManagement is a *control plane*: it decides who may have a database. They talk through the [admin API](../api/admin-api), and the control plane is never in the data path, so an outage there does not stop reads and writes.

