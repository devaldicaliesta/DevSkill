# Writing code

Conventions for code you write, fix or refactor. Reviewing someone's code is `review.md`; security is `security.md`; the data and API layer is `data-api.md`; the build/verify order is in `SKILL.md` §3.

## Smallest complete change

Solve exactly what was asked, and solve it fully. "Complete" includes the callers the change breaks, the tests that now fail, and the types that no longer fit — not new features nobody asked for. Fix the shared function, not just the one caller named in the bug report. Mention unrelated problems in a line; do not fold them in.

## Reuse before you write

Before adding a helper, component, hook, util or constant, search the project for one that exists. Match the neighbouring code's style, the project's conventions and its design system. A second `formatCurrency` that rounds differently is a bug waiting to happen.

## Naming

Intention-revealing names. Verb-noun for functions (`fetchMarketData`, `isValidEmail`), descriptive nouns for values (`totalRevenue`, not `x`; `isAuthenticated`, not `flag`). A name that needs a comment to explain it is the wrong name.

## Immutability and state

Default to copies — spread objects and arrays, return new values — rather than mutating shared or passed-in state. Mutating a caller's object is a side effect that surprises the next reader.

## Error handling — never silent

- Handle errors; do not swallow them. An empty `catch`, or a `catch` that returns `[]`/`null`, turns a failure into a fake "no data" (`SKILL.md` §5).
- Fail loudly where a developer will see it; degrade gracefully where a user will. Either way the failure is visible somewhere — logged, surfaced, or thrown — not erased.
- Check the result of the thing that can fail (the `!response.ok`, the null return) before using it.

## Async

Run independent awaits in parallel (`Promise.all`), not in a sequence that waits for no reason. Handle rejections. Do not fire a promise and forget it where its failure matters.

## KISS, DRY, YAGNI

The simplest solution that works and reads clearly beats a clever one. Extract *real* duplication, not two lines that happen to look alike today. Do not build configurability, abstraction layers or options for a future that is not here.

## Comments

- At most one comment per logical block, and only where the code cannot say it itself. Explain **why**, not what the line plainly does.
- Delete commented-out code — the history keeps it.
- Flag (and in your own code, avoid) these smells:
  - a `shortcut:`/`hack`/`temporary` comment with no stated condition for doing it properly — a shortcut is acceptable only when it names what would trigger the real fix;
  - excuse comments ("in a real app we would validate this") that ship the un-done work;
  - vague `TODO`s with no owner and no trigger.
- To see the debt you have taken on, collect the markers: `git grep -nE '(#|//|/\*) ?shortcut:'`. A `shortcut:` that names no trigger is the one that rots silently — flag those first.

## Types and finish

Use real types; avoid `any` and unchecked casts where a precise type is available. Before you call it done, run the project's build, types, lint and tests in that order (`SKILL.md` §3), use the result the way a user would, and read your own diff once for debug output, dead code, unrelated edits and secrets.
