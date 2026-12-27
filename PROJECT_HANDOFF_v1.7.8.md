# Project handoff — v1.7.8

This release is a focused Light-mode portrait treatment correction on top of v1.7.7.

The defect was caused by layered red/pink ambient effects retained in Light mode: the hero's radial pseudo-background, hero/intro portrait halos, and the intro portrait's warm secondary drop-shadow. The patch neutralizes those effects only in Light mode. The portrait asset, crop, alpha mask, dimensions, responsive placement and reference wordmark geometry are not changed.

## Local checks

```bash
npm install
npm run typecheck
npm run build
py -m http.server 4173 --directory out
```

Review Light mode at 320px, 390px, 768px and 1440px in both the intro and hero. Confirm the portrait silhouette no longer has a broad red/pink haze, while a natural soft neutral contact shadow remains. Confirm Dark mode remains visually unchanged and System mode maps correctly to the OS preference.
