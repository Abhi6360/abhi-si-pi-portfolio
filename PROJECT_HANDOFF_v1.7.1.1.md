# Project Handoff — v1.7.1.1

This is a focused bug-fix update to v1.7.1. It addresses two user-reported issues: mobile expertise details appearing after all four cards, and Signal Lab visualizations appearing cropped.

Use this source as a separate working copy. Keep v1.7.1 unchanged as the rollback baseline.

Run on Windows:

```bat
npm install
npm run typecheck
npm run build
py -m http.server 4173 --directory out
```

Then run the Responsive QA Kit against `http://localhost:4173`. Manually verify all four expertise cards on mobile and all five Signal Lab modes at desktop, tablet, and mobile widths.
