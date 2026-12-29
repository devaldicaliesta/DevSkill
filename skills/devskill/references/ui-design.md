# Designing a screen

How it looks and is organised. How it behaves is in `ui-quality.md`; a new screen needs both. For landing and other public pages, continue with `ui-pages.md`.

## 1. Decide before coding

**Is there a design already?** Look for tokens, theme config, component library, brand files and the best existing screen. If there is one, it wins over everything here: reuse its components and values, and match its density. For changes to an existing screen, see section 6.

**What is the visitor here to do?**

| Kind | Examples | What good means |
| --- | --- | --- |
| **Operate** | dashboard, admin, settings, form, editor | Finds things where similar tools put them. Fast, dense enough, calm. Personality through type, colour and one signature detail, never through strange navigation or controls |
| **Persuade** | landing page, pricing, portfolio | The offer is clear in one glance, the main action is obvious, and something real about this product is shown. A strong point of view is welcome |
| **Read** | docs, article, help | Comfortable measure, clear headings, easy to scan and to return to |

**Write one line** before the first component, and keep to it:

> For [who, in what situation], to [main task]. Feels [two or three specific words], shown through [type], [colour], [layout idea]. Not [the obvious cliché of this category].

"Clean and modern" says nothing. "A shift supervisor on a bright shop floor, checking what is late" decides size, contrast and what comes first.

No design and no brief: choose a direction from the product itself, state it in one sentence, and build. Ask only when brand or audience cannot be inferred and a wrong guess would mean starting over.

**Use real content.** Real labels, realistic lengths, plausible values and units. Structure comes from content: decide what the visitor needs first, second and never.

## 2. The craft

**Type.** One family is enough for tools; a second for display only with a reason. A fixed scale with visible steps (ratio about 1.125 to 1.2 for tools, 1.25 or more for marketing). Body at least 16px on phones, 14px acceptable in dense tables. Measure 65 to 75 characters. Line height around 1.5 for text and 1.1 to 1.25 for large headings. Tracking no tighter than -0.04em. `text-wrap: balance` on headings, `tabular-nums` on numbers that change or line up.

**Colour.** Define roles, not shades: background, surface, text, muted text, border, primary, success, warning, danger. One accent used for action and selection, not as decoration. State colours mean state only. On a coloured surface, tint the secondary text from that colour instead of using grey. Light or dark follows the place of use, not the fashion of the category.

**Space.** One scale (4 or 8 based). Related things close, groups clearly apart, more space above a heading than below. Uneven rhythm is right; equal padding everywhere is why a page looks flat.

**Hierarchy.** One primary action per view. Squint: the most important thing should still stand out. Emphasise with size, weight, position and space before colour.

**Surfaces.** A card groups one object that can be acted on. Spacing or a line is enough for the rest, and cards do not go inside cards. Nested corners: outer radius equals inner radius plus padding. Shadows have an offset and are soft. Choose border or shadow per kind of surface and stay with it.

**Icons.** One library, one stroke, one size per context. Align by eye. Label them unless universal.

**Browser details.** Focus ring, text selection, caret, scrollbar and native controls follow the palette.

## 3. Signs of a generated page

None of these is wrong in itself. Each is what appears when nobody decided. If one is there without a reason from the brief, redo that part.

| Sign | Instead |
| --- | --- |
| Three or more equal cards with icon, title, sentence | Vary the form by content: a table, a sentence, one large example, a list |
| Purple to blue gradient, gradient text, glow blobs, glass blur | A palette from the product's world; emphasis through size and weight |
| Cream paper, elegant serif, terracotta accent; or near-black with one neon colour | The newer default looks. Move at least the accent and the type to something this product owns |
| One word of the headline in italics, colour or a highlight | The whole line in one style |
| Small uppercase label above every heading | Delete it. The heading should be enough |
| Centred headline, two buttons, screenshot below, logo row | Open with what only this product can show |
| Big number, small label, repeated three times | Only real figures, with period and comparison |
| Coloured bar on one side of a rounded box | Full border, tint, or an icon |
| Everything `rounded-2xl shadow-lg`, pills everywhere | One radius scale, used by role |
| 01 / 02 / 03 on things that are not steps | Remove |
| Emoji or Unicode symbols as icons | The icon set |
| Text joined with middle dots, arrows glued to links, small coloured dots before labels | Columns, line breaks, a verb. A dot only for a live state |
| A drawn browser window, or styled boxes posing as the product | A real screenshot |
| Monospace to look technical | Only for code and data |
| Everything fades up on scroll | One deliberate moment, or none |
| Library defaults untouched | Adjust tokens: type, radius, colour, density |
| "Elevate your workflow", "seamless", "powerful" | What it does, in the user's words (`writing.md`) |

Swap test: put a competitor's logo on it. If nothing feels wrong, the design is not about this product yet.

## 4. Dashboards and tools

- Begin with the question: "what needs my attention today?" Put the answer at the top left. Remove any chart that answers no question.
- Lead with exceptions, changes and things to act on. Totals that never change a decision move down or out.
- A number needs unit, period and comparison. Clicking it leads to the rows behind it.
- Charts: line for time, bar for comparison, table for exact values or many categories. Bars start at zero. One vertical axis: two units mean two charts. Give the series that matters the accent and keep the rest neutral. Label directly where possible. Not colour alone.
- One leading figure, one supporting chart and one table usually beat a wall of tiles.
- Tables: numbers right aligned, names left, real sorting and filters, sticky header for long ones, chosen columns instead of every database field, and a plan for narrow screens.
- Filters sit above what they affect, show what is active and survive reload in the URL.
- Navigation uses the user's words and shows where they are. A sidebar is earned by many destinations; with a handful, a top bar leaves more room for the work. Group beyond about seven.
- Edit in place or open a panel before reaching for a modal.
- Destructive actions stand apart from ordinary ones and say what they destroy.

## 5. Facts and assets

No invented customers, logos, reviews, awards, user counts, uptime or prices. Missing content becomes a visible placeholder such as `[customer quote]`, and is listed in the report. Do not use a real brand's logo or a real person's photo without permission. Ask before creating paid or heavy assets. If the user needs an image you cannot make well, say so instead of drawing a poor substitute.

## 6. Changing an existing screen

Pick the lightest depth that does what was asked, and say which one:

| Depth | Stays | Changes |
| --- | --- | --- |
| **Polish** | look and layout | details: contrast, states, spacing slips, generated signs |
| **Restyle** | layout | colour, type, radius, surfaces, controls |
| **Redesign** | content and function | layout and look. Only when asked |

At every depth keep:

- **Content**: every fact, name, price and quote. List any wording you changed, before and after. Never reword legal or consent text.
- **Wiring**: links, forms, field names, ids, handlers, routes, analytics, `data-testid`. Edit the markup inside the component; do not move the logic.
- **Brand**: a logo, colour or typeface the project chose. A framework's default is not a brand.
- **Files**: no page or component deleted without the user agreeing to the list.

Take screenshots before and after. Name what already works, and check that nothing a visitor could do or find has become harder.

## 7. Look at it

Render the page and take screenshots at about 390, 768 and 1440 pixels wide, in each theme. Compare with the one line from step 1 and with section 3. Fix, then look again. Code that seems right often is not.
