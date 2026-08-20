# Responsive design contract

The 1440px desktop composition is the canonical layout for this portfolio. Keep its proportions, typography, spacing, grid lines, section heights, and interaction geometry intact.

## Breakpoints

- `1440px` and above: render the canonical desktop canvas at its natural size.
- `768px` through `1439px`: render the same 1440px canvas and scale it uniformly to the viewport. The scale is calculated in `src/App.jsx` and applied through `--desktop-scale` and `zoom` in `src/styles.css`.
- Below `768px`: use the dedicated mobile composition.

## Rules for future changes

- Do not add tablet-specific layouts, section reflows, alternate project grids, or component-specific desktop breakpoints between `768px` and `1439px`.
- Do not change the desktop canvas width, scaling formula, or `zoom` behavior to solve a local spacing issue. Fix the canonical 1440px layout or the mobile layout instead.
- Keep detail pages under the same scaled desktop contract as the home page.
- Keep full-row borders, grid lines, hover backgrounds, and clickable areas aligned. Avoid translating a full row on hover when its border is part of a section grid.
- When changing content arrays used by both desktop and mobile, keep the mobile mapping defensive so shorter metadata lists do not produce `undefined` text.
- Preserve the existing `max-width: 767px` mobile breakpoint unless the responsive contract is intentionally revised as a whole.

## Required checks

After responsive or layout changes, verify the home page and at least one detail page at `1440px`, `1439px`, `1024px`, `768px`, and `767px`.

Confirm that:

- the 1440px composition is unchanged;
- desktop widths scale continuously below 1440px;
- mobile composition appears only below 768px;
- `document.documentElement.scrollWidth` does not exceed the viewport width; and
- `npm run build` and `git diff --check` pass.
