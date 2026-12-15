# SqLiteDb

> **SQLite databases as a service, for ASP.NET Core.**
>
> Real SQLite files on disk, each with its own access token. Applications use them over a small HTTP API; people manage them in a web portal, a bit like phpMyAdmin in front of a MySQL server.

📖 **[Documentation](https://websvcin.github.io/sqlitedb/)** · 🧩 Family: [SuiteApp](https://websvcin.github.io/suite-apps/) · [LoginLink](https://websvcin.github.io/loginlink/) · [CrudApi](https://websvcin.github.io/crudapi/) · [PayLink](https://websvcin.github.io/paylink/)

> **Pre-release (0.1.0-alpha.3).** Covered by automated tests, including tests that run DbManagement against a real SqLiteDb. Not yet used in production. Try it on test data first.

This repository holds the **documentation**. The packages are on NuGet.

## Add it to an ASP.NET Core app

```bash
dotnet add package WebSvc.SqLiteDb --prerelease
```

```csharp
using WebSvc.SqLiteDb;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSqLiteDb(builder.Configuration);   // 1

var app = builder.Build();
app.MapSqLiteDb();                                     // 2
app.Run();
```

Run the app, open `/sqlitedb/portal`, and enter the setup code from the log. **[Add it to your app](https://websvcin.github.io/sqlitedb/getting-started/add-to-your-app)** has every step, and the **[Quickstart](https://websvcin.github.io/sqlitedb/getting-started/quickstart)** takes about five minutes.

## The packages

| Package | For |
|---|---|
| [`WebSvc.SqLiteDb`](https://www.nuget.org/packages/WebSvc.SqLiteDb) | The app that **holds** the databases: portal, admin API, data API, table browser. |
| [`WebSvc.SqLiteDb.Client`](https://www.nuget.org/packages/WebSvc.SqLiteDb.Client) | Any .NET app that **uses** a SqLiteDb service. |
| [`WebSvc.SqLiteDb.Data`](https://www.nuget.org/packages/WebSvc.SqLiteDb.Data) | Code written for **ADO.NET or Dapper**: a `DbConnection` over the data API. |

## What you get

- **Real files.** One SQLite file per database, in folders you choose.
- **An admin API and a data API.** Create, lock and delete databases; run SQL on one database with its own token. Plain HTTP and JSON.
- **Developer keys.** Give each application its own **read** or **read-write** key that can expire and be revoked on its own.
- **A web portal** with first-time setup, a new-database wizard, per-database tabs, a developers page and an activity log, linked to a table browser.
- **Protection a file does not have.** SQL guard, read-only keys, locks, and time, row and size limits.
- **Documentation, Swagger and an OpenAPI file inside the product.**

## Use it from .NET

```csharp
var admin = new SqLiteDbClient(new HttpClient(), "https://data.example.com/sqlitedb", adminToken);
var made = await admin.CreateDatabaseAsync(new CreateDatabaseRequest { Id = "orders" });
var db = admin.Database("orders", made.Token);
await db.QueryAsync("create table t (id integer primary key, name text)");
```

Or with Dapper:

```csharp
await using var conn = new SqLiteDbConnection(http, made.Url, made.Token);
var rows = await conn.QueryAsync<Order>("select * from orders where customer = @c", new { c = "acme" });
```

## Use it with DbManagement

DbManagement has SqLiteDb as a provider, next to Plesk, cPanel and a plain database server. See [Use it with DbManagement](https://websvcin.github.io/sqlitedb/guides/use-with-dbmanagement).

## Licence

MIT.
