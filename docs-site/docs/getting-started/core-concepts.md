---
title: Core concepts
slug: /getting-started/core-concepts
---

# Core concepts

| Term | Meaning |
|---|---|
| **Database** | One SQLite file, with a **name** (`orders`). Names are 2 to 63 lowercase letters, digits or underscores, starting with a letter, and are used once across all folders. |
| **Folder** | Where the file sits under `databases/`. Empty or `/` is the root; a name such as `reports` is one level down. Folders are made for you. |
| **Admin token** (`sla_…`) | Opens the admin API. Named: make one per script or service; **regenerate** or **revoke** each on its own. The first is made at first-time setup; one can also come from configuration. |
| **Database token** (`slt_…`) | The main credential of one database, read and write. Made with the database; replaceable. |
| **Key** (`slk_…`) | An extra credential for one database: named, **read** or **read-write**, optionally expiring, revocable on its own. Also called a developer key. |
| **State** | `Active`, or `Locked` (an administrator paused it; the file is kept). |
| **Portal** | The web page at `/sqlitedb/portal` for people. |
| **Table browser** | Your SqliteAdmin console at `/sqliteadmin`: browse, edit, export and run any SQL. Same sign-in as the portal. |
| **Setup code** | A one-time code that proves you control the server during first-time setup. |

## The golden rules

- **A secret is shown once.** Copy it when you get it. If it is lost, make a new one; the old one stops working.
- **One key per application.** A reporting tool gets a read key; a service that writes gets a read-write key. Revoke one without touching the others.
- **Arguments are values, never SQL text.** Use `?` and `args`.
- **The portal and the table browser are for administrators.** They can change every database. Applications use the data API.

