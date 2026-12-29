# UI design — how it looks

Making a screen look designed, not generated. How it *behaves* (states, forms, keyboard, mobile, motion, speed, accessibility, i18n) is in `ui-quality.md`; a new screen needs both. Text in the UI follows `writing.md`.

## Signs of a generated UI — avoid these

- The default admin shell: a left sidebar nobody styled, a top bar, a 2×2 grid of stat cards, a filler "recent activity" feed.
- Invented numbers: fake deltas ("+12% ▲"), sparklines, metrics and chart data that no real source produced (`data-api.md` forbids this).
- The clichés: one of a handful of default sans fonts used raw, a purple-to-blue gradient, equal visual weight on everything so nothing leads, rounded cards floating on grey.
- Dead controls: buttons, filters and tabs that render but do nothing.

## Start from the material

Design the real content, not a template. Ask what this screen is *for*, what the one primary action is, and what the real data looks like at its shortest and longest. Give the screen one focal point; everything else supports it. If every element has the same size, weight and colour, the user's eye has nowhere to land.

Stripping the slop clichés does not by itself make a design. A flat white page with thin grey borders, small radius and a default font is a *sterile default* — a void, and also a failure. The fix is never more bans; it is direction plus one or two deliberate choices: one accent used only where it matters, and one repeated motif (a shape, a gesture, a typographic voice) that makes the screen belong to this product and no other.

## Design to the kind of screen

- **Operate** — a tool the user works in (dashboard, editor, console): dense, fast, information-first, keyboard-friendly, low ceremony.
- **Persuade** — a page that must convince (landing, pricing, marketing): rhythm between sections, a reason to read past the fold, one primary call to action, real proof (never invented testimonials, logos or numbers).
- **Read** — long-form (article, docs): generous measure and line height, strong heading hierarchy, nothing competing with the text.

Name the kind before you style; a landing page built like a dashboard feels wrong and vice versa.

## Colour and type

- **Pick one colour strategy and commit:** *restrained* (neutral surface, one accent), *committed* (a clear brand colour used with intent), *full* (a considered multi-hue system), or *drenched* (saturated, immersive). Scattering half-measures is what reads as unfinished.
- Use a real type pairing with intent, not the raw default. Set a sensible scale; use `text-wrap: pretty` / `balance` on headings; compensate light-on-dark (pure white on black is harsh — soften it).
- Contrast is a hard requirement, checked in `ui-quality.md` — design within it from the start.

## Craft floor (concrete minimums)

Mechanics to hit once direction is set. A committed brief can override a default here, but never a ban.

- **Type:** body measure about 65–75 characters; cap the display size so a heading does not run the full page width; a tracking floor around −0.04em on large text; balance headings (`text-wrap: balance`); a clear scale with few, distinct steps of size and weight.
- **Spacing:** tight within a group, generous between groups, and more space above a heading than below it. Check the computed values, do not eyeball them.
- **Shadow and depth:** a real shadow has an offset and a soft blur; a zero-offset coloured halo is decoration, not elevation. Most elements sit flat — only the one or two that must lift carry a shadow.
- **Rewrite these defaults** (the brief can earn them back; unchosen, drop them): a kicker or eyebrow label parked above the headline, section numbers that carry no real sequence, gradient text (use weight or size instead), a coloured bar down one side of a rounded box, monospace worn as a "technical" costume, a system display face as the brand voice, and emoji or Unicode glyphs standing in for icons (draw from a real icon set).

## Moments people skip

- **First-run and onboarding** are designed screens, not an afterthought: what the user sees with zero data, and the one step that gets them to value.
- **Empty, loading and error states** are part of the design, not just the happy path (built in `ui-quality.md`).

## Keep direction consistent across sessions

For a project you will return to, record the decisions in a short `DESIGN.md`: the palette, the type pairing, the spacing scale, the colour strategy, the voice. Without it, each session reinvents the look and the product drifts.

## Critique before shipping

Look at the finished screen cold: does the eye land on the primary action first? Is anything competing with it? Read it as the actual user (busy, skimming, on a phone) — what is the cognitive load of the first three seconds? Cut what does not earn its place.
