---
title: Dapper and ADO.NET
slug: /guides/ado-net-dapper
---

# Dapper and ADO.NET

`WebSvc.SqLiteDb.Data` is an ADO.NET provider over the [data API](../api/data-api): a `DbConnection`, `DbCommand` and `DbDataReader`. Code written for a SQLite connection, **including Dapper**, can keep its data in SqLiteDb with almost no change.

```bash
dotnet add package WebSvc.SqLiteDb.Data --prerelease
dotnet add package Dapper
```

## Connect

You need the database's **address** and its **token or a key**: what you got when the database was created, or what DbManagement hands out.

```csharp
using Dapper;
using WebSvc.SqLiteDb.Data;

var http = new HttpClient();   // one long-lived instance, or from IHttpClientFactory
await using var conn = new SqLiteDbConnection(http, "https://data.example.com/sqlitedb/v1/db/orders", token);
await conn.OpenAsync();        // sends nothing: there is no session
```

Or from a connection string, for example kept in `appsettings.json`:

```csharp
var conn = new SqLiteDbConnection("Url=https://data.example.com/sqlitedb/v1/db/orders;Token=slk_…");
```

`Url` (or `Data Source`) and `Token` (or `Key`) are the two parts. Reading `ConnectionString` back shows only the address, never the token.

## Use it

```csharp
await conn.ExecuteAsync("insert into orders (customer, total) values (@c, @t)", new { c = "acme", t = 19.5 });

var orders = await conn.QueryAsync<Order>("select * from orders where customer = @c", new { c = "acme" });
var count  = await conn.ExecuteScalarAsync<long>("select count(*) from orders");

using (var tx = conn.BeginTransaction())
{
    await conn.ExecuteAsync("update accounts set balance = balance - @a where id = 1", new { a = 50 }, tx);
    await conn.ExecuteAsync("update accounts set balance = balance + @a where id = 2", new { a = 50 }, tx);
    tx.Commit();   // both statements are sent here, together: all apply or none
}
```

Parameters: `?` binds in order; `@name`, `:name` and `$name` bind by name. Only input parameters.

## What to know before you rely on it

- **Every statement is one HTTP round trip.** Do not call it in a tight loop; group writes in a transaction.
- **A transaction is one atomic batch.** Statements inside `BeginTransaction()` are collected and sent together at `Commit()`. So `ExecuteNonQuery` inside a transaction returns **-1**, and **reading inside an open transaction throws**, because it could not see your own uncommitted writes. Read before you begin or after you commit.
- **Reads are retried once** (network failure, timeout, busy, 503). **Writes are never retried**, because the answer may have been lost after the write happened.
- **Timeouts:** 5 seconds per statement by default (`Options.CommandTimeout`, or `command.CommandTimeout`). The service itself stops a statement at 10 seconds. Give the `HttpClient` a long or infinite `Timeout` so it does not cut in first.
- **Truncation throws** (`result_truncated`) instead of silently dropping rows past the service's limit of 10,000. Set `Options.AllowTruncated = true` to accept the first rows.
- **What the service refuses is refused here too:** `PRAGMA`, `ATTACH`, `DETACH`, `VACUUM`. A schema script that sets pragmas must drop them.
- **Values** read back as `long`, `double`, `string`, `byte[]` or null, as with Microsoft.Data.Sqlite. Dates are text, written the way Microsoft.Data.Sqlite writes them.
- **Errors** are `SqLiteDbException` (from `WebSvc.SqLiteDb.Client`) with a stable `Type` such as `sql_error`, `key_read_only` or `database_locked`.

## Options

| Option | Default | Meaning |
|---|---|---|
| `CommandTimeout` | 5 seconds | Time for one statement, round trip included, when the command sets none. |
| `ReadRetries` | 1 | How often a plain `SELECT` is repeated after a network failure, timeout, busy answer or 503. |
| `RetryDelay` | 50 ms | The pause before a repeat. |
| `AllowTruncated` | `false` | Accept a truncated answer instead of throwing. |

```csharp
var conn = new SqLiteDbConnection(http, url, token, new SqLiteDbOptions { CommandTimeout = TimeSpan.FromSeconds(8) });
```

## Provider factory

For code that creates connections through `DbProviderFactory`, use `SqLiteDbFactory.Instance` and set the connection string on the connection it makes.
