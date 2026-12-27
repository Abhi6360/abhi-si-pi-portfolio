# Portfolio v1.9.1 — User-supplied portrait master

## Portrait asset
- Replaced the v1.9.0 portrait with the blazer-and-white-shirt portrait supplied in the latest user turn.
- The supplied PNG visibly contained a checkerboard pattern in its RGB pixels; its alpha channel was fully opaque. The checkerboard therefore was not actual transparency.
- Created a transparent cutout from that supplied visual reference and stored it as `public/portrait/abhijith-portrait-master-v1-9-1.png`.
- The new PNG is the only active portrait source used by the shared `PortfolioPortrait` component.
- The same asset is used for Intro and Hero in Dark, Light and System modes.

## Theme treatment
- Light: soft neutral warm-gray contact shadow.
- Dark: deeper neutral black contact shadow for separation from the dark surface.
- System: `prefers-color-scheme` resolves to the same Light or Dark shadow tokens.
- No portrait file swapping, image hue/saturation/brightness filters, colored halo, frame, box, or arch.

## Existing layout preserved
- Existing hero/intro geometry, wordmark placement, transition lifecycle, responsive breakpoints, floating-label logic and navigation are retained.
- The portrait's `object-fit: contain` and shared source preserve the complete image frame without per-theme cropping.

## Validation
- `npm run check:portrait` validates one shared path, both call sites, transparent PNG signature/color type, System theme resolver, neutral shadow tokens, and absence of frame/halo styling.
- Dependency-backed production build and browser viewport regression remain required on the user's machine.
