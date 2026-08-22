# Thar Htoo Portfolio

Single-page React portfolio site for Thar Htoo, built with Vite.

## Scripts

- `npm install`
- `npm run dev`
- `npm run build`
- `npm run preview`

## Content updates

Edit `src/content.js` for portfolio copy, links, projects, experience, and skills.

## Design reference

See `docs/superpowers/specs/2026-06-27-backend-specialist-portfolio-design.md`.

## Responsive layout rule

The 1440px desktop composition is the source layout for all desktop widths. Read [RESPONSIVE_DESIGN.md](RESPONSIVE_DESIGN.md) before changing responsive CSS or desktop section structure.

## Netlify deployment

Use the following Netlify build settings:

- Build command: `npm run build`
- Publish directory: `dist`

This is a client-side routed single-page application. Keep `public/_redirects` in the published build so Netlify rewrites unknown paths to `index.html`. This allows direct visits and browser refreshes on routes such as `/project-details/01` and `/experience-details/01` to be handled by React instead of returning a 404.
