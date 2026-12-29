# Security while building

Use this when writing code. To judge existing code, use `security-review.md`. For framework settings, CI and cloud, use `security-platform.md`.

Contents: the question to ask, access control, injection, files and URLs, sign-in and sessions, crypto, money and workflow, secrets and privacy, browser, AI features, limits, when things fail, before finishing.

## The question to ask

For each value: **who controls it, and what can it reach?** Everything a client sends is controlled by the client, including hidden fields, cookies, headers, file names, ids, prices, roles and "already validated" JSON. So is stored data that a user once wrote, and the output of a language model.

Prefer the control that makes the mistake impossible (parameterised query, ownership inside the query, a framework's escaping) over the one that must be remembered every time.

## Access control

The most common serious defect in ordinary web apps, and the one scanners miss.

- Decide on the server, for every request, close to the data. Hidden buttons, client routes and disabled fields are display only.
- Two separate questions: may this person do this **action**, and may they do it to this **object**? Check both.
- Identity, account and role come from the verified session, never from the body, a query parameter or a header the client can set.
- Every id in the request is checked, including the second one: moving item A into folder B needs rights on A and on B.
- Bind only fields the caller may change. `update(req.body)` lets anyone set `role`, `ownerId` or `isPaid`.
- Compare siblings. If five routes check ownership and the sixth does not, the sixth is the hole. Look at: list, detail, update, delete, export, bulk, search, file download, websocket, GraphQL field, admin, old version, background job.
- New routes are denied until a rule allows them.

## Injection

| Data reaches | Do |
| --- | --- |
| SQL | Parameters. Fixed list for column, table and sort direction. ORM raw calls follow the same rule |
| NoSQL | Validate types first: a string field must not accept an object such as `{"$ne": null}` |
| Shell | Call the program with an argument array and no shell. Add `--` before user values so they cannot become options. Better: a library |
| HTML | The framework's automatic escaping. Raw HTML only through a maintained sanitiser, at the moment of output |
| Attribute, URL, script, CSS | Escaping HTML is not enough. Allow only `https:`, `http:`, `mailto:` in links; put data in JSON or data attributes, not inside a script |
| Template engine | User data is a variable, never part of the template source |
| Deserialiser | JSON with a schema. Never `pickle`, `unserialize`, native Java serialisation or an unsafe YAML loader on outside data |
| Mail, log, CSV, HTTP header | Reject line breaks. In CSV, neutralise cells starting with `=`, `+`, `-`, `@` |
| `eval`, dynamic import, property path | Do not. Map the input to a fixed list. Block `__proto__`, `constructor` and `prototype` in deep merges |

## Files and URLs

**Upload.** Check the size before reading it all, decide the type from content and not from the name or `Content-Type`, generate the stored name, and store outside the web root or in a private bucket. Re-encode images, which also removes location metadata. Serve user files from another domain, or with `Content-Disposition: attachment` and `X-Content-Type-Options: nosniff`. SVG and HTML can run scripts. Limit the unpacked size and the number of entries of archives, and reject entries that leave the target folder.

**Paths.** Look the file up by id. If a name is unavoidable: resolve it, resolve symlinks, then confirm it is still inside the allowed folder.

**Server fetches a URL from a user (link preview, webhook, import, PDF).** Allow a list of hosts where possible. Otherwise allow only http and https, resolve the name, refuse private, loopback, link-local and cloud metadata addresses (IPv4 and IPv6), connect to the address you checked, and repeat the check on every redirect. Set a timeout and a size limit.

**Redirects.** Accept a relative path or a listed host. `//evil.example` and `/\evil.example` are not relative.

## Sign-in and sessions

- Use the framework's or a proven provider's login. Hash passwords with Argon2id, scrypt or bcrypt.
- Session cookie: `HttpOnly`, `Secure`, `SameSite=Lax` or stricter. New session id after login and after a privilege change. Logout and password change end sessions on the server.
- Tokens in `localStorage` are readable by any script on the page. Prefer the cookie.
- JWT: fix the algorithm, verify signature, `exp`, `iss` and `aud`. The content is readable by anyone. Know how you will revoke it.
- Reset, invite and magic links: random, single use, short life, stored hashed, tied to one account and purpose. Give the same answer whether or not the account exists. Build the link from configuration, not from the `Host` header.
- Rate limit login, reset, one-time codes and anything that sends mail or SMS, per account and per address.
- OAuth: exact redirect addresses, `state`, PKCE. Link accounts by the provider's stable id, or by email only when the provider says it is verified.
- Ask again for the password or a second factor before changing email, password, payout details or deleting the account.

## Crypto

Use the platform's standard library or a high-level one. Random tokens come from the cryptographic generator, not `Math.random()` or a timestamp. Encrypt with an authenticated mode (AES-GCM, ChaCha20-Poly1305) and never reuse a nonce with a key. Compare secrets in constant time. Never disable TLS verification to make an error go away.

## Money and workflow

- The server computes price, discount, tax, total and stock from its own data.
- Try: negative, zero, fraction, huge, another currency, the same coupon twice, two requests at the same moment, a step called out of order, a refund after a refund.
- Limits and balances are enforced by one atomic statement or a lock (see `data-api.md`).
- Mark an order paid from the provider's verified webhook or a server-side lookup that matches amount, currency and order, never from the browser returning to a success page.
- Check the current state on every transition: only a `paid` order can ship.

## Secrets and privacy

- Secrets live in the environment or a secret manager and are missing from code, images, client bundles, URLs, logs and error messages. Fail at start when a required one is absent; no built-in fallback key.
- Anything with a public prefix (`NEXT_PUBLIC_`, `VITE_`, `EXPO_PUBLIC_`, `PUBLIC_`) is published to everyone.
- Collect the personal data the feature needs and no more. Keep it out of logs, analytics and URLs. Know how it is deleted, including copies in search, cache, exports and backups.

## Browser

- State-changing requests that rely on cookies need CSRF protection: the framework's token, or `SameSite` plus an `Origin` check. GET changes nothing.
- CORS: list exact origins. Reflecting any origin together with credentials gives every website access to the signed-in user's data. CORS is not authorization.
- `postMessage`: check `event.origin` on receipt, name the target origin on send.
- Send a Content-Security-Policy (nonces, no `unsafe-inline` for scripts), `frame-ancestors`, `nosniff`, a referrer policy, and HSTS once all hosts use HTTPS. Try a new policy in report-only mode first.

## AI features, agents and MCP tools

- Text from users, pages, documents, mail and tool results can contain instructions. No prompt wording reliably stops that, so limit **what the model can do**, not only what it is told.
- A tool runs with the rights of the signed-in user, checked in the tool's code with ids from the session. The model's arguments are untrusted input: validate them.
- Reading untrusted content, holding private data and being able to send data out is the dangerous combination. Remove one, or put a person's approval in front of the sending step.
- Require approval, showing the exact action and target, for sending, paying, deleting, publishing and permission changes.
- Treat output as untrusted: sanitise rendered Markdown and HTML, block remote images that carry data in their address, never run generated SQL or code outside a sandbox.
- Search indexes and memory filter by account and permission at query time.
- MCP server: authenticate remote access, enforce scopes on the server, verify the token was issued for this server, never pass the client's token on to another service. Tool descriptions from third parties can change: pin and review them.
- Cap tokens, steps, tool calls and cost per user.

## Limits

Set a maximum for everything a stranger can make large: body, upload, list, page size, string, regex input, GraphQL depth and batch, concurrent jobs, retries. Avoid nested repetition in regular expressions used on outside text.

## When things fail

The check fails, times out or the policy service is down: deny. No `catch` that continues as allowed, no default role that is powerful, no debug switch that skips login in a production build.

## Before finishing

1. As user B, try user A's id on each new or changed route.
2. Call it signed out, with a lower role, with an extra field, twice at once.
3. Send the wrong type, empty, huge and hostile text.
4. Read the response and logs: any field, stack trace or secret that should not be there?
5. Leave a test for the permission rule. It is the one that silently disappears in a refactor.
