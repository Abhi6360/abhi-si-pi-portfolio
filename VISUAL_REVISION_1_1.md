# Visual revision 1.1 — 12 November 2026

## What changed after the user's browser review

The previous visual direction looked like a compact technical dashboard: a cyan waveform contained in a bordered panel, with a portrait too confined to the panel to become the main visual identity. It also had no deliberate opening sequence.

The supplied 18.89-second reference recording shows a different visual language:

- Near-black, editorial background.
- Oversized red `PORTFOLIO` wordmark behind a central foreground portrait.
- Left-aligned identity and role copy with compact hierarchy.
- Floating coloured metadata tags around the portrait.
- Large condensed all-caps type for section statements.
- Small navigation and minimal card chrome.

Version 1.1 translates that composition to the SI / PI / Thermal portfolio.

## Implementation

- Added a first-visit cinematic intro, approximately 3.3 seconds, with skip control.
- Intro is stored as seen for the browser session and is bypassed when `prefers-reduced-motion` is enabled.
- Rebuilt the hero with the transparent portrait as a large cutout, not inside a technical chart card.
- Added oversized vermilion `PORTFOLIO.` background typography.
- Kept all identity copy and CTAs in a separate left column.
- Added floating SERDES, S-parameter and power/thermal labels, positioned around the portrait rather than over the face.
- Added the explicit resume CTA back to the hero.
- Reworked global tokens and section styling toward charcoal, off-white and vermilion.
- Kept Canvas visualizers in the Signal Lab and labelled them as illustrative.

## Verification

- 7 TypeScript / TSX files parsed with the TypeScript compiler API: zero syntax diagnostics.
- Global stylesheet parsed with PostCSS: pass.
- Relative source imports checked: pass.
- Full Next.js build not run in this packaging environment because project dependencies are not installed here. Run `npm run typecheck` and `npm run build` on the Windows machine after extracting the update.
