---
title: Developers page and keys
slug: /portal/developers
---

# Developers page and keys

## Developer keys

A database starts with one **main token**. For real use, give each application its own **key**.

| | Read key | Read-write key |
|---|---|---|
| Can `select` | yes | yes |
| Can insert, update, delete, create | **no** (the file is opened read-only for it) | yes |
| Good for | reports, exports, dashboards | the service that owns the data |

A key has a **name** (what or who it is for), an optional **expiry** (1 to 3650 days), and shows when it was **last used**. A database can have up to 50 keys. Each key can be **regenerated** (a new secret; the old one stops at once; the id, name and access stay) or **revoked** (ends it at once). Both leave the other keys and the main token working. Deleting the database removes its keys.

Make one in the portal (a database, **Connect**, **Developer keys**) or with the API:

```bash
curl -X POST $BASE/admin/v1/databases/orders/keys \
  -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
  -d '{"name":"reporting","scope":"read","expiresInDays":90}'
```

The answer has the key's `secret`, shown once.

## The Developers page

The **Developers** screen is the administrator's view of the integration side:

- **Connect your code.** Base address, admin API address, data API address, and links to the documentation, the Swagger page and the OpenAPI file.
- **Admin tokens.** A table of every admin token: its name, when it was made, when it was last used and when it expires, with **Regenerate** and **Revoke** buttons, and a form to **make** another. See below.
- **Developer keys across all databases.** One table: database, key name, access, last used, expiry, and a revoke button. Use it to spot keys nobody uses.
- **Every action as an API call.** Twenty-one calls with a **Copy curl** button each. Put your admin token in `$ADMIN_TOKEN` and run them.

## Admin tokens

An **admin token** (`sla_…`) opens the [admin API](../api/admin-api). Make **one per script or service** (for example *DbManagement* and *nightly script*), so each can be changed without touching the others.

| Action | What happens |
|---|---|
| **Make an admin token** | Give it a name and, if you like, an expiry. The secret is shown **once**. Up to 20. |
| **Regenerate** | The token gets a **new secret**. The old secret stops working **at once**; the name and id stay, so you only update the place that uses it. Asks "are you sure" on the row. |
| **Revoke** | The token ends for good, at once. Asks "are you sure" on the row. |

Each row shows when the token was **last used**, so you can spot ones nobody uses. A token that comes from the app configuration (`SqLiteDb:AdminToken`) is listed but can only be changed in the configuration.

You can always make a new token here while signed in, so revoking or losing one never locks you out. The same actions are API calls (`POST /admin/v1/admin-tokens`, `…/{id}/regenerate`, `DELETE …/{id}`); a script can rotate its own token with `POST /admin/v1/token`. The activity log says which token did what, never a secret.
