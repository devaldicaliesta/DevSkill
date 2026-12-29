# Code review

Review like the person who will be called when it breaks. A report, not an edit, unless the user asks for fixes.

## 1. Understand

- Target: what the user named. Otherwise the uncommitted changes, otherwise the last commit.
- Read the diff, then the code around it: callers of each changed function, what it calls, its tests.
- Say in two sentences what the change does. If the description claims something else, that is the first finding.
- Find the expected load in the repository (one person with a script, or many users at once) and judge against that.

## 2. Look, in this order

1. **Correct.** Wrong result, crash, missed case: empty, zero, last item, duplicate, rounding, time zone, null. Try the values around each limit. Did a changed signature, return value or default break a caller outside the diff? Was the cause fixed, or one symptom?
2. **Safe.** Anything in `security.md` that this change touches. Lines that were **removed**: checks, validation, tests. Data loss: wrong order of writes, no transaction, migration that cannot be undone.
3. **Fails visibly.** Swallowed errors, a fallback that hides failure, missing timeout, a promise nobody awaits.
4. **Holds under load.** Check-then-write races, a query per item, lists that only grow, work repeated by each process.
5. **Tested.** Risky new logic without a test that would fail if it broke. Tests that pass whatever the code does.
6. **UI**, if it changed: states, keyboard, small screen, dead controls (`ui-quality.md`).
7. **Lean.** Code that should not exist: dead code, unused options, a helper the project already has, a dependency for a few lines, an abstraction with one user, near-copies that must change together.

## 3. Check before reporting

For each finding, before you write it down:

- Can I point to the exact line?
- Can I give an input or situation and the wrong result it produces?
- Did I read the surrounding code that might already handle it?
- Would the author of this code agree it is a problem worth fixing?

Critical and High need proof: a run, a test, or a traced path. If something matters but cannot be proven, put it under "Not checked".

Commonly wrong, so look twice: a "missing" null check where the type or caller guarantees a value; "missing" validation done by middleware or a schema; a "race" in code that runs once; "unhandled" errors that a framework handler catches; magic numbers that are clear where they stand; style preferences the linter does not enforce; a `shortcut:` comment whose limit has not been reached.

No "consider", no taste, no praise padding, no findings invented to look thorough.

## 4. Report

```
What this change does: two or three sentences.

1. [High] Orders after midnight land on the wrong day (billing/close_day.py:40)
   Case: an order at 00:30 in Jakarta is billed on the day before
   Why: "today" comes from the server clock, which is UTC
   Fix: compute the day once in the shop's time zone

Verdict: ready | ready after 1 and 3 | needs rework, because ...
Not checked: ...
```

Order by severity, number through. Explain a technical term the first time if the reader may not know it. For many small items of one kind, write one finding with the places listed.

When asked to fix: take the numbers the user names, fix them at the source, run the checks, and report per number.

## Reviewing a whole project

Begin with the map: entry points, where state lives, most changed and largest files (`git log --since=6.months --name-only --format= | sort | uniq -c | sort -rn | head -20`). Report at most twenty findings, the most valuable first, and name the areas you did not read. List existing `shortcut:` comments whose limit has been reached.
