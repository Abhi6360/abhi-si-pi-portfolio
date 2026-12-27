# Portfolio 1.5 — Cinematic Editorial Intro

## Confirmed creative direction
- Portrait composition: large central-right transparent cutout.
- Animation intensity: cinematic.
- Existing visual language retained: black/charcoal, oversized crimson PORTFOLIO wordmark, off-white/red personal identity typography.
- v1.4.1 remains the untouched stable baseline.

## Intro sequence
1. System awakening: atmospheric red field, grid and AG brand mark.
2. Identity backdrop: masked PORTFOLIO wordmark reveal.
3. Portrait reveal: large upward reveal with warm halo, scale settling and shadow separation.
4. Personal identity: ABHIJITH G and MOGAVEER reveal in sequence.
5. Engineering activation: SERDES, S-parameters and Power/Thermal floating labels activate in sequence.
6. Homepage handoff: progress flare completes and the intro overlay lifts upward to reveal the homepage.

## Interaction and lifecycle
- Duration: 6.0 seconds, plus 0.88-second exit handoff.
- Skip Intro immediately dismisses the overlay.
- No sessionStorage/localStorage suppression. A fresh full-page load starts the intro.
- In-app section navigation does not restart the intro because PortfolioExperience remains mounted.
- Reduced-motion preference skips the intro and shows the homepage directly.
- The intro content is present in the initial HTML; CSS keyframes animate it from first styled paint, avoiding hidden-until-hydrated content.

## Accessibility and responsiveness
- Keyboard-accessible Skip Intro.
- Reduced-motion CSS overrides for all new animation elements.
- Portrait and copy remain separate layers; technical labels are not positioned over the face.
- Mobile layout repositions portrait and labels, with condensed typography and stacked status line.

## Scope boundaries
- No automatic sound.
- No heavy WebGL/Three.js requirement for the intro.
- No claims of measured or simulated SI/PI/thermal data.
- Existing portfolio sections and content are inherited from v1.4.1 without redesign.
