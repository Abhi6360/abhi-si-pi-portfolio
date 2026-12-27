# Release Notes — v1.7.6

## Dark / Light / System theme support

- Added a persistent three-way appearance control: Dark, Light and System.
- Dark remains the default to preserve the approved editorial identity.
- Light uses a coordinated warm-neutral surface palette with readable dark foregrounds and the crimson accent family.
- System follows `prefers-color-scheme` and responds to operating-system theme changes while the page is open.
- Explicit Dark or Light selection overrides the operating-system preference.
- Selection is saved in browser local storage (`agm-portfolio-theme`).
- A pre-hydration theme bootstrap reduces wrong-theme flashes on repeat visits.
- Desktop control is in the header; mobile control is in the expanded navigation menu.
- Signal Lab plot canvases and the cinematic intro intentionally retain dark technical/brand surfaces for visual contrast. The surrounding Signal Lab UI changes theme.
- No portfolio content, wordmark geometry, portrait asset, intro timing or case-study content was intentionally changed.

## Validation status

- Source changes are subject to TypeScript, Next.js build and browser regression checks.
- Confirm the browser storage and OS theme-change behaviour in a real browser before deployment.
