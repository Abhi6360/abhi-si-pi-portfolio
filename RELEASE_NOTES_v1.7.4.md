# Portfolio v1.7.4 — Professional Polish

## Scope

This release improves metadata quality, share previews, structured discoverability and accessibility behaviour without changing the accepted v1.7.3 visual design or content architecture.

## Changes

1. **Social sharing:** Added `public/og-image.png` (1200×630) and Open Graph / X large-card metadata with descriptive alternative text.
2. **Search metadata:** Added author, creator, publisher and topic keywords. Canonical and social URLs use `NEXT_PUBLIC_SITE_URL` when configured.
3. **Structured data:** Added a Schema.org `Person` entity containing the public profile name, role, location, professional links and engineering focus areas.
4. **Semantic landmarks:** The site header, main content and footer now occupy distinct semantic landmarks; the skip link targets the main landmark.
5. **Contact accessibility:** Copy-email feedback is announced with a polite live region. Clipboard failures are shown inline instead of launching a mail client.

## Preserved

- Cinematic intro and portrait treatment
- Crimson / black editorial identity and wordmark composition
- Existing navigation and section order
- Expertise workflows and toolkit drawer
- Five Signal Lab modes and illustrative-data disclosures
- Four Selected Work evidence case files

## Validation status

Source-level TypeScript/TSX syntax, CSS parsing, social-image dimensions, structured-data JSON and archive integrity should be checked before release handoff. Source checks passed for TSX syntax, CSS parsing, metadata/schema presence, required asset presence and the 1200×630 social image. A full dependency-backed Next.js typecheck/build and browser regression remain pending. An attempt to install dependencies timed out in this environment; do not treat source parsing as a production build.

## Deployment configuration

Set `NEXT_PUBLIC_SITE_URL` to the final production URL before building. For example, use the real Netlify production URL or custom domain. The value in `.env.example` is only a placeholder.
