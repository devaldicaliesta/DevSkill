# Building securely

The rules for writing and reviewing code that handles auth, permissions, untrusted input, money, personal data or secrets. Platform and framework config is in `security-platform.md`; AI, agent, LLM and MCP code is in `security-ai.md`; reviewing a diff for security is in `security-review.md`; the severity scale is in `SKILL.md`.

## The one question

> Can someone reach data, money, an account or an action that is not theirs — right now, as an outsider or an ordinary logged-in user?

If yes, that is the defect. Walk the path an attacker's input takes, from where it enters to the thing it touches.

## Authorization

- **Check on every route and every object.** A request to act on a record proves the authenticated principal owns it or may act on it. Reading `/invoice/123` must check who owns invoice 123, not just that the caller is logged in. This is IDOR / broken object-level authorization, the most common serious bug.
- **The server decides.** Hiding a button, greying a field or filtering a list in the client is not authorization. The endpoint behind it must enforce the same rule.
- **A control must reach every path to the action.** If the main handler checks ownership, so must the redirect target, the retry, the fallback, the bulk/batch endpoint, the GraphQL resolver, the admin override, and the second form that reuses the first's result. Attackers take the path you forgot.
- **Validate at the action boundary.** Re-check identity, ownership and the value immediately before the side effect, even when an upstream prompt, schema or caller already validated it. The call site that performs the action is the only place the check is guaranteed to run.
- **Fail closed.** When identity, destination, ownership or containment cannot be proven before a side effect, stop — do not default to allow, to the first tenant, or to an empty but successful response.

## Irreversible and state-changing actions

Delete, publish, send, pay, refund, rotate a credential, change an email, grant a role. Before one runs, the real entry point must:

1. authorize the authenticated principal for **that exact operation and resource**, not just "is logged in";
2. require explicit confirmation or a valid, scoped, unexpired pre-approval — the actor cannot set its own approval flag;
3. be idempotent where a replay would double the effect (use a server-generated idempotency key).

## Input that reaches a sink

Map each untrusted value to where it lands, and neutralise it there:

| Sink | Rule |
| --- | --- |
| SQL / NoSQL query | Parameterize. Never build a query by string concatenation. Reject operator objects (`{"$ne":…}`) where a scalar is expected. |
| Shell / exec | Use an argv array, not a command string; place user values after `--`. Prefer a library call over a shell at all. |
| File path | Canonicalize, then check it stays within an allowlisted base. Reject `..`, absolute paths, symlinks, null bytes. |
| File upload | Decide the type from the file's **content** (magic bytes), not the client's MIME or extension — both are attacker-chosen. Cap the byte size and the pixel dimensions (a small file can decode to gigabytes: a pixel flood). For images, decode and re-encode, which drops metadata and trailing bytes, and store the re-encoded copy under a server-generated name, never the client's name or extension. |
| HTML / DOM | Escape on output; set a Content-Security-Policy; avoid `innerHTML`, `dangerouslySetInnerHTML`, `v-html` with user data. |
| Outbound URL (SSRF) | Allowlist destinations; resolve the host and block internal ranges and cloud metadata (`169.254.169.254`); re-check after every redirect, not just the first URL. Apply the same policy to PDF renderers, headless browsers and link previewers. |
| Deserialization / template | Never deserialize untrusted data into objects (pickle, native deserialize); never put user input into a server-side template string. |

## Tenancy and derived copies

- **Tenant in the key, not just the filter.** Put the tenant or owner id in cache keys, object-storage paths, unique constraints and every query's `WHERE`. A cache or constraint keyed only on a user-chosen id leaks across tenants.
- **Derived copies keep the permission.** A record's access rule must follow it into the search index, cache, export file, background job, notification, webhook payload and analytics event. Stale permissions in a derived copy — and a soft-deleted or unshared record still present there — are a quiet leak.
- **Export, import and restore are authz paths.** They often skip the checks the normal API enforces. Review them like any other read/write of the data.

## Enumeration and oracles

- Search, sort, filter, `count` and autocomplete can return or imply records the caller cannot read directly. Check authorization on the results, not just the query.
- Login, signup and password-reset must not reveal whether an account exists (same response, same timing). Reset tokens must be unguessable, single-use and short-lived, and bound to the account.
- Different error messages, status codes or response times for "exists but forbidden" vs "not found" are an oracle. Make them indistinguishable where it matters.

## Secrets and crypto

- No secret in source, logs, error messages, the client bundle or a published source map. On exposure, rotate — deleting the line leaves it in history.
- Do not invent crypto. Hash passwords with argon2 or bcrypt; use the platform CSPRNG for tokens; compare secrets in constant time; use vetted libraries for encryption.

## State that outlives its request

- Module-level variables, pooled connections, singletons and in-process caches can hold one user's data and serve it to the next request. Scope per-request state to the request.
- Serverless and long-lived workers reuse the same process across invocations and tenants: never stash a user's identity, token or data where the next invocation can read it.

## Business logic and gates

- Money: price and discount are decided server-side; cumulative refunds never exceed the captured amount; reject negative, zero and overflow quantities; guard balance changes against races (atomic update or lock, not read-then-write).
- Plan, quota and entitlement checks run on the server for every gated action, not once at page load.
- First-run and setup endpoints (create the first admin, seed config) must not stay open after setup, and must not race to let a second caller claim admin.
- Mode flags are not security: an unset `NODE_ENV`, a left-on debug route, a test bypass header, or a staging shortcut must not weaken production. Debug and introspection endpoints are off in prod.
