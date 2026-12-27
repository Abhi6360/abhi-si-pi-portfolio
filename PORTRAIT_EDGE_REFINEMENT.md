# Portfolio v1.5.4 — Portrait Edge Refinement

## Changes
- Added `public/portrait/abhijith-portrait-hero-refined.webp` with a gently feathered matte.
- Softened only the source crop boundaries at the shoulder sides and lower torso; hair and facial contours retain their source detail.
- Added a restrained warm light-wrap/drop-shadow to the portrait in both intro and homepage.
- Updated both portrait references to the refined asset.
- Kept the previous `abhijith-portrait-hero.webp` unchanged as an in-project fallback.

## Preserved
- Face, expression, hair, clothing, pose, and portrait proportions.
- Intro animation, timing, reload behaviour, and homepage transition.
- Existing typography, responsive layout, navigation, and portfolio sections.

## Verification
- Portrait output: RGBA WebP with alpha channel retained.
- Project asset references checked.
- TypeScript/TSX syntax and CSS syntax checked where tooling is available.
- Full dependency-backed Next.js production build remains to be run on the user's Windows environment if dependencies are not installed.
