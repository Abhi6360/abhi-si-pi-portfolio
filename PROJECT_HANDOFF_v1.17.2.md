# Project Handoff — v1.17.2

## Baseline and architecture

- Baseline: v1.17.1 static-route hotfix, retaining v1.16.0 content architecture.
- Application: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Motion for React.
- Deployment: Next.js static export to `out/`; Netlify publishes `out`.
- Runtime: Node.js 22 (see `.nvmrc` and `netlify.toml`).

## Two problems addressed

### A. Case-study static routes

The screenshot showed Python's directory index rather than a rendered case-study page. The directory-style URL expected `index.html`, so static export was configured with `trailingSlash: true`. `scripts/check-static-export.mjs` validates all four case-study `index.html` outputs after a successful Next build.

### B. Motion that was not perceptible

The homepage's reveal observer previously started on mount. The cinematic intro overlays the page for 5.4 seconds, meaning the hero reveal could complete behind the overlay before it was visible. The orchestrator now accepts an `enabled` prop; on the homepage it remains disabled until `AnimatePresence` reports that the intro exit transition has completed. Case-study detail pages continue to start the motion runtime immediately.

The visual motion pass adds explicit hero copy/portrait roles, title and portrait entrances, technical-tag sequencing, stronger SVG signal-trace animation, stronger section/stagger reveals and more noticeable card interaction feedback.

## Build on Windows

1. Install/use Node.js 22 LTS.
2. Extract the archive and open the inner `portfolio_v117` directory.
3. Run `npm install`.
4. Run `npm run verify`.
5. If verification and build succeed, inspect `out/` and confirm all four paths exist:
   - `out/case-studies/high-speed-signal-integrity-analysis/index.html`
   - `out/case-studies/power-integrity-pdn-analysis/index.html`
   - `out/case-studies/pcb-thermal-analysis/index.html`
   - `out/case-studies/crosstalk-and-noise-coupling-analysis/index.html`
6. Preview with `py -m http.server 4173 --directory out` and browse to `http://localhost:4173/`.

Keep the terminal server process open while previewing. Stop with Ctrl+C.

## What to visually inspect

- After the intro finishes and fully exits, hero copy should enter from the left and portrait stage from the right.
- Name lines should settle in sequence; portrait and floating technical tags should enter after the main stage.
- Signal traces should visibly travel through the hero SVG.
- Scroll down: section headings should reveal separately and rows/cards should stagger into place.
- Case-study detail pages should load as designed pages, not directory listings; their content sections and evidence cards should reveal on scroll.
- Try hover interactions on a mouse/trackpad and tap/focus interactions on mobile.
- Test Light, Dark, System and reduced-motion settings.

## Release gates not completed in this workspace

The source-level gates passed, but the following must still be run with installed project dependencies and an actual browser:

- `npm run typecheck` (full TypeScript semantic check)
- `npm run build` (real Next.js static production export)
- Browser QA at the agreed responsive viewports and all three theme modes
- Visual confirmation of actual animation timing and frame smoothness on target hardware

Do not deploy until `npm run verify` exits successfully and the browser checks pass.
