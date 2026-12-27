# Portfolio v1.15.0 — Consolidated v1.10–v1.15 delivery

## Release intent

This package consolidates the planned v1.10 through v1.15 work into one integrated release on top of the verified v1.9.1 baseline. It is not six sequential archives; the version labels below describe the workstreams included in this package.

## v1.10 — Design system and component architecture

- Split the page's expertise, Signal Lab, experience, selected work, approach and credentials sections into independent components.
- Extracted `SectionHeading` as a reusable UI component.
- Moved representative case-study content out of the profile data module into `src/data/case-studies.ts`.
- Added shared motion timing / easing tokens and applied them to section detail and drawer transitions.
- Added a compact desktop navigation breakpoint for the six primary section links.

## v1.11 — Professional profile and career structure

- Preserved and organized the existing resume-backed profile, SEPIC experience, internships, education, certifications, publication and achievement content.
- Kept the single source of truth for name, role, contact links and resume path in `src/data/profile.ts`.
- Did not invent new achievements, quantified outcomes, customer names or project experience.

## v1.12 — Evidence-bounded case studies

- Kept the four existing SI, PI, thermal and SI/PI coupling workflow examples.
- Added domain filters: All, Signal Integrity, Power Integrity, Thermal Analysis and SI + PI.
- Preserved the input / method / evaluation / output structure and explicit evidence-boundary disclosures.

## v1.13 — Interactive Engineering Lab

Added a dedicated Engineering Lab section with four independently testable calculation methods:

1. SI resistive-load reflection coefficient, return loss and VSWR.
2. PI target impedance based on entered rail voltage, allocated tolerance and load-step current.
3. DC copper-trace resistance, drop, I²R loss and current density.
4. Lumped thermal rise with optional entered temperature limit / margin.

All inputs are explicit, validation is enforced, formulas and units are shown, and assumptions / exclusions are presented beside the outputs. These calculators are not field solvers or compliance engines.

## v1.14 — Motion and interaction system

- Added shared motion timing and easing tokens.
- Reused the same tokens for expertise-detail and drawer transitions.
- Preserved the existing reduced-motion behaviour, intro skip, theme persistence and canvas pause behaviour.
- Kept the current 2D canvas visualizer rather than adding a new WebGL dependency or restoring a large 3D PCB backdrop.

## v1.15 — Reliability, accessibility and production gates

- Added branded error recovery and not-found pages.
- Added automated calculation tests and a portfolio-integrity check.
- Added `npm run verify` to run portrait checks, calculation tests, integrity checks, typecheck and production build in sequence.
- Kept static export and Netlify `out/` publishing configuration.
- Added a defined responsive / theme / interaction QA checklist in the handoff.

## Validation completed in the build workspace

- Portrait consistency checks: PASS (17 checks).
- Engineering calculation tests: PASS (five test groups covering valid cases and invalid-input rejection).
- Portfolio integrity checks: PASS (15 checks).
- TypeScript / TSX syntax transpilation: PASS (20 source files; zero syntax diagnostics).
- CSS parse: PASS (1,418 CSS rules parsed).
- ZIP integrity: PASS (archive integrity test completed after packaging).

## Validation not completed

- `npm install` timed out in the build workspace. `node_modules` is unavailable.
- Dependency-backed `npm run typecheck`: BLOCKED by missing Next.js, React, Motion, Lucide and Node type packages; the errors are unresolved dependencies / JSX declarations, not a completed typecheck.
- `npm run build`: NOT RUN successfully because Next.js is not installed in the workspace.
- Actual-browser visual regression across viewports and themes: NOT RUN in this workspace.

Do not mark this package production-certified until the target Windows machine completes `npm install`, `npm run verify`, and the browser QA checklist in `PROJECT_HANDOFF_v1.15.0.md`.
