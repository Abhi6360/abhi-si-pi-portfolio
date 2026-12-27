# Release notes — v1.7.0

## Focus
Intro, homepage and global UI/UX refinement. This is an upgrade to the established v1.6.5 visual direction, not a redesign.

## Preserved
- Cinematic intro scene order, approximate duration, portrait source asset and skip action.
- Approved `PORTFOLIO.` SVG text, geometry, desktop/tablet/mobile anchor rules and v1.6.5 portrait-tablet/compact-landscape refinements.
- Homepage page architecture, copy, CTA destinations, section order, portrait and decorative annotations.
- Expertise, Signal Lab, Experience, Selected Work, Engineering Approach, Credentials, Contact and Tools functionality.
- Conceptual/illustrative labels and disclaimers in Signal Lab and representative case studies.

## UI/UX improvements
- Scroll-aware active-section state for desktop and mobile primary navigation.
- Sticky header gains a restrained scrolled state; mobile navigation closes with Escape.
- Intro dialog receives an accessible label/description, a contained keyboard focus target and Escape-to-skip behaviour.
- Intro progress label now describes the six-second intro sequence rather than implying application loading.
- Refined text contrast, line lengths, button feedback, nav active state, glass annotation surfaces and focus-visible treatments.
- Improved anchor offset and responsive tap-target consistency.

## Technical scope
- No new runtime dependencies.
- No new image assets.
- No changes to engineering result data, experience claims, case-study outcomes, or tool proficiency claims.
- No changes to `next.config.ts`, static export routes, image optimisation configuration or Netlify build settings.

## Validation status
- Source-level JSX/TypeScript syntax and CSS structure: pending automated validation in the build environment.
- `npm run typecheck` and `npm run build`: require the user/local dependency install environment; not claimed as passed in this package.
- 15-viewport Playwright/browser regression: pending against the v1.7.0 production export.
