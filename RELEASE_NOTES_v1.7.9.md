# Portfolio v1.7.9 — theme-aware portrait integration

## Changes
- Introduced one shared `PortfolioPortrait` renderer for both the cinematic intro and homepage hero.
- Dark mode retains `abhijith-portrait-cinematic-v1-6.webp`.
- Light mode uses the existing refined `abhijith-portrait-hero-refined.webp`, which retains the original photograph, transparent alpha and softened lower fade while reducing the strong red edge treatment.
- System mode selects the portrait asset from the OS-resolved theme, not from the literal `system` preference label.
- Added a restrained neutral shadow for the light portrait and disabled the obsolete red decorative intro edge rule in Light mode.

## Preserved
- The portrait files are existing source assets from the project; no generated replacement face is used.
- Both variants are 1086 × 1448 RGBA/WebP assets and retain the same canvas proportions.
- Portrait frame, crop geometry, responsive anchors, wordmark geometry, intro timing, voice/skip behaviour, page sections and interactive modules are unchanged.
- Dark mode keeps its existing cinematic treatment.

## Verification status
- Static source checks and asset dimension/alpha checks: completed during packaging.
- Dependency-backed `npm run typecheck`, `npm run build`, and visual browser regression: pending on a machine with the project dependencies installed.
- The package does not claim production-build or viewport certification.
