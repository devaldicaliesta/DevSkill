# Security review and audit

For code the user owns or is allowed to test. Reading and local tests with dummy data only: no requests to live systems, no real user data, no attack on third parties. If the target is not the user's own, ask about permission first.

## Choose the size

| Request | Do |
| --- | --- |
| Question about one piece of code | Answer it with the relevant part of `security.md` |
| A diff, branch or PR | **Change review** |
| "Audit the project" | **Audit**, risk first |

Tell the user what you covered. A partial audit presented as complete is worse than none.

## Change review

1. **Removed lines first.** Deleted or loosened checks, validation, filters, tests and config are easy to miss because the new code looks clean.
2. For each added or changed line, ask what outside value reaches it and what it can do.
3. Find the callers and the siblings of what changed. Does every other path to the same effect still have the same check?
4. A changed default, dependency, workflow, permission or migration counts as code.
5. Separate what this change introduces from what was already there. Report old problems apart.

## Audit

1. **Map** (short): what is worth protecting, who the actors are (visitor, user, other account, admin, partner, CI contributor), every entry point, and where trust changes. Read the project's own threat model when there is one.
2. **List** entry points in a table with authentication, authorization and owner check per row. Empty cells are the first leads.
3. **Follow the risk**: access control and account separation, then injection and files, sign-in, money, secrets, AI features, then platform config (`security-platform.md`).
4. **Look for absence.** Searching for dangerous functions finds what is there. Missing checks are found by comparing siblings, and by asking what must be true for this line to be safe and where that is enforced.
5. **Chain.** Two small weaknesses may make one serious path. Report the chain only when each step is shown.

Useful starting points; adapt to the stack:

```bash
git grep -nIE 'dangerouslySetInnerHTML|innerHTML|v-html|\{!!|\|\s*safe|html_safe|eval\(|new Function|child_process|shell=True|os\.system|pickle\.loads|yaml\.load\(|unserialize\(|verify=False|rejectUnauthorized'
```

Secrets, printing only the place and never the value:

```bash
git grep --untracked -nIE -e 'AKIA[0-9A-Z]{16}' -e 'gh[pousr]_[A-Za-z0-9]{36}' -e 'github_pat_[A-Za-z0-9_]{40}' -e 'sk-[A-Za-z0-9_-]{24}' -e '[rs]k_live_[A-Za-z0-9]{16}' -e 'xox[abprs]-[A-Za-z0-9-]{10}' -e 'AIza[0-9A-Za-z_-]{35}' -e 'BEGIN [A-Z ]*PRIVATE KEY' | cut -d: -f1,2
```

Files that should not be committed:

```bash
git ls-files | grep -E '(^|/)(\.env(\..+)?|.*\.(pem|key|p12|pfx)|id_(rsa|ed25519)|service-account.*\.json)$' | grep -vE '\.(example|sample|template)$'
```

These patterns catch common formats, not every secret. If a scanner such as gitleaks or the package manager's audit command is available, run it as well and check its results by hand.

## Keep or drop

Keep a candidate only when you can name all five:

1. the attacker (which role, not "someone")
2. the input they control
3. the path from that input to the damage, with `path:line` for each step
4. the control that is missing or wrong
5. what they gain that they could not already do

Drop it when a line you can point to already stops it; when only someone already trusted for that result can trigger it; or when the attacker gains nothing new. Write down the deciding line.

A comment or ticket saying "known issue" is not a reason to drop. Report it and mention the ticket.

If a step depends on something you cannot see (cloud settings, a proxy, a private package), report it as **needs checking**, with the exact fact and how the owner can check it. Do not guess either way.

## Try to disprove each finding

Do this as a separate pass, after a break from the first one. Re-read the code from the entrance to the damage and answer in one sentence each: who really supplies this value, what they can already do, what the defect adds, whose data is reached, what must be true first. Then decide: **confirmed**, **weakness** (real, but needs another defect), **needs checking**, or **drop**.

Where a harmless local test can settle it, write one: two dummy accounts, one request, expected 404. Stop at the smallest proof.

## Usually not worth reporting

Alone, without a shown path to harm: a missing header, a version banner, a cookie flag on a cookie with no secret in it, missing rate limit on a harmless page, an outdated package whose vulnerable function is never called, a public key that is meant to be public, self-inflicted effects, "could be stronger" advice where a working control exists. Group real hardening advice in one short list at the end, marked as such.

## Confidence

- **High**: every step read or tested.
- **Medium**: one step inferred from a documented framework default. Name it.
- **Low**: goes under "needs checking", not in the findings.

## Report

```
Scope: what was reviewed, at which commit, what was left out
Result: N findings (critical, high, medium, low). One sentence on the worst.

1. [High] Any user can read another customer's invoice (src/api/invoice.ts:42)
   Attacker and case: signed-in user requests /invoices/<another id> and gets the PDF
   Path: route invoice.ts:38 -> findInvoice(id) db.ts:17, no account filter
   Fix: add the session's account_id to the query, as orders.ts:51 already does
   Confidence: high

Needs checking: fact, where to look, what it would mean
Hardening: short list, optional
Checked and fine: the areas read that held up
```

Severity follows the scale in `SKILL.md`. Give the smallest fix that closes the hole at its source, and the test that keeps it closed. For a leaked secret the first step is always rotation.
