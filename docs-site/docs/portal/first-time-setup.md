---
title: First-time setup
slug: /portal/first-time-setup
---

# First-time setup

The portal is closed until someone has chosen the user and password. You do it once, in the browser.

## What happens

1. On the first start, with no console password in the configuration, the service writes a **one-time setup code** to `setup-code.txt` in the data folder and to the log. Only a hash of it is kept.
2. Open `/sqlitedb/portal`. The page says **Set up SqLiteDb**.
3. Enter the code, a **user name** (3 to 32 letters, digits, dots, dashes or underscores) and a **password** (at least 12 characters, twice).
4. When you finish, the first **admin token** (named *Setup*) is made and shown **once** on screen. Copy it. If an admin token is set in the configuration (`SqLiteDb:AdminToken`), none is made: that one is used.
5. The code file is deleted and setup cannot be run again. You sign in with the user and password you chose.

## Protection

- Until setup is done nobody can sign in, and no admin token exists yet, so the admin API refuses every call (unless an admin token is set in the configuration).
- Five wrong codes lock setup for that address for 15 minutes.
- Setup is only reachable from the allowed addresses (this machine by default).
- Nothing secret is written to a file in this flow.

## Setting it up from configuration instead

If you set `SqLiteDb:ConsolePassword`, there is no setup step: that password is used (with `SqLiteDb:ConsoleUsername`, default `admin`). If you also set `SqLiteDb:AdminToken`, that is the admin token. If you set a console password but no admin token, an admin token is made on first start and written once to `admin-token.txt`, because there is no screen to show it on.

## If you lose something

| Lost | What to do |
|---|---|
| An admin token | Sign in to the portal, open **Developers**, and **regenerate** it (a new secret, the old one stops at once) or make another and revoke the lost one. |
| The password | Stop the app and run setup again: see [Troubleshooting](../operations/troubleshooting#i-forgot-the-portal-password-or-want-to-run-setup-again). Databases, keys and tokens are kept. |
| A database token | Open the database, then **Connect**, and make a new token. |

