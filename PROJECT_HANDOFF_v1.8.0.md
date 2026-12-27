# Project handoff — Portfolio v1.8.0

## Current release
- Current package: **v1.8.0 — One portrait master, theme-aware compositing**.
- Previous package: v1.7.9.

## Non-negotiable portrait architecture
1. There is one portrait source constant in `src/components/portfolio/PortfolioExperience.tsx`: `PORTRAIT_SRC`.
2. Both IntroSequence and Hero render `PortfolioPortrait`; neither receives a theme-dependent asset path.
3. No theme-specific image switching, image colour filters, image contrast/brightness changes, alternate portrait exports or theme-based scaling are allowed.
4. Light/Dark/System adapt only the CSS custom properties for neutral contact shadow and portrait-stage background/border. System continues to follow the OS preference through the existing theme resolver.
5. Keep the same aspect ratio and object position. A visual correction must not create an intro-to-hero size jump or change the approved `PORTFOLIO.` wordmark geometry.

## Current implementation
- Shared image: `public/portrait/abhijith-portrait-hero-refined.webp` (1086 × 1448 RGBA WebP).
- Shared renderer: `PortfolioPortrait`.
- Theme tokens and portrait stage rules: final v1.8.0 section at the end of `src/app/globals.css`.
- Legacy portrait relighting/halo/scale overrides from v1.5.6–v1.5.9 have been removed.

## QA acceptance matrix

| Scenario | Required result |
|---|---|
| Light mode | Same master image; subtle warm-neutral shadow; no red/amber glow around the silhouette |
| Dark mode | Same master image; deeper neutral shadow; no second cinematic/red-lit file |
| System mode | Same master image; shadow/stage follow the OS preference when it changes |
| Intro → hero | Same source, aspect ratio and visual scale family; no transition jump |
| Desktop (1440 px+) | Portrait remains secondary to headline; annotations stay on negative-space rails |
| Tablet (768–1024 px) | Content-first responsive flow; portrait remains fully visible and balanced |
| Phone (320–620 px) | No floating chips across the portrait; no horizontal overflow or cropped hair/shoulders |
| Reduced motion | No portrait breathing halo or forced entrance movement |

## Local verification

```bash
npm install
npm run typecheck
npm run build
npm run dev
```

After the local build, inspect both intro and homepage in Light, Dark and System at 320, 390, 768, 1024 and 1440 px. For System, change the OS colour preference while the System option remains selected. Confirm all acceptance criteria before deployment.

## Honest validation status
- Source-level TSX and CSS syntax checks: to be recorded in this release handoff after verification.
- Dependency-backed typecheck/build: not completed in this environment because `npm install` timed out and no `node_modules` directory was created.
- Full browser regression and deployment validation: pending on the user's Windows development environment.
