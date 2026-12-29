# Authorized offensive security — methodology

Open this only after the target passes the authorization gate in `SKILL.md` §2.8. This is the hunting workflow: how to move, where to look, and when to stop. Vulnerability classes are in `offensive-web.md` and `offensive-specialized.md`; turning a lead into impact is in `offensive-chaining.md`; deciding if it is real and writing it up is in `offensive-triage.md`; payloads are in `offensive-payloads.md`.

## Before the first request

Read the program's scope in full: in-scope assets, out-of-scope exclusions, excluded bug classes ("we do not pay for X"), and the safe-harbor clause. One request to an out-of-scope asset, or to a third-party service the target merely uses, can end the engagement. If scope is unclear, stop and ask (§2.8).

You are an **authorized tester**, optimizing for real, demonstrable impact — not theoretical misconfigurations or compliance notes. The hard limits from §2.8 hold throughout: no denial-of-service, no exfiltration of real users' data beyond the minimum a PoC needs, no social engineering of real people, no persistence, no destruction.

## The only question

> Can an attacker do this **right now**, against a real user or the business, causing real harm?

If no — stop, do not write it up, move on. "Could theoretically…", "wrong but no impact", "needs three unlikely preconditions at once", dead code, and DNS-only callbacks are not findings.

## The five phases (non-linear)

Move between these freely; a finding in one phase sends you back to another.

1. **Recon** — map the authorized attack surface: in-scope hosts, endpoints, parameters, JS bundles (for routes and leaked secrets), auth and account flows, roles, and any API schema. Use automation for recon only (enumeration, crawling, known-CVE scanning); it finds duplicates, not unique bugs. Never let a scanner stray out of scope.
2. **Map and analyze** — learn the roles and trust boundaries: where money, personal data, admin actions and tenant lines live. Think about where the developers likely cut a corner (a new feature, a bulk endpoint, a second code path, an export, an admin override).
3. **Discover** — test the highest-impact surface first. Manual testing finds the logic and access-control bugs that pay; see `offensive-web.md` / `offensive-specialized.md` for the classes.
4. **Prove and escalate** — reproduce it, prove real impact (not a status code), and push a weak finding up the ladder in `offensive-chaining.md`.
5. **Validate and report** — run it through the gate in `offensive-triage.md`, then write it up.

## Kill fast

Give a surface about five minutes. Move on when you see: everything behind a WAF returning 403 with no bypass, static pages with no API or interactivity, no endpoints with object ids, no interesting JS, a scanner returning nothing medium-or-higher. A minute on a dead lead is a minute not on a real one.

## Session discipline

- Keep **two test accounts**: A (attacker) and B (victim). Cross-account access is what separates a real IDOR from "I read my own data".
- Log what you tried per surface, and under which identity, so a finding can be replayed and so you can answer "did this work logged-out / as the other user?".
- Note the identity each finding was made under (anonymous, user A, user B, API key). The most common reason a "confirmed" finding comes back rejected is that it was only ever tested against your own data.
- Time-box: rotate surfaces instead of sinking an hour into one dead end.

## When you find something

The defensive fix lives in the matching reference (`security.md`, `security-ai.md`, `security-platform.md`); cite it in the report rather than inventing a fix. Then take the finding to `offensive-triage.md` before writing a word of the report.
