---
title: Configuration
slug: /operations/configuration
---

# Configuration

Every setting is optional. They live in the `SqLiteDb` section (`SqLiteDb:MaxRows`) or in environment variables (`SqLiteDb__MaxRows`).

| Setting | Default | Meaning |
|---|---|---|
| `RootPath` | `/sqlitedb` | Where the product answers. One segment starting with a slash. |
| `HomePage` | `true` | Shows a public page at the root address that says what the product is and leads to sign-in. `false` sends visitors straight to the portal |
| `DataPath` | `App_Data/sqlitedb` under the app | Folder for `registry.db`, `databases/` and `console/`. Use an absolute folder outside the deployed app in production; a relative one is read from the folder the process starts in. |
| `PublicUrl` | taken from the request | The address callers reach the service at, used in the addresses it returns. Set it behind a reverse proxy. |
| `AdminToken` | made at setup | Use a fixed admin token from configuration. |
| `MaxDatabaseMb` | 512 | Default size limit of a database. Each database can have its own. |
| `QueryTimeoutSeconds` | 10 | Time limit for one call. |
| `MaxRows` | 10000 | Most rows in one answer. |
| `MaxSqlLength` | 65536 | Longest SQL text. |
| `MaxBatchStatements` | 100 | Most statements in a batch. |
| `MaxConcurrentQueries` | 16 | Queries at once; others wait a few seconds, then get `busy`. |
| `ConsoleEnabled` | true | The portal and the table browser. `false` removes both (the APIs stay). |
| `ConsoleUsername` | `admin` | The console user. Used when `ConsolePassword` is set; otherwise the user chosen at setup. |
| `ConsolePassword` | chosen at setup | A fixed console password. When set there is no setup step. |
| `ConsoleAllowedIps` | `["127.0.0.1", "::1"]` | Who may reach the portal and table browser: addresses and networks (`10.0.0.0/8`), or `"*"`. |
| `ConsoleReadOnly` | false | The portal and table browser can look but not change. |
| `ConsoleAllowSql` | true | The SQL pages. Turn off to remove free-form SQL from the console. |

## Behind a reverse proxy

The address allow-list uses the connection's address. Behind a proxy, configure ASP.NET Core **forwarded headers** so the real client address is seen, and set `PublicUrl` so the addresses SqLiteDb returns are the public ones.

