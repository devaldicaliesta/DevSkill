# Reviewing code

Reviewing a diff or a piece of code for correctness and quality, before a merge. Security review has its own method in `security-review.md`; the severity scale and "a finding needs a concrete case" rule are in `SKILL.md`. A review ends in a report and changes nothing (`SKILL.md` §2.6) — edit only if the user then asks for fixes.

## What to look at, in order

1. **Correctness.** Does the change do what it claims, for the real inputs? Wrong results and broken main flows come first.
2. **Completeness.** Does it reach everywhere it must — the other callers of a changed function, the tests that should have changed, the edge cases (empty, one, many, long, null)? A fix that repairs the reported caller and leaves the shared function broken is incomplete.
3. **Silent failures.** Swallowed errors, an empty `catch`, a `catch` returning `[]`/`null`, a failure that looks like "no data". Hunt these specifically — they hide.
4. **Quality.** A new helper/component/constant the project already has; unclear names; needless complexity; dead or commented-out code (`code.md`).
5. **Polish.** Small cleanups, last.

## Each finding

Location (`path:line`), what is wrong, **a concrete case** (the input or situation that produces the wrong result), the **consequence if it ships** ("if we skip this, a user with no orders sees an error page"), and the smallest fix — proposed, not applied. Score it on the `SKILL.md` scale. No concrete case, no finding. Number findings across the report.

## Depth

Default to a **full** review: blocking bugs plus quality. The user can ask for **lite** (only what must not merge) or **ultra** (exhaustive, including minor polish). Match the depth to what they asked for; do not bury a Critical under twenty nits.

## Answer the actual question

If the user asked "is this safe to merge?", "will this scale?", "did I miss a case?" — answer it in a sentence at the top, then support it with the findings. A list of findings that never answers the question is half a review. Zero findings is a valid answer: say what you checked and give the verdict.
