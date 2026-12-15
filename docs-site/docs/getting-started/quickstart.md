---
title: Quickstart
slug: /getting-started/quickstart
---

# Quickstart

From nothing to a database you can query, in about five minutes. Every command below was run against a fresh app.

## 1. Make an app and add SqLiteDb

```bash
dotnet new web -n MyApp
cd MyApp
dotnet add package WebSvc.SqLiteDb --prerelease
```

Replace `Program.cs` with:

```csharp
using WebSvc.SqLiteDb;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSqLiteDb(builder.Configuration);

var app = builder.Build();
app.MapSqLiteDb();
app.Run();
```

Already have an app? Add the package and the two lines to it instead: [Add it to your app](add-to-your-app).

## 2. Run it and set it up

```bash
dotnet run --urls http://localhost:5070
```

The log prints a **setup code** (it is also in `App_Data/sqlitedb/setup-code.txt`).

1. Open `http://localhost:5070/sqlitedb/portal`. The page says **Set up SqLiteDb**.
2. Enter the code, choose a **user name** and a **password** (at least 12 characters, twice), and finish.
3. You are shown the **admin token** once (`sla_…`). Copy it. It lets scripts and other services call the admin API.

```bash
export ADMIN_TOKEN=sla_…        # PowerShell: $env:ADMIN_TOKEN = "sla_…"
```

## 3. Create a database

In the portal choose **New database**, give it a name (for example `orders`), pick a folder or leave it in the root, and create it. You get its **address** and its **token**, shown once.

Or with the API:

```bash
curl -X POST http://localhost:5070/sqlitedb/admin/v1/databases \
  -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
  -d '{"id":"orders","folder":"shop"}'
```

```json
{ "id": "orders", "url": "http://localhost:5070/sqlitedb/v1/db/orders", "token": "slt_…", "sizeBytes": 4096,
  "database": { "id": "orders", "folder": "shop", "maxMb": 512, "state": "Active", "path": "databases/shop/orders.db", … } }
```

```bash
export DB_TOKEN=slt_…
```

## 4. Use it

```bash
curl -X POST http://localhost:5070/sqlitedb/v1/db/orders/query \
  -H "Authorization: Bearer $DB_TOKEN" -H "Content-Type: application/json" \
  -d '{"sql":"create table orders (id integer primary key, customer text, total real)"}'

curl -X POST http://localhost:5070/sqlitedb/v1/db/orders/query \
  -H "Authorization: Bearer $DB_TOKEN" -H "Content-Type: application/json" \
  -d '{"sql":"insert into orders (customer, total) values (?, ?)","args":["acme",19.5]}'

curl -X POST http://localhost:5070/sqlitedb/v1/db/orders/query \
  -H "Authorization: Bearer $DB_TOKEN" -H "Content-Type: application/json" \
  -d '{"sql":"select * from orders where customer = ?","args":["acme"]}'
```

The last one answers:

```json
{ "columns": ["id", "customer", "total"], "rows": [[1, "acme", 19.5]], "truncated": false, "rowsAffected": 0, "lastInsertRowId": null, "durationMs": 4 }
```

## 5. Give an application its own key

An application should not use the main token. Open the database in the portal, then **Connect**, then **Developer keys**, and make a key: **read** for reporting, **read and write** for a service that changes data. Or:

```bash
curl -X POST http://localhost:5070/sqlitedb/admin/v1/databases/orders/keys \
  -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
  -d '{"name":"reporting","scope":"read","expiresInDays":90}'
```

The answer contains the key's `secret` (`slk_…`), shown once. A read key that tries to change data gets:

```json
{ "type": "key_read_only", "title": "This key can only read", "status": 403, "detail": "Use a key with write access to change data." }
```

## 6. Look inside

Open the database in the portal, then **Data**, then **Open in the table browser** to edit rows, see the schema, export and run any SQL.

## 7. From C#

```bash
dotnet add package WebSvc.SqLiteDb.Client --prerelease
```

```csharp
using WebSvc.SqLiteDb.Client;

var db = new SqLiteDbDatabase(new HttpClient(), "http://localhost:5070/sqlitedb/v1/db/orders", token);
var rows = await db.QueryAsync("select customer, total from orders where total > ?", new object[] { 10 });
```

More in [The .NET client](../guides/dotnet-client). Code that already uses Dapper or ADO.NET can use [`WebSvc.SqLiteDb.Data`](../guides/ado-net-dapper) instead.

:::tip Working on SqLiteDb itself?
The source has a tiny host for trying it by hand: `dotnet run --project Sandbox` (listens on `http://localhost:5070`). Package users do not need it.
:::
