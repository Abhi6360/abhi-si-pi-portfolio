# QA summary — v1.17.1

## Static source checks

- Confirmed `generateStaticParams()` enumerates the approved case-study records.
- Confirmed export config explicitly uses `trailingSlash: true` with `output: "export"`.
- Confirmed case-study cards, canonical metadata and sitemap share the trailing-slash URL convention.
- Added automated post-build checks for the homepage, 404 and all four case-study `index.html` files.

## Pending on user machine

- `npm run verify` with Node.js 22 LTS and installed dependencies.
- Full semantic TypeScript check and Next.js static export.
- Browser verification of homepage and all four direct case-study URLs.
- Responsive and motion review across desktop/mobile and Light/Dark/System themes.
- Netlify deploy preview.

**Status: source hotfix prepared; production build and browser certification pending.**
