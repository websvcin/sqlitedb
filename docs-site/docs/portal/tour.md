---
title: The portal, screen by screen
slug: /portal/tour
---

# The portal, screen by screen

Open `/sqlitedb/portal` and sign in. The menu on the left has these screens.

## Overview

Counts (databases, size, locked, folders), a **Needs attention** list (a database near its size limit, a locked database) and recent activity.

## Databases

A table of every database: name, folder, size against its limit, when it was made and its state. Search by name, folder or note. Click a row to manage it.

## New database

Three short steps:

1. **Name and folder.** The name rules are shown, and the file path is previewed (`databases/reports/orders.db`). A folder is optional.
2. **Limit and start.** Choose the size limit, and whether to start empty or with a small sample table.
3. **Check and create.** On creating you get the database's **address** and **token**, shown once, with a ready `curl` example.

Under the review step a **Do this with the API** block shows the same creation as a call.

## A database

Click a database to open it. It has four tabs.

- **Overview.** Size, tables, folder, file path, who made it and when, and its state.
- **Connect.** The data API address, a button to make a **new token**, and **Developer keys**: a table of the database's keys (access, last used, expiry) with a form to create one and a button to revoke. Code samples follow.
- **Data.** Buttons to open the database in the **table browser** or its **SQL console**, plus a quick look at tables and rows, and a box to run one statement.
- **Danger zone.** **Lock** or unlock, and **Delete** (you type the name to confirm). The **Databases** list also has a **Delete…** button on each row, with the same confirmation.

## Developers

The base address, links to the documentation and the OpenAPI file, **admin tokens** (make, regenerate and revoke, each named, with last-used and expiry), **every developer key across all databases** (with revoke), and **every action as a copy-ready API call**.

## Activity

What was done and by whom: creates, locks, key changes, deletes, setup. Tokens and passwords are never written here.

## Access & security

The access rules in force (allowed addresses, user, read-only, SQL page), the limits, a pointer to Developers for admin tokens, and **Where the service keeps its files**: the data folder, the service's own `registry.db` (its path, size and what it is for), the `databases/` folder (how many files and how big) and the `console/` folder, plus free disk space. It shows facts only, never content, and never the registry itself, which holds token hashes.

## Everything is an API call

Nothing in the portal is portal-only. Under each action a **Do this with the API** block shows the call, and the [Developers page](../portal/developers) lists them all. The [API documentation](../api/overview) has the same calls in full.

