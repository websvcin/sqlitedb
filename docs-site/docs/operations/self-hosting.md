---
title: Self-hosting
slug: /operations/self-hosting
---

# Self-hosting

SqLiteDb runs inside your own ASP.NET Core app, so you host it the way you host that app: IIS, a Linux service, a container or a PaaS.

## Requirements

- .NET 8 (ASP.NET Core).
- A writable data folder on **local disk**.

## In your own app

See [Add it to your app](../getting-started/add-to-your-app).

## Where to put the data

- A folder **outside** the deployed app, so a new release never replaces it: `SqLiteDb__DataPath=/var/lib/sqlitedb`.
- On local disk. SQLite's file locking is not reliable on network shares (SMB, NFS).
- Writable only by the app's account.

## In a container

Build your app's image as usual and keep the data folder on a volume:

```dockerfile
FROM mcr.microsoft.com/dotnet/aspnet:8.0
WORKDIR /app
COPY ./publish .
ENV SqLiteDb__DataPath=/data/sqlitedb
VOLUME /data
ENTRYPOINT ["dotnet", "MyApp.dll"]
```

```bash
docker run -d -p 8080:8080 -v sqlitedb-data:/data --name myapp myapp:latest
```

Without the volume, every database is lost when the container is replaced. The portal only opens from the container's own address by default; set `SqLiteDb__ConsoleAllowedIps__0` (and `__1`, …) to the addresses or networks that may reach it.

## Reverse proxy and HTTPS

Terminate HTTPS at the proxy. Configure forwarded headers in your app so the real client address is seen (the portal's address allow-list depends on it), and set `SqLiteDb:PublicUrl` to the public address so the addresses SqLiteDb returns are right.

```csharp
builder.Services.Configure<ForwardedHeadersOptions>(o =>
{
    o.ForwardedHeaders = ForwardedHeaders.XForwardedFor | ForwardedHeaders.XForwardedProto;
    o.KnownProxies.Add(System.Net.IPAddress.Parse("10.0.0.5"));   // your proxy
});
// ...
app.UseForwardedHeaders();   // before app.MapSqLiteDb()
```

## Health

`GET /sqlitedb/healthz` answers `{ "status": "ready", "version": "…" }` without a token and says nothing about what is stored. Use it for monitoring.

## Backups

There is no backup feature. Back up the **whole data folder**: the databases alone are not enough, because without `registry.db` their tokens and keys are lost. For a consistent copy, stop writes first, or copy a database's `.db` and `-wal` files together.
