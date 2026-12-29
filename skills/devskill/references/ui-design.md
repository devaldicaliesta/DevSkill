# UI design — how it looks

Making a screen look designed, not generated. How it *behaves* (states, forms, keyboard, mobile, motion, speed, accessibility, i18n) is in `ui-quality.md`; a new screen needs both. Text in the UI follows `writing.md`.

## Signs of a generated UI — avoid these

- The default admin shell: a left sidebar nobody styled, a top bar, a 2×2 grid of stat cards, a filler "recent activity" feed.
- Invented numbers: fake deltas ("+12% ▲"), sparklines, metrics and chart data that no real source produced (`data-api.md` forbids this).
- The clichés: one of a handful of default sans fonts used raw, a purple-to-blue gradient, equal visual weight on everything so nothing leads, rounded cards floating on grey.
- Dead controls: buttons, filters and tabs that render but do nothing.

## Start from the material

Design the real content, not a template. Ask what this screen is *for*, what the one primary action is, and what the real data looks like at its shortest and longest. Give the screen one focal point; everything else supports it. If every element has the same size, weight and colour, the user's eye has nowhere to land.

## Design to the kind of screen

- **Operate** — a tool the user works in (dashboard, editor, console): dense, fast, information-first, keyboard-friendly, low ceremony.
- **Persuade** — a page that must convince (landing, pricing, marketing): rhythm between sections, a reason to read past the fold, one primary call to action, real proof (never invented testimonials, logos or numbers).
- **Read** — long-form (article, docs): generous measure and line height, strong heading hierarchy, nothing competing with the text.

Name the kind before you style; a landing page built like a dashboard feels wrong and vice versa.

## Colour and type

- **Pick one colour strategy and commit:** *restrained* (neutral surface, one accent), *committed* (a clear brand colour used with intent), *full* (a considered multi-hue system), or *drenched* (saturated, immersive). Scattering half-measures is what reads as unfinished.
- Use a real type pairing with intent, not the raw default. Set a sensible scale; use `text-wrap: pretty` / `balance` on headings; compensate light-on-dark (pure white on black is harsh — soften it).
- Contrast is a hard requirement, checked in `ui-quality.md` — design within it from the start.

## Moments people skip

- **First-run and onboarding** are designed screens, not an afterthought: what the user sees with zero data, and the one step that gets them to value.
- **Empty, loading and error states** are part of the design, not just the happy path (built in `ui-quality.md`).

## Keep direction consistent across sessions

For a project you will return to, record the decisions in a short `DESIGN.md`: the palette, the type pairing, the spacing scale, the colour strategy, the voice. Without it, each session reinvents the look and the product drifts.

## Critique before shipping

Look at the finished screen cold: does the eye land on the primary action first? Is anything competing with it? Read it as the actual user (busy, skimming, on a phone) — what is the cognitive load of the first three seconds? Cut what does not earn its place.
