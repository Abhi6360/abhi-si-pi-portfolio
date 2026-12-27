# Project handoff — Portfolio v1.15.0

## Baseline and release scope

- Baseline: verified Portfolio v1.9.1.
- Package: v1.15.0, consolidating planned workstreams v1.10–v1.15.
- Framework and stack remain Next.js 16, React 19, TypeScript, Tailwind CSS v4, Motion and Lucide.
- Static export remains enabled. Netlify publishes `out/`.

## Locked product decisions

1. Keep one portrait source shared by Intro and Hero in Light, Dark and System.
2. Theme changes affect neutral shadows and surrounding theme tokens only; never switch or recolour the portrait.
3. Keep recruiter-critical content, resume and contact links accessible without WebGL or animation.
4. Keep the large PCB 3D background concept discontinued. The Signal Lab remains an explanatory 2D canvas feature; no new Three.js / R3F dependency was introduced in this release.
5. Treat all four case studies as representative workflows unless approved, sanitized evidence is supplied.
6. Clearly label illustrative, calculated, simulated and measured information. Do not invent compliance, performance or customer outcomes.
7. The Engineering Lab calculations are first-order educational estimates, not HyperLynx / Ansys solver replacements.

## Architecture changes

- `PortfolioExperience.tsx` now owns the page shell, intro, header, hero and drawers.
- Page sections are separated under `src/components/portfolio/sections/`.
- Engineering calculators live in `src/components/portfolio/labs/`.
- Case-study data is isolated in `src/data/case-studies.ts`.
- Pure engineering calculations live in `src/lib/engineering-calculations.ts`.
- Shared interaction timing / easing lives in `src/lib/motion-tokens.ts`.
- Branded `src/app/error.tsx` and `src/app/not-found.tsx` provide recovery states.

## Engineering Lab methods and assumptions

### SI — resistive-load reflection

`Γ = (ZL − Z0) / (ZL + Z0)`

`Return loss = −20 log10(|Γ|)`

`VSWR = (1 + |Γ|) / (1 − |Γ|)`

Assumes real, positive resistive impedances. Does not model frequency-dependent loads, line loss, multiple discontinuities or receiver behaviour.

### PI — target impedance

`Ztarget = (Vrail × tolerance fraction) / ΔI`

Assumes the entered tolerance is fully allocated to the load-step event. Regulator response, DC error, ripple, AC noise and margin allocation must be handled separately.

### DC — rectangular copper segment

`R = ρL/A`, `ΔV = IR`, `P = I²R`, `J = I/A`

Uses nominal copper resistivity `ρ = 1.724 × 10⁻⁸ Ω·m` at approximately 20°C. Assumes one uniform rectangular conductor path. The return path must be added separately if required. It is not an IPC-2152 ampacity prediction and excludes vias, spreading, temperature rise, plating variation and solver-specific current crowding.

### Thermal — lumped equivalent path

`ΔT = P × Rθ`, `Testimate = Tambient + ΔT`

Requires the user to choose an effective resistance matching the heat-flow path and boundary conditions. Do not substitute RθJA / RθJC / RθJB without confirming the reference environment. Not a board-level thermal solver.

## Verification commands

Run from the extracted project root on a machine with registry access:

```bash
npm install
npm run check:portrait
npm run test:engineering
npm run check:portfolio
npm run typecheck
npm run build
```

Or:

```bash
npm run verify
```

Expected static output: `out/`.

## Browser QA acceptance matrix

| Test | Required viewports / modes | Acceptance |
|---|---|---|
| Initial load / intro | Desktop, tablet, phone | Skip works; no blank screen; reduced motion bypasses large entrance movement |
| Portrait | Intro and Hero; Light / Dark / System | Same image; same crop and proportions; only neutral shadow changes; no frame / arch / halo |
| Header | 1440, 1280, 1024, 768 | Six-link desktop navigation fits where shown; compact menu appears before crowding |
| Mobile navigation | 390, 360 | Open / close; Escape closes; links navigate to sections; no horizontal overflow |
| Signal Lab | 1440, 768, 390 | All five modes render; canvas pauses offscreen / hidden; reduced motion draws static frame |
| Engineering Lab | Desktop and phone | All four calculators accept values, validate invalid inputs, show formulas / units / assumptions, and do not assume blank values |
| Case studies | All viewports | All five filters work; workflow evidence boundary remains visible; expanded details remain readable |
| Drawers | All viewports | Escape closes, focus is trapped and restored, background scroll is locked while open |
| Theme | Dark, Light, System | Text / surfaces readable; OS theme change updates System mode |
| Credentials / links | All viewports | Resume returns the actual PDF; email / LinkedIn / GitHub destinations are correct |
| Accessibility | Keyboard / reduced motion | Visible focus, semantic sections, labelled inputs and no forced major motion |
| Production | Built `out/` site | No console errors, missing assets, broken links or unintentional overflow |

Suggested responsive viewport set: 360, 390, 430, 768, 1024, 1280, 1440 and 1920 px.

## Known verification limitation for this package

The build workspace could not install dependencies (`npm install` timed out) and has no `node_modules`. Portrait, engineering-formula, repository-integrity, TS/TSX syntax and CSS parser checks passed. The full dependency-backed TypeScript check, Next.js production build, and actual-browser regression must still be run on the user's Windows machine. Do not deploy until those gates pass.
