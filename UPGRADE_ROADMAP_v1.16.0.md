# v1.16.0 upgrade map — consolidated v1.16.1 to v1.16.6

| Milestone | Implemented scope | Main source locations |
|---|---|---|
| v1.16.1 | Career timeline retained; organization references separated, explicitly non-attributed and non-endorsing | `src/data/profile.ts`, `ExperienceSection.tsx` |
| v1.16.2 | Sanitized professional-analysis case-study index, classification, contribution and domain filters | `src/data/case-studies.ts`, `SelectedWorkSection.tsx` |
| v1.16.3 | Four statically generated detail pages, metadata, breadcrumb / return navigation | `src/app/case-studies/[slug]/page.tsx` |
| v1.16.4 | Explicit organization, engagement and evidence disclosure boundaries | `ExperienceSection.tsx`, `SelectedWorkSection.tsx`, case-study data and detail page |
| v1.16.5 | Independent Engineering Lab and synthetic visualizer / calculation provenance labels | `EngineeringCalculatorLab.tsx`, `SignalLabSection.tsx` |
| v1.16.6 | Responsive and reduced-motion styles, semantic structure, sitemap and architecture tests | `globals.css`, `sitemap.ts`, `scripts/check-v116-architecture.mjs` |

## Deliberate exclusions

- No project-specific numerical result, customer deliverable, confidential design file or proprietary limit was invented or published.
- No organization name is mapped to a particular case study or asserted as a direct client, employer, supplier or program partner.
- No company logos or endorsement language are used.
- No WebGL / Three.js dependency, analytics vendor, backend, CMS or contact API was introduced.
- No changes were made to the portrait source, intro lifecycle, theme model, engineering calculation equations or static-export target.

## Release gate

Run `npm install` (or `npm ci` when a lockfile is present), then `npm run verify`. Validate the generated `out/` folder on the Netlify deploy preview and complete the manual viewport / theme / keyboard / reduced-motion matrix in `PROJECT_HANDOFF_v1.16.0.md`.
