# Portfolio v1.5.5 — Mockup-aligned hero composition

## Goal
Translate the supplied editorial hero mockup into the real Next.js implementation. This is an implementation revision, not an AI-generated preview. The source project remains the deliverable.

## Main composition changes

- The desktop hero rail is now approximately 84% of the viewport width, matching the mockup's left/right breathing room.
- The header uses the corresponding editorial gutters: approximately 8vw on the left and 11vw on the right.
- The hero `PORTFOLIO.` wordmark starts at 25.2% of the hero rail. With the rail centred at an 8% viewport gutter, this places its leading edge at approximately 29.2% of the viewport — the same position as the reference image.
- The hero wordmark uses a width-relative vertical anchor (`clamp(110px, 8.6vw, 180px)`) plus container-relative sizing (16.8cqw), so it stays at the mockup position across different viewport aspect ratios while filling the available right-hand field.
- The intro wordmark uses the same horizontal anchor within its inner stage, with a slightly larger relative type size to account for the intro's narrower inner canvas.
- The hero name is enlarged and remains a separate foreground layer. The background wordmark is behind the name and portrait.

## Portrait and atmosphere

- Kept the refined RGBA portrait asset from v1.5.4.
- Strengthened the red/amber atmospheric light behind the portrait using CSS radial gradients and a restrained warm light-wrap/drop-shadow.
- Kept facial features, hair, clothing, pose and body proportions unchanged.
- No heavy 3D scene or extra runtime dependency was introduced.

## Responsive behaviour

- Desktop: mockup-aligned 84% editorial rail, fluid columns and container-relative wordmark.
- Mid-size laptop: narrower gutters and a smaller container-relative wordmark.
- Tablet: single-column page flow; the decorative wordmark moves into the portrait stage and stays within its available width.
- Mobile: compact, secondary wordmark treatment; copy and portrait remain readable with no forced horizontal overflow.
- Sizes interpolate between breakpoints; listed breakpoints are layout transitions, not the only supported resolutions.

## Preserved

- Intro six-scene choreography and approximately six-second duration.
- Intro plays on each full page load; no session/local-storage suppression.
- Skip Intro, intro-to-homepage handoff and internal hash navigation.
- Existing portfolio sections, Signal Lab interactions, drawers, navigation and data.
- Existing portrait/resume assets and v1.5.4 original portrait fallback.

## Verification

- TypeScript/TSX syntax transpilation: passed.
- CSS parsing: passed.
- Package JSON validation: passed.
- Relative local import checks: passed.
- Portrait and resume asset checks: passed.
- ZIP integrity: passed.
- Full Next.js `npm run typecheck` / `npm run build` and live browser visual testing were not run in this packaging environment because dependencies are not installed here. They remain required on the user's Windows PC.
