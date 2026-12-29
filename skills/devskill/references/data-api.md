# APIs, data and background work

Follow the contract the project already has. Everything below is the default for a project without one.

## HTTP API

- Resources are plural nouns: `GET /orders/123/items`. Use a verb only for an action that is not create, read, update or delete: `POST /orders/123/cancel`.
- Let the status tell the truth: 200, 201 with a location, 204; 400 malformed, 401 not signed in, 403 not allowed, 404 missing (also for things the caller may not know exist), 409 conflict, 422 invalid values, 429 too many with `Retry-After`; 500 without internals.
- One error shape everywhere: a stable machine `code`, a human `message`, and per-field `details` for validation.
- Validate with one schema at the entrance, reject unknown fields that matter, and use the parsed result afterwards, not the raw body.
- Return chosen fields, never the whole row. New columns must not leak by default.
- Every list has a maximum page size enforced by the server. Cursor paging for feeds and large tables, page numbers for small admin lists. Sort by a unique column last, so rows do not repeat or vanish between pages.
- Changing a field's meaning, removing one or making an optional input required breaks clients. Add first, remove later.
- Anything a client may send twice (payment, order, webhook) needs an idempotency key or a unique constraint.

## Queries

- Parameters, always. Table, column and sort names cannot be parameters: map the input to a fixed list.
- Put ownership in the query itself: `WHERE id = ? AND account_id = ?`. A missing row is then a 404, and nobody can forget the second check.
- One query per item in a loop is the most common slowness. Join, batch or preload.
- Read-then-write is a race. Let one statement decide, and check the affected row count:

```sql
UPDATE wallets SET balance = balance - ? WHERE id = ? AND account_id = ? AND balance >= ?
```

- Uniqueness is a database constraint, not a prior `SELECT`.
- Index what is filtered, joined and sorted on real query patterns. Read the query plan before and after on data of realistic size.

## Migrations

- One change per migration, committed with the code that needs it. Never edit one that has already run somewhere shared.
- Old and new code run at the same time during a deploy, so each step must work with both: **expand** (add nullable column or new table), **write both**, **backfill** in small batches that can restart, **switch reads**, then **contract** (drop the old) in a later release.
- Separate schema changes from large data changes.
- PostgreSQL: `ADD COLUMN ... NOT NULL` with no default fails on a table that has rows. `CREATE INDEX` blocks writes; `CREATE INDEX CONCURRENTLY` does not, but cannot run inside a transaction. Even a fast `ALTER TABLE` waits for and then blocks others, so set a `lock_timeout`.
- Dropping or rewriting data needs a verified backup and the user's explicit go-ahead. State whether the step can be undone.

## Background jobs, queues, webhooks

- Assume at least once, late and out of order. Doing it twice must give the same result.
- Verify a webhook's signature on the raw body with a constant-time comparison, check the timestamp, store the event id, answer quickly and do the work after.
- Jobs carry ids, not whole records, and check permission and state again when they run: both may have changed.
- Give each job a timeout, a retry limit and a place where final failures are seen by a person.

## Caching

- The key contains everything the answer depends on: account, language, role, filters. A key without the account is a data leak.
- Say how each entry becomes invalid before adding the cache. Responses for one signed-in person are never stored in a shared cache.
