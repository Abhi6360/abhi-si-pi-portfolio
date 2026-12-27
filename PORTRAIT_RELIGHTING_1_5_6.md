# Portfolio 1.5.6 — portrait relighting

## What changed
- Replaced the intro and hero image reference with `public/portrait/abhijith-portrait-cinematic.webp`.
- The new asset is derived from the existing user-provided transparent portrait. It preserves facial geometry, expression, hairstyle, clothing and pose.
- Applied a restrained warm highlight grade and a narrow amber edge-light wrap to the original silhouette.
- Increased the existing red/amber atmospheric halo behind the portrait at desktop and responsive sizes.
- Kept the original portrait files in `public/portrait/` as fallbacks.
- Did not use the AI-generated website mockup as a photo asset.

## What was not changed
- Intro timeline, playback on reload, skip control and homepage handoff.
- Wordmark position and responsive layout.
- Navigation, portfolio sections and interactive visualizers.

## Verification
- TSX syntax, CSS parsing, asset existence, image dimensions/alpha and archive integrity checked.
- Full Next.js production build and browser screenshot validation still need to be run in the Windows environment where dependencies are installed.
