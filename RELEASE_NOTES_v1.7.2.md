# Release Notes — v1.7.2 Signal Lab Upgrade

## Scope

This release refines the five existing Signal Lab visualizations while preserving the v1.7.1.1 page structure, accepted visual identity, navigation, expertise interactions, toolkit drawer, contact drawer and case-study layout.

## Signal Lab changes

- Eye pattern: added a time-in-UI axis, normalized amplitude axis, sampling-region overlay and contextual notes on eye height, eye width and trace spread.
- S-parameters: added logarithmically spaced frequency ticks, dB magnitude scale, separate illustrative S21 and S11 traces, and interpretation notes for insertion and reflection behaviour.
- PDN impedance: added logarithmic frequency and impedance scales, resonant features and a dashed 15 mΩ example reference. The reference is explicitly not a calculated target impedance or validated design limit.
- Thermal field: added a qualitative board-relative field with a low-to-high visual intensity key. No numeric temperature scale or physical temperature prediction is implied.
- Crosstalk: replaced generic oscillatory lanes with an illustrative aggressor pulse and smaller edge-correlated victim disturbance, with time and normalized-voltage axes.
- Added a mode-specific Engineering Readout panel beneath the plot.
- Improved responsive redraw behaviour and retained reduced-motion, visibility-aware animation and pointer interaction.

## Engineering integrity

All plots remain conceptual illustrations. They are not measured waveforms, Touchstone data, IBIS-AMI simulations, extracted crosstalk, PDN solver results or thermal predictions. The 15 mΩ PDN guide is an example display reference only. Actual engineering conclusions require validated source data, design-specific assumptions, appropriate models and applicable limits.

## Validation status

- TypeScript/TSX transpilation: passed for the modified TSX files.
- CSS parsing: passed with PostCSS.
- Direct Skia Canvas render check: passed for all five plot drawing routines.
- Full `npm run typecheck` and `npm run build`: pending in the project environment because dependency installation timed out.
- Production browser and 15-viewport QA: pending after the user runs the release build.
