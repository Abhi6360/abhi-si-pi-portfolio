# Portfolio v1.5.8 — Portrait framing correction

## Changes
- Fixed the top-of-frame crop seen in the v1.5.7 intro and homepage screenshots.
- Removed the bottom-origin scale enlargement that extended the hair above the visual frame.
- Added fluid top insets for desktop, tablet, mobile, and short desktop viewports.
- Kept the same cinematic portrait asset, identity, hair, face, clothing, and overall lighting direction.
- Slightly moderated the saturation and amber shadow strength to reduce excessive orange while retaining warm edge light.

## Preserved
- Six-scene intro, duration, skip action, reload lifecycle, and homepage handoff.
- PORTFOLIO wordmark placement and type system.
- Existing responsive layout, sections, navigation, lab visualizers, and content.

## Verification
CSS parsing/brace checks, JSON validation, image asset presence, source-reference checks, and archive integrity are included in the build handoff. A dependency-backed Next.js production build still needs to be run on the Windows environment because npm registry access was unavailable in the packaging environment.
