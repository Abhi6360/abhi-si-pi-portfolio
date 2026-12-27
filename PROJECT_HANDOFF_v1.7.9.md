# Project handoff — v1.7.9

Use this release as the continuation of v1.7.8. The portrait is now theme-aware through one shared renderer used by the intro and homepage hero.

## Local verification

From the project root:

```bash
npm install
npm run typecheck
npm run build
```

Serve the static export and inspect the intro and hero at 320, 390, 768, 1024 and 1440 px. Check Light, Dark and System (including changing the OS preference while System is selected). Confirm the Light portrait has no broad red/magenta rim or old decorative edge rule, the subtle neutral shadow remains, the dark cinematic image is unchanged, and the intro-to-hero transition does not shift the portrait.

## Protected design elements

Do not alter the approved `PORTFOLIO.` SVG geometry, portrait frame/crop anchors, typography hierarchy, intro lifecycle, voice and Skip Intro controls, or engineering section content as part of portrait verification.
