# Security review of your own code

How to review or audit code the user owns for security defects. What the defects *are* and how to fix them is in `security.md`, `security-ai.md` and `security-platform.md` — this file is the method. The severity scale and "a finding needs a concrete case" rule are in `SKILL.md`. Reviewing attacker-controlled targets is offensive work (`offensive.md`); this is the defensive, read-and-report side.

## Scope and baseline

- Review exactly what was asked: the diff on the branch, or the named surface. If it is a diff, the main job is what *this change* does to security.
- Classify every defect:
  - **Introduced** — this change created it. Report first.
  - **Reopened / exposed** — the code existed but this change reaches it, removes a guard, or makes it attacker-reachable. Report with how the change exposes it.
  - **Pre-existing** — already there, unrelated to the change. List separately and briefly; do not let it drown the review of the change.
- If the project has an owner-written threat model (what is in scope, what is explicitly *not* wanted, how a control is validated), read it first and let it steer weight. If it says a risk is accepted, note it rather than re-raising it.
- If there is a known-findings list or an issue tracker, do not re-report what is already tracked.

## Method

1. **Map the boundaries.** For the code under review, list `source → parser → validator → side effect` for each untrusted input (user input, model output, fetched content, tool results, inter-service messages). The high-value bugs sit where a boundary is missing.
2. **Walk the high-risk areas** against `security.md`: authorization on every route and object, controls reaching every path, action-boundary validation, input→sink, tenancy and derived copies, secrets, money and gates. For AI/agent/MCP code, walk `security-ai.md`. For config, CI, cloud and framework defaults, walk `security-platform.md`.
3. **Scan mechanically too, and read the result honestly.** `npm audit --audit-level=high` (or the language's equivalent) for known-vulnerable dependencies; a secret scanner for committed keys. `eslint-plugin-security` counts only if the project's ESLint config actually enables its rules — loading the plugin without turning a rule on scans nothing; check with `npx --no-install eslint --print-config <file>` and report the scan as "not run" if no `security/*` rule is on. Report a found secret by file, line and kind only, never its value (`SKILL.md` §2.3).

## Second check before you write a finding

For each candidate, try to **refute** it before you report it:

- **Confirmed** — you can state the exact input or situation and the exact wrong result, and no upstream guard stops it. Report it.
- **Refuted** — a guard you missed does stop it. Drop it (or note it as a near-miss if the guard is fragile).
- **Unclear** — you cannot tell from the code alone. Say so, say what you would run or read to decide, and give it the severity it would have *if* real, marked unconfirmed.

This second pass is what keeps a review from a wall of theoretical noise.

## Output

- Reviews change nothing. End in a report; edit only if the user then asks for fixes.
- Use the one severity scale from `SKILL.md`. Each finding: location (`path:line`), what is wrong, the concrete case, and the smallest fix (point to the defensive reference rather than re-deriving it). Number findings across the report.
- Lead with the introduced defects, worst first. Then reopened/exposed, then a short pre-existing list. End with what you checked and what you could not check, and why. Zero findings is a valid result — say what you covered.
