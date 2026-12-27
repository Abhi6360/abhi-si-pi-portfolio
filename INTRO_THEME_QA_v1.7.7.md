# Intro Theme QA — v1.7.7

## Added
The intro now exposes the shared Dark / Light / System selector alongside Play Voice and Skip Intro. Choosing a mode updates the document theme through the existing preference state and persistence mechanism. The visitor's selection carries into the page after the intro is dismissed.

## Visual treatment
- Dark: original black/crimson cinematic appearance.
- Light: warm neutral background, dark ink typography, crimson wordmark/accent, pale data tags and a softer portrait shadow.
- System: whichever of those two treatments matches the current OS preference; follows live preference changes.

## Must-test viewports
- 320 × 780
- 390 × 844
- 768 × 1024 portrait
- 1440 × 900
- 1920 × 1080

## Interaction checks
1. Select Dark, then Skip Intro; verify the site remains Dark.
2. Select Light, then Skip Intro; verify the site remains Light.
3. Select System, change OS appearance while intro remains open; verify intro palette changes live.
4. Refresh after each selection; confirm the selected mode persists.
5. Keyboard Tab/Shift+Tab through theme options, voice and Skip Intro; focus remains inside the intro dialog.
6. Skip Intro remains visible and operable in every theme.
7. Voice play/stop and automatic timeout behave as before.
8. Reduced-motion preference still bypasses the animated intro as before.

## Layout invariant
The `PORTFOLIO.` SVG `viewBox`, text length, x/y coordinate, `height`, desktop/mobile `top` and `left` breakpoints, and portrait geometry must remain unchanged. Theme-specific CSS may alter only visual treatment (colour, background, shadows, borders), not the wordmark anchor or scaling rules.

## Validation status
Source-level TSX transpilation and PostCSS parsing passed. A dependency-backed Next.js typecheck/build and browser screenshot/interaction audit remain to be run in the user's local environment.
