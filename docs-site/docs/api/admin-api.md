---
title: Admin API
slug: /api/admin-api
---

# Admin API

All calls need `Authorization: Bearer <admin token>`. A missing or wrong token is `401 unauthorized`.

## Databases

### Create a database

`POST /admin/v1/databases`

```json
{ "id": "orders", "folder": "reports", "note": "monthly reports", "maxMb": 256, "sample": false }
```

Only `id` is required. `folder` is one level (lowercase letters, digits, underscores, hyphens; starting with a letter); empty or `/` is the root. `maxMb` overrides the default size limit. `sample: true` starts with a small `orders` table.

```json
{ "id": "orders", "url": "https://host/sqlitedb/v1/db/orders", "token": "slt_…", "sizeBytes": 4096,
  "database": { "id": "orders", "folder": "reports", "note": "monthly reports", "maxMb": 256, "state": "Active", "sizeBytes": 4096, "createdAt": "…", "createdBy": "admin token 'Setup'", "path": "databases/reports/orders.db" } }
```

**201.** The `token` is shown only here. Errors: `invalid_id`, `invalid_folder`, `invalid_limit` (400); `database_exists`, `file_exists` (409).

### List, show

- `GET /admin/v1/databases` → `{ "databases": [ … ] }`
- `GET /admin/v1/databases/{id}` → one database. `404 not_found` if it does not exist.

### Lock, unlock

- `POST /admin/v1/databases/{id}/lock`, `POST /admin/v1/databases/{id}/unlock` → the database.

A locked database answers `423 database_locked` to everything that uses its token or a key. The file is kept.

### New database token

`POST /admin/v1/databases/{id}/token` → `{ "id", "url", "token" }`. The old main token stops working at once. Keys are not affected.

### Delete

`DELETE /admin/v1/databases/{id}` → `204`. Removes the file, its keys and its record. **It cannot be undone.**

If something still has the file open, the answer is `409` with type `database_in_use` and **nothing is deleted**. Connections the service itself holds (such as the table viewer's) are closed automatically first. Add `?force=true` to lock the database, close its connections and wait up to about 12 seconds for running queries to end. A program outside the service that holds the file (a backup tool, an antivirus scan, another viewer) cannot be closed from here; close it there and call again. The portal shows this reason with a **Close connections and delete** button.

## Keys

### Create a key

`POST /admin/v1/databases/{id}/keys`

```json
{ "name": "reporting", "scope": "read", "expiresInDays": 90 }
```

```json
{ "key": { "id": "key_1a2b3c4d", "name": "reporting", "scope": "read", "createdAt": "…", "expiresAt": "…", "lastUsedAt": null, "createdBy": "admin token 'Setup'" },
  "secret": "slk_…", "url": "https://host/sqlitedb/v1/db/orders" }
```

`scope` is `read` or `write`. **201.** The `secret` is shown only here. Errors: `invalid_key_name`, `invalid_scope`, `invalid_expiry` (400); `too_many_keys` (409).

### Regenerate

`POST /admin/v1/databases/{id}/keys/{keyId}/regenerate` → `{ "key": { … }, "secret": "slk_…", "url": "…" }`. **The old secret stops working at once.** The key keeps its id, name, access and expiry, so only the place that uses it needs updating. The secret is shown only here.

### List, revoke

- `GET /admin/v1/databases/{id}/keys` → `{ "keys": [ … ] }` (never the secrets)
- `GET /admin/v1/keys` → every key of every database, each with its `databaseId`
- `DELETE /admin/v1/databases/{id}/keys/{keyId}` → `204`. The key stops working at once.

## Look inside

- `GET /admin/v1/databases/{id}/tables` → `{ "tables": [ { "name", "rows" } ] }`
- `GET /admin/v1/databases/{id}/tables/{table}/rows?limit=50&offset=0` → `{ "columns", "rows", "total" }` (up to 500 rows). Internal `sqlite_` tables are not browsable.
- `POST /admin/v1/databases/{id}/sql` with `{ "sql", "args" }` → one statement run **as the administrator**. The same rules and limits as the data API.

## Service

- `GET /admin/v1/events?count=50` → `{ "events": [ { "ts", "action", "target", "detail" } ] }`, newest first (`count` 1 to 500). Each event says which admin token did what, never a secret.
- `GET /admin/v1/settings` → the access rules and limits in force (never a secret)

## Admin tokens

Several named admin tokens can exist, each revocable and replaceable on its own.

- `GET /admin/v1/admin-tokens` → `{ "tokens": [ { "id", "name", "createdAt", "expiresAt", "lastUsedAt", "createdBy" } ] }`. A token from the app configuration is listed with the id `configuration`. Never the secrets.
- `POST /admin/v1/admin-tokens` with `{ "name": "nightly script", "expiresInDays": 90 }` → **201** `{ "token": { … }, "secret": "sla_…" }`. The `secret` is shown only here. Errors: `invalid_token_name`, `invalid_expiry` (400); `too_many_admin_tokens` (409, at most 20).
- `POST /admin/v1/admin-tokens/{id}/regenerate` → `{ "token": { … }, "secret": "sla_…" }`. **The old secret stops working at once**; id and name stay.
- `DELETE /admin/v1/admin-tokens/{id}` → `204`. Ends it at once.
- `POST /admin/v1/token` → `{ "token" }`. The token that made the call gets a new secret (a script rotating its own); the secret it used stops working at once.

A token that comes from the app configuration cannot be regenerated or revoked by a call: `409 admin_token_from_configuration`.

