# v1.17.0 implementation map

| Consolidated workstream | Delivered scope |
|---|---|
| v1.17.1 Motion design system | Shared timing/easing tokens, scroll progress, progressive reveal observer, stagger orchestration, reduced-motion and keyboard-focus fallback |
| v1.17.2 Cinematic Intro & Hero | Animated SVG signal paths, hero copy/portrait-stage reveal, 5.4-second intro sequence with completed staged reveals, preserved portrait master and skip flow |
| v1.17.3 Navigation & Scroll | Shared-layout desktop active indicator, spring-smoothed scroll progress, animated mobile navigation |
| v1.17.4 Experience & Case Studies | Section reveals, staggered cards/timeline/evidence panels, case-study expand/collapse transitions, Signal Lab mode copy transition |
| v1.17.5 Engineering Lab | Animated calculation empty/result states and result-card entrance, unchanged first-order methods and disclaimers |
| v1.17.6 Global UI/UX & QA | Theme-aware CSS, focus-within visibility, reduced-motion overrides, new automated motion-integrity checks, Windows-safe engineering smoke test |

## Architecture constraints

- Keep Next.js 16 / React 19 / TypeScript / Tailwind CSS v4 / Motion / Lucide.
- Keep static export enabled and Netlify publish directory `out/`.
- Do not add a new animation dependency or a mandatory WebGL surface.
- Keep the single portrait master as the only Intro/Hero portrait.
- Keep all existing calculator equations, case-study facts and evidence classifications unchanged.
- No scroll hijacking, wheel interception, auto-playing video or blocking navigation transition.
- All motion must respect `prefers-reduced-motion`; SSR content must stay visible without the client observer.

## Local commands

```powershell
npm install
npm run check:portrait
npm run test:engineering
npm run check:portfolio
npm run check:portfolio-v116
npm run check:motion
npm run typecheck
npm run build
```

Or run `npm run verify` for the complete gate.
