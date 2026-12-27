# Responsive QA status — v1.6.3

## Baseline evidence

The supplied actual-browser report for v1.6.2 covered 15 viewports and recorded HTTP 200, basic-layout pass, no horizontal document overflow, no page errors/console errors/failed requests, required sections present, and successful tested menu/drawer behavior.

## Fix in this release

The intro S-PARAMETERS decorative tag is hidden through 1180px and moved lower on wider desktop viewports to avoid crossing the portrait's face/neck.

## Status

This is a targeted source correction based on visual evidence. Rerun `Abhijith_Portfolio_Actual_Responsive_QA_Kit` against v1.6.3 to verify the correction in the actual running application. Do not treat the v1.6.2 report as certification of v1.6.3.


## v1.6.4 note — wordmark revision requires fresh regression
The v1.6.4 release changes only the decorative `PORTFOLIO.` SVG wordmark's anchor, fit and responsive vertical placement. The v1.6.3 browser report remains useful historical evidence but is not certification of v1.6.4. Rerun the Responsive QA Kit against v1.6.4, especially at 320x780, 390x844, 768x1024, 844x390, 1024x768, 1366x768, 1920x1080 and 2560x1440.


## v1.7.0 actual-site audit — 14 November 2026
The supplied `responsive-report(4).zip` targets the running static export at `http://localhost:4173`. It records 15/15 `PASS_BASIC_LAYOUT`, HTTP 200 at each tested viewport, no detected horizontal overflow, zero console errors, zero page errors, zero failed requests, successful mobile navigation checks at 8 viewport sizes, and successful desktop Tools / Contact drawers at 7 viewport sizes each. Screenshot review found no blocking intro or hero regression. See `RESPONSIVE_QA_REVIEW_v1.7.0.md` for scope and limitations.

## v1.7.1 status
The v1.7.1 expertise and toolkit source changes are implemented. A dependency-backed Next.js typecheck, production build, and fresh 15-viewport actual-site audit are still required before treating v1.7.1 as the accepted baseline.


## v1.7.1.1 actual-site report — 14 November 2026
The supplied `responsive-report(6).zip` records 15/15 basic-layout passes, no horizontal overflow, no console/page errors and no failed requests. Mobile navigation passed at 8/8 tested sizes; desktop Tools and Contact drawers passed at 7/7 each. The user manually confirmed that all five Signal Lab modes are visible and that the mobile expertise-card detail placement and toolkit interactions work as intended. This report validates the v1.7.1.1 site, not subsequent v1.7.2 changes.

## v1.7.2 source validation
The two modified TSX files passed TypeScript transpilation syntax checks, the updated stylesheet passed PostCSS parsing, and all five canvas drawing routines rendered directly at a desktop-size test canvas. A dependency install timed out in this environment, so a full `npm run typecheck`, Next.js production build and actual-browser 15-viewport audit have not been completed for v1.7.2. Run those checks against the v1.7.2 archive before treating it as the next accepted baseline.

## v1.7.3 case-file upgrade
The Selected Work section now exposes analysis scope, required inputs, analysis sequence, evaluation criteria, expected outputs and a case-specific evidence-boundary note for each of the four representative workflows. Syntax transpilation and PostCSS parsing passed for the modified source, and content-structure assertions confirmed the four case records expose the new evidence fields. The full `npm install` attempt timed out in this environment; therefore the dependency-backed `npm run typecheck`, `npm run build` and browser-based responsive regression remain pending for v1.7.3. The user should validate all four expanded case files at desktop, tablet and narrow mobile widths before treating this release as accepted.
