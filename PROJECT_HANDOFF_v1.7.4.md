# Project handoff — v1.7.4

## Baseline

Build this increment on the manually accepted v1.7.3 source. Preserve the current black/crimson visual system and all existing portfolio sections.

## Main release work

- Social preview artwork and metadata
- Person structured data
- Semantic page landmarks
- Accessible clipboard feedback in the contact drawer

## Current validation status

TSX syntax transpilation, PostCSS parsing, social-image dimensions and required asset checks passed. The dependency installation attempt timed out in the build environment, so full typecheck/build results are not available yet.

## Required local validation

Run from the project directory:

```bash
npm install
npm run typecheck
npm run build
```

Then serve the static export and run the existing responsive QA kit against it:

```bash
py -m http.server 4173 --directory out
```

Check the desktop and mobile contact drawer, keyboard focus order, skip-to-content link, and page landmark navigation. Confirm that the contact copy action reports clipboard denial without opening an email client.

## Production URL

Set `NEXT_PUBLIC_SITE_URL` to the final production URL before generating the production build. Without this environment variable the site can still render, but the sitemap is empty and absolute canonical / social URLs are not emitted.

## Rollback

Keep the accepted v1.7.3 ZIP as the rollback baseline until typecheck, build and browser regression pass.
