# Web and API vulnerability classes

For an authorized target (`SKILL.md` §2.8). Each class: how to find it and how to **prove impact** — the minimal, non-destructive evidence that it is real. Payloads and filter bypasses are in `offensive-payloads.md`; GraphQL, CI/CD, cloud, MCP and LLM are in `offensive-specialized.md`; the fix for each is in `security.md` / `security-platform.md` — cite it, don't re-derive it. Every candidate goes through `offensive-triage.md` before write-up.

## Access control — the bread and butter

- **IDOR / BOLA.** Find an endpoint that acts on an object by id (`/api/orders/123`, a `userId` field, a filename, a GUID in a body). As account A, send account B's id. **Proof:** B's actual private data in the response, or B's record changed — shown with two accounts, not a 200 on your own data. Test read, update and delete; test write-IDOR even where read is scoped.
- **Broken function-level / privilege escalation.** Call an admin or higher-role endpoint as a low-privilege user; try the mutation that sets a role or plan; try endpoints only the UI shows to admins. **Proof:** the privileged action completes as the low-priv user. "Admin can do X" is not a bug; "a normal user can do what only admin should" is.
- **Unauthenticated access.** Replay an authenticated request with no session. **Proof:** it still returns the data. (If it only works with no auth, it is "missing auth", not IDOR — different class, different severity.)

## Injection and input→sink

| Class | Detect | Proof of impact |
| --- | --- | --- |
| **SQLi** | Error on a quote; boolean and time-based differences on a parameter | Read one row of real data you should not see, or a provable time delay — read-only, never dump the table or write |
| **NoSQLi** | Operator object where a scalar is expected (`{"$ne":null}`) in login/filter | Auth bypass or a record returned that should be filtered |
| **XSS (reflected/stored/DOM)** | Input reflected into HTML/JS/attribute/sink unescaped | Script runs in the victim's origin — show session/CSRF-token access or an action as the victim, not just `alert(1)`. Self-XSS alone is not a finding |
| **SSTI** | `{{7*7}}`/`${7*7}`/`#{7*7}` style markers evaluate | Read a server-side value; stop before RCE unless scope invites it, then prove minimally |
| **Command injection** | Shell metacharacters change behaviour or cause an out-of-band callback | A controlled, harmless command result or OOB hit — never destructive |
| **SSRF** | A parameter fetches a URL (webhook, preview, import, PDF, avatar-from-url) | Reach an internal service or cloud metadata and return its content; a DNS-only ping is not enough |
| **XXE** | XML input with external entities enabled | Read a local file or cause an OOB request |

## Logic, race and money

- **Business logic.** Skip a workflow step, replay a one-time action, reorder steps, send a negative or zero quantity, apply a coupon twice. **Proof:** the business rule is broken (free item, skipped payment, state that should be impossible).
- **Race conditions (TOCTOU).** Fire the same request many times in parallel at a check-then-act flow (redeem, withdraw, apply credit, accept invite). **Proof:** the effect happens more times than allowed (double-spend, balance below zero). Use the smallest amounts; never drain real balances.

## Authentication and tokens

- **Account takeover paths.** Password-reset host-header poisoning (reset link points at your host), reset token in the referrer, weak/guessable or non-expiring tokens, email change without re-auth. **Proof:** you take over account B with a reset you triggered — against your own second account, never a real user's.
- **MFA/2FA bypass.** OTP with no rate limit, OTP not invalidated after use, skipping the `/mfa` step and hitting `/dashboard` with a pre-MFA cookie, response manipulation (`"mfa":false`→`true`). **Proof:** you reach the post-MFA state without a valid second factor.
- **JWT.** `alg:none`, RS256→HS256 confusion (sign with the public key as HMAC secret), weak secret, unverified signature, missing expiry. **Proof:** a forged token the server accepts for a different or higher-privileged user.

## API and HTTP layer

- **Mass assignment.** Add fields the client should not control (`isAdmin`, `role`, `balance`, `verified`) to a create/update body. **Proof:** the privileged field is accepted and takes effect.
- **CORS.** A reflected arbitrary `Origin` with `Access-Control-Allow-Credentials: true`. **Proof:** a cross-origin page reads the victim's credentialed response. A wildcard `*` alone (which blocks credentials) is not it.
- **Prototype pollution.** `__proto__`/`constructor.prototype` keys in JSON merged into objects. **Proof:** a polluted property changes server behaviour (and chain it, per `offensive-chaining.md`).
- **Request smuggling, cache poisoning, cache deception.** CL.TE/TE.CL desync; unkeyed header reflected and cached; a private page served for a `…/x.css`-style path. **Proof:** another user receives your injected content, or you receive theirs. High effort — reserve for targets that reward it.

## What not to submit standalone

A set of classes (self-XSS, open redirect alone, DNS-only SSRF, logout CSRF, missing headers, and more) pass a gut-check but come back rejected on their own. The canonical never-submit list is in `offensive-triage.md`; either chain them (`offensive-chaining.md`) or drop them.
