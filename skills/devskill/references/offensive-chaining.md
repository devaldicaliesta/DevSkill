# Bug chaining — low to critical

For an authorized target (`SKILL.md` §2.8). How to turn a weak or informational finding into real impact by connecting it to another. Class detection is in `offensive-web.md` / `offensive-specialized.md`; scoring and write-up are in `offensive-triage.md`.

## The question

> Do these findings, combined, cross a trust boundary that none of them crosses alone?

A chain is worth building when: every link is real and reproducible, the chain ends in concrete impact (account takeover, mass PII read, funds moved, RCE, cross-tenant access), and no link needs an unlikely precondition. If a link is "maybe" or needs a victim to do something they never would, the chain breaks.

## Proven patterns

- **Open redirect → OAuth `redirect_uri` → auth-code theft → ATO.** The redirect is nothing alone; stealing the code makes it account takeover.
- **SSRF → cloud metadata → temporary credentials → source/secret buckets → deeper bugs.** The classic escalation; stop at proving the credential works, don't ransack.
- **IDOR + mass assignment → self-promote to admin.** Reach your own user object, then set the role field.
- **Subdomain takeover → OAuth redirect or cookie scope → ATO.** A dangling CNAME you can claim becomes a trusted origin.
- **JWT alg confusion → cross-tenant ATO.** Forge a token for another tenant's user.
- **File upload → stored XSS in an admin view → CSRF/action as admin → RCE.** Each step borrows the next actor's privilege.
- **Cache poisoning / deception → stored XSS or private-page serve → mass session theft.** One injection, every user affected.
- **XXE (often in SAML) → local file read → cloud keys → everything downstream.**
- **Self-XSS + CSRF → stored XSS on the victim.** CSRF delivers the payload the victim would never paste themselves.
- **Dependency confusion → build-agent RCE → deploy key → production.** Supply-chain to prod.

## Escalation ladders

- **XSS:** `alert(1)` → read session/CSRF token → perform a sensitive action as the victim → stored and affecting all users.
- **SSRF:** DNS callback → HTTP to an internal service with a response → cloud metadata → usable credentials.
- **IDOR:** read your own → read another user's → write/delete another user's → reach an admin object.
- **Auth flaw:** weak check → bypass for one account → bypass for any account → persistent takeover.

## Reporting a chain

- Prove it **end to end** from a clean session before you write it. A chain described but not demonstrated is not a chain.
- Report one impact path as **one** finding (with each link shown). Report truly independent bugs **separately** — different endpoints, different impact, usually different payouts (`offensive-triage.md`).
- Chaining raises severity because scope or privilege changes along the way; score the whole chain by its final impact, with the CVSS guidance in `offensive-triage.md`.
