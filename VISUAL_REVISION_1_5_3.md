# Portfolio v1.5.3 — Responsive layout and reference typography

## What changed
- Replaced the 1280px content rail with a 1720px fluid maximum and responsive outer gutters.
- Removed the negative right margin from the hero portrait column.
- Added Oswald as the editorial display face for the identity typography, closer to the reference recording’s tall condensed lettering.
- Scaled name typography with container-relative units so it responds to the available copy column instead of only the viewport.
- Reworked the oversized PORTFOLIO background wordmarks with viewport-height/width-aware sizing to prevent viewport clipping.
- Rebalanced desktop columns and portrait frame width so the composition uses the available horizontal space more evenly.
- Added separate responsive behavior for compact laptops, tablets, mobile, narrow phones, short landscape viewports and short desktop windows.
- Increased mobile CTA, role, stats and technical-label readability.
- Preserved the existing intro sequence, animation timings, lifecycle behavior, intro-to-homepage handoff, content and interactions.

## Backup
Portfolio v1.5.2 remains unchanged as the rollback baseline.

## Verification
- Source and CSS structural checks are included in the delivery notes.
- A dependency-backed Next.js production build and actual browser testing across device sizes remain to be run on the user’s PC; dependency installation is unavailable in the packaging environment.
