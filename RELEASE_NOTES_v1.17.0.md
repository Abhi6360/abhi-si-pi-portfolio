# Portfolio v1.17.0 — Precision Motion Studio

## Release intent

This is a consolidated implementation of the six agreed v1.17 workstreams. It builds on the v1.16.0 source package and retains the existing Next.js 16, React 19, TypeScript, Tailwind CSS v4, Motion and Lucide stack. The release focuses on a coherent motion language, cinematic-but-controlled hero detail, navigation feedback, technical content transitions, interactive Engineering Lab feedback, and global motion/accessibility safeguards.

## v1.17.1 — Motion design system

- Expanded the shared motion tokens for micro-interactions, standard transitions, section reveals, hero timing, editorial/cinematic easing, card stagger and interaction springs.
- Added a shared `MotionOrchestrator` for progressive section reveal and staggered child states.
- Reveal classes are only applied after hydration and only when `IntersectionObserver` is available and reduced motion is not requested. Server-rendered content remains visible if the motion runtime is unavailable.
- Added a shared scroll-progress component using Motion `useScroll` and `useSpring`.
- Added focus-within fallbacks so keyboard focus makes pending animated content visible.

## v1.17.2 — Cinematic intro and hero

- Added restrained SVG signal traces and pulsing nodes around the existing hero visual.
- Added progressive entrance treatment for hero copy and portrait stage.
- Preserved the exact portrait master source, crop, colour treatment and shared Intro/Hero renderer.
- Aligned the intro to a 5.4-second sequence and moved final technical-tag / portrait-caption reveals earlier so they complete before auto-dismiss.
- Kept the intro skip control and existing reduced-motion behaviour.

## v1.17.3 — Navigation and scroll experience

- Added a shared-layout active-section indicator in desktop navigation.
- Added a spring-smoothed reading-position progress line.
- Added Motion-based entrance/exit transitions to the mobile navigation panel.
- Preserved existing section tracking, anchor navigation, Escape-to-close behaviour and semantic expanded state.
- No wheel/touch interception or scroll hijacking added.

## v1.17.4 — Experience and case-study interactions

- Added progressive reveals to Expertise, Signal Lab, Experience, case-study listing, Engineering Approach, Credentials and case-study detail sections.
- Added staggered entrance to expertise cards, timeline items, organization references, case-study cards, approach steps, credentials, technical readouts and evidence cards.
- Animated case-study expand/collapse with height/opacity transitions and reduced-motion fallback.
- Animated Signal Lab descriptive content between modes.

## v1.17.5 — Engineering Lab interaction

- Added animated calculator empty/result state transitions.
- Added short staggered result-card entrance while retaining existing formulas, input validation, labels, units and model-boundary notes.
- Kept all illustrative canvas visualizers and their visibility/reduced-motion lifecycle; no solver claims or project data were introduced.

## v1.17.6 — Global refinement and release QA

- Added responsive, theme-aware styling for progress, nav indicator, signal traces, reveal and stagger states.
- Added reduced-motion overrides and focus-within fallbacks.
- Added `scripts/check-motion-system.mjs` and integrated it into `npm run verify`.
- Fixed the Windows `tsc.cmd EINVAL` issue in the existing engineering calculation smoke-test script by using the TypeScript compiler API (`transpileModule`) instead of spawning `tsc.cmd`. Full semantic type validation remains the separate `npm run typecheck` gate.
- Updated the release version to 1.17.0.

## Intentionally unchanged

- Next.js 16 static export and Netlify `out/` deployment model.
- React, Tailwind and existing Motion package versions/dependencies.
- One portrait master shared by Intro and Hero; Light, Dark and System remain supported.
- Existing professional profile, case-study content, organization disclosure boundaries, engineering calculation functions and independent-demo classifications.
- Existing Signal Lab canvas visualizer methods and labels.

## Verification status

Completed in the current Node.js v22.16.0 workspace: 26 motion checks, 17 portrait checks, 21 portfolio-integrity checks, 12 v1.16 architecture checks, all engineering-calculation smoke tests, TypeScript/TSX syntax transpilation for 22 source files with zero diagnostics, and a PostCSS parse of 1,564 CSS rules / 4,496 declarations.

Not completed: dependency-backed semantic typecheck, Next.js production static export, browser/hydration testing, 13-viewport responsive QA, keyboard/touch/reduced-motion manual QA, or Netlify deploy-preview testing. The QA summary records these as pending. Do not treat this release as production-certified until `npm run verify` and the browser QA matrix pass on a dependency-complete environment.
