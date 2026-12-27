# Project Handoff — v1.7.6

Adds Dark, Light and System appearance modes to the v1.7.5 portfolio. Dark remains the initial/default appearance. Theme choice persists in local storage, System follows OS preference changes, and explicit Dark/Light selections override the system setting.

## Files changed
- `src/components/portfolio/PortfolioExperience.tsx`: accessible theme controls and theme state/persistence.
- `src/app/layout.tsx`: pre-hydration theme bootstrap to avoid wrong-theme flashes.
- `src/app/globals.css`: theme tokens, control styling and light-mode component palette.

## Local checks
```bash
npm install
npm run typecheck
npm run build
py -m http.server 4173 --directory out
```

Test Dark, Light and System on desktop and mobile. In System mode, switch the OS appearance while the page is open and verify that the page updates. Confirm a manually selected Dark/Light mode does not follow OS changes, and confirm the selection survives refresh. Check section cards, drawers, case studies, expertise panels, Signal Lab explanatory panels, and keyboard focus. The intro and Signal Lab plotting surfaces intentionally remain dark.
