# Release notes — v1.17.1

## Static case-study route hotfix

- Enabled `trailingSlash: true` alongside `output: "export"`. The four reviewed dynamic case-study routes now export to `out/case-studies/<slug>/index.html`.
- Updated case-study card links and canonical metadata to use trailing-slash URLs.
- Updated sitemap URLs to match the exported route convention.
- Added `scripts/check-static-export.mjs` as an npm `postbuild` gate. A build now fails if the homepage, 404 page, or any of the four approved case-study route HTML files are missing.
- Existing motion system, portrait assets, themes and engineering content are unchanged by this route-focused hotfix.

## Required local verification

From this folder, use Node.js 22 and run:

```powershell
npm install
npm run verify
```

The `postbuild` gate runs automatically after `next build`. Serve the freshly generated `out` folder using `py -m http.server 4173 --directory out`, then open `/case-studies/high-speed-signal-integrity-analysis/`.

Production certification still requires a successful dependency-backed typecheck/build and browser QA on the target machine.
