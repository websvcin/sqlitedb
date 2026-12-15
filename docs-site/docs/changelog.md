---
title: Changelog
slug: /changelog
---

# Changelog

## 0.1.0-alpha.3

- The root address shows a public page that says what SqLiteDb is. It is open to everyone; **Sign in** appears only for addresses in `ConsoleAllowedIps`. Turn it off with `HomePage`.
- Carries its own description for SuiteApp.

## 0.1.0-alpha.2

- **Security:** moves to `Microsoft.Data.Sqlite` 8.0.34, because the version used before brought in a SQLite library with a known vulnerability. Please update.
- Uses `Dapper` 2.1.100.
- Nothing else changed: no setting, address or database needs to be touched.

## 0.1.0-alpha.1

First pre-release.

- Real SQLite files in folders; create, lock, unlock, delete (with a safe **force** delete when something still holds the file).
- Admin API and data API, with batches in one transaction and argument binding.
- **Named admin tokens** you can make, regenerate and revoke from the portal (Developers) or the API, per-database tokens and **developer keys** (read or read-write, expiring, regenerable, revocable).
- SQL guard, time, row, size and concurrency limits.
- The web portal: first-time setup, overview, new-database steps, per-database tabs, developers page, activity, access and security (including where the files are kept).
- The table browser (SqliteAdmin) linked from each database.
- Documentation, Swagger page and OpenAPI file inside the product.
- Three packages: `WebSvc.SqLiteDb` (the service), `WebSvc.SqLiteDb.Client` (a .NET client) and `WebSvc.SqLiteDb.Data` (an ADO.NET provider for Dapper).
- A SqLiteDb provider in DbManagement.
