# CSS Practice Workbook

Use these tasks after the interactive lesson. Try first without copying a solution.

## Session 1 — Style a notice
Create an HTML `<div class="notice">` containing a heading and a short sentence.
- Add a background, text color, padding and rounded corners.
- Bonus: add a left border as an accent.
- Reflect: which declarations affect the inside space?

## Session 2 — Selector precision
Create three cards with classes `card`, `featured`, and `muted`.
- Style all cards the same.
- Give only the featured card an accent border.
- Make muted paragraph text softer.
- Reflect: why is `.featured` more reusable than `#featured`?

## Session 3 — Box model
Make a 320px-wide card with padding, border, and margin.
- Toggle `box-sizing: border-box` on and off.
- Inspect the computed width in DevTools.
- Reflect: what is inside the border, and what is outside?

## Session 4 — Type and color
Build a heading, summary paragraph, and primary action.
- Use a heading scale, readable line-height, and a consistent color palette.
- Check contrast and text wrapping.
- Reflect: which text should draw attention first?

## Session 5 — Flexbox
Create a toolbar with logo, navigation links, and a sign-in button.
- Align items vertically.
- Distribute items horizontally.
- Add gap and wrapping.
- Reflect: what changes when you set `flex-direction: column`?

## Session 6 — Grid
Create a three-card feature grid.
- Use three equal columns and a consistent gap.
- Add a breakpoint that stacks cards.
- Reflect: why might Grid be more suitable than Flexbox here?

## Session 7 — Responsive profile page
Create a sidebar and a main content region.
- Make the desktop layout two columns.
- Stack the content on a narrow viewport.
- Ensure images and inputs do not overflow.
- Reflect: which breakpoint did you choose, and why?

## Session 8 — Reusable UI kit
Build a tiny page using your own `:root` variables, `.card`, `.btn-primary`, `.text-muted`, and spacing utilities.
- Reuse the same classes on at least two components.
- Add hover and keyboard focus states.
- Remove duplicate declarations.
- Reflect: which styles are tokens, utilities, and component styles?

## Final mini-project — Admin dashboard card set
Build a responsive mini dashboard containing:
1. A page title and action button
2. Three statistic cards
3. A recent-activity list
4. A status badge
5. A mobile layout

### Done means
- No horizontal scrolling at phone width
- Consistent spacing and color
- Clear type hierarchy
- Keyboard focus is visible
- Reusable classes have clear names
- You can explain the role of every CSS property you wrote
