# Responsive validation — Portfolio v1.6.3

## What was found in v1.6.1
The source did include responsive media queries, but the hero and intro selectors were repeatedly redefined across the stylesheet. Several late `!important` portrait rules further complicated the cascade. The presence of breakpoints alone was therefore not enough to certify the live layout.

## v1.6.2 composition model
- **1200px and above:** balanced two-column desktop hero; large condensed identity typography and portrait on the right.
- **901–1199px:** compact two-column layout with reduced display sizing.
- **621–900px:** tablet/narrow-window layout; profile copy above portrait.
- **620px and below:** stacked mobile composition; the intro reserves an upper band for identity copy and anchors the portrait lower in the stage.
- **380px and below:** narrow-phone spacing and type adjustments.
- **Short landscape:** height-aware intro and hero sizing.

Fluid `clamp()` sizing operates between these transitions; the bands are not a fixed list of supported resolutions.

## Source-level checks completed
- CSS syntax parsed with `tinycss2` without parse errors.
- `package.json` parses as valid JSON.
- Intro and hero both continue to reference the shared v1.6.0 portrait asset.
- Intro lifecycle, `prefers-reduced-motion`, header navigation and page section components were not changed.

## Browser QA matrix still required
Use Chrome responsive mode or real devices and check both the intro and the homepage at: 280, 320, 360, 390, 430, 620, 768, 900, 1024, 1180, 1280, 1366, 1440, 1600, 1920 and 2560 CSS px widths. Also check 568px and 667px landscape heights and 650px/720px short desktop heights.

For each viewport confirm:
1. No horizontal page scrolling or clipped name/wordmark.
2. No text over the eyes, face or hair.
3. Full `PORTFOLIO.` wordmark visible within its intended field (decorative crop only if explicitly intentional).
4. Buttons wrap without overlap and retain touch-friendly hit areas.
5. Stats and floating technical labels remain legible.
6. Intro bottom status controls remain inside the visible viewport.
7. Header navigation switches to the mobile menu at the intended breakpoint.
8. Signal Lab controls and canvas remain usable at phone widths.

## Build verification still required
Run on Windows after dependency installation:

```bash
npm install
npm run typecheck
npm run build
```

Do not deploy until the production build and browser matrix pass.


## Actual-browser QA received for v1.6.2 (2026-11-13)

The user ran the Playwright/Chromium kit against the actual local Next.js app at `http://localhost:3000` and supplied 15 viewport captures (320x780 through 2560x1440). Every viewport returned HTTP 200 and `PASS_BASIC_LAYOUT`; the report recorded no console errors, uncaught page errors, failed requests, or horizontal document overflow. Required sections were present. The mobile menu opened with five links and closed after navigation; desktop tools and contact drawers opened in the tested desktop class.

Visual screenshot review found an intro-only issue: the S-PARAMETERS floating tag overlapped the face/neck at 768x1024, 820x1180, 844x390 and 1024x768, and was too close to the jaw at 1366x768 and 1920x1080. v1.6.3 hides this decorative tag through 1180px and moves it down to a torso-safe band on wider desktops.

The v1.6.2 report does **not** certify v1.6.3. Rerun the same QA kit against this release and inspect the screenshots, particularly intro at 768x1024, 820x1180, 844x390, 1024x768, 1366x768 and 1920x1080.
