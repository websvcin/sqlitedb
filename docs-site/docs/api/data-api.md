---
title: Data API
slug: /api/data-api
---

# Data API

All calls need `Authorization: Bearer <database token or key>`. The address of a database is `/v1/db/{name}` (the `url` you get when you create it).

## Run one statement

`POST /v1/db/{name}/query`

```json
{ "sql": "select id, total from orders where customer = ?", "args": ["acme"] }
```

```json
{ "columns": ["id", "total"], "rows": [[1, 19.5]], "truncated": false, "rowsAffected": 0, "lastInsertRowId": null, "durationMs": 1 }
```

- `columns` and `rows` are filled for statements that return rows.
- `rowsAffected` and `lastInsertRowId` are filled for statements that do not.
- `truncated` is true when the rows were cut at the row limit.

## Arguments

Arguments are **always values**, never text pasted into the SQL.

| Form | SQL | `args` |
|---|---|---|
| In order | `where customer = ? and total > ?` | `["acme", 100]` |
| By name | `where customer = $customer` | `{ "customer": "acme" }` (names may start with `$`, `:` or `@`) |

Values are text, numbers, `true`, `false`, `null`, or a blob as `{ "blob": "<base64>" }`. Blobs come back in the same form.

## Batches

`POST /v1/db/{name}/batch`

```json
{ "statements": [
  { "sql": "update accounts set balance = balance - ? where id = ?", "args": [50, 1] },
  { "sql": "update accounts set balance = balance + ? where id = ?", "args": [50, 2] }
] }
```

All statements run in **one transaction**. If one fails, none applies, and the error says which statement failed (`"Statement 2: …"`). The answer is `{ "results": [ … ], "durationMs": … }`, one result per statement.

## Read-only keys

A **read** key opens the file read-only. Anything that would change data answers `403 key_read_only`, however the SQL is written.

## What is refused

| Refused | Why |
|---|---|
| More than one statement in a call (use a batch) | So a call cannot smuggle a second statement |
| `ATTACH`, `DETACH` | A call must not reach another file |
| `PRAGMA`, `VACUUM` | A call must not change how the engine behaves or write elsewhere |
| `load_extension(...)` | No native code |

Refusal is `400 sql_not_allowed`. Reading table-valued functions such as `pragma_table_info('t')` in a `select` is fine. Semicolons, quotes and comments inside strings and names are understood: `insert into t values ('a; b')` is one statement.

## Locks, timeouts, size

| Situation | Answer |
|---|---|
| The database is locked | `423 database_locked` |
| The call runs past the time limit | `408 query_timeout` (the query is stopped inside SQLite) |
| The database would pass its size limit | `413 database_full` |
| Another write held the file too long | `503 database_busy` (try again) |
| Too many queries at once | `503 busy` (try again) |

SQLite allows **one writer at a time** per file; many readers are fine. Writes that collide wait up to five seconds.

