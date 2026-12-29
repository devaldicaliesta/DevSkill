# Writing

Text people read: UI copy, README, docs, articles, commit and PR messages. Honesty rules (no invented facts) are in `SKILL.md` §2.4. Code comments are in `code.md`.

## Edit, don't replace

When the user hands you their text to improve, return *their* text made better — same voice, same meaning, smallest change that fixes it. Do not swap it for a fresh text in a generic voice. When writing from scratch, write the way the project already writes.

## Cut the tells of generated prose

- **Nominalized verbs — turn them back into verbs.** English: "provide an explanation of" → "explain", "make a decision" → "decide", "perform an analysis of" → "analyse". Indonesian: "melakukan analisis terhadap" → "menganalisis", "memberikan penjelasan tentang" → "menjelaskan", "melakukan pengecekan" → "mengecek". The verb form is shorter and reads human.
- **Vague quantifiers** — "various", "a number of", "several", "beberapa", "sejumlah" with no figure. Give the number or drop the word.
- **Chatbot framing** — "Great question!", "I hope this helps", "Let's dive in", "In conclusion", "It's worth noting that", "In today's fast-paced world". Delete.
- **Self-answered questions** — "But what does this mean? It means…". Just state it.
- **Faux-insight setups and colon reveals** — "Here's the thing:", "The truth is:", "One word:". Say the thing.
- **Abstract subject + human verb, overused** — "This article will explore", "The data suggests", "Studies show" with no study. Prefer a concrete subject doing a concrete thing.
- **Tic structures on repeat** — "Not just X, but Y", "It's not A, it's B", relentless three-item parallels, every sentence opening the same way, em-dashes everywhere, emoji as bullets, bold on every other phrase.
- **Hype with nothing behind it** — "powerful", "seamless", "robust", "cutting-edge", "revolutionary". Replace with the specific thing it does, or cut it.
- **Words that mark a generator** — "delve", "foster", "leverage", "utilize", "facilitate", "elevate", "embark", "harness", "streamline", "tapestry", "realm", "landscape", "testament to", "meticulous". Each has a plainer word ("use" for leverage/utilize, "help" for facilitate) or no need at all. Cut or swap.

## Say the thing

Lead with the point, then support it. Short sentences. Concrete nouns and verbs over abstractions. Cut throat-clearing openers and summary closers that add nothing. If a claim needs a number, source or quote you do not have, drop the claim or mark it clearly — never invent it (`SKILL.md` §2.4).

**The portability test.** If a sentence could move unchanged to another company, product or project, it is filler. Cut it, or replace it with a fact, mechanism, number or consequence specific to this subject. "Our platform improves efficiency" fails; "cut deploy time from 40 minutes to 4" passes.

## By kind

- **UI copy** — plain and specific: a button says the action (`Save changes`, not `Submit`); an error says what happened and what to do; an empty state points to the first step. Match `ui-design.md`'s voice.
- **Commit messages** — imperative mood, what changed and why, the issue reference. No tool or model identifier in the message (project convention).
- **PR descriptions** — what, why, how to verify; mirror the repo's template headings if it has one.
- **README / docs** — what it is, then how to run it, in the order a new reader needs; the shortest path to working first, details after.
