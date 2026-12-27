# Portfolio v1.5.7 — Reference-inspired portrait integration

## Goal
Bring the real portrait treatment closer to the supplied reference mockup: stronger warm studio edge light, richer crimson atmosphere, a larger central-right presence and softer integration into the dark scene.

## Actual portrait asset
- `public/portrait/abhijith-portrait-cinematic.webp` is regenerated from the existing transparent user portrait.
- Preserves the user's facial geometry, expression, hair shape, beard, earring, clothing and pose.
- Uses an amber inner silhouette light-wrap, a low-opacity transparent glow outside the silhouette, a warmer highlight grade, and a more gradual lower-torso alpha fade.
- Keeps transparent RGBA; no flat brown background is baked into the asset.
- The original `abhijith-portrait-hero.webp` and `abhijith-portrait-hero-refined.webp` remain available as backups.

## Website integration
- Both intro and homepage continue to reference the same `/portrait/abhijith-portrait-cinematic.webp` asset.
- Desktop portrait scale increased modestly to better match the reference composition.
- Tablet/mobile scaling is reduced to avoid face/shoulder clipping.
- Crimson and amber atmospheric halos are tuned to blend the portrait into the background.
- Intro lifecycle, navigation, typography, wordmark placement and all other sections are unchanged.

## Verification
- RGBA output and alpha channel verified.
- Existing image references verified against the new asset path.
- TypeScript/TSX source unchanged; CSS syntax and brace balance checked.
- ZIP integrity checked.
- Full Next.js production build and live browser rendering were not run in this environment; validate on the Windows workstation.
