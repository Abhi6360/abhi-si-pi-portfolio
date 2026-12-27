# Release Notes — v1.7.3 Selected Work & Engineering Evidence

## Objective
Upgrade the Selected Work section without changing the accepted v1.7.2 intro, homepage, navigation, Signal Lab visualizations, expertise workflows, or global design language.

## Changes
- Expanded the four existing representative workflows into structured engineering case files:
  1. High-speed serial link assessment (SI)
  2. Power distribution network review (PI)
  3. Board-level thermal assessment
  4. Coupling and crosstalk screening (SI + PI)
- Added a consistent evidence map to every case: analysis scope, required inputs, evaluation criteria, and engineering outputs.
- Retained the four-step analysis sequence and illustrative visual for each workflow.
- Added explicit engineering integrity notes. No customer board data, measured waveforms, project-specific solver results, or numerical project outcomes are fabricated or implied.
- Added a visible "Workflow example" marker to each collapsed case row.
- Added keyboard-visible focus styling and `aria-controls` relationships to the case accordion triggers.
- Added responsive case detail cards that become a single column on narrow viewports.

## Technical / content constraints
- These are representative workflows, not completed customer case studies.
- Visualizations remain conceptual and must not be interpreted as measured or simulated project evidence.
- Target impedance, crosstalk limits, thermal margins and SI acceptance criteria remain design-specific; the page describes the input basis required to assess them rather than supplying generic pass/fail values.

## Validation status
- TypeScript transpilation and full project typecheck: pending validation in a dependency-installed project environment.
- Next.js production build: pending.
- Browser regression and responsive viewport audit: pending user run against v1.7.3.
