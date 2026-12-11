---
title: Use it with DbManagement
slug: /guides/use-with-dbmanagement
---

# Use it with DbManagement

**DbManagement** decides who may have a database (products, tenants, allowances, quotas, developer keys, naming, hold-before-delete). SqLiteDb holds SQLite databases. DbManagement has **SqLiteDb as a provider**, next to Plesk, cPanel and a plain database server, so a product asks DbManagement for a `SQLite` database exactly as it asks for a MySQL one.

```text
Product ──▶ DbManagement ──▶ SqLiteDb ──▶ databases/crudapi_acme_reports.db
 (asks)     (decides, audits)  (holds)          ▲
   └───────── uses the database directly with its token ──┘
```

## Set it up

1. **Run SqLiteDb** and finish [first-time setup](../portal/first-time-setup). In its portal, open **Developers** and make an **admin token** named for DbManagement (so regenerating another script's token never cuts DbManagement off).
2. In DbManagement, either choose **SqLiteDb** in the first-run wizard's hosting step, or later open **Hosts**, **Add a host** and choose **SqLiteDb**. Enter:
   - **Server address:** the service address including its root path, for example `https://data.example.com/sqlitedb`.
   - **Admin token:** the `sla_…` token. It is stored encrypted and never given to products.
   - A name for the host.
   - Optionally, under the advanced section, **Address your products connect to**, if products reach SqLiteDb under a different name from DbManagement (for example an internal one).
3. DbManagement runs its normal **host test**: it reaches SqLiteDb, signs in with the token, creates a probe database **and a key for it**, and removes both. Nothing is saved unless it passes.
4. **Allow the SQLite engine.** In the first-run wizard the review page has a tick, **Also allow SQLite**, when your host is SqLiteDb. Later, open **Engines & providers** and allow it (an engine starts blocked until allowed).
5. Give a product an allowance that includes the **SQLite** engine.

## What a product gets

When a product asks DbManagement for a SQLite database named `reports` for the tenant `acme`, DbManagement:

1. checks the key, the allowance and the quota, as for any engine;
2. picks a healthy SqLiteDb host and asks it to create `crudapi_acme_reports` (the product's naming pattern) with:
   - a **folder named after the product**: `databases/crudapi/crudapi_acme_reports.db`;
   - a **note** saying whose it is: `CrudApi / acme`, so a person in the SqLiteDb portal sees it;
   - a **size cap** equal to what is left of the allowance's storage (at least 1 MB; no cap when the allowance has no storage limit);
3. makes a **write key** on that database named after the product, and hands **the key** (not the database's main token) to the product. The main token is never kept by DbManagement;
4. stores the key secret encrypted, and returns the connection **once**.

SQLite is reached by an address and a token, not a host, port, user and password, so the connection is:

```text
Url=https://data.example.com/sqlitedb/v1/db/crudapi_acme_reports;Token=slk_…;
```

(or `SQLITEDB_URL=…` and `SQLITEDB_TOKEN=…` in the *Environment* format). The product uses the address and key with the [data API](../api/data-api) or the [.NET client](dotnet-client), **directly**: DbManagement is not in the data path.

## The lifecycle

| In DbManagement | On SqLiteDb |
|---|---|
| Create | A real SQLite file in the product's folder, a note, a size cap, and a write key for the product |
| **Make a new token** (rotate) | The product's **key gets a new secret** (its id and name stay); the old secret stops working at once, and DbManagement stores the new one |
| Delete (hold period) | The database is **locked**; the file is kept |
| Restore | The database is unlocked |
| Purge after the hold | The file and its key are **deleted** |
| Size tracking | Read from SqLiteDb |
| Import (scan) | Lists the databases that exist on the service |

On a database's page in DbManagement there is an **Open in SqLiteDb** button, the connection shows an address and a key (not a host and port), and the password button is called **Make a new token**.

## Notes

- SQLite names are 2 to 63 lowercase letters, digits and underscores, starting with a letter; DbManagement's naming patterns already produce such names.
- A product name that makes no usable folder (for example only symbols) puts the database in SqLiteDb's root; a name starting with a digit gets a `p` in front.
- The size cap is set when the database is created, from what is left at that moment; DbManagement keeps counting real sizes against the allowance.
- Moving a database between hosts is not supported for SQLite.
- Databases created by hand in the SqLiteDb portal are not known to DbManagement. SqLiteDb works fine on its own too.
