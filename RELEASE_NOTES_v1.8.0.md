# Portfolio v1.8.0 — one portrait master, theme-aware compositing

## Design decision

The portrait is one immutable photographic master across Light, Dark and System modes. The website does not swap files or apply different colour grades by theme. Only the neutral shadow tokens and the surrounding portrait-stage surface adapt to the resolved theme.

## Changes

- Replaced the Light/Dark portrait source map with one source of truth: `public/portrait/abhijith-portrait-hero-refined.webp`.
- The exact same `PortfolioPortrait` component and image URL are used by both the cinematic intro and the homepage hero.
- Removed the old portrait-specific 1.5.6–1.5.9 stacks of scale, saturation, contrast, brightness, crimson/amber halo and glow rules.
- Replaced layered colour glows with a restrained architectural portrait bay whose surface and contact shadow adapt to Light or Dark.
- The image itself receives no theme-dependent colour or contrast treatment. Its silhouette, crop, dimensions and identity remain unchanged.
- Removed the obsolete red decorative edge flourish under the intro portrait.
- Moved the hero annotation chips to the visual-stage negative-space rails and suppresses them on narrow phone layouts rather than letting them compete with the portrait.
- Preserved System mode's existing `prefers-color-scheme` resolution. While System is selected, the CSS shadow/stage tokens update with the OS theme without changing the image source.
- Updated package version to 1.8.0.

## Preserved

- The original photograph represented by the refined transparent asset; no replacement face or generated portrait is introduced.
- Approved `PORTFOLIO.` wordmark geometry and responsive anchors.
- Intro timing, voice playback, Skip Intro, keyboard behaviour and reduced-motion support.
- Hero copy, navigation, Signal Lab, engineering sections, case-study disclaimers, resume, contact and tools.
- Existing Next.js / React / Motion stack; no new runtime dependencies.

## Static verification

- TSX parser syntax diagnostics across the 7 source TS/TSX files: 0 errors.
- CSS parse validation across 752 top-level rules: 0 parse errors.
- Automated portrait consistency guard (`npm run check:portrait`): passed all 11 checks.
- Shared image asset verified as 1086 × 1448 RGBA WebP with alpha transparency.

## Environment limitation

A dependency installation attempt timed out and no local `node_modules` tree was created. A dependency-backed `npm run typecheck` and `npm run build` could not be completed in this environment. Full browser regression across 320, 390, 768, 1024 and 1440 px, including OS theme switching, remains required on the Windows development environment before production deployment.
