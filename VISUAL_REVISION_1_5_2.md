# Portfolio v1.5.2 — Wordmark clipping correction

## User-reported issue
The decorative background word `PORTFOLIO.` was cut off at the right edge in both the intro screen and the homepage hero. The user supplied two screenshots at approximately 1514 px viewport width.

## Root cause
- `.intro-backdrop-word` / `.intro-backdrop-shadow` used a fixed left offset (31%, later 34–36% at tablet) with a very large `25vw` / 24vw font size and no right boundary.
- `.hero-backdrop-type` used `left: 35%`, `width: 110%` and up to `310px` text. These rules intentionally produced a word wider than the available visible area.
- The parent intro and hero containers hide overflow, so the remaining letters were clipped rather than wrapping.

## Changes
- Added a right boundary and auto width to both decorative wordmark compositions.
- Reduced the desktop wordmark scale proportionally while preserving its oversized editorial presence.
- Added dedicated tablet and mobile font sizing and offsets.
- Kept `white-space: nowrap`; the visual wordmark remains one line and now fits the available field.
- Added a v1.5.2 version label and this revision note.

## Intentionally unchanged
- Intro scene timeline and CSS keyframes.
- Intro completion / refresh lifecycle.
- Portrait image, size, position, and cutout treatment.
- Foreground name typography and its animations.
- Homepage hero copy, CTA actions, and other portfolio sections.

## Verification to perform locally
1. Test the intro at 1514×945 and 1366×768. Confirm `PORTFOLIO.` including the final `O` and period is visible.
2. Let the intro transition to the hero; confirm the hero `PORTFOLIO.` is also fully visible.
3. Test at 1024×768 and 768×1024.
4. Test at 390×844 and 360×800. Confirm no horizontal scrolling or clipped decorative text.
5. Refresh the page from the intro and from the hero. Confirm the intro lifecycle is unchanged.
6. Run `npm run typecheck` and `npm run build`.

Source-only checks are not a substitute for visual browser verification. The full Next.js build still needs to run in the user's local environment where npm dependencies can be installed.
