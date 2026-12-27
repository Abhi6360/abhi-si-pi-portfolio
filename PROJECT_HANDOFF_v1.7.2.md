# Project Handoff — v1.7.2

Baseline: v1.7.1.1. This release is a focused Signal Lab enhancement; it does not replace the accepted portfolio architecture or visual identity.

## What changed

The five Signal Lab modes now include engineering-oriented axes, legends and mode-specific interpretation notes. All plots are still illustrative only. No design-specific solver output or measured result is claimed.

## Local setup

1. Extract the project ZIP.
2. Open a terminal in the extracted project folder.
3. Run `npm install`.
4. Run `npm run typecheck`.
5. Run `npm run build`.
6. For production preview, serve the generated `out` folder on port 4173 using the supplied responsive QA kit or `py -m http.server 4173 --directory out`.

## Manual Signal Lab checks

- Switch through Eye pattern, S-parameters, PDN impedance, Thermal field and Crosstalk.
- Confirm all axis labels, tick marks, legends and Engineering Readout text are visible at desktop, tablet and mobile widths.
- Resize the window and rotate a mobile device; confirm that the canvas redraws without clipping.
- Move the pointer over each plot to verify its interactive response.
- Check that the reduced-motion preference still produces a static, fully drawn plot.
- Confirm the 15 mΩ PDN line is understood as an example reference only, not a calculated target.
- Confirm the visual labels continue to distinguish illustrative content from measured or simulated engineering output.

## Release gate

Run `npm run typecheck`, `npm run build` and the 15-viewport production QA suite. Keep v1.7.1.1 as the rollback baseline until those checks pass in the user's environment.
