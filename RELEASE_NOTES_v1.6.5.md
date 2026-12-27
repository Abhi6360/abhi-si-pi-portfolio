# Portfolio v1.6.5 — Responsive Intro Refinement

## Scope
This is a targeted refinement based on the actual 15-viewport browser report supplied on 13 November 2026. It changes only the intro overlay CSS at two responsive ranges.

## Changes
- Portrait tablets (621–900 px): moved the large `PORTFOLIO.` backdrop from the otherwise empty top band into the portrait band. The identity copy remains in the foreground.
- Compact landscape (viewport height ≤650 px): reduced the SVG backdrop wordmark height slightly and moved the identity copy down to create a cleaner visual gap.
- Preserved the desktop hero, portrait assets and framing, identity text styling, floating technical labels, navigation, section layout, and intro timing.
- Retained the v1.6.4.1 `force-static` metadata-route fix required for Next.js static export.

## Verification
- Source package and CSS syntax checks: performed during packaging.
- Full Next.js production build: not run in this packaging environment because project dependencies are not installed here.
- Actual-browser regression for this new v1.6.5 package: pending a fresh local production export and Responsive QA Kit run. The earlier 15-viewport report applies to v1.6.4.1, not this updated package.

## Local verification
From the extracted project folder:

```bat
npm install
npm run typecheck
npm run build
py -m http.server 4173 --directory out
```

In a second Command Prompt, run the existing QA kit:

```bat
Run_Responsive_Audit.cmd http://localhost:4173
```

Review `intro-768x1024.png`, `intro-820x1180.png`, and `intro-844x390.png` first, then check the full report for unintended regressions.
