# Project handoff — v1.17.1

## Purpose

This is a focused static-export routing hotfix for the v1.17.0 portfolio. It corrects the route-output convention used by the local Python preview server and static hosting.

## What changed

1. `next.config.ts`: enabled `trailingSlash: true`; Next.js static export writes route pages as directory `index.html` files.
2. `SelectedWorkSection.tsx`: case-study links now explicitly use trailing slashes.
3. `src/app/case-studies/[slug]/page.tsx`: canonical URLs now use trailing slashes.
4. `src/app/sitemap.ts`: sitemap case-study URLs now use trailing slashes.
5. `scripts/check-static-export.mjs`: validates the homepage, 404 page and all four approved case-study route files.
6. `package.json`: bumped project version to 1.17.1 and runs the static-export check automatically as `postbuild`.

## Build and preview on Windows

Use Node.js 22 LTS. From the folder containing `package.json`:

```powershell
npm install
npm run verify
```

After it succeeds, preview the newly generated output:

```powershell
py -m http.server 4173 --directory out
```

Open `http://localhost:4173/` and test all four case-study routes. The high-speed SI page should be available at `http://localhost:4173/case-studies/high-speed-signal-integrity-analysis/`.

## Important

Do not reuse an old `out` directory. Run a fresh successful build from this v1.17.1 source. Do not deploy if `npm run verify` or the postbuild route check fails.

## Verification status

The package includes a route-integrity release gate. A full Next.js production build and browser QA must be run on the Windows machine with dependencies installed; this handoff does not claim that these environment-dependent checks have already passed.
