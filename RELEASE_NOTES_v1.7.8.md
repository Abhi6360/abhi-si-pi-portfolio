# Portfolio v1.7.8 — Light-mode portrait edge correction

## Problem
In Light mode, the portrait appeared surrounded by excessive red/pink colour spread in both the homepage hero and intro. The light theme retained multiple dark-mode atmosphere treatments, including radial red backdrops, portrait halos and a warm secondary image shadow. These stacked effects made the portrait edge treatment look diffuse against the warm-paper surface.

## Changes
- Remove the hero's red radial pseudo-element in Light mode.
- Replace the intro and hero red portrait halos with a restrained neutral contact shadow.
- Remove the warm secondary drop-shadow from the portrait image in Light mode.
- Slightly reduce overall portrait saturation in Light mode only; dark mode is unchanged.
- Neutralize the remaining intro atmospheric gradients and remove the intro edge rule's outer glow in Light mode.

## Preserved
- Original portrait asset and alpha mask.
- Portrait crop, image sizing, frame position and responsive anchors.
- Approved `PORTFOLIO.` wordmark composition.
- Dark and System theme behaviour (System follows the selected OS palette).
- Intro voice, Skip Intro and reduced-motion behaviour.

## Validation status
- CSS source syntax and stylesheet parsing: pending final package validation.
- TypeScript source: unchanged.
- Full Next.js typecheck/build and browser visual regression: must be run locally after dependency installation.
