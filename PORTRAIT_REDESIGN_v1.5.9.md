# Portfolio v1.5.9 — Cinematic portrait redesign

## What changed

- Added `public/portrait/abhijith-portrait-reference-style.webp`, a newly art-directed portrait based on the user's uploaded portrait reference.
- Both the cinematic intro and homepage hero now use this same new asset for consistent framing and appearance.
- Reduced the previous CSS saturation/amber drop-shadow treatment because the new portrait already contains its studio lighting, red back-glow, and transparent edge integration.
- Kept the previous portrait assets in `public/portrait/` as rollback/reference copies.
- No layout, typography, wordmark placement, intro timing, navigation, or section content changes were made.

## Identity and review note

This is a generative photographic re-render guided by the supplied portrait. It is intended to retain the same recognizable person, hairstyle, beard, earring, and clothing while moving toward the reference mockup's cinematic studio treatment. As with any generative re-render, inspect facial details before publishing and keep the original portrait available as a fallback.

## Validation

- New WebP is RGBA with an alpha channel.
- Intro and homepage both point to the new portrait asset.
- Previous portrait files remain present.
- `package.json` version set to `1.5.9`.
- CSS and source-reference structural checks passed.
- A full Next.js production build and live browser visual test have not been run in this packaging environment.
