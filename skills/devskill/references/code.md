# Writing code

Goal: the least new code that solves the whole problem and reads as if the project's own team wrote it.

## Before writing

1. Read the function you will change and grep every caller.
2. List what the change must reach: callers, types, tests, fixtures, config, exports, docs that state the old behaviour.
3. Find one good neighbour that does something similar. Copy its structure: layers, naming, error style, file placement. Where two styles coexist, follow the one used by newer or more code and say which.
4. Ask what the change could break for people already using it: stored data, public responses, saved links.

## Take the first option that fully works

1. Does it need to exist? Leave out options and flexibility nobody asked for.
2. Does the project already have it?
3. Does the language, standard library, browser or database do it?
4. Does an installed dependency do it?
5. Is it one line a reader understands at a glance?
6. Otherwise write the minimum.

Add a new dependency only when writing it yourself would be large or dangerous (crypto, parsing hostile formats, time zones). Check that it is maintained, its licence fits, and the package name is exactly right.

Lazy about the solution, never about the change: a small diff that misses a caller is not small, it is unfinished.

**Never cut to save lines:** validation where outside data enters, errors that protect data, security checks, accessibility, or anything the user asked for.

## Shape

- Split by job, not by line count. A long function that does one thing in order is fine. A short one that fetches, decides and formats is not.
- An abstraction needs two real users today. Two similar blocks may stay; merge copies that must change together.
- Return early instead of nesting. Name things by what they mean in the business, with units where it matters (`timeoutMs`, `priceCents`).
- Mutate or copy the way the project does. Do not mutate arguments the caller still uses.
- Make wrong states hard to express: a status enum over three booleans, one options object over four positional flags.
- Money is integer minor units or a decimal type, never a float. Times are stored in UTC and shown in the user's zone. Compute "today" once, in the zone the business means.
- Moving or merging code keeps its validation and error handling.

## Errors

- Handle an error where something useful can be done. Otherwise let it travel up with its cause attached.
- Do not swallow: an empty `catch`, `.catch(() => [])`, or a default that hides a failure makes the next bug impossible to find. If ignoring is right, write why.
- Two audiences: the user gets what happened and what to do next; the log gets the context (operation, ids, cause) without secrets or personal data.
- Every network, file and database call needs a timeout and a failure path. Retry only what is safe to repeat, with a limit and growing delay.
- Work that must succeed together goes in one transaction. Call outside services after commit, or record the intent and process it later.
- Await or deliberately hand off every promise. A forgotten one loses its error.

## Comments

Code says what, comments say why. Keep comments for a constraint, a surprising choice, a workaround with its link, or a warning. One or two lines.

Delete: comments that restate the line, `// Step 1` narration, decorative dividers, end-of-block markers, "changed from X to Y" notes, apologies, emoji, commented-out code. Leave the author's existing comments alone unless your change makes them false.

A deliberate shortcut gets one line in this form, so it can be found later:

```
shortcut: <the limit>, <when to upgrade>
```

List them all with:

```bash
git grep --untracked -nE '(#|//|/\*|--) ?shortcut:'
```

## Tests

- New logic with a branch, loop, parser, money, permission or data write leaves at least one test that fails when that logic breaks. Trivial changes need none. Follow the project's coverage rule when it has one.
- Bug fix: write the failing test first, watch it fail for the reported reason, then fix.
- Test behaviour through the public entry, not private helpers or mock call counts. Try the values just below, on and just above each limit, and empty, one and many.
- A test you never saw fail proves little. For important logic, break the code once and check.
- Never weaken, skip or delete a test to get green. If the test is wrong, say why and fix it openly.

## Fixing bugs

1. Reproduce it, or state clearly that you could not.
2. Find the cause, not the place where it became visible. Check the shared function and its other callers.
3. Fix once at the source. Search for the same mistake elsewhere and report what you find.
4. Two failed attempts mean the theory is wrong. Go back to evidence: logs, a smaller case, the last working version.

## React and similar (only when the project uses them)

- Compute from props and state during render. An effect that copies one state into another is a bug waiting.
- Effects are for syncing with something outside the component, and they clean up after themselves. Guard against a slow old response overwriting a new one.
- Server data belongs in the project's data library, not a hand-made global store.
- State goes to the lowest place that needs it. Memoize after measuring.
- List keys are stable ids, not indexes, when items can move.
- Server Components never pass secrets or whole database rows to client ones: everything passed is visible in the browser.
