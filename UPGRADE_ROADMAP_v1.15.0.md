# Consolidated upgrade map — v1.10 to v1.15

| Planned milestone | Included implementation | Primary code locations |
|---|---|---|
| v1.10 Design system / architecture | Modular section components, dedicated case-study data, shared heading and motion tokens, navigation compact breakpoint | `src/components/portfolio/sections/`, `src/data/case-studies.ts`, `src/lib/motion-tokens.ts` |
| v1.11 Professional profile / career | Preserved resume-backed profile, career timeline, certifications, achievements, tools and competencies without inventing claims | `src/data/profile.ts`, `ExperienceSection.tsx`, `CredentialsSection.tsx`, Tools drawer |
| v1.12 Case studies / evidence | Four representative workflows retained and filterable by engineering domain; explicit evidence boundary | `src/data/case-studies.ts`, `SelectedWorkSection.tsx` |
| v1.13 Engineering Lab | SI reflection, PI target impedance, copper DC path and lumped thermal calculators with explicit formulas, units, validation and limitations | `src/lib/engineering-calculations.ts`, `src/components/portfolio/labs/EngineeringCalculatorLab.tsx` |
| v1.14 Motion / interaction | Shared timing and easing tokens; existing reduced-motion, intro, drawer and canvas lifecycle behaviours retained | `src/lib/motion-tokens.ts`, `PortfolioExperience.tsx`, `VisualizerCanvas.tsx` |
| v1.15 Production hardening | Runtime recovery, 404, integrity checks, calculation unit tests, consolidated verification script, Netlify static export | `src/app/error.tsx`, `src/app/not-found.tsx`, `scripts/`, `next.config.ts`, `netlify.toml` |

## Deliberately not included

- No new dominant 3D PCB background or Three.js / React Three Fiber dependency. The approved product direction is to keep the core experience recruiter-friendly and avoid reinstating a previously rejected oversized PCB-board concept. The current explanatory canvas visualizers remain 2D and explicitly illustrative.
- No new customer project names, simulation results, measured plots, performance percentages or compliance claims have been fabricated.
- No new analytics vendor, third-party tracking, backend, CMS or contact API was introduced.

## Release gate

The integrated implementation is packaged as v1.15.0. Production certification still requires dependency installation, full typecheck/build, and browser QA against the production export.
