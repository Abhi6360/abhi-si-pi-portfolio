# Project handoff — Portfolio v1.16.0

## Baseline and architecture

- Baseline: v1.15.0 consolidated source supplied for this task.
- Release: v1.16.0, implementing v1.16.1–v1.16.6 together.
- Stack retained: Next.js 16, React 19, TypeScript, Tailwind CSS v4, Motion and Lucide.
- Static export remains enabled; Netlify publishes `out/`.
- Portrait source, theme switching, intro lifecycle, visualizer canvas lifecycle and engineering formulas are preserved.

## Information architecture

### Professional experience

The work timeline remains sourced from `src/data/profile.ts`. Organization names are rendered in a separate directory. Names shown: BEL, HAL, DRDO, ISRO, AEROWAVE, Vista Consoles and MKU. The UI explicitly states that names are contextual references and does not assign individual project, customer, supplier, employer, contractual or program relationships. No endorsement is implied.

### Sanitized technical case studies

Four professional analysis summaries are published: high-speed SI, PI / PDN, thermal analysis, and crosstalk / noise coupling. They describe analysis scope, contribution, inputs, methodology, evaluation criteria, outputs, relevant tools and limitations. They are generalized summaries and do not represent one identifiable project or customer deliverable.

Dedicated detail pages are generated at build time from `src/data/case-studies.ts` via `generateStaticParams()`:

- `/case-studies/high-speed-signal-integrity-analysis`
- `/case-studies/power-integrity-pdn-analysis`
- `/case-studies/pcb-thermal-analysis`
- `/case-studies/crosstalk-and-noise-coupling-analysis`

The case-study routes are included in the sitemap when `NEXT_PUBLIC_SITE_URL` is configured.

### Independent Engineering Lab

- Signal Lab plots are generated explanatory visuals, not project measurements or solver output.
- Engineering calculator values are computed only from explicit user-entered inputs using the existing first-order formulas.
- Neither lab contains confidential customer inputs or represents professional project evidence.

## Key code locations

- `src/data/profile.ts` — career profile, tool groups and organization references.
- `src/data/case-studies.ts` — sanitized case-study content and stable route slugs.
- `src/components/portfolio/sections/ExperienceSection.tsx` — timeline and organization context.
- `src/components/portfolio/sections/SelectedWorkSection.tsx` — case-study index and filters.
- `src/app/case-studies/[slug]/page.tsx` — static case-study detail pages.
- `src/components/portfolio/labs/EngineeringCalculatorLab.tsx` — independent calculators.
- `src/components/portfolio/sections/SignalLabSection.tsx` — independent explanatory visuals.
- `src/app/sitemap.ts` — homepage and case-study routes.
- `scripts/check-v116-architecture.mjs` — v1.16 source architecture checks.

## Verification commands

From project root:

```bash
npm install
npm run check:portrait
npm run test:engineering
npm run check:portfolio
npm run check:portfolio-v116
npm run typecheck
npm run build
```

Or run all gates with `npm run verify`.

## Manual QA matrix

| Area | Required checks |
|---|---|
| Organization directory | Long organization names wrap without overflow; disclosure remains readable; no logo or client claim appears |
| Experience | Timeline content unchanged and organization context remains separate |
| Case-study index | All four filters work; case classification and confidentiality notice are visible |
| Case-study routes | All four generated routes load directly on Netlify preview; unknown slugs show branded 404 |
| Case-study content | No organization-to-case mapping, project identifiers, raw customer data or invented result appears |
| Independent labs | Signal Lab synthetic label and calculator input/provenance note are visible |
| Theme | Dark, Light and System remain legible on homepage and case-study routes |
| Responsive | 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px; verify no unintended horizontal overflow |
| Accessibility | Keyboard navigation, visible focus, headings/landmarks, reduced-motion behaviour and link purpose |
| Production | Static `out/` output contains homepage, case-study routes, assets, robots and sitemap |

## Verification completed and remaining gates

Passed in the available source workspace: 17 portrait checks, five engineering calculation test groups, all portfolio-integrity checks, all 12 new v1.16 architecture checks, syntax transpilation of 21 TypeScript / TSX files with zero syntax diagnostics, and PostCSS parsing of 1,516 CSS rules / 4,383 declarations.

`npm install` timed out, so `node_modules` is unavailable. `npm run typecheck` is blocked by missing Next.js / React / Lucide packages and type declarations; `npm run build` cannot start because the Next.js CLI is not installed. Actual browser and deploy-preview QA were not run. A source archive and source-level checks do not prove production build success or browser correctness. Run dependency installation, `npm run verify`, then the manual QA matrix before deployment. Do not treat this release as production-certified until those remaining gates pass.
