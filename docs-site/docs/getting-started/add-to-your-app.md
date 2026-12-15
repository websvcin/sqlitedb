---
title: Add it to your app
slug: /getting-started/add-to-your-app
---

# Add it to your app

SqLiteDb is a NuGet package, [WebSvc.SqLiteDb](https://www.nuget.org/packages/WebSvc.SqLiteDb). You add it to an ASP.NET Core app with **one command and two lines of code**, and it brings its own portal, APIs and documentation. There is nothing else to install and no database server to run.

## What you need

- An **ASP.NET Core app on .NET 8** (any template: `web`, `webapi`, `mvc`, `razor`). A new empty one works.
- A folder the app can write to. By default it uses `App_Data/sqlitedb` inside the app.

## 1. Add the package

```bash
dotnet add package WebSvc.SqLiteDb --prerelease
```

:::info Why `--prerelease`
SqLiteDb is a pre-release (`0.1.0-alpha.3`). Without `--prerelease`, `dotnet add package` looks only for stable versions and says it cannot find one. Pinning the version works too: `dotnet add package WebSvc.SqLiteDb --version 0.1.0-alpha.3`.
:::

Or in your `.csproj`:

```xml
<PackageReference Include="WebSvc.SqLiteDb" Version="0.1.0-alpha.3" />
```

## 2. Add two lines to `Program.cs`

```csharp
using WebSvc.SqLiteDb;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddSqLiteDb(builder.Configuration);   // 1. register it

var app = builder.Build();
app.MapSqLiteDb();                                     // 2. map its pages and APIs

app.Run();
```

That is the whole integration. Keep your own services and endpoints as they are, and put the two lines next to them.

## 3. Run it

```bash
dotnet run
```

The log shows a one-time **setup code**:

```text
warn: WebSvc.SqLiteDb.Storage.Registry[0]
      SqLiteDb needs first-time setup. Open /sqlitedb/portal and enter the setup code 93C2-234B-47C9 (also in …/App_Data/sqlitedb/setup-code.txt). It works once.
```

Open `http://localhost:<your port>/sqlitedb/portal`, enter the code, choose a user name and a password, and copy the **admin token** it shows you once. See [First-time setup](../portal/first-time-setup).

## What you get

With the default settings, your app now answers at:

| Address | What | Who uses it |
|---|---|---|
| `/sqlitedb` | The **public page**: what SqLiteDb is, with the way to sign in | Anyone |
| `/sqlitedb/portal` | The **portal**: create and manage databases, keys and admin tokens | People, after signing in |
| `/sqliteadmin` | The **table browser**: browse, edit, export and query any database | People, with the same sign-in |
| `/sqlitedb/admin/v1/…` | The [admin API](../api/admin-api) | Scripts and services, with an admin token |
| `/sqlitedb/v1/db/{name}/…` | The [data API](../api/data-api) | The application that uses one database, with its token or a key |
| `/sqlitedb/docs` | The API documentation, inside the product | Developers |
| `/sqlitedb/swagger` | Swagger UI, to try calls | Developers |
| `/sqlitedb/openapi/v1.json` | The OpenAPI 3 file | Code generators |
| `/sqlitedb/healthz` | Health check, no token | Monitoring |

The portal and the table browser open **from the same machine only** until you allow other addresses (see below).

## Settings

Every setting is optional. Put them in the `SqLiteDb` section of `appsettings.json`, or in environment variables such as `SqLiteDb__DataPath`.

```json
{
  "SqLiteDb": {
    "RootPath": "/sqlitedb",
    "DataPath": "/var/lib/myapp/sqlitedb",
    "MaxDatabaseMb": 512,
    "ConsoleAllowedIps": [ "127.0.0.1", "::1", "10.0.0.0/8" ]
  }
}
```

The ones you are most likely to change:

| Setting | Default | Change it when |
|---|---|---|
| `RootPath` | `/sqlitedb` | You want another address, for example `/data`. One segment starting with a slash. |
| `DataPath` | `App_Data/sqlitedb` in the app | Always in production: an **absolute** folder outside the deployed app. |
| `ConsoleAllowedIps` | this machine only | People must reach the portal from other machines. Addresses, networks such as `10.0.0.0/8`, or `"*"`. |
| `PublicUrl` | taken from the request | The app is behind a reverse proxy, so returned addresses use the public name. |
| `ConsoleEnabled` | `true` | You want the APIs only: `false` removes the portal and the table browser. |

The full list is in [Configuration](../operations/configuration).

:::tip Where to keep the data
In production set `DataPath` to an absolute folder **outside** the deployed app, so a new release never replaces your databases, and give only the app's account write access. In Docker, mount a volume there. Keep it on **local disk**, not a network share. A relative `DataPath` is read from the folder the process starts in, so prefer an absolute one.
:::

## Good to know

- **The table browser's address is fixed** at `/sqliteadmin`; `RootPath` does not move it. If your app already uses `/sqliteadmin`, set `ConsoleEnabled` to `false` or move your own page.
- **Call `MapSqLiteDb` on the app** (`app.MapSqLiteDb()`), not on a route group, because the portal adds a small piece of middleware that limits it by address.
- **Razor Pages are registered for you** while the console is on (the table browser uses them). If your app uses Razor Pages too, nothing changes for you.
- **It shares nothing** with the rest of your app: its own data folder, its own sign-in, its own tokens. Several products can live in one app, each with its own root path.

## Next steps

- Create a database and run SQL: [Quickstart](quickstart).
- Use it from .NET code: the [.NET client](../guides/dotnet-client), or [Dapper and ADO.NET](../guides/ado-net-dapper).
- Which package to use where: [The packages](packages).
- Before going live: [Security](../operations/security) and [Self-hosting](../operations/self-hosting).
