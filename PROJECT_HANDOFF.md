# Project handoff — v1.9.1

## Baseline
Use this project as the continuation baseline. Do not restart the portfolio design.

## Active portrait source
`public/portrait/abhijith-portrait-master-v1-9-1.png`

`src/components/portfolio/PortfolioExperience.tsx` contains the single `PORTRAIT_SRC` constant. `PortfolioPortrait` is used once in the Intro and once in the Hero. Do not add theme-specific source paths.

## Portrait rules
1. Keep this exact file for all modes and both sections.
2. Change only CSS shadow tokens between Light, Dark and System.
3. System follows the OS media query and writes the resolved value to `document.documentElement.dataset.theme`.
4. Do not add a visible frame, arch, panel, grid or colored halo behind the portrait.
5. Do not apply color filters to the portrait image.
6. Keep `object-fit: contain`; do not crop hair, shoulders or torso.
7. Keep the CSS lower fade subtle and responsive; review it at desktop and mobile before adjusting.

## Required checks
- `npm run check:portrait`
- `npm run typecheck`
- `npm run build`
- Browser QA at 1440px, 1280px, 1024px, 768px, 390px and 360px.
- Toggle Dark, Light, System and switch the OS color preference while System is selected.
- Confirm identical portrait pixels in Intro and Hero; only the neutral shadow should change.

## Known limitation
The supplied source PNG had an opaque checkerboard baked into its pixel data. The production transparent cutout is a cleaned visual reconstruction from that supplied reference rather than a pixel-identical alpha extraction. Verify the portrait likeness in the running site before deployment.
