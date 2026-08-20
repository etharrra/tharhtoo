# Project instructions

## Project

This is Thar Htoo's React + Vite portfolio. Keep the visual language intentional: Newsreader display typography, Geist body text, IBM Plex Mono utility labels, warm paper tones, fine rules, bronze accents, and evidence-led layouts.

## Responsive layout contract

Read [RESPONSIVE_DESIGN.md](RESPONSIVE_DESIGN.md) before changing layout or responsive CSS.

- The 1440px desktop composition is the canonical source layout.
- At `768px` through `1439px`, scale the complete 1440px canvas uniformly through the existing `--desktop-scale` and `zoom` implementation.
- Below `768px`, use the dedicated mobile composition.
- Do not add tablet-specific reflows, alternate desktop grids, or component-specific breakpoints between `768px` and `1439px`.
- Keep the home page and detail pages under the same desktop scaling contract.
- Do not solve local spacing problems by changing the scale formula or desktop canvas width.

## Layout and interaction rules

- Preserve the 1440px layout's proportions, typography, grid lines, section heights, and spacing.
- Keep full-row borders, hover backgrounds, and clickable areas aligned. Do not translate a full row on hover when its border belongs to a section grid.
- When shared content is used by desktop and mobile, keep mobile mappings defensive when arrays become shorter.
- Keep the existing mobile breakpoint at `max-width: 767px` unless the full responsive contract is intentionally revised.

## Editing and verification

- Portfolio copy, links, projects, experience, and skills belong in `src/content.js`.
- Use the existing component structure and custom CSS; do not introduce Tailwind without an explicit request.
- Preserve unrelated user changes in the working tree.
- After responsive changes, check home and at least one detail page at `1440px`, `1439px`, `1024px`, `768px`, and `767px`.
- Confirm there is no horizontal overflow at tested widths.
- Run `npm run build` and `git diff --check` before reporting completion.
