# Writing text people read

For UI copy, README, docs, articles, commits and pull requests. Applies in any language; write in the language of the reader.

## Principles

- Say the point first. Then what the reader needs in order to act. Then stop.
- Be specific: a name, number, example or command. If a sentence would fit any product, cut it or replace it with a fact.
- Plain words, short sentences, active voice. Same thing, same word every time.
- Do not invent facts, quotes or numbers to make text stronger. Mark the gap and ask.
- Keep the writer's voice. When editing, change as little as solves the problem: a rough sentence with a personality is better than a smooth one without.

## Patterns that sound generated

Rewrite these when they appear without a reason:

| Pattern | Example | Do |
| --- | --- | --- |
| Warm-up | "In today's fast-paced world", "Di era digital yang serba cepat" | Start at the point |
| Announcing | "It's important to note that", "Perlu diketahui bahwa", "Mari kita bahas" | State it |
| Staged contrast | "It's not just X, it's Y", "Bukan sekadar X, melainkan Y" | Say Y |
| Paired praise | "Tidak hanya cepat, tetapi juga aman" everywhere | Two facts, or one |
| Inflated words | leverage, seamless, robust, delve, unlock, game-changer; "solusi inovatif", "terdepan", "memberdayakan", "komprehensif" | The ordinary word or the proof |
| Vague authority | "Experts agree", "Banyak yang mengatakan" | Name the source or cut |
| Automatic threes | "fast, simple, and reliable" | As many as are true |
| Dramatic fragments | "The result? Speed." | A sentence |
| Trailing meaning | "..., highlighting its importance", "..., yang menunjukkan pentingnya hal ini" | End earlier |
| Closing summary or slogan | "In conclusion", "Pada akhirnya, ..." | Stop when done |
| Rotating synonyms | app, platform, solution, tool for one thing | One name |
| Decoration | Bold in every line, emoji headings, bullets for flowing thought | Prose, and formatting only where it helps scanning |

Do not add em dashes; use a comma, full stop, colon or brackets. Leave the ones the author wrote unless asked to edit for style.

A word is not wrong because it is on a list. The question is whether it carries meaning here.

## UI copy

- Buttons say what happens: "Save changes", "Delete project", "Simpan perubahan". Not "OK", "Submit", "Click here".
- The same action has the same word on the button, the title and the confirmation.
- Errors: what happened, why if known, what to do now. No blame, no code numbers alone. "Kartu ditolak oleh bank. Coba kartu lain atau hubungi bank Anda."
- Confirmation of a destructive step names the thing and the consequence: "Delete 'Q3 report'? This cannot be undone." Buttons: "Delete report" and "Cancel".
- Empty state: what will appear here and how to start.
- Sentence case. No exclamation marks for routine events. Humour never in errors, money or loss.
- Leave room for translation: whole sentences with placeholders and plural rules, not glued pieces.

## README and docs

Order for a README: what it is and for whom in two sentences, how to install, the shortest working example, common tasks, configuration, how to develop, licence. Every command has been run as written. State versions and requirements. No badges or feature lists that say nothing.

For guides: one task per page, steps in order, the expected result after each step that can fail. Describe the present state, not the history of changes.

## Commits and pull requests

Follow the project's log. Without a convention:

```
type(scope): what changes, in the imperative

Why it was needed, and anything surprising. Not a list of files.
```

Types: feat, fix, refactor, perf, test, docs, build, ci, chore. One purpose per commit.

A pull request says what changes for users, why, how it was tested (only what was really run), and the risk or what to look at. Remove empty template sections.

## Two jobs

**Edit.** Return the improved text, then a short "What changed". Do not alter facts, names, figures, quotes or meaning. Say when something is unclear rather than guessing.

**Check** ("does this sound like AI?"). Quote each passage, name the pattern, give a short fix. No percentage and no verdict on who wrote it: nobody can know that from the text.

Read it once as the reader. If a sentence can go without loss, remove it.
