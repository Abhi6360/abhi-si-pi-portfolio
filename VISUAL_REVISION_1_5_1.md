# Portfolio 1.5.1 — Typography Refinement

## User-observed issue
The cinematic intro and transition into the homepage were working, but the typography looked too compressed and visually crowded. The Impact display face, heavy negative tracking and tight line-height made the name difficult to read. The oversized background wordmark also competed with the foreground name, while secondary labels were too small.

## Changes
- Added Barlow Condensed as the display face and Manrope as the UI/body face using `next/font/google` with `display: swap`.
- Updated intro and homepage name typography with more natural tracking, taller line-height and a better size/width balance.
- Shifted the oversized PORTFOLIO backdrop towards the portrait and reduced its opacity.
- Improved small engineering labels, domain line, support copy and portrait caption contrast/size.
- Added responsive adjustments for wide desktop, tablet and mobile.

## Preserved
- v1.5 cinematic intro scene order, timing, CSS choreography, skip action and transition.
- Intro on every full-page load; no storage-based suppression.
- Portrait asset, size and placement.
- Existing homepage sections, interactions, routes and content.
- v1.4.1 remains a separate backup and is not modified.

## Validation
- TypeScript/TSX syntax parsing: passed for all 7 source files.
- Relative and alias import checks: passed.
- PostCSS stylesheet parse: passed.
- Package JSON and required portrait/resume/startup asset checks: passed.
- Intro lifecycle assertions: passed; `useState(true)` remains the initial state and there is no `sessionStorage` / `localStorage` intro suppression.
- `npm install` timed out in this environment, so dependency-backed `npm run typecheck` and `npm run build` remain unverified. `next/font/google` also needs network access during the first compile/build to download and self-host the fonts.
