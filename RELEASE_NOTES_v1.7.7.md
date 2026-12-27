# Release Notes — v1.7.7: Theme-aware intro

- Added the shared Dark / Light / System theme selector directly to the intro actions.
- The intro now follows the resolved theme. Light mode uses a warm editorial paper palette with dark foreground text and restrained crimson accents; Dark retains the approved cinematic black/crimson treatment.
- Intro theme selection updates the page theme immediately and persists through the existing `agm-portfolio-theme` preference.
- Intro controls remain keyboard-operable and visible; Skip Intro remains separately visible.
- Voice playback, intro duration and reduced-motion behaviour are unchanged.
- Preserved the approved PORTFOLIO SVG wordmark geometry: viewBox, textLength, left/top anchor, responsive top overrides, sizing and portrait layout are not modified.

## Validation status

- Source-level TypeScript/TSX and CSS parsing should be followed by a dependency-backed typecheck/build and browser visual check.
- Specifically inspect Light intro at 320px, 390px, tablet portrait, 1440px and wide desktop; check control wrapping and contrast.
