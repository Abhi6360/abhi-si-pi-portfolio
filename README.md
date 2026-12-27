# Abhijith G Mogaveer — Engineering Portfolio

**Release:** 1.17.2 (visible motion and static-route correction)  
**Stack:** Next.js 16 · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lucide

## Product direction

A recruiter-facing engineering portfolio with evidence-led SI / PI / thermal content, interactive explanatory visuals, first-order calculation tools, and a unified precision-motion system. The page remains useful without WebGL or animation. The current implementation intentionally does not add a dominant 3D PCB background or a new WebGL dependency; the existing canvas visualizers remain labelled as illustrative, and the new calculation tools state their governing equations and limitations.

## Runtime

Use Node.js 22 LTS to match the configured Netlify build environment (`netlify.toml` and `.nvmrc`).

## Run locally

```bash
npm install
npm run dev
```

## Verification and build

```bash
npm run check:portrait
npm run test:engineering
npm run check:portfolio
npm run check:portfolio-v116
npm run check:motion
npm run typecheck
npm run build
```

Or run the full gate in sequence:

```bash
npm run verify
```

The project uses Next.js static export (`output: "export"`). A successful production build should produce the `out/` directory. Netlify publishes `out/`.

Set `NEXT_PUBLIC_SITE_URL` to the final public URL before the production build so canonical metadata, JSON-LD, sitemap and robots metadata use the deployed origin.

## Architecture

```text
src/
  app/
    layout.tsx                  Metadata, theme bootstrap, Person JSON-LD
    page.tsx                    Static portfolio route
    error.tsx                   Runtime recovery boundary
    not-found.tsx               Branded 404 route
    case-studies/[slug]/page.tsx Static case-study detail routes
    globals.css                 Design tokens, themes, responsive layout
  components/portfolio/
    PortfolioExperience.tsx     Application shell, header, hero, intro, drawers
    MotionSystem.tsx            Scroll progress and progressive section-reveal runtime
    VisualizerCanvas.tsx        Existing 2D illustrative SI / PI / thermal plots
    sections/                   Independent page sections
      SectionHeading.tsx
      ExpertiseSection.tsx
      SignalLabSection.tsx
      ExperienceSection.tsx
      SelectedWorkSection.tsx
      ApproachSection.tsx
      CredentialsSection.tsx
    labs/
      EngineeringCalculatorLab.tsx
  data/
    profile.ts                  Profile, tools, expertise, career and credentials
    case-studies.ts             Sanitized professional-analysis content and route slugs
  lib/
    engineering-calculations.ts Pure, testable calculation functions
    motion-tokens.ts            Shared interaction timing / easing tokens
scripts/
  check-motion-system.mjs       Motion, reduced-motion and interaction integrity checks
  check-portrait-consistency.mjs
  test-engineering-calculations.mjs
  check-portfolio-integrity.mjs
  check-v116-architecture.mjs
```

## Engineering calculation boundaries

The Engineering Lab contains four explicit first-order methods:

- Resistive-load reflection coefficient, return loss and VSWR.
- Target impedance from rail voltage tolerance and load-step current.
- Uniform rectangular copper-trace resistance, voltage drop, I²R loss and current density.
- Lumped thermal rise from dissipated power and an entered effective thermal resistance.

Each module requires user-entered inputs. No missing design limits or model data are silently assumed. The tools are educational estimates, not solver results, measurement data, IPC-2152 ampacity predictions or compliance checks.

## Evidence and privacy

The four public case studies are sanitized, generalized summaries of professional analysis practice. Organization names appear in a separate context directory and are not mapped to individual case studies or assigned customer / contractual relationships. Do not add board identifiers, measured results, solver plots or proprietary data without approval and sanitization. Clearly label every item as sanitized professional analysis, independent demonstration, illustrative, calculated, simulated or measured.

## Motion and interaction architecture

The v1.17 motion system uses the existing `motion` dependency and shared timing tokens. A single observer progressively reveals marked sections and stagger groups after hydration; server-rendered content remains visible when JavaScript or IntersectionObserver is unavailable. Motion is reduced or removed for `prefers-reduced-motion`. The scroll progress indicator uses Motion scroll values with spring smoothing. Decorative signal traces use lightweight inline SVG/CSS; the original portrait asset and its theme treatment are unchanged. There is no wheel/touch interception, scroll hijacking, new WebGL dependency or autoplay video.

The home page and static case-study detail routes share the motion runtime. Interactive case-study expansion, Signal Lab mode changes, calculator result states and mobile navigation use the existing Motion React package.

## Portrait architecture

The same `PORTRAIT_SRC` image remains shared by the Intro and Hero in Light, Dark and System modes. Theme changes adjust neutral CSS shadow tokens only; they do not swap the image or apply colour filters.
