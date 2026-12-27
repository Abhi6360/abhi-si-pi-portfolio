# Project handoff — Portfolio v1.17.0

## Baseline and architecture

- Baseline: v1.16.0 consolidated source.
- Release: v1.17.0, consolidating the six agreed motion/UI workstreams.
- Stack retained: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Motion and Lucide.
- Static export remains enabled; Netlify publishes `out/`.
- No new runtime dependency or WebGL dependency was added.

## Key implementation files

- `src/components/portfolio/MotionSystem.tsx` — shared section/stagger observer and scroll progress component.
- `src/lib/motion-tokens.ts` — unified duration, easing, spring, viewport and stagger tokens.
- `src/components/portfolio/PortfolioExperience.tsx` — shared motion runtime, desktop nav indicator, mobile nav transition, hero SVG traces and reveal targets.
- `src/components/portfolio/sections/ExpertiseSection.tsx` — staggered capability cards.
- `src/components/portfolio/sections/SignalLabSection.tsx` — animated mode-description changes and revealed technical panels.
- `src/components/portfolio/sections/ExperienceSection.tsx` — timeline and organization-reference reveals.
- `src/components/portfolio/sections/SelectedWorkSection.tsx` — case-study list stagger and animated expand/collapse.
- `src/components/portfolio/sections/ApproachSection.tsx` — staggered methodology steps.
- `src/components/portfolio/sections/CredentialsSection.tsx` — credentials and achievement reveals.
- `src/components/portfolio/labs/EngineeringCalculatorLab.tsx` — animated empty/result transitions and result cards.
- `src/app/case-studies/[slug]/page.tsx` — shared motion runtime and detail-route section reveals.
- `src/app/globals.css` — progress indicator, reveal/stagger CSS, SVG signal-path animation, responsive and reduced-motion rules.
- `scripts/check-motion-system.mjs` — new motion architecture checks.
- `scripts/test-engineering-calculations.mjs` — Windows-safe compiler API path for calculation smoke tests.

## Motion architecture and safety

- SSR content is visible by default. The client observer adds pending/reveal classes only after hydration and only when motion is allowed and `IntersectionObserver` exists.
- A `MutationObserver` prepares dynamically inserted targets, e.g. filtered/expanded content.
- Reduced-motion users receive static content and no scroll progress animation.
- Keyboard focus forces pending reveal/stagger groups visible.
- Animated CSS uses opacity/transform, with no fixed scroll snapping or scroll interception.
- `VisualizerCanvas` continues to pause its animation loop when offscreen, hidden or reduced motion is requested.
- Intro/Hero continue to use `/portrait/abhijith-portrait-master-v1-9-1.png`; no portrait asset or CSS pixel treatment was changed. The intro sequence runs 5.4 seconds; its final labels and progress bar are timed to complete before auto-dismiss.

## Local verification

Run from the folder containing `package.json`:

```powershell
npm install
npm run verify
```

The complete `verify` gate is ordered as portrait consistency, calculation smoke tests, portfolio integrity, v1.16 architecture checks, v1.17 motion checks, TypeScript typecheck and Next.js static production build. Use Node.js 22 LTS (`.nvmrc`; Netlify `NODE_VERSION = "22"`).

After `npm run verify` succeeds, preview the exported website from PowerShell in the project directory:

```powershell
py -m http.server 4173 --directory out
```

Open `http://localhost:4173` in a browser. Keep the PowerShell window open while testing; press `Ctrl+C` to stop the server. This previews the generated static output and does not deploy the site.

## Browser QA matrix

Test these viewport sizes: 320×700, 360×800, 375×812, 390×844, 430×932, 768×1024, 820×1180, 1024×768, 1280×720, 1366×768, 1440×900, 1600×900 and 1920×1080.

For each relevant route, verify:

1. Intro starts and can be skipped; intro auto-dismiss timing matches the displayed label.
2. Hero trace animations remain decorative and do not cover the portrait, text or controls.
3. Desktop active navigation indicator tracks the correct section.
4. Mobile navigation opens, closes, responds to Escape and remains usable with keyboard and touch.
5. Page sections reveal once without disappearing or causing layout jumps.
6. Case-study expansion and filter behaviour remain correct.
7. Signal Lab mode change transitions work and canvas animation pauses offscreen.
8. Engineering calculator results update correctly; verify calculation values against existing unit tests.
9. Contact and tools drawers retain focus management and Escape-to-close behaviour.
10. Light, Dark and System themes remain readable, and the portrait is identical across modes.
11. `prefers-reduced-motion` shows all content without reveal or decorative trace animation.
12. No horizontal overflow, focus trap regression, missing links, browser-console error or hydration warning.

## Production release gates

- `npm run verify` must complete successfully on Node.js 22 LTS with all dependencies installed.
- Static export must create `out/` with homepage, all four case-study routes and static assets.
- Open the exported site through a local static server and test direct route refreshes.
- Complete the viewport/accessibility QA above, then validate the Netlify deploy preview.

A source archive and source-level checks are not proof of a production build or deployed-browser correctness. Mark production-ready only after the local verification and manual QA gates pass.
