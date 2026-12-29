# How a screen behaves

A screen is finished when it works with bad data, a slow network, a keyboard, a small phone and long text.

## States

Every view that loads or changes data handles all that apply:

- **Loading**: a skeleton in the shape of the content, or a spinner for short unknown waits. Show nothing for the first 200ms or so to avoid a flash. Keep old data visible while refreshing.
- **Empty**: first use (what this is and one action), no search result (what was searched, how to clear) and all done are three different messages.
- **Error**: what failed, what the user can do, a retry that works. Keep what they typed. An error never looks like "no data".
- **Partial, stale, offline, no permission**: say which.
- **Success**: shown where the action happened. Offer undo instead of a confirmation when undo is possible; for something irreversible and large, ask the user to type its name.

Every control does something. Remove buttons, links, tabs and search fields that lead nowhere, or show them as clearly unavailable with the reason. A success message appears only after a real response.

## Forms

- A visible label for each field. The placeholder is an example, not the label.
- Right `type`, `inputmode` and `autocomplete`. Allow paste and password managers.
- Validate when leaving a field or on submit, not on the first keystroke. Put the message next to the field, linked with `aria-describedby`, and move focus to the first error.
- Prevent double submission and show progress, but do not disable the submit button without saying why.
- The server's field errors appear on the matching fields.
- Warn before losing unsaved work.

## Keyboard and screen reader

- Use the real element first: `button` acts, `a` navigates, then `label`, `table`, `nav`, `main`, `dialog`. ARIA only where HTML has nothing.
- Everything works with the keyboard in a sensible order, with a visible focus ring of at least 3:1 contrast. Never remove an outline without a replacement.
- Dialog: focus moves in, stays in, Escape closes, focus returns to where it was. Menus and tabs follow the arrow key patterns people expect: use the project's tested component.
- Icon-only buttons have a name. Decorative images have empty `alt`; informative ones describe the meaning.
- One `h1`, headings in order. Announce changes that appear without focus through a live region.
- Colour is never the only signal.

## Contrast

Text and placeholder at least 4.5:1. Text from 24px (or 18.66px bold), icons and control borders at least 3:1. Check hover, disabled, selected and every theme. Do not estimate; compute:

```bash
python3 scripts/contrast.py '#6B7280' '#FFFFFF'
```

The path is relative to this skill's folder. For text over an image or gradient, test the worst spot.

## Small screens

- Work from 320px wide without sideways scrolling, and at 200% zoom. Choose breakpoints where the layout breaks, not by device names.
- Buttons and navigation labels stay on one line. Shorten the label first, then collapse the row.
- Usual causes of overflow: flex and grid children need `min-width: 0`; long words and URLs need `overflow-wrap: anywhere`; images `max-width: 100%`; fixed widths.
- Touch targets 44 by 44 pixels, with space between. Nothing may depend on hover.
- `100dvh` or `svh` instead of `100vh`. Respect safe areas. Inputs at 16px or more, or iOS zooms in.
- Tables: keep the key columns and open details, or scroll inside their own container with a visible hint. Turning rows into cards suits short lists only.
- Phones get every function. Reorganise, do not remove.

## Difficult content

Test with an empty value, one character, a very long name, 0, 1 and 10,000 items, a missing image, negative and large numbers, emoji, and a language that is about a third longer. Format dates, numbers and money with `Intl` in the user's locale. Truncate only when the full text is reachable. Use logical properties when right-to-left languages are possible.

## Motion

- Movement explains something: where it came from, what changed. Frequent actions get little or none.
- Feedback 100 to 150ms, small transitions 150 to 250ms, larger ones up to 400ms. Ease out when entering, leaving is faster.
- Animate `transform` and `opacity`; blur, shadow and clip only on small areas after checking they are smooth. Name the properties, never `transition: all`.
- Content is visible without the animation and when a script fails: never start at `opacity: 0` and wait for JavaScript to reveal it. Under `prefers-reduced-motion`, replace movement with a fade or nothing.
- No scroll hijacking.

## Speed

Measure first. Targets: LCP under 2.5s, INP under 200ms, CLS under 0.1.

- Images: right size, modern format, `width` and `height` set, lazy below the fold and never for the main one.
- Fonts: few files, subset, `font-display: swap`, preload the main one.
- Load heavy parts (charts, editors, maps) when needed. Look at what a new library adds to the bundle.
- Long lists: page them, or virtualise from several hundred rows.
- Avoid request chains; fetch in parallel. Cancel or ignore outdated searches.

## Themes

If there is a theme switch, every screen, chart, image, shadow and native control works in every theme, with no flash on load. Dark is its own set of values, not an inversion. Do not add a second theme that nobody asked for.

## Checking by hand

1. Open it and use every control once.
2. Finish the main task with the keyboard only.
3. Look at 320, 390, 768 and 1440 pixels, in each theme.
4. Slow the network, then make the request fail.
5. Check the browser console: no errors or warnings from your change.

If you could not open it, say so in the report.

## UI audit

Score each from 0 (broken) to 4 (excellent), with evidence, then list findings with the scale and format in `SKILL.md`: **clarity** (first glance, hierarchy, choices per step), **states**, **accessibility**, **responsive**, **speed**, **character** (section 3 of `ui-design.md`). Begin with what works and must be kept. Count more than about four competing choices at one decision point as a problem to look at.
