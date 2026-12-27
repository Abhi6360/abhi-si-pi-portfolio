# Actual-site responsive QA review — v1.7.0

## Report source
- Report archive: `responsive-report(4).zip` supplied on 14 November 2026.
- Report timestamp: `2026-11-14T09:33:30.495Z`.
- Target: `http://localhost:4173` (the user's running static export).
- 15 viewport definitions from 320×780 through 2560×1440.

## Automated results
- 15/15 `PASS_BASIC_LAYOUT`.
- HTTP 200 at all 15 viewports.
- No detected horizontal document overflow at all 15 viewports.
- Zero console errors, uncaught page errors and failed network requests in the report.
- Expected sections detected in the report's section checks.
- Mobile navigation open/close-after-navigation: 8/8 tested viewport sizes.
- Desktop tools drawer and contact drawer: 7/7 each.

## Visual review
- Desktop intro and hero retain the established editorial/cinematic layout and visual identity.
- Tablet portrait layout at 768×1024 remains coherent, with the wordmark/portrait relationship preserved.
- Mobile hero at 320×780 and 390×844 remains readable; CTA buttons wrap rather than create horizontal overflow.
- Full-page captures show the Signal Lab canvas as a dark plot region. This is not sufficient evidence of a live rendering defect because the canvas uses an IntersectionObserver to start drawing when visible, while a full-page screenshot may not reproduce the same viewport visibility sequence. Verify the live canvas after scrolling to the section and selecting each mode.

## Scope limitations
`PASS_BASIC_LAYOUT` is not a full visual-design certification. The supplied audit does not explicitly verify the v1.7.0 active-section indicator, Escape-to-close behaviour for mobile navigation, reduced-motion states, or every Signal Lab mode. These require targeted manual interaction checks.

## Assessment
v1.7.0 passed the supplied 15-viewport actual-site layout regression and screenshot review. This evidence does not certify v1.7.1 or later packages; each release requires its own build and browser audit.
