# Project handoff — Portfolio v1.9.0

## Release objective

Correct the visible portrait integration defects in the user's 14 November 2026 browser screenshot:
1. Remove the large rounded translucent portrait bay/box.
2. Restore the left and right shoulder silhouette that was clipped by the previous source photograph's frame.
3. Give the portrait more upper-torso structure and breathing room without cutting the head/shoulders.
4. Retain one identical photographic master for Light, Dark and System; only neutral shadows adapt by resolved theme.

## What changed

- Reconstructed a wider bust-up portrait master with complete shoulder contours and additional upper torso, using the established portrait as the appearance reference.
- Added transparent margins around the reconstructed subject and exported archival PNG + runtime WebP.
- Updated `PORTRAIT_SRC` to `/portrait/abhijith-portrait-master-v1-9.webp`.
- Intro and homepage continue to use the same `PortfolioPortrait` component.
- Removed obsolete portrait halo, visible grid and intro edge flourish elements from the JSX.
- Replaced the v1.8.0 rounded arch/border card with a broad, borderless radial ambient field. There is no rectangle, arch, border or box behind the person.
- Set theme-specific neutral contact-shadow values only; no per-theme image or image colour filters.
- Added a gradual lower-torso mask fade to avoid a hard horizontal crop.
- Replaced the intro clip-path reveal with opacity + vertical movement so hair and shoulders are not clipped during entrance.
- Updated `check:portrait` to validate these constraints and the runtime/source asset signatures.

## Asset details

- `public/portrait/abhijith-portrait-master-v1-9.webp` — 1266 × 1476, RGBA WebP, production runtime.
- `public/portrait/abhijith-portrait-master-v1-9.png` — transparent PNG master.
- `design-assets/portrait/abhijith-portrait-master-v1-9-source.png` — archival copy for future refinements.

The shoulders are reconstructed, not recovered as original pixels. The face and clothing were kept visually consistent with the established portrait, but the reconstructed face may not be pixel-identical to the source photo. Final identity review remains a visual acceptance item.

## QA acceptance matrix

| Scenario | Required result |
|---|---|
| Light | Same master image, subtle neutral drop shadow, no box |
| Dark | Same master image, deeper neutral drop shadow, no box |
| System | Same master image; shadow follows the OS-resolved theme |
| Intro → Hero | Same source and crop family; no reveal clipping or transition jump |
| Desktop | Full shoulder contours, natural chest-up structure, no panel/arch |
| Tablet | Subject remains fully visible and balanced |
| Phone | Portrait remains within viewport; no cut hair or shoulders; no chips over the subject |
| Reduced motion | Intro portrait animation disabled |

## Verification completed

- `npm run check:portrait`: **passed all 16 checks**.
- TypeScript/TSX transpile parse: **7 files, zero syntax diagnostics**.
- CSS/PostCSS parse: **passed**.
- Runtime WebP and PNG master: valid file signatures, alpha transparency and 1266 × 1476 dimensions confirmed.

## Not yet verified

- Next.js `typecheck` and production build with installed project dependencies (`node_modules` is absent here).
- Full browser screenshots and regression at 320, 390, 768, 1024, 1440 and 1920 px.
- User acceptance of the AI-assisted reconstructed face identity.

Do not claim those items passed until they are executed.
