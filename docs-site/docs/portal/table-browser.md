---
title: The table browser
slug: /portal/table-browser
---

# The table browser

SqLiteDb includes the **SqliteAdmin** console at `/sqliteadmin`. It is the full editor for SQLite files: list databases, browse tables and rows, edit and delete rows, see the schema, export, run any SQL, and see its own audit log and sessions.

Open it from a database's **Data** tab: **Open in the table browser** goes straight to that database, and **SQL console** to its SQL page. It uses the **same sign-in** as the portal, so there is no second login.

It shows every database made through the service, including those in folders. The service's own registry is not shown.

:::warning It works on the file directly
The table browser opens the SQLite file itself. It therefore ignores the service's **locks, size limits and keys**, and its SQL page is not subject to the data API's SQL guard. It is a tool for administrators, the way phpMyAdmin is for a MySQL server root. Do not give people access to it who should only see one database.
:::

You can switch it to look-only (`ConsoleReadOnly`), switch off its SQL page (`ConsoleAllowSql`), restrict it by address (`ConsoleAllowedIps`) or remove it (`ConsoleEnabled: false`). See [Security](../operations/security).

