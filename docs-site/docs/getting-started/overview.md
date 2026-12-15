---
title: Overview
slug: /
---

# SqLiteDb

SqLiteDb is **SQLite databases as a service** for ASP.NET Core. It creates real SQLite files on disk, gives every database its own access, and lets your applications and your people reach them: applications over a small HTTP API, people in a web portal, a bit like phpMyAdmin sitting in front of a MySQL server.

It is a **NuGet package**: add it to an ASP.NET Core app with two lines.

```bash
dotnet add package WebSvc.SqLiteDb --prerelease
```

```csharp
builder.Services.AddSqLiteDb(builder.Configuration);
app.MapSqLiteDb();
```

Open `/sqlitedb/portal` and follow the first-time setup. [Add it to your app](/getting-started/add-to-your-app) has the details, and the [Quickstart](/getting-started/quickstart) takes about five minutes.

It **holds** databases. It does not decide who may have one: it has no tenants, products or quotas of its own. Those belong to whatever calls it, for example [DbManagement](/guides/use-with-dbmanagement), which provisions SQLite databases here the way it provisions MySQL databases on Plesk or cPanel.

:::caution Status
Pre-release (0.1.0-alpha). It is covered by automated tests, including tests that run DbManagement against a real SqLiteDb. It has not yet been used in production. Try it on test data first.
:::

## What you get

- **Real SQLite files**, one per database, in folders you choose. Nothing is hidden: you can see, copy and open the files.
- **Two APIs.** An **admin API** (create, list, lock, delete, keys, look inside) and a **data API** (run SQL on one database). Both are plain HTTP and JSON.
- **Tokens and developer keys.** A database has its own token. Give each application its own **read** or **read-write key** that can expire and be revoked on its own.
- **A web portal** to create and manage databases, see activity, and manage keys and admin tokens. It links straight into the **table browser** (SqliteAdmin) to edit rows and run any SQL.
- **Protection a file does not have.** A SQLite file has no users or permissions; SqLiteDb adds per-database credentials, read-only keys, locks, size limits, time limits and an SQL guard.
- **Documentation and an OpenAPI file inside the product**, generated from the API itself so they always match the version you run.
- **Packages for .NET apps that use it:** a typed client (`WebSvc.SqLiteDb.Client`) and an ADO.NET provider for Dapper (`WebSvc.SqLiteDb.Data`). See [The packages](/getting-started/packages).

## What it is not

- It is **not a database server with a wire protocol.** Your code talks to it over HTTP, not through a SQLite driver (the ADO.NET provider makes those HTTP calls for you).
- It has **no backup feature.** Back up the data folder yourself.
- It is **not for sharing one file between many machines.** One service holds each file, on local disk.

## Where to go next

- [Add it to your app](/getting-started/add-to-your-app) and the [Quickstart](/getting-started/quickstart).
- [How it works](/getting-started/how-it-works) and [Core concepts](/getting-started/core-concepts).
- [The API](/api/overview), the [.NET client](/guides/dotnet-client), [Dapper and ADO.NET](/guides/ado-net-dapper) and [Security](/operations/security).
