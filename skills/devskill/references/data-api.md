# Data and API layer

APIs, queries, schemas, migrations and background jobs — and the rule that a view shows only real data. Injection, authorization and tenancy are in `security.md`; how a data view renders its states is in `ui-quality.md`; error-swallowing is in `code.md`.

## Real data only

A dashboard, report, table or chart shows what the source actually returns — nothing invented. No made-up rows, totals, deltas, trends, percentages or "recent activity". Read the real data first (open the file, call the endpoint, look at the schema) and build the view to the shape it actually has. If the source is empty or missing, show an honest empty or error state (`ui-quality.md`), never fabricated numbers to fill the space. This is `SKILL.md` §2.4 applied to data.

## Build to the real shape

Before writing code against data, look at the actual field names, types and nullability — do not assume a field exists or is always present. A column that is sometimes null, a date that is a string, an id that is a number in one place and a string in another: find out before, not in production.

## API design

- Consistent resource shapes and predictable status codes; an error returns an error status, not `200` with an error body.
- Validate input at the boundary (`security.md`) and reject what does not fit, with a message that says why.
- Paginate lists; do not return unbounded result sets.
- Return the fields the client needs, not the whole row — over-fetching leaks fields (internal flags, other users' data, PII) that were never meant to ship.
- Surface failures as real errors the caller can handle; never catch a failed query and return an empty list (`code.md`).

## Migrations

- Reversible where possible; write the down path. Destructive or data-losing migrations get a backup and explicit confirmation first (irreversible-action rule, `security.md`).
- Backfill large changes in batches; make the migration safe to re-run and safe if it stops halfway.
- Test on a copy of real-shaped data before running against production.

## Background jobs and queries

- Jobs are idempotent: a retry must not double the effect (send twice, charge twice). Carry the tenant/owner context so the job enforces the same access rules as the API (`security.md` derived copies).
- Parameterize every query (`security.md`); index the columns you filter and sort on; watch for N+1 queries behind an innocent-looking loop.
