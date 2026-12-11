---
title: API overview
slug: /api/overview
---

# API overview

Base address: `https://your-host/sqlitedb` (the root path is configurable). Everything is JSON over HTTP.

## The two APIs

| API | Address | Credential | For |
|---|---|---|---|
| **Admin API** | `/admin/v1/…` | the admin token (`sla_…`) | scripts and services that manage databases |
| **Data API** | `/v1/db/{name}/…` | the database's token (`slt_…`) or a key (`slk_…`) | the application that uses one database |
| Health | `/healthz` | none | monitoring |

Send the credential as `Authorization: Bearer <token>`. The admin token cannot run queries, and a database token or key cannot call the admin API.

## Documentation and the spec

The service serves its own documentation, which is generated from the same description as the routes:

- `/sqlitedb/docs`: the documentation page.
- `/sqlitedb/swagger`: Swagger UI to try calls (loads Swagger from a CDN).
- `/sqlitedb/openapi/v1.json`: the OpenAPI 3 file, for generating clients.

## Errors

Errors are `application/problem+json`:

```json
{ "type": "sql_error", "title": "The database refused the statement", "status": 400, "detail": "no such table: orders" }
```

**Match on `type`**: it does not change. See [Errors](errors) for every type.

## Limits

| Limit | Default | Setting |
|---|---|---|
| Time for one call | 10 seconds | `QueryTimeoutSeconds` |
| Rows in one answer | 10,000 | `MaxRows` |
| Length of the SQL | 65,536 characters | `MaxSqlLength` |
| Statements in a batch | 100 | `MaxBatchStatements` |
| Size of a database | 512 MB (each can differ) | `MaxDatabaseMb` |
| Queries at once | 16 | `MaxConcurrentQueries` |
| Keys per database | 50 | |

Every answer carries `Cache-Control: no-store`.

