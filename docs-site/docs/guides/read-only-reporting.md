---
title: Give reports a read-only key
slug: /guides/read-only-reporting
---

# Give reports a read-only key

A reporting tool, a dashboard or an export job should never be able to change data. Give it a **read key**.

```bash
curl -X POST $BASE/admin/v1/databases/orders/keys \
  -H "Authorization: Bearer $ADMIN_TOKEN" -H "Content-Type: application/json" \
  -d '{"name":"dashboard","scope":"read","expiresInDays":365}'
```

Use the returned `secret` as the dashboard's token:

```bash
curl -X POST $BASE/v1/db/orders/query -H "Authorization: Bearer $KEY" -H "Content-Type: application/json" \
  -d '{"sql":"select customer, sum(total) from orders group by customer"}'
```

Anything that would change data answers `403 key_read_only`. This is enforced by opening the SQLite file **read-only** for that key, so it holds however the SQL is written.

## Good habits

- One key per tool, named after it, so you can see in the portal's **Developers** page which one is used and revoke it alone.
- Give a key an expiry when it is for a person or a short project.
- Check **Last used** now and then; revoke keys nobody uses.
- Page large reads yourself with `limit` and `offset` in the SQL, and check `truncated`.

