---
title: Errors
slug: /api/errors
---

# Errors

An error is `application/problem+json` with `type`, `title`, `status` and `detail`. **Match on `type`**; it does not change. The `title` and `detail` are for people.

| type | Status | Meaning |
|---|---|---|
| `unauthorized` | 401 | The token is missing, wrong, for another database, revoked or expired. The same answer is given whether the database exists or not. |
| `invalid_json` | 400 | The request body is not valid JSON. |
| `invalid_id` | 400 | The database name is not allowed (2 to 63 lowercase letters, digits or underscores, starting with a letter). |
| `invalid_folder` | 400 | The folder name is not allowed (one level; lowercase letters, digits, underscores, hyphens; starting with a letter). |
| `invalid_limit` | 400 | The size limit is not between 1 and 100000 MB. |
| `invalid_key_name` | 400 | A key needs a name of 1 to 60 characters. |
| `invalid_scope` | 400 | A key's scope is `read` or `write`. |
| `invalid_expiry` | 400 | An admin token or key can last 1 to 3650 days; leave the expiry out for none. |
| `too_many_keys` | 409 | A database can have at most 50 keys. |
| `invalid_token_name` | 400 | An admin token needs a name of 1 to 60 characters. |
| `too_many_admin_tokens` | 409 | There can be at most 20 admin tokens. |
| `admin_token_from_configuration` | 409 | That admin token comes from the app configuration, so it cannot be changed or revoked here. |
| `database_exists` | 409 | A database with that name already exists (names are used once across all folders). |
| `file_exists` | 409 | A file for that name already exists on disk. |
| `not_found` | 404 | The database, key or table does not exist. |
| `database_locked` | 423 | An administrator locked the database. |
| `sql_not_allowed` | 400 | More than one statement, or `ATTACH`, `DETACH`, `PRAGMA`, `VACUUM` or loading an extension. |
| `sql_error` | 400 | SQLite refused the statement. The detail has SQLite's message. In a batch nothing is applied. |
| `sql_too_long` | 400 | The statement is longer than the limit. |
| `no_statements` | 400 | A batch needs at least one statement. |
| `too_many_statements` | 400 | A batch has more statements than the limit. |
| `invalid_args` | 400 | An argument must be text, a number, true, false, null, or `{ "blob": "<base64>" }`. |
| `key_read_only` | 403 | The key can only read, and the statement tried to change data. |
| `query_timeout` | 408 | The call ran longer than the time limit and was stopped. |
| `database_full` | 413 | The database reached its size limit. |
| `database_busy` | 503 | Another write held the database for too long. Try again. |
| `busy` | 503 | The service is running its maximum number of queries. Try again. |
| `database_missing` | 500 | The registry knows the database but its file is gone. |
| `database_in_use` | 409 | A delete was refused because something still has the file open. Nothing was deleted. Try `?force=true`, or close the program that holds it. |

## Errors from the portal

The portal uses its own calls under `/sqlitedb/portal-api`. You see these only in the portal, or if you call those directly:

| type | Status | Meaning |
|---|---|---|
| `wrong_code` | 400 | The setup code is not right. |
| `too_many_attempts` | 429 | Five wrong setup codes from this address in 15 minutes. |
| `already_set_up` | 409 | Setup is done; sign in instead. |
| `invalid_user`, `weak_password`, `password_mismatch` | 400 | The chosen user name or password does not meet the rules. |
| `confirm_name` | 400 | A delete needs the database name typed exactly. |
| `read_only` | 400 | The console is read-only (`ConsoleReadOnly`). |
| `sql_off` | 400 | The SQL page is switched off (`ConsoleAllowSql`). |
| `missing_header` | 400 | A change must come from the portal page itself. |

## What to do

- **401** is a configuration problem: check the token, the database name in the address and that the key has not expired.
- **503** (`database_busy`, `busy`) means try again shortly; back off a little.
- **400 `sql_error`** is a mistake in your SQL, not in the service.

