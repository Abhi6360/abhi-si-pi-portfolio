# Portrait Integration — v1.6.0

## What changed
- Added `public/portrait/abhijith-portrait-cinematic-v1-6.webp` as the shared intro and homepage portrait.
- The new photographic treatment was generated from the portrait supplied by the user, with warm studio key lighting, subtle crimson rim lighting and a deep editorial grade.
- Removed the generated image's residual dark-red background using the project’s existing clean portrait matte. The exported WebP has a true alpha channel rather than a semi-transparent rectangular backdrop.
- Added a restrained side-edge softening and lower-torso fade so the portrait dissolves into the page's obsidian background.
- Updated both `<Image>` instances in `PortfolioExperience.tsx` to use the same asset.

## Preserved
- The v1.5.9 intro sequence, timing, skip behavior and reload lifecycle.
- The homepage/intro transition, responsive layout, typography, `PORTFOLIO.` positioning, navigation and portfolio sections.
- All previous portrait files remain in `public/portrait/` as rollback assets.

## Important identity note
This is a generative photographic reinterpretation of the user's supplied photograph, not a pixel-identical retouch. The user should confirm the facial likeness before publishing.

## Validation
- Portrait dimensions: 1086 × 1448.
- Format: WebP with RGBA transparency.
- Both component references point to the new file.
- TypeScript/TSX syntax and CSS parsing are checked separately.
- A dependency-backed Next.js production build still needs to be run on the user's machine.
