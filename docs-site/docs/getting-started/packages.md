---
title: The packages
slug: /getting-started/packages
---

# The packages

SqLiteDb comes as three NuGet packages. Most apps need one of them, not all three.

| Package | Add it to | What it gives you |
|---|---|---|
| **[`WebSvc.SqLiteDb`](https://www.nuget.org/packages/WebSvc.SqLiteDb)** | The ASP.NET Core app that **holds** the databases | The service: files on disk, portal, admin API, data API, table browser, built-in docs. `AddSqLiteDb` and `MapSqLiteDb`. |
| **[`WebSvc.SqLiteDb.Client`](https://www.nuget.org/packages/WebSvc.SqLiteDb.Client)** | Any .NET app that **uses** a SqLiteDb service | A typed HTTP client for the admin API and the data API. No dependency on the server package. |
| **[`WebSvc.SqLiteDb.Data`](https://www.nuget.org/packages/WebSvc.SqLiteDb.Data)** | Any .NET app with code written for **ADO.NET or Dapper** | `SqLiteDbConnection`, a `DbConnection` over the data API, so `QueryAsync<T>` and `ExecuteAsync` work unchanged. Brings the client with it. |

```bash
dotnet add package WebSvc.SqLiteDb --prerelease          # the service
dotnet add package WebSvc.SqLiteDb.Client --prerelease   # call it from .NET
dotnet add package WebSvc.SqLiteDb.Data --prerelease     # use it through Dapper / ADO.NET
```

All three are pre-releases and MIT licensed. The service is at `0.1.0-alpha.2`; the client and the ADO.NET provider are at `0.1.0-alpha.1` and work with it.

## Which one do I need?

- **"I want to host SQLite databases."** `WebSvc.SqLiteDb`, in your web app. See [Add it to your app](add-to-your-app).
- **"My app needs a database that lives in SqLiteDb."** `WebSvc.SqLiteDb.Client` (or just HTTP from any language). See [The .NET client](../guides/dotnet-client) and the [data API](../api/data-api).
- **"My app already talks to SQLite through Dapper."** `WebSvc.SqLiteDb.Data`. See [Dapper and ADO.NET](../guides/ado-net-dapper).
- **"I manage databases for many products and tenants."** Use [DbManagement](../guides/use-with-dbmanagement), which drives SqLiteDb through its admin API.

## What they depend on

| Package | Targets | Depends on |
|---|---|---|
| `WebSvc.SqLiteDb` | `net8.0` (ASP.NET Core) | `Microsoft.Data.Sqlite`, `Dapper`, `WebSvc.SqliteAdmin` (the table browser) |
| `WebSvc.SqLiteDb.Client` | `net8.0`, `net6.0` | nothing beyond .NET |
| `WebSvc.SqLiteDb.Data` | `net8.0`, `net6.0` | `WebSvc.SqLiteDb.Client` |

Every dependency comes from nuget.org, so a plain `dotnet add package` restores everything; no private feed is needed.

## Not .NET?

The data API is plain HTTP and JSON. Any language that can send a POST with a bearer token can use it:

```js
const r = await fetch(`${url}/query`, {
  method: 'POST',
  headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  body: JSON.stringify({ sql: 'select * from orders where id = ?', args: [42] }),
});
const { columns, rows } = await r.json();
```

The service also publishes an [OpenAPI file](../api/overview#documentation-and-the-spec) for generating a client in your language.
