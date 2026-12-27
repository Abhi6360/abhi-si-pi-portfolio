# Release Notes — v1.7.1.1

## Scope
Focused bug-fix release based on v1.7.1. No visual redesign, no new dependencies, and no toolkit changes.

## Fixes

### Mobile expertise disclosure placement
- The mobile workflow detail panel now renders directly beneath the selected expertise card.
- Selecting another card moves the detail panel to that card; selecting the same card closes it.
- Desktop retains the existing full-width detail panel below the expertise grid.
- Added responsive disclosure associations and retained `aria-expanded` state.

### Signal Lab canvas sizing
- Added explicit full-width/full-height sizing to the visualization host and canvas.
- The visualization frame now clips only to its own rounded viewport, rather than allowing the canvas to use its intrinsic 150px height.
- The canvas continues to resize using `ResizeObserver` and the existing device-pixel-ratio handling.
- Applied to the shared visualizer component, including Signal Lab and case-study illustrations.

## Preserved
- Existing visual identity, intro, portrait, wordmark, page architecture, toolkit data, and five Signal Lab modes.
- All existing illustrative-data disclaimers.

## Validation status
- Source-level inspection confirms the mobile detail is nested immediately after each corresponding card.
- Source-level inspection confirms explicit sizing rules for `.visualizer-canvas` and its `<canvas>` element.
- Full Next.js typecheck/build and browser verification must be run on the user's Windows environment before release acceptance.
