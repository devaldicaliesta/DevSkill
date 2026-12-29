# UI quality — how it behaves

States, performance, responsiveness, motion, accessibility and internationalization. How it *looks* is in `ui-design.md`; a new screen needs both. The severity scale for a UI review is in `SKILL.md`.

## Every state, not just the happy one

For each screen ship: loading, empty (zero rows), error (and retry), and the data at its extremes — one item, many items, and the longest realistic string. Also offline/slow where it applies. A screen that only handles the happy path is unfinished.

## Performance that users feel

- The hero/LCP image is a real `<img>` with `fetchpriority="high"` and explicit `width`/`height` (or `aspect-ratio`) so nothing shifts as it loads. No render-blocking third-party scripts in the critical path; defer or lazy-load what is below the fold.
- Optimistic updates roll back visibly on failure — never leave the UI showing a success that did not happen.

## Responsive

- The **middle widths (~600–1024px)** are a designed state, not a gap between phone and desktop. Check them.
- Put `flex-shrink: 0` on the fixed siblings of a long-text element so a long string does not crush the icon or button next to it.
- A bottom nav, sticky bar or on-screen keyboard must not cover the content or the input in focus.
- Test at real breakpoints and with real content lengths, not just the designer's happy string.

## Overlays and pointer behaviour

- Dropdowns, menus, tooltips and popovers must not be clipped by an ancestor's `overflow: hidden` — render them in a portal, `<dialog>` or the popover layer.
- Hover must not move the element being hovered (no size/margin change that slides it out from under the cursor and causes flicker).
- Clickable things get `cursor: pointer`. Custom drag/swipe sets `touch-action`, and handles an interrupted gesture (pointer leaves, cancels) without getting stuck.

## Zoom, touch and motion

- Never block zoom (`user-scalable=no` / `maximum-scale=1` are out). Touch targets about 44px or larger.
- Respect `prefers-reduced-motion`. Any animation longer than ~5 seconds, or any looping/auto-playing motion, needs a pause control. Motion supports comprehension; it does not decorate.

## State persistence

Where it matters, state survives a refresh and behaves across multiple tabs. A form does not lose the user's input on a validation error or a failed submit.

## Accessibility (hard requirements)

- **Contrast:** run `scripts/contrast.py` on the text/background pairs; meet WCAG AA. Never assert a pair passes without computing it — grey-on-grey is the common hallucination (`#555` on black is 2.8:1, a fail, though it "looks" fine). Over a photo or gradient, check the worst spot the text crosses, not the best; add a scrim if any part fails. Design within it (`ui-design.md`), verify it here.
- Every action has a keyboard path, with a visible focus ring. Tab order follows reading order.
- Icon-only controls (the hamburger, close, icon buttons) have accessible labels. Use semantic elements and roles; do not rebuild a `<button>` or `<select>` out of divs without the behaviour.

## Internationalization

- Casing is locale-specific: Turkish dotless/dotted i, German ß, Greek final sigma — do not lowercase/uppercase for logic. Use locale digits, number, date and calendar formatting.
- Support RTL (Arabic, Hebrew): layout mirrors, not just text.
- Never build a sentence by concatenating translated fragments (word order differs). Leave room for languages that run ~30% longer than English.

## Prove it by driving it

Verify a UI change the way a user meets it: open the page, resize it, press the buttons, walk each state, run the keyboard path. The evidence is a recorded click-through or screenshots of each state — not "it should work". A check you could not run is reported as not checked (`SKILL.md` §3).
