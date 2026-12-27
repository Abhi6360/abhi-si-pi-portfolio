# Portfolio v1.9.0 — restored shoulders and clean portrait integration

## Defects addressed

The v1.8.0 screenshot showed a prominent rounded translucent arch behind the portrait and a bust-up source asset whose left/right photo boundaries cut into the shoulder silhouette. The portrait also had unnecessary glow/grid layers competing with the subject.

## Changes

- Created a new AI-assisted portrait reconstruction with complete shoulder contours and a fuller upper-torso silhouette.
- Added transparent side/top/bottom breathing room; exported an archival transparent PNG and production WebP.
- Both Intro and Hero use the same single source file in Light, Dark and System.
- Theme modes alter only neutral drop-shadow tokens.
- Removed the visible rounded arch/card behind the portrait.
- Removed the old halo, portrait grid and intro red edge flourish.
- Added a soft, borderless ambient field and a subtle bottom fade to blend the torso into the page without a hard crop.
- Changed intro portrait reveal to opacity/translation only so no clip-path cuts the hair or shoulders.
- Updated automated portrait consistency checks and project handoff.

## Runtime asset

`public/portrait/abhijith-portrait-master-v1-9.webp` — 1266 × 1476, alpha transparency.

Archival source: `design-assets/portrait/abhijith-portrait-master-v1-9-source.png`.

**Identity note:** The shoulder/torso structure is reconstructed, not recovered from original off-frame pixels. The face remains visually guided by the established portrait but is not guaranteed to be pixel-identical. User identity review is required before deployment.

## Validation

- `npm run check:portrait`: **passed — 16 checks**.
- TypeScript/TSX transpile parse: **7 source files, 0 syntax diagnostics**.
- CSS/PostCSS parse: **passed**.
- Runtime WebP and archival PNG: **valid signatures, 1266 × 1476 source canvas, alpha transparency confirmed**.
- Dependency-backed TypeScript typecheck and Next.js production build: **not run** because `node_modules` is not present in this environment.
- Full browser regression at desktop, tablet and phone viewports: **pending**.
