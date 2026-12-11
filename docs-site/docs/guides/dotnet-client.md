---
title: The .NET client
slug: /guides/dotnet-client
---

# The .NET client

`WebSvc.SqLiteDb.Client` is a small public package for any .NET app. It has no dependency on the server package, targets `net8.0` and `net6.0`, and turns every error into one exception type.

```bash
dotnet add package WebSvc.SqLiteDb.Client --prerelease
```

Code written for ADO.NET or Dapper can use [`WebSvc.SqLiteDb.Data`](ado-net-dapper) instead, which is built on this client.

## Admin side

```csharp
using WebSvc.SqLiteDb.Client;

var admin = new SqLiteDbClient(new HttpClient(), "https://data.example.com/sqlitedb", adminToken);

var made = await admin.CreateDatabaseAsync(new CreateDatabaseRequest { Id = "orders", Folder = "reports" });
// made.Token is shown only once

var key = await admin.CreateKeyAsync("orders", new CreateKeyRequest { Name = "reporting", Scope = "read", ExpiresInDays = 90 });
// key.Secret is shown only once
```

Admin tokens: `ListAdminTokensAsync`, `CreateAdminTokenAsync`, `RegenerateAdminTokenAsync`, `RevokeAdminTokenAsync`, and `NewAdminTokenAsync` (a token replaces its own secret).

Other admin calls: `ListDatabasesAsync`, `GetDatabaseAsync`, `LockAsync`, `UnlockAsync`, `NewDatabaseTokenAsync`, `DeleteDatabaseAsync` (with `force: true` to close connections first), `ListKeysAsync`, `ListAllKeysAsync`, `RegenerateKeyAsync`, `RevokeKeyAsync`, `ListTablesAsync`, `ReadRowsAsync`, `RunSqlAsync`, `EventsAsync`, `SettingsAsync`, `HealthAsync`.

## Data side

```csharp
var db = admin.Database("orders", made.Token);          // or a key's secret
await db.QueryAsync("create table t (id integer primary key, name text)");
await db.QueryAsync("insert into t (name) values (?)", new[] { "Acme" });

var rows = await db.QueryAsync("select id, name from t where name = ?", new[] { "Acme" });
Console.WriteLine(rows.Rows[0][1]);        // Acme
Console.WriteLine(rows.Scalar);            // first value of the first row

// Several statements, all or nothing
await db.BatchAsync(new[] { new Statement("update t set name = ? where id = ?", new object[] { "Acme Corp", 1 }) });
```

An application that only has a database's address and a key (for example what DbManagement hands out) can build the handle directly:

```csharp
var db = new SqLiteDbDatabase(httpClient, "https://data.example.com/sqlitedb/v1/db/orders", key);
```

## Values

Values in rows are `null`, `long`, `double`, `string` or `byte[]` (a blob). To send a blob use `new { blob = Convert.ToBase64String(bytes) }`.

## Errors

```csharp
try { await db.QueryAsync("insert into t (name) values (?)", new[] { "x" }); }
catch (SqLiteDbException ex) when (ex.Type == "key_read_only") { /* this key can only read */ }
catch (SqLiteDbException ex) when (ex.IsTransient) { /* busy: try again shortly */ }
```

`SqLiteDbException` has `Type` (the stable error type), `Title`, `Status`, `Detail`, and helpers `IsUnauthorized`, `IsNotFound` and `IsTransient`. Something that is not the service (a proxy page) is still one `SqLiteDbException`, with a type like `http_502`.

## HttpClient

The client does not dispose the `HttpClient` you give it. Use one long-lived instance or `IHttpClientFactory`.

