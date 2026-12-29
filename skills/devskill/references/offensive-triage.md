# Triage, scoring and reporting

For an authorized target (`SKILL.md` §2.8). Run every offensive finding through this before writing a word. One wrong answer kills the finding — a rejected report costs more than a missed bug. This file is the canonical home for the never-submit list and the CVSS scale.

## The gate (ask in order; one NO = stop)

1. **Can an attacker use this right now, as an exact request?** Write it: setup (own account / another user's id / no account), the exact method + URL + headers + body, the exact data read/changed/deleted, the real-world consequence, and the cost (time, money). If you cannot write the request, kill it.
2. **Is the impact on the program's accepted list?** If it maps to a listed exclusion, kill it.
3. **Is the root cause in an in-scope asset?** Not staging/internal (unless in scope), not a third-party service the target merely uses.
4. **Does it need privileged access the attacker cannot realistically get?** "Admin can do X" is a centralization risk, not a bug — kill it. "A non-admin can do what only admin should" is valid.
5. **Is it already known or by design?** Check disclosed reports, changelog, issues, API docs. If acknowledged or documented behaviour, kill it.
6. **Can you prove impact beyond "technically possible"?** Real data in the response, an internal service reached, a forged token accepted — not a 200 and not `alert(1)`. If only "technically possible", downgrade, don't claim.
7. **Is it a known-invalid class without a chain?** If it is on the never-submit list below and you have no chain, kill it.

**Identity check (auth findings).** Record: which session/identity found it; does it repro with no auth; does it repro under the other identity; does a logged-out/expired session still get the data. Blank answers auto-fail an auth finding — this is the top reason "confirmed IDOR" comes back rejected (you only tested your own data).

## Never submit standalone

These are rejected on their own; chain them or drop them. (This is the canonical list; `offensive-web.md` points here.)

Missing security headers (CSP/HSTS/X-Frame-Options) · missing SPF/DKIM/DMARC · GraphQL introspection alone · banner/version disclosure with no working exploit · clickjacking on a non-sensitive page · tabnabbing · CSV injection with no code execution shown · CORS wildcard `*` with no credentialed-read PoC · logout CSRF · self-XSS · open redirect alone · SSRF DNS-callback only · host-header injection with no reset-poisoning PoC · rate limit on a non-critical form · session not invalidated on logout · internal IP in an error · mixed content · weak TLS ciphers · missing HttpOnly/Secure flags alone · autocomplete on password fields.

## Conditionally valid — chain required

Open redirect → OAuth code theft = ATO. Clickjacking + sensitive action = Medium. CORS wildcard + credentialed PII exfil = High. CSRF + sensitive action = High. Rate-limit bypass + OTP/reset brute force = Medium/High. SSRF DNS-only + internal data = Medium. Host-header injection + reset email uses it = High. Self-XSS + CSRF = Medium. Subdomain takeover + OAuth redirect = Critical. Build the chain first (`offensive-chaining.md`), prove it, then report.

## CVSS (the offensive scale)

Programs require CVSS, so offensive reports use it — not the review scale in `SKILL.md`. Score 3.1 by default; use 4.0 if the program asks.

Metric quick picks: exploitable over the internet → AV:N · no special timing → AC:L · free account needed → PR:L · no login → PR:N · admin needed → PR:H · no victim action → UI:N · victim must click → UI:R · reads all/some data → C:H/C:L · modifies data → I:H · crashes service → A:H · affects browser/OS/cloud beyond the app → S:C.

Common scores: IDOR read PII (auth) 6.5 Medium · IDOR write/delete any user 7.5 High · auth bypass → admin 9.8 Critical · stored XSS → cookie theft 8.8 High · SQLi → data read 8.6 High · SSRF → cloud metadata 9.1 Critical · race → double-spend 7.5 High · JWT alg:none 9.1 Critical. Score the whole chain by its final impact. Don't overclaim (triagers trust you less each time) or underclaim (you leave money and understate risk).

## Report

- **Title:** `[Class] in [endpoint] allows [actor] to [impact]`.
- **Impact first.** Sentence one: what the attacker can do. Then how (endpoint, parameter, method), then numbered steps to reproduce with the exact HTTP request, then impact (one quantified paragraph), then the fix in one or two sentences — cite the defensive reference (`security.md` / `security-platform.md` / `security-ai.md`).
- **Proof of concept, always.** IDOR → the victim's actual data (two accounts). XSS → session/token access. SSRF → the internal response. SQLi → the real row. A status code is not proof.
- **Human tone, under ~600 words.** Never "could potentially", "may allow", "might be possible". Write "an attacker can [exact action] by [exact method]". If you cannot write it concretely, you do not have the bug yet.
- **Platform shape:** HackerOne — impact → CVSS → steps → impact → fix. Bugcrowd — VRT category in the title → description → expected vs actual → severity justification. Intigriti — CVSS prominent → clear steps → business impact. Immunefi — root cause in code → runnable PoC → quantified $ impact.

## Before you submit

Reproduce from a clean session. For IDOR, show account A's token reading account B's data. Confirm the data is not already public (open it logged-out). Keep independent bugs in separate reports.
